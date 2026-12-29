# Duke Nukem: Critical Mass — Tribute

![Concept art: A blond action hero unloads a chaingun at an alien brute on a shattered city avenue, a truck burning behind.](docs/concept-art.svg)

![duke-nukem-critical-mass Architecture](docs/architecture.svg)

<details>
<summary>Technical Architecture &amp; Audit Flowchart (Mermaid)</summary>

```mermaid
flowchart TB
    subgraph Entry["1. Entry & Interface (JavaScript/HTML)"]
        UI["sim.js, render.js"]
    end
    subgraph Core["2. Audited Code Modules"]
        Logic["create, start, toast, burst"]
    end
    subgraph Data["3. State, Assets & Integrations"]
        Store["Stripe"]
        Audit["[AUDIT] No CI/CD workflow (.github/workflows)"]
    end
    UI -->|"Invokes / Events"| Logic
    Logic -->|"Reads / Writes"| Store
    Logic -.->|"Audit Finding"| Audit
```

</details>

## Overview

Duke Nukem: Critical Mass is a third-person action game for Nintendo
DS — Duke Nukem fights through levels, gathering his "critical mass"
of allies and piloting the Humvee through vehicle sections. The
archive preserves the USA debug build DNCM 0.9.5219 (~116 MB, large
for a DS ROM) plus a Tech Demos folder of seven prototype ROMs —
DUKECM, 3D_SideScroll_Tech, Duke, Duke B, boss, and
Duke_nawia_0.199 — charting the game's development from engine
experiments to a late-stage debug build. This project is a fan
tribute that rebuilds the core run-and-gun loop as an original,
self-contained HTML5 top-down shooter.

The ROM payloads were not shipped with the documentation, so every
mechanic, enemy, and name below is invented around the evidence in
the docx files: the confirmed existence of the debug build, the
tech-demo inventory, and the documented third-person run-and-gun
design. Nothing here claims fidelity to the original's visuals or
level layouts.

## Features

- **Five-wave assault** — escalating enemy waves culminating in the
  BRUTE KING boss with radial bullet volleys and charge attacks.
- **Three weapons** — pistol (unlimited), shotgun (six-pellet
  spread, limited ammo), and chaingun (high rate of fire), cycled
  with Q.
- **Duke-style defense** — armor absorbs damage before health, with
  separate HP and armor bars in the HUD.
- **Melee kick** — K or Shift kicks damage enemies at short range,
  faithful to Duke's signature move.
- **Four enemy types** — troopers and drones (ranged, strafing
  fire), brutes (melee chargers), and the boss (radial volleys,
  directional charges).
- **Power-up drops** — medkits, armor, and ammo drop from kills at
  roughly a one-in-three rate.
- **Score and kill tracking** — points persist across the run and
  display on the win/lose screens.

## How to Play / Controls

- **WASD or arrow keys** — move Duke
- **Mouse** — aim (faint aim line shows your firing direction)
- **SPACE or left click** — fire the current weapon
- **Q** — cycle weapons (pistol → shotgun → chaingun)
- **K / Shift** — kick (short-range melee damage)
- **ENTER** — start or restart after win/lose

## Getting Started

Open `game/index.html` in a modern browser — no build step, no
dependencies, no network access. The simulation core is DOM-free so
it can be tested headlessly: `node game/tests/smoke.js` runs the
full 11-check suite including a complete winning run and a lethal
death path. For lint: `node --check` on each file under `game/js/`
and `game/tests/`.

## Game Content

Waves 1–2 field troopers and drones that keep their preferred
firing range and strafe while shooting. Wave 3 introduces brute
chargers that close distance for melee damage. Wave 5 spawns the
BRUTE KING — an eight-pointed bruiser that strafes at range,
charges periodically, and fires eight-direction bullet fans. Armor
and medkits drop throughout; the chaingun's 200-round belt empties
fast against the boss, so ammo management matters.

## Project Structure

```
game/
  index.html        — canvas shell, loads scripts in order
  js/data.js        — player, weapons, enemies, mission spec
  js/sim.js         — headless sim: combat, AI, waves, boss, powerups
  js/render.js      — sci-fi arena renderer + HUD
  js/game.js        — input handling, title/overlay screens
  tests/smoke.js    — 11-check headless suite
docs/               — build plan, known issues, playtest notes
wiki/               — design documentation pages
```

## Roadmap / Known Issues

Known gaps: the original is 3D third-person on the DS with Humvee
vehicle sections — this tribute is 2D top-down and omits vehicles.
The tech demos' chronological ordering is unknown; their exact
purposes are inferred from filenames. Future work could add a
Humvee mode, the "critical mass" ally-recruit mechanic the title
implies, debug-build cheat codes, and touchscreen-style dual-stick
controls.

## Background

Critical Mass was among the last licensed Duke Nukem games — 3D
Realms' mascot in a handheld port era when DS action titles
balanced portable controls against console-style run-and-gun
design. The preserved debug build and tech demos are a rare look
at a commercial DS project's pre-release state, and this tribute
honors that artifact by recreating its documented gameplay loop
rather than any copied content.

## Credits

Fan tribute created by the game-factory pipeline. Duke Nukem,
Critical Mass, and all related marks remain the property of their
respective owners. No original assets are distributed.

## Disclaimer

This is an unofficial fan-made tribute for preservation and
educational purposes. It is not affiliated with 3D Realms or its
licensees. All trademarks belong to their owners.

## License

MIT License — see LICENSE.
