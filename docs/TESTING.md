# 测试文档 · Testing

> 本文件记录测试矩阵、运行方式、最新复测结果与已知边界。中英双语。
>
> This document records the test matrix, how to run each suite, fresh results, and known limits. Bilingual.

---

## 简体中文

### 1. 测试环境

- 系统：Windows 11（本机桌面会话）
- Node.js：v22.23.2
- npm：10.9.8
- 浏览器：本机 Microsoft Edge（Playwright `channel: 'msedge'`）
- 显示器：1920×1080 桌面会话；单文件通过 `file://` 离线打开并禁用网络请求

### 2. 测试矩阵与最新结果

| 测试 | 命令 | 覆盖内容 | 最新结果 |
| --- | --- | --- | --- |
| 规则单元测试 | `node --test tests/game.test.mjs` | 地形可达、修灯与闸门、末人潮井、攻击与缚魂、治疗自救、道具柜子、翻越木障、涨潮与计时、货箱旁碰撞回归、五席人机整局 | **9 / 9 通过**，耗时约 1.26 s |
| 批量模拟 | `node tests/simulate.mjs 500` | 固定种子与不同积分组合；20 Hz 推演检查自由/倒地角色中心碰撞半径、自由状态连续闲置 > 6 秒、结局人数与超时 | **0 异常 / 0 越界 / 0 未完成**；0～4 人逃出分布 `[53, 94, 229, 121, 3]`（共 500 局，约 33.5 s） |
| 离线浏览器回归 | `node tests/browser.mjs offline` | 断网 Edge 打开实际单文件：页面加载、五人配装、双阵营开局与技能、地图、暂停与退出；记录控制台异常与帧采样 | **errors 0**；帧采样 `{ frames: 363, fps: 140, largest: 12.6 }`；截图写入 `qa-output/` |
| 五席通关回归 | `node tests/victories.mjs` | 纯模拟搜索 5 条可赢输入序列，再在断网 Edge 单文件中固定种子重放真实键盘与转向事件，检查胜利、正积分、撤离人数与脚本异常 | **5 / 5 通过**；结果 `3/5/1/8/4` 号种子分别以 3/3/4/3/1 人撤离，积分 +21/+21/+21/+21/+23 |
| 服务版浏览器回归 | `node tests/browser.mjs`、`node tests/rounds.mjs` | 通过本地服务 `http://127.0.0.1:53187/` 打开服务版；验证页面、五人配装、技能、地图、暂停退出、加速动画时钟下的快速结算、再战与刷新后战绩 | 脚本随仓库提供；运行前需先启动 `launch.mjs`（或 `开始游戏.cmd`） |
| 构建验证 | `node export.mjs`、`node node_modules/vite/bin/vite.js build` | 单文件导出与服务版 Vite 构建 | 产物已随仓库提供：`雾港残灯.html`（2,279,963 字节）与 `dist/` |

> 说明：`tests/simulate.mjs` 500 局抽样统计不代表真人胜率，也不保证帧率或无穿模；它用于确定性回归碰撞、闲置与结局逻辑。实际游戏逻辑为 60 Hz。
>
> `tests/victories.mjs` 是有选择的获胜路径回归，不能用来估算胜率；脚本不通过浏览器脚本直接设置对局结果。
>
> 浏览器测试使用脚本输入与加速动画时钟，不等同于逐条手工通关，也不等同于真人键鼠手感测试。

### 3. 各测试文件职责

| 文件 | 类型 | 说明 |
| --- | --- | --- |
| `tests/game.test.mjs` | Node.js `node:test` | 纯模拟规则单测，不依赖浏览器与 Three.js |
| `tests/simulate.mjs` | Node.js 脚本 | 批量 20 Hz 模拟：地形碰撞、自由角色闲置、结局人数、超时；参数为局数（默认 12） |
| `tests/browser.mjs` | Playwright | 打开单文件（`offline` 参数禁用网络）或本地服务版，检查界面、选角、技能、暂停与退出，保存截图到 `qa-output/` |
| `tests/rounds.mjs` | Playwright | 启动服务版后，以加速动画时钟从五个席位进入比赛，检查结算、再战、刷新后战绩与脚本异常 |
| `tests/victories.mjs` | Node + Playwright | 先在纯模拟中搜索 5 个可赢输入序列，再在断网 Edge 中打开单文件重放；检查胜利、正积分、撤离人数，截图存为 `qa-output/victory-0.jpg`～`victory-4.jpg` |

### 4. 最近一次复测日志摘要

