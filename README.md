# 雾港残灯 · Ember Lamp

<p align="center">
  <img src="screenshots/cover.jpg" alt="雾港残灯 · Ember Lamp key art" width="820">
</p>

<p align="center">
  <strong>原创 1v4 单人对抗游戏 —— 一盏引航灯，一片会涨潮的旧港区。</strong><br>
  <strong>An original 1v4 single-player asymmetric game — one guiding lamp, one harbor that drowns at high tide.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2563EB.svg"></a>
  <a href="CHANGELOG.md"><img alt="Version" src="https://img.shields.io/badge/version-v1.0.0-7C3AED.svg"></a>
  <a href="docs/DEVELOPMENT.md"><img alt="Platform" src="https://img.shields.io/badge/platform-HTML5%20%2F%20WebGL%202-0078D6.svg"></a>
  <a href="docs/ARCHITECTURE.md"><img alt="Engine" src="https://img.shields.io/badge/engine-Three.js%20r180%20%2B%20Web%20Audio-10B981.svg"></a>
  <a href="docs/GAMEPLAY.md"><img alt="Mode" src="https://img.shields.io/badge/mode-1v4%20single--player-EA580C.svg"></a>
  <a href="docs/GAMEPLAY.md"><img alt="Docs" src="https://img.shields.io/badge/docs-bilingual%20%E4%B8%AD%2FEN-0EA5E9.svg"></a>
</p>

<p align="center">
  <a href="#简体中文">简体中文</a> · <a href="#english">English</a> · <a href="docs/GAMEPLAY.md">玩法手册 Gameplay Manual</a> · <a href="docs/SCREENSHOTS.md">完整截图 Gallery</a>
</p>

---

## 简体中文

### 项目简介

**《雾港残灯》（Ember Lamp）** 是一款原创的 **1v4 非对称单人对抗游戏**：四名求生者与一名猎手在 64 m × 64 m 的旧港区中围绕引航灯展开追逐。玩家可任选一名求生者或猎手，其余席位由本机 AI 补齐，无需联机、无需账号、无需后端或任何在线素材服务。

- **全部内容项目内制作**：角色、场景、封面、动作与声音均由项目代码与本地脚本生成；游戏音效与音乐全部由 Web Audio 在本机实时合成，不调用云端媒体生成服务。
- **每次开局都不同**：港区按种子生成镜像布局、灯机与潮井位置；固定种子可用于复现与自动化测试。
- **两种交付形态**：可直接双击运行的 **单文件离线版** `雾港残灯.html`，以及由本机 Node 提供静态服务的 **服务版**（`开始游戏.cmd` / Vite 构建）。
- **制作方式**：本项目由 **Transagent** 辅助设计、编程与迭代（生成式 AI 辅助创作），详见 [docs/CREDITS.md](docs/CREDITS.md)。
- 版本：**1.0.0** · 许可证：**MIT** · 界面语言：简体中文（本文档提供完整中英双语）

> 游戏内界面文本为简体中文；英文文档中的角色名、道具名与段位名为便于阅读的描述性译名。

### 游戏画面

| 封面 Key art | 主菜单 Main menu |
| --- | --- |
| ![封面](screenshots/cover.jpg) | ![主菜单](screenshots/menu.jpg) |
| 选角 Character select | 猎手视角 Hunter |
| ![选角](screenshots/pick-0.jpg) | ![猎手](screenshots/hunter.jpg) |
| 求生者对局 Survivor match | 修灯互动 Lamp repair |
| ![对局](screenshots/play.jpg) | ![修灯](screenshots/repair.jpg) |

更多截图（全部 29 张，含五名角色、五席胜利结算、暂停、设置、指南与地图）见 [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md)。

### 核心亮点

