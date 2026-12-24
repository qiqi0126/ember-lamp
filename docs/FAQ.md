# 常见问题 · FAQ

> 关于入口、存档、浏览器、玩法与许可的常见问题。中英双语。
>
> Common questions about entries, saves, browsers, gameplay, and licensing. Bilingual.

---

## 简体中文

### 1. 两个入口有什么区别？我该用哪个？

- **`雾港残灯.html`（单文件离线版）**：推荐首选。一个文件包含全部 JS、CSS、字体、图片与许可证，双击即可用 Edge / Chrome 打开，断网也能玩。
- **`开始游戏.cmd` / `npm start`（本地服务版）**：由本机 Node 在 `http://127.0.0.1:53187/` 提供 `dist/` 静态服务，适合开发调试或需要 HTTP 来源的场景。
- 两者**存档互不相通**。请固定使用同一个入口、同一个浏览器。

### 2. 为什么双击 `dist/index.html` 打不开或白屏？

`dist/index.html` 是服务版入口，脚本与资源通过绝对路径从站点根加载；`file://` 直接打开会找不到资源。请使用 `开始游戏.cmd` / `npm start` 启动本地服务，或直接双击单文件 `雾港残灯.html`。

### 3. 为什么单文件版和服务版的战绩不一样？

浏览器按来源隔离本地存储：单文件是 `file://`，服务版是 `http://127.0.0.1:53187`，因此战绩、设置与段位各自独立。若想保留记录，不要随意移动单文件位置、更换入口、切换浏览器或清理站点数据；隐私模式通常不保留本地存储。

### 4. 游戏需要联网或注册账号吗？

不需要。游戏没有账号、后端、遥测、广告、内购或在线排行榜；单文件版断网可玩。游戏内所有素材与音频都在本地生成或随文件内联。

### 5. 支持手机或手柄吗？

本项目面向桌面键鼠设计：推荐 1280×720 及以上分辨率、近期版 Edge / Chrome、开启硬件加速与 WebGL 2。没有触屏或手柄适配。没有联机对战或在线匹配；猎手与其余求生者由本机 AI 补齐。

### 6. 画面卡顿、黑屏或提示 WebGL 2 怎么办？

1. 确认浏览器已开启「使用硬件加速」并重启浏览器；
2. 更新显卡驱动，或换用近期版 Microsoft Edge / Google Chrome；
3. 在设置中把画质调到「流畅」；
4. 首次进入选角与地图会初始化显卡资源，请等待片刻再操作；
5. 关闭占用 GPU 的其他程序或浏览器标签页。

### 7. 鼠标无法转动镜头 / 视角被锁住？

浏览器可能拒绝指针锁定。此时可以按住鼠标拖动来转动视角；单击游戏画面可重新申请指针锁定。按 **Esc / P** 可暂停并调整设置。

### 8. 本地段位会影响联机排名吗？

不会。本作没有联网排位。本地段位只影响人机（AI）难度；积分由阵营胜负与救援、缚魂等贡献计算，规则见 [GAMEPLAY.md](GAMEPLAY.md)。

### 9. 端口 53187 被占用怎么办？

若占用者是同一个游戏服务，`launch.mjs` 会检测到并直接打开已有页面；若被其他程序占用，请关闭占用程序，或直接使用单文件离线版。

### 10. 可以重新生成封面或字体吗？

可以，但需要额外 Python 库：`python -I art/cover.py`（Pillow、NumPy、aggdraw）与 `python -I art/fonts.py`（fontTools、Brotli 与 `@fontsource` 依赖）。具体见 [DEVELOPMENT.md](DEVELOPMENT.md)。

### 11. 可以商用、修改或再分发吗？

源码与文档采用 **MIT License**，请保留版权与许可声明。随附的 Three.js（MIT）与三套字体（SIL OFL 1.1）需保留各自许可证；详见 [LICENSE](../LICENSE) 与 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。游戏内界面与角色文本为简体中文。

### 12. 游戏是谁制作的？使用了 AI 吗？

