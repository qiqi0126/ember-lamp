# 架构说明 · Architecture

> 面向维护者与贡献者的技术架构文档。中英双语，内容与仓库源码一一对应。
>
> Technical architecture notes for maintainers and contributors. Bilingual, matching the source tree in this repository.

---

## 简体中文

### 1. 技术栈总览

| 层 | 技术 | 说明 |
| --- | --- | --- |
| 渲染 | **Three.js 0.180.0** + WebGL 2 | 港区场景、骨骼蒙皮角色、程序化材质与天气 |
| 模拟 | 纯 ES Modules | 无框架依赖的确定性规则模拟，实际游戏逻辑 60 Hz |
| 界面 | 原生 DOM + CSS | 菜单、HUD、设置、结算与选角界面 |
| 音频 | **Web Audio API** | 音效与音乐全部在本机实时合成，无外部音频文件 |
| 2D 天气 | Canvas 2D | 雨滴、火花粒子叠层 |
| 构建 | **Vite 7** + **esbuild** | 服务版构建与单文件离线导出 |
| 测试 | Node.js `node:test` + Playwright | 规则单测、批量模拟、本机 Edge 回归 |
| 素材脚本 | Python 3（Pillow / NumPy / aggdraw / fontTools） | 封面生成与字体子集化（仅制作期使用） |

运行游戏只需要支持 WebGL 2 的现代桌面浏览器；Python、Blender 和网络都不是运行依赖。

### 2. 模块地图

```text
src/
├─ game.js                 # 纯模拟核心：对局状态、交互进度、事件与结算输入
├─ map.js                  # 以米为单位的坐标、种子地图、障碍、碰撞与寻路辅助
├─ ai.js                   # 五席本机 AI 的决策（think）
├─ data.js                 # 角色、道具、特质、技能、饰品、段位、状态名与积分规则
├─ actors.js               # 角色装配入口：材质、骨骼绑定与服装
├─ actor-atelier.js        # 角色材质与调色板，绑定空间中的图案 / 色块
├─ actor-kit.js            # 程序化角色部件建模辅助
├─ actor-portraits.js      # 角色头像 / 立绘轮廓数据
├─ actor-rig.js            # 骨骼、蒙皮与动画驱动
├─ actor-tailor.js         # 服装、衬里、纹饰与披风等裁片
├─ harbor.js               # 港区场景总装：地形、建筑、设备与天空海面
├─ harbor-art.js           # 港区程序化纹理（亮度 / 高度导数 / 表面与接缝打包）
├─ harbor-devices.js       # 灯机、闸门、祭坛、潮井、柜子等设备模型
├─ harbor-weather.js       # GLSL 噪声、海面、天空与天气着色
├─ world.js                # 场景、相机、角色与港区渲染集成
├─ effects.js              # 共享环形与攻击轨迹等特效几何
├─ sound.js                # Web Audio 本机合成音乐与音效
├─ weather.js              # Canvas 2D 雨滴 / 火花叠层
├─ main.js                 # 应用入口：输入、主循环、界面切换、设置与本地存档
├─ menus.js                # 主菜单、选角、规则、设置、战绩等界面模板
├─ hud.js                  # 对局 HUD：状态、倒计时、进度与交互提示
├─ icons.js                # 内联 SVG 图标集
└─ style.css               # 全局界面样式与字体声明
```

### 3. 模拟层设计

- **确定性核心**：`game.js`、`ai.js`、`map.js`、`data.js` 不依赖 Three.js 或 DOM，可直接在 Node.js 中运行，因此规则单测、500 局模拟与浏览器通关回归共用同一套逻辑。
- **固定种子**：`map.js` 的 `randomStream` 按种子生成镜像布局、灯机与潮井位置；同一地图种子 + 输入序列可复现整局，用于 `tests/simulate.mjs` 与 `tests/victories.mjs`。
- **统一坐标与碰撞**：港区坐标以米为单位；导航与碰撞共用同一组障碍，`boxDistance` 等辅助函数保证角色中心碰撞半径一致。
- **逻辑频率**：实际游戏以 60 Hz 推进；`tests/simulate.mjs` 使用 20 Hz 快速抽样验证碰撞、闲置、结局人数与超时。
- **完整状态机**：健康、倒地、被扛、缚魂、已撤离、已沉没；对应交互阈值集中在 `data.js` 的 `thresholds`（26 s 修灯、9 s 抬闸、2.4 s 解救、3 s 扶起、4 s 治疗、1.65 s 封灯、1.3 s 击碎木障、0.8 s 搜索、0.85 s 缚魂、0.7 s 扛起、1.6 s 开箱、0.35 s 撤离、0.65 s 潮井、17 s 自救）。

