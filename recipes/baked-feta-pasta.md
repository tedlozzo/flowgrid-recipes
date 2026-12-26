---
title: Baked feta pasta
description: Tomatoes and a whole block of feta roast in one dish and become the pasta sauce.
status: draft
date: 2026-12-26
serves: 3
prepMinutes: 10
cookMinutes: 30
category: Main course
cuisine: Mediterranean
keywords: [pasta, vegetarian, one dish, popular on Instagram]
tools: [oven, baking dish, large pot]
prep: ["Heat oven to 200°C (400°F)"]
ingredients:
  - { id: tomatoes, food: cherry tomatoes, amount: "400", unit: g }
  - { id: garlic, food: garlic cloves, amount: "2", note: whole }
  - { id: oil, food: olive oil, amount: "3", unit: tbsp }
  - { id: feta, food: feta, amount: "200", unit: g, note: "one block, in the middle" }
  - { id: pasta, food: short pasta, amount: "300", unit: g }
  - { id: basil, food: a handful of basil }
steps:
  - id: baked
    action: bake in one dish
    uses: [tomatoes, garlic, oil, feta]
    note: 30 min
    text: Mix the tomatoes, garlic and oil in a baking dish. Set the feta in the middle and bake for 30 minutes.
  - id: sauce
    action: mash
    uses: [baked]
    text: Mash the feta, garlic and tomatoes into a sauce.
  - id: cooked
    action: boil in salted water
    uses: [pasta]
    note: until al dente
    text: While the dish bakes, boil the pasta in salted water until al dente, then drain it.
  - id: served
    action: stir
    uses: [sauce, cooked, basil]
    text: Stir the pasta and basil into the sauce.
---

The oven does nearly all the work. Taste before you add salt, because feta is already salty.
