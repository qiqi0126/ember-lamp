# 贡献指南 · Contributing

> 欢迎提交 Issue 与 Pull Request。中英双语。
>
> Issues and pull requests are welcome. Bilingual.

---

## 简体中文

### 开始之前

- 先阅读 [README.md](README.md)、[docs/GAMEPLAY.md](docs/GAMEPLAY.md)、[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) 与 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)。
- 游戏内界面为简体中文；文档需保持中英双语同步。
- 请勿提交无授权的第三方美术、字体、音频或移植素材。

### 开发流程

1. Fork 仓库并从 `main` 创建分支：`feat/xxx`、`fix/xxx` 或 `docs/xxx`。
2. 安装依赖：`npm ci`（Node.js ≥ 22.12）。
3. 修改源码并运行测试：

   ```bash
   node --test tests/game.test.mjs
   node tests/simulate.mjs 500
   node tests/browser.mjs offline
   node tests/victories.mjs
   ```

4. 如果修改了源码，请重新生成构建产物：

   ```bash
   node export.mjs
   node node_modules/vite/bin/vite.js build
   ```

5. 提交 Pull Request，说明改动、测试结果与是否更新文档。

### 代码约定

- 保持纯模拟层（`src/game.js`、`ai.js`、`map.js`、`data.js`）不依赖 Three.js 与 DOM，确保 Node.js 测试可直接运行。
- 修改规则、数值、角色或交互时，为 `tests/game.test.mjs` 增加或更新用例，并确认 `simulate.mjs` 无异常。
- 新增界面文本时保持简体中文；若涉及新资源，确认许可证并更新 `THIRD_PARTY_NOTICES.md`。
- 禁止手工编辑 `dist/` 与 `雾港残灯.html` 中的压缩代码；使用构建脚本重新生成。
- 提交信息建议采用 `feat:`、`fix:`、`docs:`、`test:`、`chore:` 前缀。

### 报告问题

请使用仓库的 Issue 模板，附上：

- 复现步骤、预期结果与实际结果；
- 浏览器版本、操作系统、画质档位与入口（单文件 / 服务版）；
- 浏览器控制台报错截图或文本（如有）；
- 是否可稳定复现。

---

## English

### Before You Start

- Read [README.md](README.md), [docs/GAMEPLAY.md](docs/GAMEPLAY.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).
- In-game UI text is Simplified Chinese; documentation must stay bilingual.
- Do not submit unlicensed third-party art, fonts, audio, or ported assets.

### Workflow

1. Fork the repo and branch from `main`: `feat/xxx`, `fix/xxx`, or `docs/xxx`.
2. Install: `npm ci` (Node.js ≥ 22.12).
3. Edit source and run tests:

   ```bash
   node --test tests/game.test.mjs
   node tests/simulate.mjs 500
   node tests/browser.mjs offline
   node tests/victories.mjs
   ```

4. If you changed source, rebuild the outputs:

   ```bash
   node export.mjs
   node node_modules/vite/bin/vite.js build
   ```

5. Open a pull request describing the change, test results, and documentation updates.

### Conventions

- Keep the pure simulation layer (`src/game.js`, `ai.js`, `map.js`, `data.js`) free of Three.js and DOM dependencies so Node.js tests keep running directly.
- When changing rules, values, roles, or interactions, add or update cases in `tests/game.test.mjs` and confirm `simulate.mjs` reports no anomalies.
- Keep in-game text in Simplified Chinese; for new assets, verify licensing and update `THIRD_PARTY_NOTICES.md`.
- Never hand-edit minified code in `dist/` or `雾港残灯.html`; regenerate with build scripts.
- Conventional commit prefixes (`feat:`, `fix:`, `docs:`, `test:`, `chore:`) are recommended.

### Reporting Issues

Use the repository issue templates and include:

- reproduction steps, expected result, and actual result;
- browser version, OS, quality tier, and entry (single file / server edition);
- console error text or screenshot if available;
- whether the issue reproduces reliably.