### 4. 渲染与程序化内容

- **港区**：`harbor.js` 组合 `harbor-art.js`、`harbor-devices.js` 与 `harbor-weather.js`，使用程序化纹理与 GLSL 天气着色构建 64 m × 64 m 旧港区；纹理按港口一次性生成。
- **角色**：`actors.js` 通过 `actor-atelier.js`（材质与绑定空间图案）、`actor-kit.js`（部件建模）、`actor-rig.js`（骨骼蒙皮与动画）与 `actor-tailor.js`（服装裁片）装配角色；`actor-portraits.js` 为选角界面提供造型数据。
- **特效与天气**：`effects.js` 使用共享几何绘制低伏扩散环与贴合模拟朝向和距离的攻击光带；`weather.js` 在 Canvas 2D 上叠加雨滴与火花粒子。
- **画质分档**：流畅、均衡、精致三档，控制渲染分辨率与特效负载；首次进入选角和地图时会初始化显卡资源。
- **界面层**：`main.js` 驱动界面状态机，`menus.js`、`hud.js`、`icons.js` 生成 DOM，`style.css` 使用 `public/type/` 中的字体子集。

### 5. 音频

- `sound.js` 使用 Web Audio API 在本机合成全部音乐与音效（无第三方音频文件、无网络请求）。
- 音效与镜头、角色、交互事件在 `world.js` / `main.js` 中同步触发；静音与音量由设置面板控制。

### 6. 构建与交付流水线

| 目标 | 命令 | 结果 |
| --- | --- | --- |
| 开发服务器 | `node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5186` | Vite 开发服务，入口 `index.html` |
| 服务版构建 | `node node_modules/vite/bin/vite.js build` | 输出到 `dist/`（HTML、JS、CSS、字体、图片与许可证） |
| 单文件离线版 | `node export.mjs` | esbuild 打包为 IIFE；CSS 中的字体 / 图片转 data URL；写入 `public/THREE-LICENSE.txt`；把 Three.js 与三套字体许可证写入 `<template id="licenses">`；输出 `雾港残灯.html` |
| 本地静态服务器 | `node launch.mjs`（`npm start`） | 仅监听 `127.0.0.1:53187`，带 MIME 与路径越界保护；端口被同一游戏占用时直接打开已有服务 |
| 封面与字体 | `python -I art/cover.py`、`python -I art/fonts.py` | 重新生成 `public/art/harbor.webp` 等美术与字体子集（非运行依赖） |

**入口关系**

- 开发 / 服务版：`index.html` 加载 `/src/main.js`，由 Vite 提供模块服务或打包到 `dist/`。
- 单文件版：`export.mjs` 读取根 `index.html`，内联 JS、CSS、字体、`/mark.svg` 与许可证模板，生成完全自包含的 `雾港残灯.html`；可直接 `file://` 打开并断网运行。
- `开始游戏.cmd` 在 Windows 上优先使用已有 `dist/`，缺失时先执行 Vite 构建，再运行 `launch.mjs`。

### 7. 存档、隐私与安全

- **纯本地**：无账号系统、无后端、无遥测、无第三方脚本、无在线素材请求；单文件版断网可玩。
- **存档**：使用浏览器本地存储保存战绩、设置与本地段位；单文件版（`file://`）与本地服务版（`http://127.0.0.1:53187`）属于不同来源，**互不共享存档**；隐私模式或清理站点数据会清除记录。
- **许可证内嵌**：Three.js MIT 与 Cinzel / Ma Shan Zheng / Noto Serif SC 的 OFL 文本同时保存在 `public/`、`public/type/` 与单文件 `<template id="licenses">` 中，便于离线分发时保留归属。
- **本地服务边界**：`launch.mjs` 只绑定回环地址并校验静态文件路径位于 `dist/` 内，不提供写接口或远程访问。

### 8. 扩展指南

