/**
 * Cloudflare Worker entry for agkbuilds.net.
 *
 * Static files are served from the assets binding. Only /api/quote runs this code first
 * (see run_worker_first in wrangler.jsonc). The one real endpoint is POST /api/quote,
 * which forwards a quote request to a private Discord channel through a webhook.
 *
 * The webhook address is a secret. Never commit it. Set it with:
 *   wrangler secret put DISCORD_WEBHOOK_URL
 * or in the Cloudflare dashboard under Workers, agkbuilds, Settings, Variables and Secrets.
 */

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DISCORD_WEBHOOK_URL?: string;
}

export const NEEDS = [
  "Computer repair",
  "Custom PC build",
  "Data recovery",
  "Locked out of my computer",
  "Website",
  "Cleanup or upgrade",
  "Something else",
] as const;

const LIMITS = { name: 80, email: 120, details: 1200, reach: 120 } as const;
const MAX_BODY_BYTES = 8_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type Quote = {
  name: string;
  email: string;
  device: string;
  details: string;
  reach: string;
};

type Validation = { ok: true; quote: Quote; spam: boolean } | { ok: false; error: string };

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function validateQuote(input: unknown): Validation {
  if (typeof input !== "object" || input === null) return { ok: false, error: "invalid_body" };
  const raw = input as Record<string, unknown>;

  // Hidden field that real visitors never fill in. A filled value means a bot.
  const spam = typeof raw.website === "string" && raw.website.trim() !== "";

  const quote: Quote = {
    name: text(raw.name, LIMITS.name),
    email: text(raw.email, LIMITS.email),
    device: text(raw.device, 60),
    details: text(raw.details, LIMITS.details),
    reach: text(raw.reach, LIMITS.reach),
  };

  if (!quote.name) return { ok: false, error: "name_required" };
  if (!EMAIL_PATTERN.test(quote.email)) return { ok: false, error: "email_invalid" };
  if (!(NEEDS as readonly string[]).includes(quote.device)) return { ok: false, error: "need_invalid" };
  if (!quote.details) return { ok: false, error: "details_required" };
  return { ok: true, quote, spam };
}

export function formatQuote(q: Quote): string {
  const lines = [
    "**New quote request**",
    `Name: ${q.name}`,
    `Email: ${q.email}`,
    `Needs: ${q.device}`,
  ];
  if (q.reach) lines.push(`Best way to reach: ${q.reach}`);
  lines.push("", "What is going on:", q.details);
  // Discord messages are capped at 2000 characters.
  return lines.join("\n").slice(0, 1900);
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export async function handleQuote(
  request: Request,
  env: Env,
  send: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);

  // Browsers always send Origin on a cross-site POST. Refuse requests from other sites.
  const origin = request.headers.get("Origin");
  if (origin) {
    let sameSite = false;
    try {
      sameSite = new URL(origin).host === new URL(request.url).host;
    } catch {
      sameSite = false;
    }
    if (!sameSite) return json({ ok: false, error: "forbidden" }, 403);
  }

  const contentType = request.headers.get("Content-Type") ?? "";
  if (!contentType.includes("application/json")) return json({ ok: false, error: "invalid_body" }, 415);

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) return json({ ok: false, error: "too_large" }, 413);

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, error: "invalid_body" }, 400);
  }

  const result = validateQuote(parsed);
  if (!result.ok) return json({ ok: false, error: result.error }, 400);

  // Pretend success to bots so they do not retry, but send nothing.
  if (result.spam) return json({ ok: true });

  if (!env.DISCORD_WEBHOOK_URL) return json({ ok: false, error: "not_configured" }, 503);

  let delivery: Response;
  try {
    delivery = await send(env.DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "AGKBuilds quotes",
        content: formatQuote(result.quote),
        // Stops a visitor's text from pinging @everyone or roles.
        allowed_mentions: { parse: [] },
      }),
    });
  } catch {
    return json({ ok: false, error: "delivery_failed" }, 502);
  }
  if (!delivery.ok) return json({ ok: false, error: "delivery_failed" }, 502);

  return json({ ok: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/quote") return handleQuote(request, env);

    // Everything else, including the build's own /api/platform/config.js, is a static file.
    return env.ASSETS.fetch(request);
  },
};
