# 开发指南 · Development Guide

> 面向本地开发、构建、素材重制与发布的完整指南。中英双语。
>
> Complete guide for local development, builds, asset regeneration, and release. Bilingual.

---

## 简体中文

### 1. 环境要求

| 工具 | 版本 / 说明 |
| --- | --- |
| **Node.js** | ≥ 22.12（推荐 22 LTS 或更新） |
| **npm** | 随 Node 安装（本机测试版本 10.9.8） |
| 浏览器 | 近期版本 Microsoft Edge 或 Google Chrome，支持 WebGL 2 |
| Python（仅素材脚本） | Python 3 + Pillow、NumPy、aggdraw（`art/cover.py`）；fontTools、Brotli（`art/fonts.py`） |
| Git | 任意近期版本 |

> 运行游戏不需要 Python；只有重新生成封面或字体子集时才需要 Python 依赖。

### 2. 安装依赖

```bash
npm ci
```

- 依赖锁定在 `package-lock.json`：`three@0.180.0`、`vite@^7.1.7`、`esbuild@^0.28.2`、`playwright@^1.55.0`，以及 `@fontsource/cinzel`、`@fontsource/ma-shan-zheng`、`@fontsource/noto-serif-sc`（字体子集脚本使用）。
- 原制作环境曾遇到全局 npm 缺失 `node-gyp` 的情况，因此在工程内保留了经 SHA-512 校验的隔离 npm 方案；在标准 Node.js 环境中直接 `npm ci` 即可，无需使用隔离方案。

### 3. 开发预览

```bash
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5186
```

- 打开终端输出的 `http://127.0.0.1:5186/`。
- 入口为根目录 `index.html`，加载 `/src/main.js`、`/src/style.css`、`/type/*`、`/art/harbor.webp` 与 `/mark.svg`（由 Vite 映射到 `public/`）。
- 也可以直接打开根目录的 `雾港残灯.html` 复查单文件构建，但开发时请用 Vite 服务以保留模块热更新与源码映射。

### 4. 构建

```bash
# 1) 重新生成单文件离线版 雾港残灯.html
node export.mjs

# 2) 构建服务版到 dist/
node node_modules/vite/bin/vite.js build

# 或一次完成两项（npm scripts）
npm run build

# 仅导出单文件
npm run portable
```

- `export.mjs` 使用 esbuild 将 `src/main.js` 打成 IIFE，内联 CSS、字体、`/mark.svg` 与页面图片，注入 Three.js 与字体许可证模板，输出根目录 `雾港残灯.html`。
- Vite 构建输出 `dist/`；`开始游戏.cmd` / `launch.mjs` 直接提供该目录的静态服务（`http://127.0.0.1:53187/`）。
- 构建产物均已提交到仓库，便于直接游玩与离线分发；修改源码后请用上述命令重新生成，不要手工编辑压缩后的文件。

### 5. 本地服务版启动

```bash
npm start
# 等价于 node launch.mjs
```

- `launch.mjs` 只监听 `127.0.0.1:53187`，并设置 `X-Content-Type-Options: nosniff`、`Cache-Control: no-cache` 与路径越界保护。
- 如果端口已被同一游戏实例占用，脚本会直接打开已有服务；否则报错退出。
- Windows 用户可直接双击 `开始游戏.cmd`；若 `dist/index.html` 不存在，脚本会自动先执行 Vite 构建。
- 传 `--no-open` 可禁止自动打开浏览器（用于自动化或服务器环境）。

### 6. 测试命令

```bash
# 规则单测（9 项）
node --test tests/game.test.mjs

# 批量模拟（参数为局数；约 20 Hz 抽样）
node tests/simulate.mjs 500

# 单文件离线浏览器回归（本机 Edge + Playwright）
node tests/browser.mjs offline

# 五席合法键盘路径通关回归（使用离线单文件）
node tests/victories.mjs

# 服务版浏览器回归（需先启动本地服务）
node tests/browser.mjs
node tests/rounds.mjs

# npm scripts
npm test
npm run test:browser
npm run test:rounds
```

- 浏览器测试默认启动本机 **Microsoft Edge**（Playwright `channel: 'msedge'`）；在无 Edge 的 Linux 环境可改用 Playwright 自带 Chromium（需相应修改测试脚本或安装浏览器）。
- 浏览器测试会将截图写入 `qa-output/`（已加入 `.gitignore`）；仓库中已提交的正式截图位于 `screenshots/`。

### 7. 重新生成素材（可选）

