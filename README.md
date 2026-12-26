# FlowGrid Recipes

[![CI](https://github.com/tedlozzo/flowgrid-recipes/actions/workflows/ci.yml/badge.svg)](https://github.com/tedlozzo/flowgrid-recipes/actions/workflows/ci.yml)

Recipes you can read at a glance. Ingredients are on the left, steps are to the right, and a step uses
everything directly to its left.

**[Open the recipe site](https://tedlozzo.github.io/flowgrid-recipes/)**

![Spaghetti Bolognese as a grid](https://tedlozzo.github.io/flowgrid-recipes/bolognese/grid.svg)

## Recipes

| Recipe | Source |
| --- | --- |
| [Baked feta pasta](https://tedlozzo.github.io/flowgrid-recipes/baked-feta-pasta/) (draft) | [File](recipes/baked-feta-pasta.md) |
| [Banana oat pancakes](https://tedlozzo.github.io/flowgrid-recipes/banana-pancakes/) (draft) | [File](recipes/banana-pancakes.md) |
| [Spaghetti Bolognese](https://tedlozzo.github.io/flowgrid-recipes/bolognese/) (draft) | [File](recipes/bolognese.md) |

A draft has not been cooked yet. [Try one and tell us](https://github.com/tedlozzo/flowgrid-recipes/issues/new?template=cooked.yml).

## The library

The grids are drawn by **[FlowGrid for PlantUML](https://github.com/tedlozzo/plantuml-flowgrid)**. Use it to
draw your own recipes, or any process that turns many inputs into one result:

- [How to use it](https://github.com/tedlozzo/plantuml-flowgrid#use-it)
- [Notation reference](https://github.com/tedlozzo/plantuml-flowgrid/blob/main/docs/notation.md)

## Build the site

Each recipe is one file in [`recipes/`](recipes). The build makes its page, grid images, FRN source and
search data.

```sh
npm ci
npm run build     # writes dist/
npm run check     # lint and tests
```

You need Node.js 22, a JDK (17 or newer) and [Graphviz](https://graphviz.org).

## Contribute

Suggest a dish, cook a draft or add a recipe. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code is under the [Apache License 2.0](LICENSE). The license for recipe texts and photos is
[not decided yet](https://github.com/tedlozzo/flowgrid-recipes/issues/3). Until it is, ask before you
republish them.
