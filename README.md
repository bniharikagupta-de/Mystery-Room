# MYSTERY ROOM – THE HIDDEN CLUE
Browser mystery/investigation game built with **Three.js** + **Vite** (WebGL).

## Install & run (Windows)
1. Install Node.js LTS from https://nodejs.org
2. In this folder run `npm install`, then `npm run dev`
3. Open http://localhost:5173 in Chrome or Edge.
Three.js is installed locally by npm; nothing loads from external links at runtime.

## Controls
WASD move · Shift sprint · Space jump · Mouse look · E interact · V camera (3rd/1st/cinematic) · I inventory · J journal · Esc pause

## Current status (honest)
- Implemented: welcome screen, Chapter 1 grand hall (stairs, collision, lighting), 3 camera modes, inventory, journal, safe puzzle, locked door, synthesised audio, pause/volume.
- NOT built: Chapters 2–4, photoreal textures, a 3D character matching the reference (a simple stylised placeholder is used).
- Written in a sandbox with no network or browser, so it is UNTESTED in a browser. Expect small fixes.
- Reference images are in `assets/reference/`.

## Structure
`src/world.js` environment · `player.js` movement/cameras · `game.js` puzzles/inventory/journal · `audio.js` sound · `main.js` loop/UI

## Git history
One commit per milestone (welcome screen, environment, movement, audio, puzzles/inventory, cameras/UI, docs). See `git log --oneline`.