```bash
# 重新生成封面 / 场景图（Pillow + NumPy + aggdraw）
python -I art/cover.py

# 重新生成字体子集（fontTools + Brotli + @fontsource 包）
python -I art/fonts.py
```

- 脚本使用 `-I` 隔离模式运行，避免用户级 Python 包干扰。
- 生成结果位于 `public/art/harbor.webp`、`public/type/` 等路径；运行游戏不需要 Python 或任何构建步骤。

### 8. 目录与改动约定

- 源码在 `src/`；样式在 `src/style.css`；字体与美术资源在 `public/`；Python 素材脚本在 `art/`；测试在 `tests/`。
- 规则数据集中在 `src/data.js`；修改交互阈值、角色或道具时同步更新测试。
- `dist/` 与 `雾港残灯.html` 是构建产物：由脚本生成后提交，用于直接游玩。
- 不要在 `public/` 中添加无授权的第三方字体、音频或图片；新增 OFL 字体需同时加入许可证文件。
- 文档保持中英双语同步。

### 9. 故障排查

| 现象 | 原因与处理 |
| --- | --- |
| 双击 `dist/index.html` 页面空白或脚本报错 | 服务版入口必须经 HTTP 访问；请用 `开始游戏.cmd` / `npm start`，或直接双击单文件 `雾港残灯.html`。 |
| 单文件版与服务版战绩不同 | 两者来源（`file://` 与 `http://127.0.0.1:53187`）不同，本地存储隔离；选定一个入口并固定使用。 |
| 画面黑屏、卡顿或提示 WebGL 2 | 在浏览器设置中开启硬件加速，更新显卡驱动，或改用近期版 Edge / Chrome；将画质调到「流畅」再试。首次进入选角/地图会初始化显卡资源。 |
| 鼠标无法锁定视角 | 浏览器拒绝指针锁定是可预期行为：可拖动鼠标转动视角，单击画面重新申请锁定。 |
| `npm ci` 失败 | 确认 Node.js ≥ 22.12；检查网络与代理；删除 `node_modules` 后重试。 |
| 端口 53187 被占用 | 若已有同一游戏服务，`launch.mjs` 会直接复用；若是其他程序占用，请关闭占用程序。 |
| `tests/browser.mjs` 失败 | 确认已安装本机 Microsoft Edge；无头/远程环境可能缺少 GPU，请在本机桌面会话中运行。 |

### 10. 发布检查清单

- [ ] `node --test tests/game.test.mjs` 全部通过
- [ ] `node tests/simulate.mjs 500` 无异常
- [ ] `node export.mjs` 与 `node node_modules/vite/bin/vite.js build` 成功
- [ ] 单文件版在断网 Edge/Chrome 中可打开并完成一局
- [ ] `README.md`、`docs/`、`CHANGELOG.md` 中英同步
- [ ] 未引入无授权的第三方素材
- [ ] GitHub Actions CI 通过

---

## English

### 1. Requirements

| Tool | Version / Notes |
| --- | --- |
| **Node.js** | ≥ 22.12 (22 LTS or newer recommended) |
| **npm** | Ships with Node (tested locally with 10.9.8) |
| Browser | Recent Microsoft Edge or Google Chrome with WebGL 2 |
| Python (art scripts only) | Python 3 + Pillow, NumPy, aggdraw (`art/cover.py`); fontTools, Brotli (`art/fonts.py`) |
| Git | Any recent version |

> Playing the game needs no Python; Python packages are only required to regenerate key art or font subsets.

### 2. Install

```bash
npm ci
```

- Dependencies are locked in `package-lock.json`: `three@0.180.0`, `vite@^7.1.7`, `esbuild@^0.28.2`, `playwright@^1.55.0`, plus `@fontsource/cinzel`, `@fontsource/ma-shan-zheng`, and `@fontsource/noto-serif-sc` (used by the font-subset script).
- The original build environment hit a global npm missing `node-gyp`; that workspace kept an isolated, SHA-512-verified npm. On a standard Node.js setup, `npm ci` is all you need.

### 3. Dev Preview

```bash
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5186
```

- Open the printed `http://127.0.0.1:5186/`.
- The root `index.html` loads `/src/main.js`, `/src/style.css`, `/type/*`, `/art/harbor.webp`, and `/mark.svg` (served from `public/` by Vite).
- You can also open the root `雾港残灯.html` to check the single-file build, but use the Vite server while developing for modules and source maps.

### 4. Build

```bash
# 1) Regenerate the single-file offline edition 雾港残灯.html
node export.mjs

# 2) Build the server edition into dist/
node node_modules/vite/bin/vite.js build

# Or both (npm script)
npm run build

# Single-file export only
npm run portable
```