- 新增或调整角色 / 道具 / 特质 / 饰品 / 段位：优先修改 `src/data.js` 的声明式数据；涉及交互逻辑时同步修改 `src/game.js`，并为 `tests/game.test.mjs` 增加回归用例。
- 调整港区生成或碰撞：修改 `src/map.js` 后必须重新运行 `node --test tests/game.test.mjs` 与 `node tests/simulate.mjs 500`，确认地形可达、碰撞半径与闲置检查不回归。
- 修改界面：同步维护 `src/style.css`、`src/menus.js`、`src/hud.js`，并检查 1280×720 及更小窗口布局。
- 任何构建产物（`dist/`、`雾港残灯.html`）都应通过脚本重新生成，不要手工编辑压缩产物。

---

## English

### 1. Stack Overview

| Layer | Technology | Notes |
| --- | --- | --- |
| Rendering | **Three.js 0.180.0** + WebGL 2 | Harbor scene, skinned characters, procedural materials and weather |
| Simulation | Pure ES Modules | Framework-free deterministic rules; live gameplay runs at 60 Hz |
| UI | Native DOM + CSS | Menus, HUD, settings, results, and character select |
| Audio | **Web Audio API** | All music and foley synthesized on-device; no external audio files |
| 2D weather | Canvas 2D | Raindrop and spark particle overlay |
| Build | **Vite 7** + **esbuild** | Server-edition build and single-file offline export |
| Tests | Node.js `node:test` + Playwright | Rule tests, batch simulation, local Edge regressions |
| Art scripts | Python 3 (Pillow / NumPy / aggdraw / fontTools) | Key-art generation and font subsetting (production-time only) |

Playing the game only needs a modern desktop browser with WebGL 2; Python, Blender, and the network are not runtime dependencies.

### 2. Module Map

```text
src/
├─ game.js                 # Pure simulation: match state, interaction progress, events, result inputs
├─ map.js                  # Metre coordinates, seeded map, obstacles, collisions, pathing helpers
├─ ai.js                   # Local AI decisions for all five seats (think)
├─ data.js                 # Roles, items, traits, powers, charms, ranks, state labels, scoring
├─ actors.js               # Character assembly: materials, rigging, and tailoring
├─ actor-atelier.js        # Character materials/palettes and bind-space pattern swatches
├─ actor-kit.js            # Procedural character part modelling helpers
├─ actor-portraits.js      # Portrait / silhouette data for menus
├─ actor-rig.js            # Skeleton, skinning, and animation driver
├─ actor-tailor.js         # Cloth, lining, relief, and cloak pattern pieces
├─ harbor.js               # Harbor scene assembly: terrain, buildings, devices, sea/sky
├─ harbor-art.js           # Procedural harbor textures (luminance / height derivatives / surface packing)
├─ harbor-devices.js       # Lamp, gate, altar, tide well, locker, and prop models
├─ harbor-weather.js       # GLSL noise, sea, sky, and weather shading
├─ world.js                # Scene, camera, actors, and harbor rendering integration
├─ effects.js              # Shared ring and attack-ribbon effect geometry
├─ sound.js                # Web Audio on-device music and foley synthesis
├─ weather.js              # Canvas 2D raindrop / spark overlay
├─ main.js                 # App entry: input, main loop, screens, settings, local saves
├─ menus.js                # Menu, select, guide, settings, and records templates
├─ hud.js                  # In-match HUD: states, timers, progress, interaction prompts
├─ icons.js                # Inline SVG icon set
└─ style.css               # Global UI styling and font declarations
```

### 3. Simulation Layer

- **Deterministic core**: `game.js`, `ai.js`, `map.js`, and `data.js` do not depend on Three.js or the DOM, so rule tests, 500-match simulation, and browser victory regressions share exactly the same logic.
- **Fixed seeds**: `randomStream` in `map.js` derives mirrored layouts, lamps, and tide wells from a seed; the same seed + input sequence reproduces a match for `tests/simulate.mjs` and `tests/victories.mjs`.
- **Shared coordinates and collision**: harbor coordinates are in metres; navigation and collision use the same obstacle set, and helpers such as `boxDistance` keep actor-center collision radii consistent.
- **Tick rate**: live gameplay advances at 60 Hz; `tests/simulate.mjs` samples at 20 Hz to check collisions, idling, escape counts, and timeouts.
- **State machine**: healthy, downed, carried, bound, escaped, sunk; interaction thresholds live in `data.js` `thresholds` (26 s lamp, 9 s gate, 2.4 s rescue, 3 s raise, 4 s heal, 1.65 s seal, 1.3 s pallet break, 0.8 s search, 0.85 s bind, 0.7 s pickup, 1.6 s chest, 0.35 s exit, 0.65 s tide well, 17 s self-recover).

