import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(path.join(root, file), "utf8");

test("portfolio contains its main sections", async () => {
  const html = await read("index.html");
  for (const section of ["about", "projects", "experience", "skills", "contact"]) {
    assert.match(html, new RegExp(`id=["']${section}["']`));
  }
});

test("CV download points to an existing PDF", async () => {
  const html = await read("index.html");
  const pdf = "assets/Amanda_Amachree_Product_Manager_CV.pdf";
  assert.ok(html.includes(pdf));
  const info = await stat(path.join(root, pdf));
  assert.ok(info.size > 1000, "CV PDF should not be empty");
});

test("navigation has accessible expanded state", async () => {
  const html = await read("index.html");
  assert.match(html, /aria-controls="links"/);
  assert.match(html, /aria-expanded="false"/);
  const js = await read("script.js");
  assert.match(js, /setAttribute\("aria-expanded"/);
  assert.match(js, /event\.key === "Escape"/);
});

test("Render Blueprint configures a static site", async () => {
  const yaml = await read("render.yaml");
  assert.match(yaml, /type:\s*web/);
  assert.match(yaml, /runtime:\s*static/);
  assert.match(yaml, /staticPublishPath:/);
  assert.doesNotMatch(yaml, /startCommand:/);
});