| 特性 | 说明 |
| --- | --- |
| **1v4 非对称对抗** | 4 名求生者 + 1 名猎手，玩家占 1 席，其余 4 席由本机 AI 补齐；单机即可完整体验双方阵营。 |
| **五名可选角色** | 四名求生者（修灯师沈砚、领航员季舟、医师林苓、信使余烁）与猎手（魇灯人），各自拥有不同特质、默认道具与定位。 |
| **程序化旧港区** | 64 m × 64 m 立体港区，按种子生成镜像布局、灯机与潮井位置；地形可达性与碰撞半径有自动化回归。 |
| **修灯与抬闸** | 点亮任意 5 台灯机后，选择一扇闸门按住 E 抬闸并撤离；剩余最后一名求生者还可通过绿标潮井逃生。 |
| **潮汐压迫** | 每 56 秒涨潮、最后 7 秒预警；躲进柜子、潜行或留在亮灯 9 m 内可避开显形；亮灯为队友回满气力并短暂加速。 |
| **猎手技能组** | 摄魂灯近战（左键 / J）两击击倒；扛人、缚魂、逐影 / 逆潮、回响；命中积累灯威强化技能。 |
| **完整对局循环** | 倒地爬行、一次自救、治疗 / 扶起 / 解救、挣脱、缚魂三阶段沉没；最长 6 分 30 秒，胜负与积分结算完整。 |
| **本机 AI 与段位** | 五席 AI 可独立完成整局；本地段位影响人机难度，积分由阵营胜负与救援 / 缚魂贡献计算，不是联网排位。 |
| **纯本地运行** | 无账号、无后端、无遥测、无在线素材；单文件版可断网运行，存档写入浏览器本地存储。 |
| **三档画质与程序化视听** | 流畅 / 均衡 / 精致三档画质；Three.js 骨骼蒙皮角色、程序化材质与天气、Web Audio 合成音效。 |

### 快速开始

#### 方式 A：单文件离线版（推荐）

1. 双击仓库根目录的 **`雾港残灯.html`**，使用近期版本的 Microsoft Edge 或 Chrome 打开即可。
2. 只需拷贝这一个 HTML 文件，断网也能玩；无需 Node、无需安装、无需服务器。
3. 建议使用桌面键鼠，开启浏览器硬件加速与 WebGL 2。画质有 **流畅 / 均衡 / 精致** 三档。
4. 首次进入选角与地图时需要初始化显卡资源，请稍候片刻。

#### 方式 B：本地服务版

1. 需要 Node.js ≥ 22.12；仓库已包含构建好的 `dist/`，可直接双击 **`开始游戏.cmd`**，脚本会用本机 Node 启动 `launch.mjs`，默认打开 `http://127.0.0.1:53187/`，关闭窗口即停止服务。
2. 若 `dist/` 不存在，`开始游戏.cmd` 会先调用项目内的 Vite 重新构建（需先执行 `npm ci`）。
3. **不要直接双击 `dist/index.html`**：它是服务版入口，需通过 HTTP 服务访问。
4. **单文件版与本地服务版不共用战绩**：使用同一浏览器、同一入口可保留本地记录；隐私模式、清理站点数据或移动文件可能影响存档。

#### 系统要求

- Windows / macOS / Linux 桌面浏览器：近期版本的 **Microsoft Edge** 或 **Google Chrome**，支持 **WebGL 2** 与硬件加速。
- 推荐桌面键盘 + 鼠标；分辨率建议 1280×720 及以上。
- 服务版与开发构建需要 **Node.js ≥ 22.12** 与 npm。
- 运行游戏不需要 Python、Blender 或网络连接。

### 第一局怎么玩

