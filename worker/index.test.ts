import { describe, expect, it, vi } from "vitest";
import worker, { formatQuote, handleQuote, validateQuote, type Env } from "./index";

const good = {
  name: "Sam Rivera",
  email: "sam@example.com",
  device: "Computer repair",
  details: "Laptop will not turn on since Tuesday.",
  reach: "Text after 5",
};

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request("https://www.agkbuilds.net/api/quote", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const env = (extra: Partial<Env> = {}): Env => ({
  ASSETS: { fetch: async () => new Response("asset") },
  DISCORD_WEBHOOK_URL: "https://discord.example/webhook",
  ...extra,
});

describe("validateQuote", () => {
  it("accepts a complete request and trims fields", () => {
    const result = validateQuote({ ...good, name: "  Sam Rivera  " });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.quote.name).toBe("Sam Rivera");
  });

  it.each([
    [{ ...good, name: "" }, "name_required"],
    [{ ...good, email: "not-an-email" }, "email_invalid"],
    [{ ...good, device: "Hack the planet" }, "need_invalid"],
    [{ ...good, details: "   " }, "details_required"],
  ])("rejects %#", (input, error) => {
    expect(validateQuote(input)).toEqual({ ok: false, error });
  });

  it("flags the honeypot field as spam", () => {
    const result = validateQuote({ ...good, website: "http://spam.example" });
    expect(result.ok && result.spam).toBe(true);
  });
});

describe("formatQuote", () => {
  it("stays under Discord's 2000 character limit", () => {
    const long = { ...good, details: "x".repeat(5000) };
    expect(formatQuote(long).length).toBeLessThanOrEqual(1900);
  });
});

describe("handleQuote", () => {
  it("forwards a valid request to the webhook with mentions disabled", async () => {
    const send = vi.fn(async () => new Response(null, { status: 204 }));
    const res = await handleQuote(post(good), env(), send as unknown as typeof fetch);
    expect(res.status).toBe(200);
    expect(send).toHaveBeenCalledTimes(1);
    const [, init] = send.mock.calls[0] as unknown as [string, RequestInit];
    const sent = JSON.parse(String(init.body));
    expect(sent.allowed_mentions).toEqual({ parse: [] });
    expect(sent.content).toContain("Sam Rivera");
  });

  it("sends nothing for bots but still answers ok", async () => {
    const send = vi.fn();
    const res = await handleQuote(post({ ...good, website: "x" }), env(), send as unknown as typeof fetch);
    expect(res.status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  it("answers 503 when the webhook secret is missing", async () => {
    const res = await handleQuote(post(good), env({ DISCORD_WEBHOOK_URL: undefined }));
    expect(res.status).toBe(503);
  });

  it("answers 502 when Discord rejects the message", async () => {
    const send = vi.fn(async () => new Response("no", { status: 500 }));
    const res = await handleQuote(post(good), env(), send as unknown as typeof fetch);
    expect(res.status).toBe(502);
  });

  it("refuses requests from another site", async () => {
    const res = await handleQuote(post(good, { Origin: "https://evil.example" }), env());
    expect(res.status).toBe(403);
  });

  it("accepts the site's own origin", async () => {
    const send = vi.fn(async () => new Response(null, { status: 204 }));
    const res = await handleQuote(post(good, { Origin: "https://www.agkbuilds.net" }), env(), send as unknown as typeof fetch);
    expect(res.status).toBe(200);
  });

  it("rejects non-JSON, bad JSON, and oversized bodies", async () => {
    const plain = new Request("https://www.agkbuilds.net/api/quote", { method: "POST", headers: { "Content-Type": "text/plain" }, body: "hi" });
    expect((await handleQuote(plain, env())).status).toBe(415);
    expect((await handleQuote(post("{not json"), env())).status).toBe(400);
    expect((await handleQuote(post({ ...good, details: "x".repeat(9000) }), env())).status).toBe(413);
  });

  it("rejects other methods", async () => {
    const res = await handleQuote(new Request("https://www.agkbuilds.net/api/quote"), env());
    expect(res.status).toBe(405);
  });
});

describe("worker routing", () => {
  it("serves static files for normal paths", async () => {
    const res = await worker.fetch(new Request("https://www.agkbuilds.net/"), env());
    expect(await res.text()).toBe("asset");
  });

  it("leaves other API paths, such as the build's platform config, to the static assets", async () => {
    const res = await worker.fetch(new Request("https://www.agkbuilds.net/api/platform/config.js"), env());
    expect(await res.text()).toBe("asset");
  });

  it("handles /api/quote itself instead of the static assets", async () => {
    const res = await worker.fetch(new Request("https://www.agkbuilds.net/api/quote"), env());
    expect(res.status).toBe(405);
  });
});
