import { test } from "node:test";
import assert from "node:assert/strict";
import { LESSONS_NEED, detailsHint, quoteBody } from "./quote.ts";

test("business requests get a business hint", () => {
  for (const need of [LESSONS_NEED, "Free consultation", "AI tools or automation", "Website"])
    assert.equal(detailsHint(need), "What you run or want to start, and what you want help with.");
});

test("repair requests keep the device hint", () => {
  assert.equal(detailsHint("Computer repair"), "Device make and model, what it is doing, and when it started.");
});

test("a copied lesson request names lessons", () => {
  const body = quoteBody({ name: "A", email: "a@example.com", device: LESSONS_NEED, details: "x", reach: "" });
  assert.match(body, /^Needs: One-on-one AI lessons\r?$/m);
});