### 4. Rendering and Procedural Content

- **Harbor**: `harbor.js` combines `harbor-art.js`, `harbor-devices.js`, and `harbor-weather.js` to build the 64 m × 64 m harbor with procedural textures and GLSL weather shading; textures are generated once per port.
- **Characters**: `actors.js` assembles characters through `actor-atelier.js` (materials and bind-space patterns), `actor-kit.js` (part modelling), `actor-rig.js` (skeleton skinning and animation), and `actor-tailor.js` (garment pieces); `actor-portraits.js` supplies portrait dressing for character select.
- **Effects and weather**: `effects.js` draws low expanding rings from shared geometry and an attack ribbon matching the simulation's facing and reach; `weather.js` overlays raindrop and spark particles in Canvas 2D.
- **Quality tiers**: Smooth, Balanced, and Fine adjust render resolution and effect load; the first visit to character select and the map initializes GPU resources.
- **UI layer**: `main.js` drives the screen state machine; `menus.js`, `hud.js`, and `icons.js` build DOM; `style.css` loads the subset fonts in `public/type/`.

### 5. Audio

- `sound.js` synthesizes all music and effects on-device with Web Audio API (no third-party audio files, no network requests).
- Cues are triggered in step with camera, character, and interaction events in `world.js` / `main.js`; volume and mute are controlled from Settings.

### 6. Build and Delivery Pipeline

| Target | Command | Output |
| --- | --- | --- |
| Dev server | `node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5186` | Vite dev server using `index.html` |
| Server build | `node node_modules/vite/bin/vite.js build` | `dist/` (HTML, JS, CSS, fonts, images, licenses) |
| Single-file offline edition | `node export.mjs` | esbuild IIFE bundle; CSS fonts/images inlined as data URLs; writes `public/THREE-LICENSE.txt`; embeds Three.js and three font licenses into `<template id="licenses">`; outputs `雾港残灯.html` |
| Local static server | `node launch.mjs` (`npm start`) | Binds `127.0.0.1:53187` only, with MIME types and path traversal guard; reuses an existing instance of the same game if the port is taken |
| Key art / fonts | `python -I art/cover.py`, `python -I art/fonts.py` | Regenerates `public/art/harbor.webp` and font subsets (not runtime dependencies) |

**Entry relationships**

- Dev / server edition: `index.html` loads `/src/main.js`; Vite serves modules or builds `dist/`.
- Single-file edition: `export.mjs` reads the root `index.html` and inlines JS, CSS, fonts, `/mark.svg`, and the license template into a fully self-contained `雾港残灯.html` that runs from `file://` with no network.
- `开始游戏.cmd` on Windows reuses existing `dist/` when present, otherwise runs the Vite build first, then starts `launch.mjs`.

### 7. Saves, Privacy, and Security

- **Local only**: no accounts, backend, telemetry, third-party scripts, or remote asset requests; the single-file edition plays offline.
- **Saves**: records, settings, and local rank are stored in browser local storage; the single-file edition (`file://`) and local-server edition (`http://127.0.0.1:53187`) are different origins and **do not share saves**; private mode or clearing site data removes records.
- **Embedded licenses**: Three.js MIT and the OFL texts for Cinzel / Ma Shan Zheng / Noto Serif SC stay in `public/`, `public/type/`, and the single file's `<template id="licenses">` so offline redistribution keeps attribution.
- **Local server boundary**: `launch.mjs` binds loopback only and verifies resolved static paths stay under `dist/`; it exposes no write endpoints or remote access.

### 8. Extension Guide

- Add or tune roles / items / traits / charms / ranks: edit the declarative data in `src/data.js` first; if interaction logic changes, update `src/game.js` and add regressions to `tests/game.test.mjs`.
- Change map generation or collision: after editing `src/map.js`, always rerun `node --test tests/game.test.mjs` and `node tests/simulate.mjs 500` to confirm reachability, collision radii, and idle checks still pass.
- Change UI: keep `src/style.css`, `src/menus.js`, and `src/hud.js` in sync, and check layouts at 1280×720 and smaller widths.
- Always regenerate `dist/` and `雾港残灯.html` through their scripts instead of editing minified output by hand.