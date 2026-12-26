// Reads and checks recipe files.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export const ROOT = join(import.meta.dirname, "..");
const AMOUNT = /^(\d+(\.\d+)?|\d+\/[1-9]\d*|\d+ \d+\/[1-9]\d*)$/;

/** Returns every problem in a recipe, in words that help to fix it. */
export function problems(recipe) {
  const found = [];
  const need = (ok, message) => ok || found.push(message);
  for (const field of ["title", "description", "date", "category", "cuisine", "story"]) {
    need(recipe[field], `${field} is missing`);
  }
  for (const field of ["serves", "prepMinutes", "cookMinutes"]) {
    need(Number.isInteger(recipe[field]) && recipe[field] >= 0, `${field} must be a whole number`);
  }
  need(recipe.serves > 0, "serves must be above 0");
  for (const field of ["keywords", "tools", "ingredients", "steps"]) {
    need(Array.isArray(recipe[field]) && recipe[field].length > 0, `${field} must be a list`);
  }
  need(["draft", "published"].includes(recipe.status), "status must be draft or published");
  if (recipe.status === "published") {
    need(recipe.cooked, "a published recipe needs cooked: the date someone cooked it");
    need(recipe.photo, "a published recipe needs photo: a real photo of the dish");
  }
  if (recipe.photo) {
    need(existsSync(join(ROOT, "photos", recipe.photo)), `photos/${recipe.photo} does not exist`);
  }
  for (const source of recipe.inspiredBy ?? []) {
    need(source.name && /^https:\/\//.test(source.url), "inspiredBy needs a name and an https url");
  }

  const free = new Map();
  const define = (id) => {
    need(/^[a-z][a-z0-9_]*$/.test(id ?? ""), `id "${id}" must be lowercase letters, digits or _`);
    need(!free.has(id), `id "${id}" is defined twice`);
    free.set(id, true);
  };
  for (const item of recipe.ingredients ?? []) {
    define(item.id);
    need(item.food, `ingredient "${item.id}" has no food`);
    need(!item.amount || AMOUNT.test(item.amount), `"${item.amount}" is not an amount`);
  }
  for (const step of recipe.steps ?? []) {
    need(step.action && step.text, `step "${step.id}" needs action and text`);
    need(step.uses?.length, `step "${step.id}" uses nothing`);
    for (const id of step.uses ?? []) {
      need(free.has(id), `step "${step.id}" uses unknown "${id}"`);
      need(free.get(id) !== false, `"${id}" is used by more than one step`);
      if (free.has(id)) free.set(id, false);
    }
    define(step.id);
  }
  const left = [...free].filter(([, unused]) => unused).map(([id]) => id);
  need(left.length === 1, `the recipe must end in one result, but these are left: ${left}`);
  // These characters have a meaning in PlantUML or FRN.
  const drawn = [
    recipe.title,
    ...(recipe.prep ?? []),
    ...(recipe.ingredients ?? []).flatMap((i) => [i.unit, i.food, i.note]),
    ...(recipe.steps ?? []).flatMap((s) => [s.action, s.note]),
  ];
  for (const text of drawn.filter(Boolean)) {
    need(!/["<>{}$%!\\\n]/.test(text), `"${text}" must not use " < > { } $ % ! or a line break`);
  }
  return found;
}

export function parseRecipe(slug, source) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${slug}: the recipe data must be between --- lines`);
  const recipe = { ...parse(match[1]), slug, story: match[2].trim() };
  const found = problems(recipe);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) found.push("the file name must be like-this.md");
  if (found.length) throw new Error(`recipes/${slug}.md:\n- ${found.join("\n- ")}`);
  return recipe;
}

export function readRecipes(dir = join(ROOT, "recipes")) {
  return readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => parseRecipe(name.slice(0, -3), readFileSync(join(dir, name), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export const ingredientText = ({ amount, unit, food, note }) =>
  [amount, unit, food].filter(Boolean).join(" ") + (note ? `, ${note}` : "");
