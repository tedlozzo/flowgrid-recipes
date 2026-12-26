// Builds the real site once, then checks what readers, search engines and assistants get.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { build, SITE } from "../src/build.mjs";
import { toJsonLd } from "../src/formats.mjs";
import { recipePage } from "../src/pages.mjs";
import { ingredientText, ROOT, readRecipes } from "../src/recipe.mjs";

const recipes = readRecipes();
const out = mkdtempSync(join(tmpdir(), "flowgrid-site-"));
const read = (...path) => readFileSync(join(out, ...path), "utf8");
const published = { ...recipes[0], status: "published", photo: "dish.jpg", cooked: "2026-01-01" };
const jsonLdOf = (html) =>
  JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);

describe("site", { concurrency: true }, () => {
  before(() => build(recipes, out));
  after(() => rmSync(out, { recursive: true, force: true }));

  test("every ingredient and step is readable text on the page", () => {
    for (const recipe of recipes) {
      const html = read(recipe.slug, "index.html");
      for (const item of recipe.ingredients) assert.ok(html.includes(ingredientText(item)));
      for (const step of recipe.steps) assert.ok(html.includes(step.text), step.text);
    }
  });

  test("the grid shows every ingredient and step", () => {
    for (const recipe of recipes) {
      const text = read(recipe.slug, "grid.svg")
        .replaceAll(/<[^>]*>/g, "\n")
        .replaceAll(/&#160;|\u00a0/g, " ");
      for (const { food } of recipe.ingredients) assert.ok(text.includes(food), food);
      for (const { action } of recipe.steps) assert.ok(text.includes(action), action);
    }
  });

  test("the shareable image is 1080 wide and its QR code opens the recipe", () => {
    for (const { slug } of recipes) {
      const { data, width, height } = PNG.sync.read(readFileSync(join(out, slug, "grid.png")));
      assert.ok(Math.abs(width - 1080) <= 2, `${slug} is ${width} wide`);
      const code = jsQR(new Uint8ClampedArray(data), width, height);
      assert.equal(code?.data, `${SITE.url}/${slug}/`);
    }
  });

  test("drafts are marked and kept out of search and AI lists", () => {
    for (const { slug } of recipes.filter((r) => r.status === "draft")) {
      const html = read(slug, "index.html");
      assert.ok(html.includes("nobody has cooked this version yet"));
      assert.ok(html.includes('content="noindex"') && !html.includes("ld+json"));
      assert.ok(!read("sitemap.xml").includes(slug) && !read("llms.txt").includes(slug));
    }
  });

  test("published recipes have the structured data that Google asks for", () => {
    const data = jsonLdOf(recipePage(published, SITE, "frn"));
    assert.deepEqual(data, toJsonLd(published, SITE));
    for (const field of ["name", "image", "recipeIngredient", "recipeInstructions", "totalTime"]) {
      assert.ok(data[field]?.length, field);
    }
    assert.ok(data.recipeInstructions.length >= published.steps.length);
  });

  test("text cannot break out of the page or the structured data", () => {
    const description = "</script><script>alert(1)</script>";
    const html = recipePage({ ...published, description }, SITE, "frn");
    assert.ok(!html.includes("<script>alert"));
    assert.equal(jsonLdOf(html).description, description);
  });

  test("the published FRN pins the library version that drew the grid", () => {
    const frn = read(recipes[0].slug, "recipe.puml");
    assert.match(frn, /!include https:\/\/raw\.githubusercontent\.com\/.*\/[0-9a-f]{40}\/src\//);
  });

  test("the index lists foods, techniques and tools of every recipe", () => {
    const index = JSON.parse(read("recipes.json"));
    assert.equal(index.length, recipes.length);
    for (const entry of index) {
      for (const field of ["foods", "techniques", "tools"]) assert.ok(entry[field].length, field);
    }
  });

  test("the README lists every recipe", () => {
    const readme = readFileSync(join(ROOT, "README.md"), "utf8");
    for (const { slug, title } of recipes) {
      assert.ok(readme.includes(`[${title}](${SITE.url}/${slug}/)`), `add ${title} to README.md`);
    }
  });
});
