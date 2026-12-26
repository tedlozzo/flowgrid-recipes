# Contributing

- **Suggest a dish:** open an issue with a link to what inspired you.
- **Cook a draft:** follow it, then report what you changed and how it turned out. A photo helps.
- **Add or fix a recipe or code:** open a pull request that says `Closes #N`.

## Recipe rules

1. Write in your own words. Never copy instructions, stories or photos from another source.
2. Credit what inspired the recipe in `inspiredBy`, with a name and link.
3. Give metric amounts, and oven temperatures in °C and °F.
4. A recipe stays `status: draft` until someone has cooked it. A published recipe needs `cooked` (the
   date) and `photo` (a real photo of that dish, in `photos/`).
5. Do not use AI-generated pictures as photos of the dish.

To publish a cooked draft, correct it, add the photo, and set `photo`, `cooked: YYYY-MM-DD` and
`status: published`. The site updates after the merge.

Copy an existing file in [`recipes/`](recipes) to start. `npm test` explains anything that is missing.

## Review

CI must pass. [@tedlozzo](https://github.com/tedlozzo) reviews every contribution. The owner's own pull
requests merge when CI is green. The coding rules in [AGENTS.md](AGENTS.md) apply to people and agents.