1. **推荐先从修灯师沈砚开始**。朝面前的黄色灯机走近，按住 **E** 修灯；携带发条匣时按 **F** 可快速补充进度（每局初始 2 次）。
2. 点亮任意 **5 台灯机**，选择一扇闸门按住 **E** 抬闸，再按住 **E** 撤离。
3. 只剩一名求生者时，也可寻找绿标 **潮井** 逃生。
4. 长按 **Shift** 奔跑，长按 **C** 潜行。每 **56 秒**涨潮，最后 **7 秒**预警；躲进柜子、潜行或留在亮灯 **9 米**内可避开显形。
5. 亮灯会让附近队友回满气力并短暂加速。
6. **猎手**：用 **鼠标左键** 或 **J** 向镜头方向挥动摄魂灯，近身两次命中击倒；按住 **E** 扛起，到红色祭坛再按住 **E** 缚魂。**Q** 逐影 / 逆潮，**R** 回响。每次命中积累灯威；扛人时不能使用灯火攻击。
7. **缚魂**每阶段 34 秒，再次被缚直接进阶，三阶沉没。未被缚时队友可以治疗或扶起；被缚时可由队友解救；倒地可爬行，按住 **E** 可自救一次；被扛时按住 **E** 加速挣脱。
8. **胜负**：3 或 4 人逃出为求生者胜，0 或 1 人逃出为猎手胜，2 人逃出为平局。最长 **6 分 30 秒**；点亮第 5 盏后最多再有 **100 秒**；时间耗尽时未撤离者沉没。
9. **积分与段位**：积分由阵营胜负和救援、缚魂等贡献决定；本地段位影响人机难度，不是互联网排位赛。

### 角色与初始道具

| 角色 | 定位 | 特质 | 效果 | 默认道具 |
| --- | --- | --- | --- | --- |
| **沈砚** | 修灯师 | 精密齿轮 | 引航灯修复速度提高 **22%**。 | 发条匣 |
| **季舟** | 领航员 | 顺风 | 奔跑的气力消耗减少 **38%**，翻越更快。 | 风铃 |
| **林苓** | 医师 | 回春 | 救人、治疗与扶起队友的速度提高 **50%**。 | 药瓶 |
| **余烁** | 信使 | 余晖 | 受击后的加速延长 **1.5 秒**，闸门开启加快 **30%**。 | 暮雾瓶 |
| **魇灯人** | 猎手 | 摄魂灯 | 释放灯火击中前方目标。每次命中积累 1 点灯威，2 点扩大回响范围，4 点加快疾行。 | — |

**求生者道具**

| 道具 | 效果 | 每局次数 |
| --- | --- | --- |
| 发条匣 | 靠近未亮的灯机时按 **F**，直接修复 **24%**。 | 2 |
| 药瓶 | 受伤时按 **F**，立即恢复健康。 | 1 |
| 风铃 | 按 **F** 获得 **4 秒**加速，并消除疲惫。 | 2 |
| 暮雾瓶 | 猎手在 **7 米**内时按 **F**，使其目眩 **2 秒**。 | 1 |

**求生者特质（三选一）**：同灯（与队友合修时修复速度 +30%）/ 夜航（气力恢复加快 45%）/ 不熄（获救时庇护延长至 9 秒）。

**猎手特质（三选一）**：缄默（击碎木障和封灯速度 +35%）/ 鬼步（扛人时移动速度 +16%）/ 残照（灯火命中的恢复时间缩短 18%）。

**猎手技能**：逐影（按 **Q** 向前疾行 1.1 秒，冷却 12 秒）/ 逆潮（按 **Q** 令 13 米内行者减速 4 秒，冷却 20 秒）；按 **R** 释放回响。

**猎手饰品（三选一）**：碎镜（回响标记额外持续 3 秒）/ 黑蜡（特质冷却时间减少 20%）/ 铜锈（封灯每次额外削减 9% 进度）。

**本地段位**：雾岸 → 微光 → 引航 → 守夜 → 长明 → 星冕（每 100 分提升一档）。完整数值与结算规则见 [docs/GAMEPLAY.md](docs/GAMEPLAY.md)。

### 操作按键

| 按键 | 操作 |
| --- | --- |
| **W A S D** | 相对镜头移动 |
| **鼠标移动 / 方向键** | 转动镜头；浏览器拒绝锁定时可拖动，单击画面重新申请锁定 |
| **E** | 按住执行当前交互（柜门单击即可） |
| **空格** | 翻越、放倒木障；猎手长按可击碎倒下的木障 |
| **F / Q / R** | 求生者道具 / 猎手特质 / 回响 |
| **Shift** | 奔跑（长按） |
| **C** | 潜行（长按） |
| **Tab** | 按住查看港区地图 |
| **Esc / P** | 暂停，调设置、查规则、退出本局 |
| **观战中：空格 / G** | 切换求生者 / 6 倍速推演剩余时间 |

