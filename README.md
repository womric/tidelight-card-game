# PEKING CLASH

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
![rank](https://make.fun/badge/best-card-game-20261218-0000/womric/tidelight-card-game/rank.svg)
![reward](https://make.fun/badge/best-card-game-20261218-0000/womric/tidelight-card-game/reward.svg)

Entry for the [make.fun "Make the best card game" bounty](https://make.fun/bounty/best-card-game-20261218-0000).

An original single-player card game for the desktop browser, staged as a
Peking-opera duel. Five acts stand between you, the Huadan, and the Old Sheng —
and what your cards are worth depends on the drum beat.

## How to play

Open `game/index.html` in a desktop browser. It runs fully offline from its own
files — no network requests, no dependencies. English by default; the button at
the top right switches to Chinese.

- Pick a route stop by stop: battles, elites, rest, relics, and the boss.
- In battle, summon opera performers onto three lanes (flank / center / flank) and
  cast spells with your energy. Click a card, then a lane or target; click a
  ready minion, then an enemy. Keys **1-8** play cards, **Enter** ends the
  turn, **T** cycles the attacker, **Esc** cancels.
- **The beat** alternates every turn: on Fast Beat your center performer hits
  for +1 and spells deal +1; on Slow Beat your flank performers gain 2 shield.
- **Combo:** each card played in a turn adds x0.5 to your Applause multiplier.
- Win a battle to draft a new card (or skip to heal), keep your HP between
  stops, and bring the Old Sheng down before the house lights fade.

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
