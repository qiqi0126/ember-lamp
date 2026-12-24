# AGENTS.md — 雾港残灯 · Ember Lamp

> 面向 AI 编程代理的仓库说明与约束。English first, with a Chinese summary at the end.

## Project

Original 1v4 asymmetric single-player game (4 survivors + 1 hunter, local AI fills remaining seats) set in a 64 m × 64 m procedural harbor. Vanilla ES modules + Three.js 0.180.0 + Web Audio + Canvas 2D; Vite 7 / esbuild build; Playwright + local Microsoft Edge for browser tests.

- In-game UI language: **Simplified Chinese**. All repository docs must stay **bilingual (Chinese + English)**.
- Created with **Transagent** AI assistance; do not claim purely manual production.

## Layout

- `src/` — game source (23 modules): pure simulation in `game.js`, `ai.js`, `map.js`, `data.js`; visuals in `actor-*.js`, `harbor*.js`, `world.js`, `effects.js`, `weather.js`; audio in `sound.js`; UI in `main.js`, `menus.js`, `hud.js`, `icons.js`, `style.css`.
- `public/` — fonts subset, art, mark, Three.js / OFL license files. `art/` — Python art/font scripts.
- `tests/` — Node unit tests, simulation, Playwright browser/victory regressions.
- Build outputs committed: `dist/` (Vite server edition) and `雾港残灯.html` (single-file offline edition).

## Commands

```bash
npm ci
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5186   # dev
node export.mjs && node node_modules/vite/bin/vite.js build      # build both outputs
node --test tests/game.test.mjs                                  # 9 rule tests
node tests/simulate.mjs 500                                      # batch simulation
node tests/browser.mjs offline                                   # offline browser regression
node tests/victories.mjs                                         # 5-seat victory regression
```

## Rules

- Never hand-edit `dist/` or `雾港残灯.html`; regenerate via `export.mjs` / Vite.
- Keep the pure simulation modules (`src/game.js`, `ai.js`, `map.js`, `data.js`) free of DOM/Three.js imports so Node tests stay runnable.
- Keep the game fully local: no network requests, no accounts, no analytics, no third-party audio/art assets without a compatible license and updated notices.
- Preserve license texts (`public/THREE-LICENSE.txt`, `public/type/*-LICENSE.txt`, single-file `<template id="licenses">`).
- If rules, values, roles, items, or map/collision change, update `tests/game.test.mjs` and rerun `simulate.mjs`.
- Do not commit `node_modules/`, `.tools/`, `qa-output/`, logs, or private artwork/backups.
- Keep Chinese and English docs in sync; update `CHANGELOG.md` for user-visible changes.

## 中文摘要

- 本仓库为原创 1v4 单人对抗游戏《雾港残灯》，界面为简体中文，所有文档须中英双语。
- 纯模拟层保持无 Three.js / DOM 依赖，规则改动必须补单测并重跑 500 局模拟。
- `dist/` 与 `雾港残灯.html` 只能由 `node export.mjs` / Vite 构建生成，禁止手改压缩产物。
- 保持纯本地、无联网、无遥测；不得引入无授权第三方素材；保留全部许可证文件。
- 不提交 `node_modules/`、`.tools/`、`qa-output/`、日志或备份。