### 项目结构

```text
ember-lamp/
├─ 雾港残灯.html          # 单文件离线版（可直接双击运行）
├─ 开始游戏.cmd           # Windows 本地服务版启动脚本
├─ launch.mjs             # 静态服务器（127.0.0.1:53187）
├─ index.html             # 服务版 / 开发入口 HTML
├─ export.mjs             # 单文件导出脚本（内联脚本、样式、字体、图片与许可证）
├─ package.json           # 依赖与脚本（three 0.180.0 / vite / esbuild / playwright）
├─ dist/                  # Vite 构建的服务版静态产物
├─ src/                   # 游戏源码（23 个模块）
│  ├─ game.js / ai.js / map.js / data.js     # 纯模拟、AI、地图与数据
│  ├─ actors.js / actor-*.js                 # 角色骨骼蒙皮与生成式建模
│  ├─ harbor*.js / weather.js                # 港区几何、材质、天气
│  ├─ world.js / effects.js / sound.js       # 镜头、特效与 Web Audio
│  ├─ main.js / menus.js / hud.js / icons.js # 输入、界面、HUD 与图标
│  └─ style.css                              # 界面样式
├─ public/                # 字体子集、封面与场景图、Three.js / OFL 许可证
├─ art/                   # 封面与字体子集生成脚本（Python）
├─ tests/                 # 9 项规则单测、500 局模拟、浏览器与通关回归
├─ screenshots/           # 29 张实机 / 结算 / 封面截图
├─ docs/                  # 完整中英双语文档（见下方文档导航）
└─ .github/workflows/ci.yml
```

### 开发与验证

推荐 **Node.js ≥ 22.12**；普通安装执行 `npm ci`（当前工程保留了经 SHA-512 校验的隔离 npm 方案，详见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)）。

```bash
# 开发预览
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5186

# 构建：单文件离线版 + 服务版
node export.mjs
node node_modules/vite/bin/vite.js build

# 测试：规则单测、500 局模拟、离线浏览器回归、五席通关回归
node --test tests/game.test.mjs
node tests/simulate.mjs 500
node tests/browser.mjs offline
node tests/victories.mjs

# 服务版浏览器回归（需先启动本地服务）
node tests/browser.mjs
node tests/rounds.mjs
```

**实测验证摘要（本仓库复测）**

- `node --test tests/game.test.mjs`：**9 / 9 通过**（地形可达、修灯与闸门、末人潮井、攻击与缚魂、治疗自救、道具柜子、翻越木障、涨潮与计时、货箱旁碰撞、五席人机整局）。
- `node tests/simulate.mjs 50`：**0 异常、0 未完成、0 越界**；50 局逃出人数分布 `[8, 11, 16, 15, 0]`。原工程 500 局抽样分布为 `53 / 94 / 229 / 121 / 3`（0～4 人逃出），均未触发异常。
- 浏览器回归脚本（`browser.mjs` / `rounds.mjs` / `victories.mjs`）使用本机 Edge 与 Playwright，覆盖页面加载、五人配装、双阵营技能、地图、暂停退出、快速结算、刷新后战绩与五条合法键盘获胜路径；完整矩阵见 [docs/TESTING.md](docs/TESTING.md)。

### 文档导航

