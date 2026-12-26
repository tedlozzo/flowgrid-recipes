// HTML pages. They work without JavaScript.
import { marked } from "marked";
import { pageUrl, toJsonLd } from "./formats.mjs";
import { ingredientText } from "./recipe.mjs";

const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const list = (tag, items) =>
  `<${tag}>\n${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("\n")}\n</${tag}>`;

function layout(site, { title, description, url, head = "", body }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${url}">
<link rel="stylesheet" href="${site.url}/style.css">
${head}</head>
<body>
<header><a href="${site.url}/">${escapeHtml(site.title)}</a> <a href="${site.url}/frn/">How to read a grid</a></header>
<main>
${body}
</main>
<footer>
<p>Recipes by ${escapeHtml(site.author)}. Grids drawn with <a href="https://github.com/tedlozzo/plantuml-flowgrid">FlowGrid</a>, inspired by Michael Chu's tables at <a href="https://www.cookingforengineers.com/">Cooking For Engineers</a>.</p>
</footer>
</body>
</html>
`;
}

export function recipePage(recipe, site, frn) {
  const url = pageUrl(site, recipe);
  const draft = recipe.status === "draft";
  // "<" is escaped so that no text can close the script element.
  const jsonLd = JSON.stringify(toJsonLd(recipe, site)).replaceAll("<", "\\u003c");
  const head = draft
    ? '<meta name="robots" content="noindex">\n'
    : `<meta property="og:image" content="${url}${recipe.photo}">
<script type="application/ld+json">${jsonLd}</script>\n`;
  const credits = (recipe.inspiredBy ?? []).map(
    (s) => `<a href="${escapeHtml(s.url)}">${escapeHtml(s.name)}</a>`,
  );
  const body = `<h1>${escapeHtml(recipe.title)}</h1>
<p>${escapeHtml(recipe.description)}</p>
${draft ? '<p class="draft">Draft: nobody has cooked this version yet. Amounts and times may change.</p>\n' : ""}${recipe.photo ? `<img src="${escapeHtml(recipe.photo)}" alt="${escapeHtml(recipe.title)}">\n` : ""}<p>Serves ${recipe.serves}. Preparation ${recipe.prepMinutes} min, cooking ${recipe.cookMinutes} min.</p>
<img class="grid" src="grid.svg" alt="${escapeHtml(recipe.title)} as a grid. The same ingredients and steps are written below.">
${marked.parse(recipe.story)}
<h2>Ingredients</h2>
${list("ul", recipe.ingredients.map(ingredientText))}
<h2>Tools</h2>
${list("ul", recipe.tools)}
<h2>Steps</h2>
${list("ol", [...(recipe.prep ?? []).map((text) => `${text}.`), ...recipe.steps.map((s) => s.text)])}
${credits.length ? `<p>Inspired by ${credits.join(", ")}.</p>\n` : ""}<h2>FRN source</h2>
<p><a href="recipe.puml">Download the file</a>, or paste this into any PlantUML editor. To cook for 6, change the servings line to <code>$serves(${recipe.serves}, $for=6)</code>.</p>
<pre><code>${escapeHtml(frn)}</code></pre>`;
  return layout(site, {
    title: `${recipe.title} | ${site.title}`,
    description: recipe.description,
    url,
    head,
    body,
  });
}

export function homePage(recipes, site) {
  const items = recipes.map(
    (r) =>
      `<li><a href="${pageUrl(site, r)}">${escapeHtml(r.title)}</a>${r.status === "draft" ? " (draft)" : ""}<br>${escapeHtml(r.description)}</li>`,
  );
  const body = `<h1>${escapeHtml(site.title)}</h1>
<p>${escapeHtml(site.description)}</p>
<ul class="recipes">
${items.join("\n")}
</ul>`;
  return layout(site, { ...site, url: `${site.url}/`, body });
}

export function frnPage(site) {
  const body = `<h1>How to read a grid</h1>
<p>Our recipes use <strong>FlowGrid Recipe Notation (FRN)</strong>. It shows a whole recipe as one table.</p>
<ol>
<li>Each row starts with one ingredient, on the left.</li>
<li>Each cell to the right is a step. It uses everything directly to its left.</li>
<li>Time runs left to right. Steps above each other, with no shared step yet, can happen at the same time.</li>
<li>Full-width rows at the top are servings and preparation, such as heating the oven.</li>
<li>Small text is a note, such as a time.</li>
</ol>
<p>Column width does not show time. The full syntax is in the <a href="https://github.com/tedlozzo/plantuml-flowgrid/blob/main/docs/notation.md">notation reference</a>.</p>`;
  return layout(site, {
    title: `How to read a grid | ${site.title}`,
    description: "How to read recipes in FlowGrid Recipe Notation (FRN).",
    url: `${site.url}/frn/`,
    body,
  });
}

export function llmsTxt(recipes, site) {
  const lines = recipes.map(
    (r) => `- [${r.title}](${pageUrl(site, r)}recipe.puml): ${r.description}`,
  );
  return `# ${site.title}

> ${site.description} Each recipe has a page with written steps and a file in FlowGrid Recipe Notation (FRN), a PlantUML-based text format.

In FRN, \`$ingredient(id, "label")\` is a row and \`$step(id, "action", "ids")\` uses earlier ids. Amounts in braces scale with the servings.

## Data

- [Recipe index](${site.url}/recipes.json): foods, techniques, tools and times of every recipe
- [FRN reference](https://raw.githubusercontent.com/tedlozzo/plantuml-flowgrid/main/docs/notation.md)

## Recipes

${lines.join("\n") || "None published yet."}
`;
}

export function sitemap(recipes, site) {
  const urls = [`${site.url}/`, `${site.url}/frn/`, ...recipes.map((r) => pageUrl(site, r))];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `<url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
}
