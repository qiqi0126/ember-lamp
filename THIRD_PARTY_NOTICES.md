# 第三方声明 · Third-Party Notices

> 本文件汇总随《雾港残灯 · Ember Lamp》分发或构建使用的第三方组件与许可证说明。中英双语。
>
> Summary of third-party components and licenses distributed with or used to build **Ember Lamp**. Bilingual.

---

## 简体中文

### 1. Three.js（MIT）

- 版本：`0.180.0`
- 用途：WebGL 2 三维渲染
- 许可证全文随项目分发：`public/THREE-LICENSE.txt`、`dist/THREE-LICENSE.txt`，以及单文件 `雾港残灯.html` 内 `<template id="licenses">`
- 许可证文本：

```text
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

### 2. 字体（SIL Open Font License 1.1）

项目使用 `@fontsource` 提供的三套开源字体子集，完整 OFL 1.1 文本随仓库与单文件许可证模板分发：

| 字体 | 包名 | 许可证文件 |
| --- | --- | --- |
| Cinzel | `@fontsource/cinzel` | `public/type/cinzel-LICENSE.txt` |
| Ma Shan Zheng（马善政） | `@fontsource/ma-shan-zheng` | `public/type/ma-shan-zheng-LICENSE.txt` |
| Noto Serif SC（思源宋体） | `@fontsource/noto-serif-sc` | `public/type/noto-serif-sc-LICENSE.txt` |

OFL 1.1 要点：允许自由使用、研究、修改与再分发（包括嵌入与打包），但不得单独出售字体本身；修改后的字体不得使用原作者保留字体名；分发时必须附带本许可证与版权声明。

### 3. 运行时与构建工具

| 组件 | 许可证 | 是否随运行时分发 |
| --- | --- | --- |
| Three.js 0.180.0 | MIT | 是（内联进单文件与服务版 bundle） |
| Cinzel / Ma Shan Zheng / Noto Serif SC 子集 | SIL OFL 1.1 | 是（`public/type/` / 单文件 data URL） |
| Vite 7 | MIT | 否（仅构建） |
| esbuild | MIT | 否（仅构建） |
| Playwright | Apache-2.0 | 否（仅测试） |
| Node.js `node:test` | MIT | 否（仅测试） |
| Pillow / NumPy / aggdraw / fontTools / Brotli | 各自开源许可证 | 否（仅制作期素材脚本） |

### 4. 原创内容

- `src/` 游戏源码、`art/` 素材脚本、`public/` 中由项目生成的封面图 `art/harbor.webp` 与 `mark.svg`、全部文档与截图均为本项目原创。
- 全部音效与音乐由 `src/sound.js` 在运行时合成，无第三方音频素材。

---

## English

### 1. Three.js (MIT)

- Version: `0.180.0`
- Purpose: WebGL 2 3D rendering
- Full license text is distributed at `public/THREE-LICENSE.txt`, `dist/THREE-LICENSE.txt`, and in the single file's `<template id="licenses">`.
- License text:

```text
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

### 2. Fonts (SIL Open Font License 1.1)

Three open-source font subsets from `@fontsource` are used; the full OFL 1.1 text ships in the repository and single-file license template:

| Font | Package | License file |
| --- | --- | --- |
| Cinzel | `@fontsource/cinzel` | `public/type/cinzel-LICENSE.txt` |
| Ma Shan Zheng | `@fontsource/ma-shan-zheng` | `public/type/ma-shan-zheng-LICENSE.txt` |
| Noto Serif SC | `@fontsource/noto-serif-sc` | `public/type/noto-serif-sc-LICENSE.txt` |

OFL 1.1 key points: free to use, study, modify, and redistribute (including embedding and bundling), but the fonts may not be sold by themselves; modified fonts may not use reserved font names; the license and copyright notice must accompany redistribution.

### 3. Runtime and Build Tools

| Component | License | Distributed at runtime? |
| --- | --- | --- |
| Three.js 0.180.0 | MIT | Yes (inlined into single file and server bundle) |
| Cinzel / Ma Shan Zheng / Noto Serif SC subsets | SIL OFL 1.1 | Yes (`public/type/` / single-file data URLs) |
| Vite 7 | MIT | No (build only) |
| esbuild | MIT | No (build only) |
| Playwright | Apache-2.0 | No (tests only) |
| Node.js `node:test` | MIT | No (tests only) |
| Pillow / NumPy / aggdraw / fontTools / Brotli | Respective open-source licenses | No (production-time art scripts only) |

### 4. Original Content

- Game source under `src/`, art scripts under `art/`, generated key art `art/harbor.webp` and `mark.svg` in `public/`, all documentation and screenshots are original to this project.
- All sound effects and music are synthesized at runtime by `src/sound.js`; no third-party audio assets are included.