| 文档 | 内容 |
| --- | --- |
| [docs/GAMEPLAY.md](docs/GAMEPLAY.md) | **玩法手册**：规则、角色、道具、特质、饰品、潮汐、缚魂、积分、段位与进阶技巧（中英双语） |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | **架构说明**：模块职责、60 Hz 模拟、程序化港区与角色、音频合成、单文件导出与存储 |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | **开发指南**：环境、安装、开发服务、构建、素材脚本与故障排查 |
| [docs/TESTING.md](docs/TESTING.md) | **测试文档**：全部测试矩阵、运行方式、复测结果与已知边界 |
| [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md) | **截图总览**：全部 29 张截图及中英说明 |
| [docs/CREDITS.md](docs/CREDITS.md) | **制作与致谢**：原创说明、Transagent AI 辅助、第三方组件与素材来源 |
| [docs/FAQ.md](docs/FAQ.md) | **常见问题**：入口差异、存档、浏览器、性能、联机与许可 |
| [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | 第三方许可证全文与说明（Three.js MIT、字体 OFL） |
| [CHANGELOG.md](CHANGELOG.md) | 版本记录 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 参与贡献指南 |
| [SECURITY.md](SECURITY.md) | 安全说明与漏洞报告方式 |
| [AGENTS.md](AGENTS.md) | 面向 AI 编程代理的仓库约定 |

### 许可与致谢

- 本项目源码与文档采用 **MIT License**，见 [LICENSE](LICENSE)。
- 运行时依赖 **Three.js 0.180.0**（MIT）；字体子集 **Cinzel**、**Ma Shan Zheng**、**Noto Serif SC**（SIL Open Font License 1.1），许可证保留了在 `public/`、`public/type/` 与单文件内的 `<template id="licenses">` 中；详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
- 角色、场景、封面、动作与声音均由项目内代码 / 本地脚本制作，未使用第三方音频或在线素材服务；制作过程使用 **Transagent** 辅助。
- 欢迎提交 Issue 反馈问题；请勿在未确认授权的情况下添加第三方美术、音频或商用素材。

---

## English

### Overview

**Ember Lamp (雾港残灯)** is an original **1v4 asymmetric single-player game**: four survivors and one hunter chase each other around guiding lamps in a 64 m × 64 m harbor. You pick one survivor or the hunter; the other four seats are filled by local AI. No online service, account, backend, or remote asset server is required.

- **Everything is built inside the project**: characters, environment, key art, animation, and sound are produced by project code and local scripts. All music and foley are synthesized on-device with Web Audio; no cloud media generation service is used.
- **Every match is seeded**: the harbor layout, mirroring, lamp positions, and tide-well positions are generated from a seed; fixed seeds make tests and replays reproducible.
- **Two delivery forms**: a **single-file offline edition** `雾港残灯.html` you can double-click, and a **local-server edition** started by `开始游戏.cmd` or the Vite build.
- **Production**: designed, programmed, and iterated with **Transagent** assistance (generative AI-assisted creation). See [docs/CREDITS.md](docs/CREDITS.md).
- Version: **1.0.0** · License: **MIT** · In-game UI language: Simplified Chinese (this repository ships complete Chinese/English documentation)

> In-game UI text is Simplified Chinese. Character, item, and rank names in the English documentation are descriptive translations for readability.

### Screenshots

| Key art | Main menu |
| --- | --- |
| ![Key art](screenshots/cover.jpg) | ![Main menu](screenshots/menu.jpg) |
| Character select | Hunter |
| ![Character select](screenshots/pick-0.jpg) | ![Hunter](screenshots/hunter.jpg) |
| Survivor match | Lamp repair |
| ![Survivor match](screenshots/play.jpg) | ![Lamp repair](screenshots/repair.jpg) |

All 29 screenshots (five roles, five survivor victory screens, pause, settings, guide, and map) are listed in [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md).

### Highlights

| Feature | Details |
| --- | --- |
| **1v4 asymmetric play** | 4 survivors + 1 hunter; you occupy one seat and local AI fills the other four. Both sides are fully playable solo. |
| **Five playable roles** | Four survivors (Shen Yan the Lampwright, Ji Zhou the Navigator, Lin Ling the Physician, Yu Shuo the Courier) and the hunter (Yandeng Ren / the Haunted Lampbearer), each with distinct traits, default items, and roles. |
| **Procedural harbor** | A 64 m × 64 m multi-level harbor with seeded mirrored layouts, lamps, and tide wells; terrain reachability and collision radii have automated regression coverage. |
| **Lamps and gates** | Light any 5 lamps, choose a gate, hold E to raise it, then hold E to evacuate. The last remaining survivor can also escape through the green-marked tide well. |
| **Rising tide** | High tide every 56 s with a 7 s warning; hide in a locker, sneak, or stay within 9 m of a lit lamp to avoid being revealed. Lit lamps refill nearby teammates' stamina and grant a brief speed boost. |
| **Hunter toolkit** | Soul-lamp melee (LMB / J) downs in two hits; carry, bind, Shadowchase / Reversing Tide, and Echo; hits build Lamp Might to upgrade abilities. |
| **Complete match loop** | Crawling, one self-recovery, healing / raising / rescuing, struggling, three-stage binding and sinking; max 6:30 per match with full win/loss and score resolution. |
| **Local AI and ranks** | Five-seat AI can complete full matches; local rank scales AI difficulty. Rating comes from side result plus rescue/bind contributions — not online matchmaking. |
| **Fully local** | No accounts, backend, telemetry, or online assets; the single-file edition runs offline and saves to browser local storage. |
| **Three quality tiers and procedural AV** | Smooth / Balanced / Fine quality tiers; Three.js skinned characters, procedural materials and weather, and Web Audio synthesized sound. |

### Quick Start

#### Option A: single-file offline edition (recommended)

1. Double-click **`雾港残灯.html`** in the repository root with a recent **Microsoft Edge** or **Google Chrome**.
2. Copy that one HTML file anywhere and play offline — no Node.js, installer, or server required.
3. A desktop keyboard and mouse are recommended. Enable browser hardware acceleration and WebGL 2. Quality can be set to **Smooth / Balanced / Fine**.
4. The first visit to character select and the map initializes GPU resources; allow a moment.

#### Option B: local-server edition

1. Requires **Node.js ≥ 22.12**. The repo includes the built `dist/`; double-click **`开始游戏.cmd`** to run `launch.mjs` with local Node. It serves `http://127.0.0.1:53187/` and stops when the window closes.
2. If `dist/` is missing, `开始游戏.cmd` runs the project's Vite build first (requires `npm ci`).
3. **Do not open `dist/index.html` by double-clicking** — it is the server-edition entry and must be served over HTTP.
4. **Single-file and local-server editions keep separate saves.** Use the same browser and the same entry to keep records; private mode, clearing site data, or moving the file may affect local saves.

#### Requirements

- Recent **Microsoft Edge** or **Google Chrome** on Windows / macOS / Linux with **WebGL 2** and hardware acceleration.
- Desktop keyboard + mouse recommended; 1280×720 or higher recommended.
- Local-server edition and development builds need **Node.js ≥ 22.12** and npm.
- Playing the game does not require Python, Blender, or a network connection.

### Your First Match

1. **Start with Shen Yan the Lampwright.** Walk up to a yellow lamp ahead and hold **E** to repair it. With a Clockwork Box, press **F** to add progress instantly (2 uses per match at start).
2. Light any **5 lamps**, choose a gate, hold **E** to raise it, then hold **E** to evacuate.
3. When only one survivor remains, they can also escape through the green-marked **tide well**.
4. Hold **Shift** to run and hold **C** to sneak. High tide rises every **56 s** with a **7 s** warning; hide in a locker, sneak, or stay within **9 m** of a lit lamp to avoid being revealed.
5. Lit lamps refill nearby teammates' stamina and grant a brief speed boost.
6. **Hunter**: press **LMB** or **J** to swing the soul lamp in the camera direction; two close-range hits down a survivor. Hold **E** to carry, then hold **E** at the red altar to bind. **Q** casts Shadowchase / Reversing Tide; **R** casts Echo. Every hit builds Lamp Might; you cannot attack with the lamp while carrying.
7. **Binding** lasts 34 s per stage; being bound again advances the stage directly, and stage three sinks the survivor. Unbound teammates can heal or raise you; while bound, teammates can rescue you. Downed survivors can crawl and hold **E** to self-recover once; while carried, hold **E** to struggle faster.
8. **Win conditions**: 3 or 4 survivors escape → survivors win; 0 or 1 escape → hunter wins; 2 escape → draw. Max match length is **6:30**; after the 5th lamp is lit, at most **100 s** remain. Anyone not evacuated when time expires sinks.
9. **Rating and rank**: rating comes from side result plus rescue, bind, and other contributions; local rank scales AI difficulty. There is no online ladder.

### Roles and Default Items

| Role | Class | Trait | Effect | Default item |
| --- | --- | --- | --- | --- |
| **Shen Yan** | Lampwright | Precision Gears | Guiding-lamp repair speed +**22%**. | Clockwork Box |
| **Ji Zhou** | Navigator | Tailwind | Running stamina cost −**38%**; vaults faster. | Wind Chime |
| **Lin Ling** | Physician | Rejuvenation | Rescue, heal, and raise speed +**50%**. | Medicine Vial |
| **Yu Shuo** | Courier | Afterglow | Post-hit speed boost lasts **1.5 s** longer; gate opening **30%** faster. | Dusk Mist Bottle |
| **Yandeng Ren** | Hunter | Soul Lamp | Project a lamp strike forward. Each hit grants 1 Lamp Might; 2 widens Echo range, 4 speeds up stride. | — |

**Survivor items**

| Item | Effect | Uses per match |
| --- | --- | --- |
| Clockwork Box | Near an unlit lamp, press **F** to repair **24%** instantly. | 2 |
| Medicine Vial | While injured, press **F** to return to healthy immediately. | 1 |
| Wind Chime | Press **F** for a **4 s** speed boost and remove exhaustion. | 2 |
| Dusk Mist Bottle | When the hunter is within **7 m**, press **F** to daze them for **2 s**. | 1 |

**Survivor traits (pick one)**: Shared Lamp (repair speed +30% when co-repairing with a teammate) / Night Flight (stamina recovery +45%) / Unquenched (protection after rescue extended to 9 s).

**Hunter traits (pick one)**: Silence (breaking pallets and sealing lamps +35% faster) / Ghost Step (carrying movement speed +16%) / Afterglow (lamp-hit recovery time −18%).

**Hunter powers**: Shadowchase (press **Q** to dash forward for 1.1 s, 12 s cooldown) / Reversing Tide (press **Q** to slow survivors within 13 m for 4 s, 20 s cooldown); press **R** to cast Echo.

**Hunter charms (pick one)**: Shattered Mirror (Echo mark lasts 3 s longer) / Black Wax (trait cooldown −20%) / Verdigris (each lamp seal removes an extra 9% progress).

**Local ranks**: Mist Shore → Glimmer → Piloting → Night Watch → Everlight → Star Crown (one tier per 100 rating). Full values and scoring rules are in [docs/GAMEPLAY.md](docs/GAMEPLAY.md).

### Controls

| Input | Action |
| --- | --- |
| **W A S D** | Move relative to the camera |
| **Mouse / arrow keys** | Rotate the camera. If the browser refuses pointer lock, drag; click the view to request lock again |
| **E** | Hold for the current interaction (lockers are a single click) |
| **Space** | Vault or drop pallets; the hunter can hold to smash a dropped pallet |
| **F / Q / R** | Survivor item / hunter trait / Echo |
| **Shift** | Run (hold) |
| **C** | Sneak (hold) |
| **Tab** | Hold to view the harbor map |
| **Esc / P** | Pause, settings, rules, or leave the match |
| **Spectating: Space / G** | Switch survivor / 6× speed simulation of remaining time |

### Repository Layout

```text
ember-lamp/
├─ 雾港残灯.html          # Single-file offline edition (double-click to play)
├─ 开始游戏.cmd           # Windows launcher for the local-server edition
├─ launch.mjs             # Static server (127.0.0.1:53187)
├─ index.html             # Server / development HTML entry
├─ export.mjs             # Single-file exporter (inlines JS, CSS, fonts, images, licenses)
├─ package.json           # Dependencies and scripts (three 0.180.0 / vite / esbuild / playwright)
├─ dist/                  # Vite-built server-edition static output
├─ src/                   # Game source (23 modules)
│  ├─ game.js / ai.js / map.js / data.js     # Pure simulation, AI, map, data
│  ├─ actors.js / actor-*.js                 # Skinned characters and procedural modelling
│  ├─ harbor*.js / weather.js                # Harbor geometry, materials, weather
│  ├─ world.js / effects.js / sound.js       # Camera, effects, Web Audio
│  ├─ main.js / menus.js / hud.js / icons.js # Input, UI, HUD, icons
│  └─ style.css                              # UI styling
├─ public/                # Font subsets, key/scene art, Three.js / OFL licenses
├─ art/                   # Key-art and font-subset generators (Python)
├─ tests/                 # 9 rule tests, 500-match simulation, browser and victory regressions
├─ screenshots/           # 29 gameplay / result / key-art screenshots
├─ docs/                  # Complete bilingual documentation (see below)
└─ .github/workflows/ci.yml
```

### Development and Verification

**Node.js ≥ 22.12** recommended. Install with `npm ci` (this project also documents an isolated, SHA-512-verified npm workflow in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)).

