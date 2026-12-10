import { readFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "index.html", "styles.css", "script.js", "favicon.svg", "404.html",
  "robots.txt", "assets/Amanda_Amachree_Product_Manager_CV.pdf", "render.yaml"
];
const errors = [];
for (const file of required) {
  try { await access(path.join(root, file), constants.R_OK); }
  catch { errors.push(`Missing required file: ${file}`); }
}

const html = await readFile(path.join(root, "index.html"), "utf8");
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) errors.push(`Duplicate HTML IDs: ${[...new Set(duplicates)].join(", ")}`);
const idSet = new Set(ids);
for (const [, href] of html.matchAll(/href=["']#([^"']+)["']/g)) {
  if (!idSet.has(href)) errors.push(`Broken in-page link: #${href}`);
}
for (const asset of ["styles.css", "script.js", "favicon.svg", "assets/Amanda_Amachree_Product_Manager_CV.pdf"]) {
  if (!html.includes(asset)) errors.push(`HTML does not reference expected asset: ${asset}`);
}

const jsCheck = spawnSync(process.execPath, ["--check", path.join(root, "script.js")], { encoding: "utf8" });
if (jsCheck.status !== 0) errors.push(`JavaScript syntax check failed: ${jsCheck.stderr || jsCheck.stdout}`);

const css = await readFile(path.join(root, "styles.css"), "utf8");
const openBraces = (css.match(/{/g) || []).length;
const closeBraces = (css.match(/}/g) || []).length;
if (openBraces !== closeBraces) errors.push(`CSS brace mismatch: ${openBraces} opening vs ${closeBraces} closing`);

const render = await readFile(path.join(root, "render.yaml"), "utf8");
if (!render.includes("runtime: static") || !render.includes("staticPublishPath:")) {
  errors.push("render.yaml must define a static runtime and staticPublishPath.");
}
if (render.includes("startCommand:")) errors.push("Static-site Blueprint should not define a startCommand.");

if (errors.length) {
  console.error("\nBUILD VALIDATION FAILED\n" + errors.map((e) => `- ${e}`).join("\n"));
  process.exit(1);
}
console.log("Build validation passed: required files, navigation IDs, assets, JavaScript syntax, CSS structure and Render static-site configuration are present.");