```text
$ node --test tests/game.test.mjs
# tests 9
# pass 9
# fail 0
# duration_ms 1255.5384

$ node tests/simulate.mjs 500
{
  errors: 0,
  total: 927,
  confined: 0,
  unfinished: 0,
  distribution: [ 53, 94, 229, 121, 3 ]
}
# elapsed_s=33.5

$ node tests/browser.mjs offline
frame sample { frames: 363, fps: 140, largest: 12.600000000002183 }
errors 0
# elapsed_s=32.3

$ node tests/victories.mjs
Replay 0 胜利 雾岸　21 积分　+21 3 人撤离　/　1 人沉没　·　2:30 []
Replay 1 胜利 雾岸　21 积分　+21 3 人撤离　/　1 人沉没　·　2:56 []
Replay 2 胜利 雾岸　21 积分　+21 4 人撤离　/　0 人沉没　·　2:12 []
Replay 3 胜利 雾岸　21 积分　+21 3 人撤离　/　1 人沉没　·　2:49 []
Replay 4 胜利 雾岸　23 积分　+23 1 人撤离　/　3 人沉没　·　2:40 []
# elapsed_s=58.3
```

> `simulate.mjs` 输出中的 `total` 为模拟内部统计计数，不是对局数；分布数组之和等于 500。

### 5. 持续集成（CI）

`.github/workflows/ci.yml` 在 GitHub Actions `ubuntu-latest` + Node 22 上执行：

1. `npm ci`
2. `node --test tests/game.test.mjs`
3. `node tests/simulate.mjs 100`
4. `node export.mjs`
5. `node node_modules/vite/bin/vite.js build`

CI 不运行需要本机 Edge / GPU 的 Playwright 浏览器回归；这些测试应在 Windows 桌面环境中按上方命令手动运行。

### 6. 已知边界与未覆盖项

- **浏览器回归依赖本机 Edge**：`tests/browser.mjs`、`tests/rounds.mjs`、`tests/victories.mjs` 使用 Playwright `channel: 'msedge'` 与硬件加速；无头 Linux 容器可能缺少 Edge/WebGL 2，因此未放入 CI。
- **不测真人手感**：脚本输入与加速时钟只验证状态流转与合法性，不等同于真人键鼠操作体验或难度平衡。
- **不保证帧率或无穿模**：`simulate.mjs` 的碰撞/闲置检查是抽样回归，不代表所有帧率与所有种子下的穿模保证。
- **单文件版与服务版分别验证**：两者入口与存档隔离；浏览器回归需分别针对 `offline` 与本地服务运行。
- **服务版回归前提**：`tests/browser.mjs`（无参数）与 `tests/rounds.mjs` 默认访问 `http://127.0.0.1:53187/`，需先启动 `node launch.mjs` 或双击 `开始游戏.cmd`。
- **素材脚本未纳入自动测试**：`art/cover.py`、`art/fonts.py` 需要 Python 第三方库，运行游戏不需要它们。

---

## English

### 1. Test Environment

- OS: Windows 11 (local desktop session)
- Node.js: v22.23.2
- npm: 10.9.8
- Browser: local Microsoft Edge (Playwright `channel: 'msedge'`)
- Display: 1920×1080 desktop session; the single file was opened via `file://` offline with network access disabled

### 2. Test Matrix and Fresh Results

| Test | Command | Coverage | Latest result |
| --- | --- | --- | --- |
| Rule unit tests | `node --test tests/game.test.mjs` | Terrain reachability, lamps and gates, last-survivor tide well, attacks and binding, heal/self-recover, items and lockers, pallet vaulting, tide and timer, crate-collision regression, five-seat AI full match | **9 / 9 passed**, ~1.26 s |
| Batch simulation | `node tests/simulate.mjs 500` | Fixed seeds and rating combinations; 20 Hz sampling checks free/downed actor center collision radii, free-state continuous idle > 6 s, escape counts, and timeout | **0 errors / 0 confined / 0 unfinished**; 0–4 escape distribution `[53, 94, 229, 121, 3]` over 500 matches (~33.5 s) |
| Offline browser regression | `node tests/browser.mjs offline` | Offline Edge opens the real single file: load, five-seat loadout, both sides' opening and abilities, map, pause and exit; records console errors and frame samples | **errors 0**; frame sample `{ frames: 363, fps: 140, largest: 12.6 }`; screenshots written to `qa-output/` |
| Five-seat victory regression | `node tests/victories.mjs` | Pure simulation searches 5 winnable input sequences, then replays real keyboard and camera events in the offline single file at fixed seeds; checks victory, positive rating, escapes, script errors | **5 / 5 passed**; seeds `3/5/1/8/4` escaped with 3/3/4/3/1 survivors and earned +21/+21/+21/+21/+23 |
| Server-edition browser regressions | `node tests/browser.mjs`, `node tests/rounds.mjs` | Opens the server edition at `http://127.0.0.1:53187/`; checks page, five-seat loadout, abilities, map, pause/exit, accelerated result, rematch, and records after refresh | Scripts are included; start `launch.mjs` (or `开始游戏.cmd`) first |
| Build verification | `node export.mjs`, `node node_modules/vite/bin/vite.js build` | Single-file export and server-edition Vite build | Built outputs are committed: `雾港残灯.html` (2,279,963 bytes) and `dist/` |