```bash
# Development preview
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5186

# Build: single-file offline edition + server edition
node export.mjs
node node_modules/vite/bin/vite.js build

# Tests: rule tests, 500-match simulation, offline browser regression, five-seat victory regression
node --test tests/game.test.mjs
node tests/simulate.mjs 500
node tests/browser.mjs offline
node tests/victories.mjs

# Server-edition browser regression (start the local server first)
node tests/browser.mjs
node tests/rounds.mjs
```

**Verification summary (re-run in this repository)**

- `node --test tests/game.test.mjs`: **9 / 9 passed** (terrain reachability, lamp repair and gates, last-survivor tide well, attacks and binding, healing/self-recovery, items and lockers, pallet vaulting, tide and timer, crate-collision regression, five-seat AI full match).
- `node tests/simulate.mjs 50`: **0 errors, 0 unfinished, 0 out-of-bounds**; escape-count distribution `[8, 11, 16, 15, 0]`. The original 500-match sample was `53 / 94 / 229 / 121 / 3` (0–4 escapes), with no anomalies.
- Browser regressions (`browser.mjs` / `rounds.mjs` / `victories.mjs`) use local Edge + Playwright and cover page load, five-seat loadouts, both sides' abilities, map, pause/exit, accelerated results, records after refresh, and five legal keyboard-only victory paths. Full matrix in [docs/TESTING.md](docs/TESTING.md).

