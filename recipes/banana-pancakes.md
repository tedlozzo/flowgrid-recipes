---
title: Banana oat pancakes
description: Five ingredients, one blender and no flour.
status: draft
date: 2026-12-26
serves: 2
prepMinutes: 10
cookMinutes: 10
category: Breakfast
cuisine: American
keywords: [breakfast, vegetarian, quick]
tools: [blender, frying pan]
ingredients:
  - { id: bananas, food: ripe bananas, amount: "2" }
  - { id: eggs, food: eggs, amount: "2" }
  - { id: oats, food: rolled oats, amount: "100", unit: g }
  - { id: powder, food: baking powder, amount: "1", unit: tsp }
  - { id: butter, food: butter, amount: "1", unit: tbsp }
steps:
  - id: batter
    action: blend
    uses: [bananas, eggs, oats, powder]
    note: until smooth
    text: Blend the bananas, eggs, oats and baking powder until smooth.
  - id: rested
    action: rest
    uses: [batter]
    note: 5 min
    text: Rest the batter for 5 minutes, so the oats thicken it.
  - id: pancakes
    action: fry
    uses: [rested, butter]
    note: 2 min per side
    text: Melt the butter over medium heat. Fry small pancakes for about 2 minutes per side.
---

Use bananas with brown spots, because they are sweeter. Keep the pancakes small, so they are easy to flip.
