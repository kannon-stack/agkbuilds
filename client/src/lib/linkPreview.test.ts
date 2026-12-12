import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const client = new URL("../../", import.meta.url);
const html = readFileSync(new URL("index.html", client), "utf8");

function pngSize(path: string) {
  const png = readFileSync(new URL(`public/${path}`, client));
  assert.equal(png.toString("ascii", 1, 4), "PNG");
  return [png.readUInt32BE(16), png.readUInt32BE(20)];
}

function meta(name: string) {
  return new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`).exec(html)?.[1];
}

test("shared links show the logo card", () => {
  assert.equal(meta("og:image"), "https://agkbuilds.net/og-image.png");
  assert.equal(meta("twitter:card"), "summary_large_image");
  assert.ok(meta("og:title"));
  assert.ok(meta("og:description"));
  assert.deepEqual(pngSize("og-image.png"), [1200, 630]);
});

test("search results and tabs get a square icon", () => {
  assert.match(html, /<link rel="icon" type="image\/png" sizes="96x96" href="\/icon-96\.png"/);
  assert.deepEqual(pngSize("icon-96.png"), [96, 96]);
  assert.deepEqual(pngSize("apple-touch-icon.png"), [180, 180]);
});

test("the business details for search engines are valid", () => {
  const block = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1];
  const data = JSON.parse(block ?? "null");
  assert.equal(data.telephone, "+1-254-231-1149");
  assert.equal(data.image, "https://agkbuilds.net/og-image.png");
});
