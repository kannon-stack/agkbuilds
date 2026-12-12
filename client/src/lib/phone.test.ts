import { test } from "node:test";
import assert from "node:assert/strict";
import { PHONE_DISPLAY, PHONE_HREF } from "./phone.ts";

test("the number shown and the number dialled are the same", () => {
  assert.equal(PHONE_DISPLAY, "254-231-1149");
  assert.equal(PHONE_HREF, "tel:+12542311149");
});
