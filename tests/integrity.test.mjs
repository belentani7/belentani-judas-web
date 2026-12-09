import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { Script } from "node:vm";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = join(root, "index.html");
const html = readFileSync(indexPath, "utf8");

test("document shell declares Spanish and the canonical title", () => {
  assert.match(html, /<html[^>]*\blang="es"/i);
  assert.match(html, /<title>[^<]*BELENTANI/i);
  assert.match(html, /<meta[^>]*name="viewport"/i);
});

test("the ten narrative sections are present", () => {
  const sections = html.match(/<section\b/gi) ?? [];
  assert.ok(sections.length >= 10, `expected at least 10 sections, found ${sections.length}`);
});

test("the lore chapter exists and is not a stub", () => {
  const lorePath = join(root, "lore", "arquivo-vivo.html");
  assert.ok(existsSync(lorePath), "lore/arquivo-vivo.html is missing");
  assert.ok(readFileSync(lorePath, "utf8").length > 1000, "lore chapter is suspiciously small");
});

test("the document has no duplicate ids", () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  assert.deepEqual([...duplicates], []);
});

test("local asset and navigation references resolve", () => {
  const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  const missing = [];
  for (const reference of references) {
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(reference)) continue;
    const clean = reference.split(/[?#]/)[0];
    if (!clean) continue;
    const target = join(root, clean.replace(/^\//, ""));
    if (!existsSync(target)) missing.push(reference);
  }
  assert.deepEqual(missing, []);
});

test("classic inline JavaScript parses in the browser", () => {
  const block = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(block.length, 1);
  assert.doesNotThrow(() => new Script(block[0][1]));
});

test("postprocessing is loaded as modules and missing masters cannot play", () => {
  assert.match(html, /import\('three\/addons\/postprocessing\/EffectComposer.js'\)/);
  assert.doesNotMatch(html, /<script src="[^"]*examples\/jsm\//);
  assert.match(html, /id="playBtn" aria-label="Reproducir" disabled/);
});