### Documentation

| Document | Contents |
| --- | --- |
| [docs/GAMEPLAY.md](docs/GAMEPLAY.md) | **Gameplay manual**: rules, roles, items, traits, charms, tide, binding, scoring, ranks, and tips (bilingual) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | **Architecture**: module map, 60 Hz simulation, procedural harbor/characters, audio synthesis, single-file export, storage |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | **Development guide**: environment, install, dev server, builds, art scripts, troubleshooting |
| [docs/TESTING.md](docs/TESTING.md) | **Testing**: full matrix, how to run, fresh results, known limits |
| [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md) | **Screenshot index**: all 29 captures with bilingual captions |
| [docs/CREDITS.md](docs/CREDITS.md) | **Credits and provenance**: original work, Transagent AI assistance, third-party components |
| [docs/FAQ.md](docs/FAQ.md) | **FAQ**: entry differences, saves, browsers, performance, multiplayer, licensing |
| [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Third-party license texts (Three.js MIT, font OFL) |
| [CHANGELOG.md](CHANGELOG.md) | Release history |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guide |
| [SECURITY.md](SECURITY.md) | Security notes and vulnerability reporting |
| [AGENTS.md](AGENTS.md) | Repository conventions for AI coding agents |

### License and Credits

- Project source and documentation are licensed under the **MIT License** — see [LICENSE](LICENSE).
- Runtime dependency **Three.js 0.180.0** (MIT); font subsets **Cinzel**, **Ma Shan Zheng**, and **Noto Serif SC** (SIL Open Font License 1.1). License texts are preserved in `public/`, `public/type/`, and the single file's `<template id="licenses">` — see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Characters, scenes, key art, animation, and sound are produced by project code / local scripts, with no third-party audio or online asset services; production was assisted by **Transagent**.
- Issues are welcome. Please do not add third-party art, audio, or commercial assets without confirmed permission.