- `export.mjs` bundles `src/main.js` as an IIFE with esbuild, inlines CSS, fonts, `/mark.svg`, and page images, embeds the Three.js and font license template, and writes `雾港残灯.html` at the repo root.
- Vite writes `dist/`; `开始游戏.cmd` / `launch.mjs` serve that directory at `http://127.0.0.1:53187/`.
- Build outputs are committed for direct play and offline distribution. After source changes, regenerate them with the commands above — never edit minified output by hand.

### 5. Run the Local-Server Edition

```bash
npm start
# same as: node launch.mjs
```

- `launch.mjs` binds `127.0.0.1:53187` only, sets `X-Content-Type-Options: nosniff`, `Cache-Control: no-cache`, and enforces a path-traversal guard.
- If the port is already held by the same game instance, it opens the existing service; otherwise it fails fast.
- On Windows, double-click `开始游戏.cmd`; if `dist/index.html` is missing the script runs the Vite build first.
- Pass `--no-open` to skip launching the browser (useful in automation or headless setups).

### 6. Test Commands

```bash
# Rule unit tests (9)
node --test tests/game.test.mjs

# Batch simulation (argument = match count; ~20 Hz sampling)
node tests/simulate.mjs 500

# Single-file offline browser regression (local Edge + Playwright)
node tests/browser.mjs offline

# Five-seat victory regression through legal keyboard paths (offline single file)
node tests/victories.mjs

# Server-edition browser regressions (start the local server first)
node tests/browser.mjs
node tests/rounds.mjs

# npm scripts
npm test
npm run test:browser
npm run test:rounds
```

- Browser tests launch local **Microsoft Edge** (`channel: 'msedge'` in Playwright). On Linux without Edge, switch to Playwright's bundled Chromium (adjust the test launcher or install the browser).
- Browser tests write screenshots to `qa-output/` (git-ignored); committed release screenshots live in `screenshots/`.

### 7. Regenerate Art (Optional)

```bash
# Regenerate key art / scene art (Pillow + NumPy + aggdraw)
python -I art/cover.py

# Regenerate font subsets (fontTools + Brotli + @fontsource packages)
python -I art/fonts.py
```

- Scripts run in isolated mode (`-I`) to avoid user-site Python packages.
- Outputs land in `public/art/harbor.webp`, `public/type/`, etc. Running the game needs neither Python nor a build step.

### 8. Layout and Conventions

- Source in `src/`; styles in `src/style.css`; fonts and art in `public/`; Python art scripts in `art/`; tests in `tests/`.
- Rules data is centralized in `src/data.js`; when changing interaction thresholds, roles, or items, update tests too.
- `dist/` and `雾港残灯.html` are build outputs: regenerate with scripts and commit for immediate play.
- Do not add unlicensed third-party fonts, audio, or images to `public/`; any new OFL font must ship its license file.
- Keep Chinese and English documentation in sync.

### 9. Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| Double-clicking `dist/index.html` shows a blank page or script errors | The server entry must be served over HTTP. Use `开始游戏.cmd` / `npm start`, or double-click the single file `雾港残灯.html` instead. |
| Saves differ between single-file and server editions | They are different origins (`file://` vs `http://127.0.0.1:53187`) with separate local storage. Pick one entry and stay with it. |
| Black screen, stutter, or WebGL 2 warning | Enable browser hardware acceleration, update GPU drivers, or use a recent Edge / Chrome; try the Smooth quality tier. First entry to select/map initializes GPU resources. |
| Mouse cannot lock the camera | Pointer-lock refusal is expected in some browsers: drag to look around and click the view to request lock again. |
| `npm ci` fails | Ensure Node.js ≥ 22.12; check network/proxy; remove `node_modules` and retry. |
| Port 53187 is busy | If it is the same game server, `launch.mjs` reuses it; otherwise close the process holding the port. |
| `tests/browser.mjs` fails | Ensure Microsoft Edge is installed; headless/remote sessions may lack GPU — run in a local desktop session. |

### 10. Release Checklist

- [ ] `node --test tests/game.test.mjs` passes
- [ ] `node tests/simulate.mjs 500` reports no anomalies
- [ ] `node export.mjs` and `node node_modules/vite/bin/vite.js build` succeed
- [ ] The single-file edition opens offline in Edge/Chrome and completes a match
- [ ] `README.md`, `docs/`, and `CHANGELOG.md` are bilingual and in sync
- [ ] No unlicensed third-party assets added
- [ ] GitHub Actions CI passes