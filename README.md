# Sunset Ridge Flight — Ring Run

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/wlthqwmb-ctrl/flight-game-entry/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/wlthqwmb-ctrl/flight-game-entry/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

A complete single-file flight game. Open `index.html` in a desktop browser —
no build step, no network, no external assets. Everything (3D projection,
terrain, plane, HUD, sound) is hand-written Canvas and WebAudio in one file.

## How to play

Fly through the 12 golden rings in order before time and fuel run out.
Each ring refunds time and fuel; center hits score more. Avoid the
red-and-white towers and the terrain — or land gently for a bonus.

- **W/S or ↑/↓** — pitch
- **A/D or ←/→** — bank (turns are coordinated from bank angle)
- **Shift / Ctrl** — throttle up / down
- **P** pause · **R** restart · **M** mute

The game starts in autopilot demo; press any key to take control.

## Flight model

Real physics integrated at 120 Hz substeps: lift from an angle-of-attack
curve with a stall break past ~15°, gravity, parasitic + induced drag,
prop thrust, air density falling with altitude, and banked coordinated
turns. Pull too hard at low speed and the wing stalls — nose drops,
drag spikes; recover by lowering the nose and adding power.

## Bot interface

`window.__game` (alias `window.game`) exposes `start()`, `restart()`,
`pause()`, `resume()`, `setInput({pitch, roll, throttle})`,
`pressKey(code, down)` and `getState()` (score, rings, speed, altitude,
throttle, fuel, time left, stall, heading, position, next-ring distance,
end reason). State is also mirrored to `document.body.dataset.state`.
