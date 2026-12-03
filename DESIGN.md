# Faunway — design notes

Short reference for anyone adding pages, languages, or features. Keep new work consistent with it.

## Idea

Faunway = fauna + way. The site is built around the **way to the right care**: a map, a route, a
destination. The memorable element is the hero: a working app preview where switching between
pets (a dog, a parrot, a gecko, a horse) re-routes the map and changes the results. Everything
around it stays quiet.

## Color

| Name   | Hex       | Use |
|--------|-----------|-----|
| Ink    | `#10221D` | Text, primary buttons |
| Pine   | `#11604F` | Brand color, links, logo |
| Forest | `#0B3B32` | Dark sections (For Businesses) |
| Mist   | `#EEF3EF` | Alternate section background, map paper |
| Sun    | `#F4B740` | Waypoint: the logo dot, the top match pin. Never for large areas |
| White  | `#FFFFFF` | Page background |

Habitat tints for species and map details: Sky `#E2EDF5`, Reef `#D9EEE8`, Meadow `#E7F0DC`,
Dune `#F3EADB`.

Avoid: paw prints, cartoon animals, bright saturated colors, a dog or cat as the only image.

## Type

One family: **Instrument Sans** (variable: width 75–100, weight 400–700).

- Display: weight 600, width 84, tracking −0.035em, very large.
- Body: weight 400, width 100, 17px, line-height 1.6, lines under ~70 characters.
- Sentence case everywhere. No all-caps labels.

## Layout

- Left-aligned, generous whitespace, max content width 1200px.
- Radius follows hierarchy: phone 44px, panels 28px, cards 18px, buttons 12px, chips fully round.
- Only the phone mockup has a real shadow. Cards use a hairline border.
- Numbers appear only where content is a sequence (How it works) or a legend (map pins ↔ results).

## Motion

One page-load moment (the phone rises, pins drop). Everything else moves only in response to
the visitor (switching pets, filtering services). `prefers-reduced-motion` turns motion off.

## Content rules

- American English. Confident, plain, professional.
- No invented reviews, statistics, user counts, partner logos, or achievements.
- Planned features (booking, payments, delivery, rental, transport, AI assistant) are always
  labeled **Planned** and never shown as available.
- App screens on the site are labeled as previews.
