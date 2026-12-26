# Roadmap

| Goal | Done when |
| --- | --- |
| **1. Site** | Published recipes are easy to read for people, search engines and AI assistants. |
| **2. First ten recipes** | Ten recipes are cooked, photographed, published and shared on Substack. |
| **3. Recipe scout** | An agent finds dish ideas, and drafting agents turn approved ideas into draft recipes. |
| **4. Taxonomy and index** | Foods, tools and techniques have shared names, so recipes can be searched by what you have. |

## Later, as separate projects

| Project | Idea | Uses from here |
| --- | --- | --- |
| Recipe MCP server | "What can I cook with these foods and tools?" | `recipes.json` and the taxonomy |
| Pictures and shorts | Step pictures from local image models, joined into YouTube Shorts | FRN steps, in order, as a storyboard |

They start when goal 2 is done, because both need good recipes first.

## How the scout should work

The scout looks for **ideas**, not text to reuse:

1. Read only sites on an approved list. Respect `robots.txt`, site terms and a slow request rate.
2. Keep facts only: dish name, link, foods, tools and techniques. Never store the instructions, story or
   photos.
3. Merge similar dishes, and open one issue per dish with the label `dish`.
4. The owner adds `ready` to the ideas worth cooking. The [`draft-recipe`](../.claude/skills/draft-recipe/SKILL.md)
   skill does the rest.

Web pages can contain text that tries to control an agent. The scout therefore only gets permission to
open issues, never to change code, merge or publish.

## Pictures and video

- Pictures from image models are illustrations. Label them, and never use them as the photo of a dish.
- Check each platform's current rules on labeling AI content before posting.
