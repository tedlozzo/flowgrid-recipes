// Builds the whole site into dist/.
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LIBRARY, renderFiles } from "plantuml-flowgrid/tools/plantuml.mjs";
import { toFrn, toIndexEntry, toSubstack } from "./formats.mjs";
import { frnPage, homePage, llmsTxt, recipePage, sitemap } from "./pages.mjs";
import { ROOT, readRecipes } from "./recipe.mjs";

export const SITE = JSON.parse(readFileSync(join(ROOT, "site.json"), "utf8"));
const packageJson = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
// The published FRN includes exactly the library version that drew the grid.
const revision = packageJson.dependencies["plantuml-flowgrid"].split("/").pop();
const LIBRARY_URL = `https://raw.githubusercontent.com/tedlozzo/plantuml-flowgrid/${revision}/src/flowgrid.puml`;

async function renderGrids(recipes, out) {
  const dir = mkdtempSync(join(tmpdir(), "flowgrid-recipes-"));
  try {
    const render = async (type, extra) => {
      const files = recipes.map((recipe) => {
        const file = join(dir, `${recipe.slug}.${type}.puml`);
        writeFileSync(file, toFrn(recipe, SITE, LIBRARY, extra));
        return file;
      });
      await renderFiles(files, dir, type);
      for (const { slug } of recipes) {
        const target = join(out, slug, `grid.${type}`);
        copyFileSync(join(dir, `${slug}.${type}.${type}`), target);
        if (type === "svg" && /FlowGrid E\d\d/.test(readFileSync(target, "utf8"))) {
          throw new Error(`${slug}: FlowGrid reports an error, see ${target}`);
        }
      }
    };
    // 1080 pixels is the width that Instagram shows.
    await Promise.all([render("svg"), render("png", "scale 1080 width")]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export async function build(recipes, out) {
  const write = (path, text) => writeFileSync(join(out, path), text);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, "frn"), { recursive: true });
  const published = recipes.filter((r) => r.status === "published");

  for (const recipe of recipes) {
    const { slug } = recipe;
    mkdirSync(join(out, slug));
    const frn = toFrn(recipe, SITE, LIBRARY_URL);
    write(`${slug}/recipe.puml`, frn);
    write(`${slug}/index.html`, recipePage(recipe, SITE, frn));
    write(`${slug}/substack.md`, toSubstack(recipe, SITE));
    if (recipe.photo)
      copyFileSync(join(ROOT, "photos", recipe.photo), join(out, slug, recipe.photo));
  }
  write("index.html", homePage(recipes, SITE));
  write("frn/index.html", frnPage(SITE));
  write(
    "recipes.json",
    `${JSON.stringify(
      recipes.map((r) => toIndexEntry(r, SITE)),
      null,
      2,
    )}\n`,
  );
  write("llms.txt", llmsTxt(published, SITE));
  write("sitemap.xml", sitemap(published, SITE));
  copyFileSync(join(ROOT, "src", "style.css"), join(out, "style.css"));
  if (recipes.length) await renderGrids(recipes, out);
}

if (import.meta.filename === process.argv[1]) {
  const recipes = readRecipes();
  await build(recipes, join(ROOT, "dist"));
  console.log(`Built ${recipes.length} recipes in dist/`);
}