> Notes: the 500-match sample from `tests/simulate.mjs` does not estimate human win rates and does not guarantee frame rate or zero clipping; it is a deterministic regression for collisions, idling, and outcomes. Live gameplay logic runs at 60 Hz.
>
> `tests/victories.mjs` is a selected winning-path regression, not a win-rate estimate; it never writes match results directly from browser script.
>
> Browser tests use scripted input and an accelerated animation clock; they are not equivalent to manual playthroughs or human mouse/keyboard feel testing.

### 3. Test File Responsibilities

| File | Type | Purpose |
| --- | --- | --- |
| `tests/game.test.mjs` | Node.js `node:test` | Pure rules unit tests without browser or Three.js |
| `tests/simulate.mjs` | Node.js script | Batch 20 Hz simulation: terrain collision, free-actor idling, escape counts, timeout; argument = match count (default 12) |
| `tests/browser.mjs` | Playwright | Opens the single file (`offline` disables network) or local server edition; checks UI, select, abilities, pause and exit; saves screenshots to `qa-output/` |
| `tests/rounds.mjs` | Playwright | With the local server running, enters matches from all five seats with an accelerated animation clock; checks results, rematch, records after refresh, and script errors |
| `tests/victories.mjs` | Node + Playwright | Searches 5 winnable input sequences in pure simulation, then replays them in the offline Edge single file; checks victory, positive rating, escapes; saves `qa-output/victory-0.jpg`–`victory-4.jpg` |

### 4. Latest Re-run Log Summary

```text
$ node --test tests/game.test.mjs
# tests 9
# pass 9
# fail 0
# duration_ms 1255.5384

$ node tests/simulate.mjs 500
{
  errors: 0,
  total: 927,
  confined: 0,
  unfinished: 0,
  distribution: [ 53, 94, 229, 121, 3 ]
}
# elapsed_s=33.5

$ node tests/browser.mjs offline
frame sample { frames: 363, fps: 140, largest: 12.600000000002183 }
errors 0
# elapsed_s=32.3

$ node tests/victories.mjs
Replay 0 胜利 雾岸　21 积分　+21 3 人撤离　/　1 人沉没　·　2:30 []
Replay 1 胜利 雾岸　21 积分　+21 3 人撤离　/　1 人沉没　·　2:56 []
Replay 2 胜利 雾岸　21 积分　+21 4 人撤离　/　0 人沉没　·　2:12 []
Replay 3 胜利 雾岸　21 积分　+21 3 人撤离　/　1 人沉没　·　2:49 []
Replay 4 胜利 雾岸　23 积分　+23 1 人撤离　/　3 人沉没　·　2:40 []
# elapsed_s=58.3
```

> The `total` field in `simulate.mjs` output is an internal counter, not the number of matches; the distribution array sums to 500.

### 5. Continuous Integration (CI)

`.github/workflows/ci.yml` runs on GitHub Actions `ubuntu-latest` with Node 22:

1. `npm ci`
2. `node --test tests/game.test.mjs`
3. `node tests/simulate.mjs 100`
4. `node export.mjs`
5. `node node_modules/vite/bin/vite.js build`

CI does not run Playwright browser regressions that need local Edge / GPU; run those manually in a Windows desktop session with the commands above.

### 6. Known Limits and Uncovered Areas

- **Browser regressions require local Edge**: `tests/browser.mjs`, `tests/rounds.mjs`, and `tests/victories.mjs` use Playwright `channel: 'msedge'` with hardware acceleration; headless Linux containers may lack Edge/WebGL 2, so they are not in CI.
- **No human-feel testing**: scripted input and accelerated clocks verify legal state transitions, not human mouse/keyboard feel or difficulty balance.
- **No frame-rate or zero-clipping guarantee**: `simulate.mjs` collision/idle checks are sampled regressions, not a guarantee for every frame rate and seed.
- **Single-file and server editions tested separately**: they have separate entries and saves; run browser regressions against `offline` and the local server respectively.
- **Server regression prerequisite**: `tests/browser.mjs` (no argument) and `tests/rounds.mjs` target `http://127.0.0.1:53187/`; start `node launch.mjs` or `开始游戏.cmd` first.
- **Art scripts are not in automated tests**: `art/cover.py` and `art/fonts.py` need third-party Python packages and are not required to play.