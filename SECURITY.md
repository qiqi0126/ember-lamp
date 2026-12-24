# 安全说明 · Security Policy

> 中英双语。
>
> Bilingual.

---

## 简体中文

### 运行模型

- 《雾港残灯 · Ember Lamp》是纯本地游戏：没有账号、后端、遥测、广告、内购或在线排行榜。
- 单文件版 `雾港残灯.html` 断网可玩；服务版只由 `launch.mjs` 监听回环地址 `127.0.0.1:53187`，仅提供 `dist/` 的只读静态文件，并校验路径越界。
- 战绩、设置与本地段位保存在浏览器本地存储；不会上传到任何服务器。

### 受支持版本

| 版本 | 是否支持安全修复 |
| --- | --- |
| 1.0.x | 是 |

### 报告漏洞

- 请优先使用 GitHub 仓库的 **Security → Report a vulnerability**（私密漏洞报告）提交，不要在公开 Issue 中披露可利用细节或任何敏感信息。
- 报告中请说明：受影响版本、复现步骤、影响范围与建议修复。
- 请勿在报告中附带个人凭据、Cookie 或无关的本地文件。

### 范围

**在范围内**：单文件版 / 服务版代码执行、XSS、`launch.mjs` 路径穿越或监听范围问题、构建脚本注入、本地存储处理缺陷。

**不在范围内**：浏览器或 Three.js 上游漏洞（请报告给对应项目）、依赖拒绝服务、用户本机恶意软件、需物理访问的攻击、社会工程。

---

## English

### Runtime Model

- **Ember Lamp (雾港残灯)** is a purely local game: no accounts, backend, telemetry, ads, purchases, or online ladders.
- The single-file edition `雾港残灯.html` runs offline; the server edition binds loopback only (`127.0.0.1:53187`) via `launch.mjs`, serves read-only static files from `dist/`, and guards against path traversal.
- Records, settings, and local ranks live in browser local storage and are never uploaded.

### Supported Versions

| Version | Security fixes |
| --- | --- |
| 1.0.x | Yes |

### Reporting a Vulnerability

- Prefer **Security → Report a vulnerability** (private reporting) on the GitHub repository; do not disclose exploit details or sensitive information in a public issue.
- Include affected version, reproduction steps, impact, and suggested fix.
- Never include personal credentials, cookies, or unrelated local files.

### Scope

**In scope**: code execution in single-file/server editions, XSS, `launch.mjs` path traversal or bind-scope issues, build script injection, local-storage handling flaws.

**Out of scope**: upstream browser or Three.js vulnerabilities (report to those projects), dependency denial-of-service, user-device malware, attacks requiring physical access, social engineering.