[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/wlthqwmb-ctrl/flight-game-entry/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/wlthqwmb-ctrl/flight-game-entry/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

# Sunset Ridge Flight — Ring Run

A complete, original flight game in a single self-contained `index.html`.
No engine, no CDN, no external resources, no network requests — open it in a
desktop browser and it runs offline.

## How to play

Pilot your plane through 12 golden checkpoint rings in order before time and
fuel run out. Passing through a ring adds time and fuel; hitting the center
scores bonus points. Avoid the red-and-white obstacle towers and the terrain.
A gentle touchdown on the runway earns a landing bonus.

- **W/S or ↑/↓** — pitch
- **A/D or ←/→** — roll / turn
- **Shift/Ctrl or +/−** — throttle
- **P** — pause · **R** — restart · **M** — mute

The game starts in an autopilot demo flight; any key press takes control.

## Flight model

Hand-written 3D perspective projection on Canvas, with per-substep physics
integration: lift from an angle-of-attack curve with a post-stall lift drop,
gravity, induced and parasitic drag, thrust, sideslip damping, coordinated
banked turns, and air density decaying with altitude. Stall brings a warning,
buffeting, and nose drop.

## HUD

Score and ring count, time and fuel bars, compass tape, speed and altitude
tapes, throttle bar, attitude indicator, flight-path marker, next-ring
direction/distance indicator, stall warning, and an on-screen controls card.
Crash, timeout, and course completion each have an end screen with restart.

## Automation interface

`window.__game` (alias `window.game`) exposes `start()`, `restart()`,
`pause()`, `resume()`, `setInput({pitch, roll, throttle})`,
`pressKey(code, down)`, and `getState()` (score, rings, speed, altitude,
throttle, fuel, time remaining, stall, heading, attitude, position,
next-ring distance, end reason). State is also mirrored to
`document.body.dataset.state`.
