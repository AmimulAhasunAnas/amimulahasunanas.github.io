# Blacklist Dusk Racing

A 3D arcade street-racing game in the browser. Race the Ember Coast descent at dusk, climb a 15-racer Blacklist, win their cars, and build your ride in the garage with performance and visual modifications.

All names, cars, racers and places are original/fictional.

## Play
Open `index.html` from any static host (GitHub Pages, itch.io zip, or a local server). No build step, no server code. Three.js is vendored in `js/three.min.js`, so the game works fully offline inside a zip.

## Features
- **Blacklist mode** — 15 racers ranked #15 → #1, each with a signature car, bounty and trash talk. Beat them in order, win their car.
- **Modes** — Free Drive, Time Trial (full route), Sprint (half route), Road Race vs 5 AI rivals.
- **Garage** — 12 buyable cars (starter hatch → V12 supercar) + 15 Blacklist prize cars.
- **Performance mods** (5 tiers each): Engine, Transmission, Suspension, Tires, Brakes, Turbo/Supercharger, Nitrous.
- **Visual mods**: Body Kits, Spoilers, Rims, Hoods, Roof Scoops, Paint (16 colors × gloss/metallic/matte/pearl), Vinyls, Window Tint, Underglow. Your choices show on the car in-race.
- **The road** — point-to-point dusk descent through 6 sectors (Ember Lake, Cinder Pines, Vesper Village, Ashfall Tunnel, Widow Pass, Ember Coast), guardrails, traffic, minimap, drift-to-charge nitro.
- Progress, cash and garage save in `localStorage`. Quality setting for phones.

## Controls
| Action | Keys |
|---|---|
| Accelerate / brake-reverse | W S or ↑ ↓ |
| Steer | A D or ← → |
| Handbrake (drift = nitro charge) | Space |
| Nitro | Shift |
| Camera | C |
| Recover to road | R |
| Menu | Esc |

Touch pedals and steering buttons appear on mobile.

## Earn from it (free portals)
The build uses only original names/art, so it is safe to submit commercially. Ready-made zips are in `dist/` and exact listing fields are in `SUBMIT.md`:
- **itch.io** — free, donation/paid download, you set the revenue share (10% default).
- **CrazyGames** — free submission, ad revenue share after Full Launch, payout from €100.
- **GameMonetize** — 45% ad revenue share, payout from $30.
- **GameDistribution** — 33% of net revenue across their publisher network, payout from €100.

Each portal needs your own developer account + payout details (PayPal/bank) — see `SUBMIT.md` for the exact steps and fields. Portals require their own ad SDK inside the build for monetization; add it per portal after acceptance (do not stack multiple SDKs in one build).

## Zip for itch.io
Upload `dist/blacklist-dusk-racing-itch.zip` (contains `index.html` at the root), set "Kind of project" to HTML, tick "This file will be played in the browser", viewport 1280×720, fullscreen button on.

## Tech
Vanilla JS + Three.js (MIT, vendored). Instanced scenery, fog, capped pixel ratio — runs on mid-range phones. MIT license for this game's code.
