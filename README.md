# Fortlite

Fortlite is a browser-native, single-player 3D battle royale prototype built with `TypeScript`, `Three.js`, and `Vite`. It runs entirely in Chrome or another modern desktop browser with all simulation, AI, rendering, combat, storm logic, loot, harvesting, and building executed locally on one machine.

## What Is Implemented

- Third-person movement with mouse-look, sprinting, jumping, and pointer-lock camera control
- A graybox battle royale island with compounds, cover, loot spawn points, and harvestable resource nodes
- AI bots with local pathfinding, looting, storm rotation, combat, harvesting, and simple defensive wall building
- Hitscan weapons with magazines, reserve ammo, reloads, eliminations, and death drops
- Loot pickups for weapons, ammo, and materials
- Harvesting for wood, stone, and metal
- Grid-snapped wall, floor, and ramp building with preview, material costs, and destructible structures
- Multi-phase shrinking storm with safe-zone visualization and damage outside the circle
- Full match flow from spawn to victory or defeat, plus restart UI
- Runtime HUD for health, weapons, ammo, materials, storm state, alive count, and contextual prompts

## Controls

- `WASD` move
- `Mouse` aim and rotate camera
- `Left Shift` sprint
- `Space` jump
- `Left Mouse` fire weapon or harvest when using the harvest tool
- `E` pick up nearby loot
- `Q` toggle build mode
- `1` harvest tool or wall in build mode
- `2` weapon slot 1 or floor in build mode
- `3` weapon slot 2 or ramp in build mode
- `Mouse Wheel` cycle equipment
- `R` reload or rotate the build preview
- `Right Mouse` exit build mode
- `Enter` restart after the match ends

## Run It

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the local Vite URL in Chrome.
4. Click the game view to capture the mouse and start playing.

For a production build:

```bash
npm run build
```

## Project Layout

- `src/main.ts` boots the browser app
- `src/game/game.ts` owns the playable Fortlite simulation
- `src/game/content.ts` holds weapon, storm, and gameplay constants
- `src/game/math.ts` contains deterministic random and math helpers
- `src/game/pathfinding.ts` implements the lightweight grid pathfinder used by bots
- `src/game/types.ts` defines shared gameplay data types
- `src/game/ui.ts` renders the HUD and end screen

## Notes

- The root of this repo is now the browser-native game.
- Legacy Unity folders may still exist in the workspace, but they are not used by the web build.
- The current prototype targets desktop browser play rather than mobile.

## Known Limitations

- Bots are intentionally simple and reliable, not highly tactical.
- Combat is hitscan-only and does not include healing, shields, or projectile weapons yet.
- The world is graybox-only and uses placeholder geometry/materials.
- There is no audio layer yet.
- Static structures are cover objects rather than fully walkable interiors.

## Next Steps

- Add shields, healing, and richer loot rarity
- Improve bot cover selection and late-circle aggression
- Add impact VFX, audio, and stronger hit feedback
- Expand the map with more landmarks and vertical routes
- Split heavy runtime systems into smaller modules as the prototype grows
