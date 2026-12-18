# TIDELIGHT

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
![rank](https://make.fun/badge/best-card-game-20261218-0000/womric/tidelight-card-game/rank.svg)
![reward](https://make.fun/badge/best-card-game-20261218-0000/womric/tidelight-card-game/reward.svg)

Entry for the [make.fun "Make the best card game" bounty](https://make.fun/bounty/best-card-game-20261218-0000).

An original single-player card game for the desktop browser. Five stops stand
between you, the Lantern Keeper, and the Drowned King — and what your cards are
worth depends on the tide.

## How to play

Open `game/index.html` in a desktop browser. It runs fully offline from its own
files — no network requests, no dependencies. English by default; the button at
the top right switches to Chinese.

- Pick a route stop by stop: battles, elites, rest, relics, and the boss.
- In battle, summon sea creatures onto three lanes (flank / center / flank) and
  cast spells with your energy. Click a card, then a lane or target; click a
  ready minion, then an enemy. Keys **1-8** play cards, **Enter** ends the
  turn, **T** cycles the attacker, **Esc** cancels.
- **The tide** alternates every turn: on Flood your center minion hits for +1
  and spells deal +1; on Ebb your flank minions gain 2 shield.
- **Chaining:** each card played in a turn adds x0.5 to your Glory multiplier.
- Win a battle to draft a new card (or skip to heal), keep your HP between
  stops, and bring the Drowned King down before your lantern goes dark.

## Layout

- `game/` — the game: `index.html`, `style.css`, `js/` modules (data, art,
  audio, engine, i18n, ui) and `assets/` illustrations. Plain static files.
- `screenshots/` — real renders: title screen (the cover), a mid-run battle,
  the card draft, and the victory screen.
- `main.ts` — Node 22 entry point (standard library only). Copies `game/` and
  `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR` outside the grader) and
  writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-game.ts` — the make.fun kit library, copied unchanged.

## Run the entry locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/game/`, `out/screenshots/` and `out/dossier.json`. Running it
twice produces identical bytes.

## License

MIT — see `LICENSE`.
