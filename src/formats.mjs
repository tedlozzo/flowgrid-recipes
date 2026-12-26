// Turns one recipe into FRN, structured data, and text for Substack.
import { ingredientText } from "./recipe.mjs";

const minutes = (n) => `PT${n}M`;
const quote = (text) => `"${text}"`;
const note = (item) => (item.note ? `, $note=${quote(item.note)}` : "");

export const pageUrl = (site, recipe) => `${site.url}/${recipe.slug}/`;

/** FRN source. `library` is the path or URL to include, `extra` goes above the title. */
export function toFrn(recipe, site, library, extra = "") {
  const url = pageUrl(site, recipe);
  const ingredient = (item) => {
    const amount = item.amount ? `{${item.amount}} ` : "";
    const label = amount + [item.unit, item.food].filter(Boolean).join(" ");
    return `$ingredient(${item.id}, ${quote(label)}${note(item)})`;
  };
  const step = (item) =>
    `$step(${item.id}, ${quote(item.action)}, ${quote(item.uses.join(", "))}${note(item)})`;
  return [
    "@startuml",
    `!include ${library}`,
    ...(extra ? [extra] : []),
    `title ${recipe.title}`,
    "",
    `$serves(${recipe.serves})`,
    ...(recipe.prep ?? []).map((text) => `$prep(${quote(text)})`),
    "",
    ...recipe.ingredients.map(ingredient),
    "",
    ...recipe.steps.map(step),
    "",
    `$source(${quote(url.replace(/^https:\/\/|\/$/g, ""))}, $qr=${quote(url)})`,
    "$flowgrid()",
    "@enduml",
    "",
  ].join("\n");
}

/** schema.org Recipe. Google's rules: developers.google.com/search/docs/appearance/structured-data/recipe */
export function toJsonLd(recipe, site) {
  const url = pageUrl(site, recipe);
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.description,
    url,
    ...(recipe.photo && { image: [`${url}${recipe.photo}`] }),
    author: { "@type": "Person", name: site.author },
    datePublished: recipe.date,
    prepTime: minutes(recipe.prepMinutes),
    cookTime: minutes(recipe.cookMinutes),
    totalTime: minutes(recipe.prepMinutes + recipe.cookMinutes),
    recipeYield: `${recipe.serves} servings`,
    recipeCategory: recipe.category,
    recipeCuisine: recipe.cuisine,
    keywords: recipe.keywords.join(", "),
    recipeIngredient: recipe.ingredients.map(ingredientText),
    recipeInstructions: [...(recipe.prep ?? []), ...recipe.steps.map((s) => s.text)].map(
      (text) => ({ "@type": "HowToStep", text }),
    ),
    tool: recipe.tools,
  };
}

/** One entry of recipes.json, the index for search tools and assistants. */
export function toIndexEntry(recipe, site) {
  const url = pageUrl(site, recipe);
  return {
    title: recipe.title,
    description: recipe.description,
    status: recipe.status,
    url,
    frn: `${url}recipe.puml`,
    serves: recipe.serves,
    totalMinutes: recipe.prepMinutes + recipe.cookMinutes,
    category: recipe.category,
    cuisine: recipe.cuisine,
    keywords: recipe.keywords,
    foods: recipe.ingredients.map((i) => i.food),
    techniques: recipe.steps.map((s) => s.action),
    tools: recipe.tools,
  };
}

/** A post to paste into Substack. The full recipe stays on the site. */
export function toSubstack(recipe, site) {
  return `# ${recipe.title}

${recipe.description}

${recipe.story}

[Add the image grid.png from this folder here]

Get the full recipe, with written steps: ${pageUrl(site, recipe)}
`;
}
