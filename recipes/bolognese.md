---
title: Spaghetti Bolognese
description: A slow-simmered meat sauce with soft vegetables, tossed with spaghetti.
status: draft
date: 2026-12-26
serves: 4
prepMinutes: 15
cookMinutes: 65
category: Main course
cuisine: Italian
keywords: [pasta, beef, family dinner]
tools: [large pan, large pot]
ingredients:
  - { id: oil, food: olive oil, amount: "1", unit: tbsp }
  - { id: onion, food: onion, amount: "1", note: diced }
  - { id: carrot, food: carrot, amount: "1", note: diced }
  - { id: celery, food: celery stalk, amount: "1", note: diced }
  - { id: garlic, food: garlic cloves, amount: "2", note: chopped }
  - { id: beef, food: minced beef, amount: "500", unit: g }
  - { id: paste, food: tomato paste, amount: "2", unit: tbsp }
  - { id: tomatoes, food: canned tomatoes, amount: "400", unit: g }
  - { id: stock, food: beef stock, amount: "150", unit: ml }
  - { id: pasta, food: spaghetti, amount: "400", unit: g }
  - { id: cheese, food: Parmesan, amount: "50", unit: g, note: grated }
steps:
  - id: soft
    action: soften
    uses: [oil, onion, carrot, celery]
    note: 8 min
    text: Heat the oil over medium heat. Cook the onion, carrot and celery until soft, about 8 minutes.
  - id: browned
    action: brown
    uses: [soft, garlic, beef]
    note: 8 min
    text: Add the garlic and beef. Break up the meat and cook until no pink is left, about 8 minutes.
  - id: sauce
    action: simmer
    uses: [browned, paste, tomatoes, stock]
    note: 45 min, low heat
    text: Stir in the tomato paste, tomatoes and stock. Simmer on low heat for 45 minutes, stirring now and then.
  - id: cooked
    action: boil in salted water
    uses: [pasta]
    note: until al dente
    text: Near the end, boil the spaghetti in salted water until al dente, then drain it.
  - id: tossed
    action: toss
    uses: [sauce, cooked]
    text: Toss the spaghetti in the sauce.
  - id: served
    action: top
    uses: [tossed, cheese]
    text: Top with the Parmesan and serve.
---

The vegetables melt into the sauce, so cut them small and do not rush the first step. The grid shows what
can happen at the same time: the pasta only has to meet the sauce at the end.