本项目由项目作者创作与维护，制作过程使用 **Transagent** 辅助设计、编程与迭代（生成式 AI 辅助创作）。角色、场景、封面、动画与声音均由项目内代码与本地脚本生成；详见 [CREDITS.md](CREDITS.md)。

### 13. 测试脚本需要什么环境？

规则单测与模拟只需要 Node.js；浏览器回归使用 Playwright + 本机 Microsoft Edge，并需要桌面 GPU 会话。详见 [TESTING.md](TESTING.md)。

---

## English

### 1. What is the difference between the two entries? Which should I use?

- **`雾港残灯.html` (single-file offline edition)**: recommended. One file contains all JS, CSS, fonts, images, and licenses; double-click with Edge / Chrome and it runs offline.
- **`开始游戏.cmd` / `npm start` (local-server edition)**: local Node serves `dist/` at `http://127.0.0.1:53187/`, useful for development or when an HTTP origin is needed.
- The two **do not share saves**. Pick one entry and one browser and stay with them.

### 2. Why does double-clicking `dist/index.html` fail or show a blank page?

`dist/index.html` is the server-edition entry; scripts and assets load from the site root via absolute paths, which `file://` cannot resolve. Start the local server via `开始游戏.cmd` / `npm start`, or double-click the single file `雾港残灯.html` instead.

### 3. Why are records different between single-file and server editions?

Browsers isolate local storage by origin: the single file is `file://`, the server edition is `http://127.0.0.1:53187`, so records, settings, and ranks are separate. To keep records, avoid moving the file, switching entries or browsers, or clearing site data; private mode generally does not retain local storage.

### 4. Does the game need the internet or an account?

No. There are no accounts, backend, telemetry, ads, purchases, or online ladders; the single-file edition runs offline. All assets and audio are generated locally or inlined in the file.

### 5. Are mobile or gamepads supported?

This project targets desktop keyboard + mouse: 1280×720 or higher, recent Edge / Chrome, hardware acceleration and WebGL 2. There is no touch or gamepad adaptation. There is no online multiplayer or matchmaking; the hunter and remaining survivors are filled by local AI.

### 6. Stutter, black screen, or a WebGL 2 warning — what should I do?

1. Make sure the browser has hardware acceleration enabled and restart it;
2. Update GPU drivers, or switch to a recent Microsoft Edge / Google Chrome;
3. Set quality to Smooth in Settings;
4. The first entry to character select and the map initializes GPU resources — wait a moment;
5. Close other GPU-heavy apps or tabs.

### 7. The mouse won't rotate the camera / pointer lock is refused?

Browsers may refuse pointer lock. Drag with the mouse held down to rotate the view; click the game view to request pointer lock again. Press **Esc / P** to pause and adjust settings.

### 8. Does local rank affect online ranking?

No. There is no online ladder. Local rank only scales AI difficulty; rating comes from side result plus rescue/bind contributions — see [GAMEPLAY.md](GAMEPLAY.md).

### 9. Port 53187 is already in use — what now?

If the existing listener is the same game server, `launch.mjs` detects and opens it directly. If another program holds the port, close that program or use the single-file offline edition.

### 10. Can I regenerate key art or fonts?

Yes, with extra Python libraries: `python -I art/cover.py` (Pillow, NumPy, aggdraw) and `python -I art/fonts.py` (fontTools, Brotli, and `@fontsource` packages). See [DEVELOPMENT.md](DEVELOPMENT.md).

### 11. Can I use it commercially, modify it, or redistribute it?

Source and documentation are under the **MIT License** — keep the copyright and permission notice. Bundled Three.js (MIT) and three font families (SIL OFL 1.1) keep their own licenses; see [LICENSE](../LICENSE) and [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md). In-game UI and character text are Simplified Chinese.

### 12. Who made the game? Was AI used?

The project is authored and maintained by its creator, with **Transagent** assisting design, programming, and iteration (generative AI-assisted creation). Characters, scenes, key art, animation, and sound are produced by project code and local scripts; see [CREDITS.md](CREDITS.md).

### 13. What does the test suite need?

Rule tests and simulation need only Node.js; browser regressions use Playwright + local Microsoft Edge in a desktop GPU session. See [TESTING.md](TESTING.md).