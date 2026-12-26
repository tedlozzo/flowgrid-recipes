# FlowGrid Recipes

[![CI](https://github.com/tedlozzo/flowgrid-recipes/actions/workflows/ci.yml/badge.svg)](https://github.com/tedlozzo/flowgrid-recipes/actions/workflows/ci.yml)

Recipes you can read at a glance. Ingredients are on the left, steps are to the right, and a step uses
everything directly to its left.

**[Open the site](https://tedlozzo.github.io/flowgrid-recipes/)**

The grids use FlowGrid Recipe Notation (FRN) and are drawn by
[FlowGrid for PlantUML](https://github.com/tedlozzo/plantuml-flowgrid).

## How it works

Each recipe is one file in [`recipes/`](recipes). The build makes everything else from it:

| File | For |
| --- | --- |
| `index.html` | Readers and search engines. Published recipes include `schema.org/Recipe` data |
| `grid.svg` | The grid on the page |
| `grid.png` | Instagram and Substack: 1080 pixels wide, with the address and a QR code |
| `recipe.puml` | PlantUML users and AI assistants |
| `substack.md` | A post to paste into Substack, with a link to the full recipe |
| `recipes.json`, `llms.txt` | Search tools and AI assistants |

```sh
npm ci
npm run build     # writes dist/
npm run check     # lint and tests
```

You need Node.js 22, a JDK (17 or newer) and [Graphviz](https://graphviz.org).

## Contribute

Suggest a dish, cook a draft and report how it went, or improve the site. See
[CONTRIBUTING.md](CONTRIBUTING.md). Plans are in the [roadmap](docs/roadmap.md).

## License

Code is under the [Apache License 2.0](LICENSE). The license for recipe texts and photos is
[not decided yet](https://github.com/tedlozzo/flowgrid-recipes/labels/needs-decision). Until it is, ask
before you republish them.
