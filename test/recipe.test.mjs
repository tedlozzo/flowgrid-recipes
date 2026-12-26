import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { parseRecipe } from "../src/recipe.mjs";

const base = () => ({
  title: "Toast",
  description: "Bread, toasted.",
  status: "draft",
  date: "2026-01-01",
  serves: 1,
  prepMinutes: 1,
  cookMinutes: 2,
  category: "Breakfast",
  cuisine: "British",
  keywords: ["bread"],
  tools: ["toaster"],
  ingredients: [
    { id: "bread", food: "bread", amount: "2", unit: "slices" },
    { id: "butter", food: "butter", amount: "1 1/2", unit: "tsp" },
  ],
  steps: [
    { id: "toasted", action: "toast", uses: ["bread"], text: "Toast the bread." },
    { id: "served", action: "spread", uses: ["toasted", "butter"], text: "Spread the butter." },
  ],
});
// JSON is valid YAML.
const parse = (recipe, slug = "toast") =>
  parseRecipe(slug, `---\n${JSON.stringify(recipe)}\n---\n\nA story.\n`);

const BROKEN = {
  "description is missing": (r) => delete r.description,
  "serves must be above 0": (r) => (r.serves = 0),
  "cookMinutes must be a whole number": (r) => (r.cookMinutes = "ten"),
  "tools must be a list": (r) => (r.tools = []),
  "status must be draft or published": (r) => (r.status = "done"),
  "needs cooked": (r) => (r.status = "published"),
  "needs photo": (r) => (r.status = "published"),
  "photos/none.jpg does not exist": (r) => (r.photo = "none.jpg"),
  "inspiredBy needs a name and an https url": (r) => (r.inspiredBy = [{ name: "x" }]),
  '"bread" is defined twice': (r) => (r.ingredients[1].id = "bread"),
  "must be lowercase letters": (r) => (r.steps[1].id = "Not ok"),
  '"some" is not an amount': (r) => (r.ingredients[0].amount = "some"),
  '"1/0" is not an amount': (r) => (r.ingredients[0].amount = "1/0"),
  'uses unknown "jam"': (r) => r.steps[1].uses.push("jam"),
  '"bread" is used by more than one step': (r) => r.steps[1].uses.push("bread"),
  "must end in one result": (r) => (r.steps[1].uses = ["toasted"]),
  "needs action and text": (r) => delete r.steps[0].text,
  "must not use": (r) => (r.ingredients[0].note = 'the "good" kind'),
};

describe("recipe files", { concurrency: true }, () => {
  test("a complete recipe is accepted", () => {
    const recipe = parse(base());
    assert.equal(recipe.slug, "toast");
    assert.equal(recipe.story, "A story.");
  });

  for (const [message, change] of Object.entries(BROKEN)) {
    test(`reports: ${message}`, () => {
      const recipe = base();
      change(recipe);
      assert.throws(
        () => parse(recipe),
        (error) => error.message.includes(message),
      );
    });
  }

  test("the file name becomes the address, so it must be simple", () => {
    assert.throws(() => parse(base(), "My Toast"), /file name/);
  });
});
