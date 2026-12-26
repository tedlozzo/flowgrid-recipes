# Publishing

## Publish a recipe

1. Cook the draft. Correct amounts, times and steps.
2. Add your photo to `photos/`, at least 1200 pixels wide.
3. Set `photo`, `cooked: YYYY-MM-DD` and `status: published`.
4. Merge. The site updates by itself.
5. Test the page with Google's [Rich Results Test](https://search.google.com/test/rich-results).

## Share it

The full recipe lives on the site. Other channels link to it.

| Channel | What to post |
| --- | --- |
| Substack | Paste `substack.md` from the recipe's build folder, and add `grid.png` and your photo. We found no official publishing API, so this step is manual |
| Instagram | Your photo first, `grid.png` second. Scan the QR code in the post preview before you publish |

## The address

QR codes contain the site address from `site.json`. **Choose the final domain before sharing images
widely**, because a shared image cannot be changed. To move to an own domain, set it in the repository's
Pages settings and in `site.json`. GitHub then redirects the old address.

A `robots.txt` only works at the root of a domain, so it can be added after that move.
