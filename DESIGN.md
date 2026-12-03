# Faunway — design notes

Short reference for anyone adding pages, languages, or features. Keep new work consistent with it.
The design comes from the ChatGPT version Ilia chose in December 2026; the previous design is kept
in git under the tag `claude-v1`.

## Idea

A lively, photo-led site. The first screen is dark forest green with real animal photography (a
macaw and a chameleon) and an interactive phone: choosing a pet changes the map pins and results.
Every species gets its own photo card. Details open in dialogs instead of separate pages.

## Color

| Name        | Hex       | Use |
|-------------|-----------|-----|
| Forest      | `#102B24` | Header, hero, 404, share image |
| Deep pine   | `#15382D` | Vision section |
| Button pine | `#214A38` | Dark buttons on light backgrounds |
| Lime        | `#C5EAAA` | Main buttons on dark, logo on dark, "One app." (`#C1E5A5`) |
| Ink         | `#172E26` | Body text |
| Paper       | `#FAFBF7` | Page background |

Section tints: `#EDF2E9` (services), `#E2ECDC` (personalized discovery), `#E9F1E2` (early access).
Small labels: `#4A6B50` (passes contrast on every tint).

## Type

One family: **Inter** (Google Fonts, variable weight 400–800).

- Hero headline: weight 650, tracking −0.06em, line-height 0.94.
- Section headlines: weight 600, tracking −0.048em.
- Body: 15–16px, line-height ~1.5.
- Small labels above headlines are uppercase, 11px, tracked out.

## Photos

`assets/img/*.webp`: one per species (378×506), the hero (wide), and a provider photo. They came
with the ChatGPT version. Before launch, confirm where they come from and that Faunway may use them.

## Content rules

- American English. Confident, plain, professional.
- No invented reviews, statistics, user counts, partner logos, or achievements.
- Planned features (booking, payments, delivery, rental, transport, AI assistant) are described as
  future plans, never as available.
- App screens and matches on the site are labeled as previews or examples.
