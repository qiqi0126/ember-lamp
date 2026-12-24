# 玩法手册 · Gameplay Manual

> 《雾港残灯 · Ember Lamp》完整规则与数值手册。本文档中英双语；游戏内界面为简体中文，英文角色/道具名称为描述性译名。
>
> Complete rules and values for **Ember Lamp (雾港残灯)**. This document is bilingual (Simplified Chinese + English); in-game UI text is Simplified Chinese, and English names are descriptive translations.

---

## 简体中文

### 1. 对局概览

- **人数与阵营**：每局 5 席 —— 4 名求生者 vs 1 名猎手。玩家选择 1 席，其余 4 席由本机 AI 补齐；也可以选择猎手单独对抗 4 名 AI 求生者。
- **地图**：64 m × 64 m 的旧港区。每局按种子生成镜像布局、灯机与潮井位置；带屋顶的巷道、货箱、木障、柜子、闸门与红色祭坛构成追逐空间。
- **目标**：求生者点亮任意 **5 台灯机**、抬起一扇闸门并撤离；猎手阻止求生者，通过击倒、扛起与缚魂使其沉没。
- **时限**：单局最长 **6 分 30 秒**；第 5 台灯机点亮后，最多再计 **100 秒**倒计时。时间耗尽时尚未撤离的求生者沉没。
- **无联机**：没有账号、服务器、在线排位或联机对战；战绩与段位保存在浏览器本地存储中。

### 2. 对局流程

1. **开局**：选择阵营与角色并确认配装（求生者：角色 + 初始道具 + 三选一特质；猎手：三选一特质 + 三选一饰品）。
2. **修灯**：求生者靠近灯机按住 **E** 修复。灯机可被猎手封灯（按交互键，基础 1.65 秒）削减进度；点亮后发出灯光，成为安全区与增益源。
3. **抬闸与撤离**：任意 5 台灯机点亮后，闸门可开启。求生者走到闸门前按住 **E** 抬闸（基础 9 秒），再按住 **E** 乘船撤离（基础 0.35 秒）。已点亮的灯数与闸门状态会实时显示在 HUD 中。
4. **潮井逃生**：当场上只剩最后一名求生者时，可寻找绿标 **潮井**，按住交互键跃入逃生（基础 0.65 秒）。
5. **追猎**：猎手击倒求生者、扛起并带到红色祭坛缚魂。被缚者进入三阶段倒计时，每阶段 **34 秒**；再次被缚直接进阶；第三阶段结束时沉没。队友可在被缚期间执行解救。
6. **结算**：根据逃出人数判定阵营胜负；结算界面显示各席位数据并结算本地积分。

### 3. 潮汐与灯光

| 机制 | 规则 |
| --- | --- |
| **涨潮周期** | 每 **56 秒** 涨潮一次，最后 **7 秒** 发出预警。 |
| **安全方式** | 躲进柜子、长按 **C** 保持潜行，或停留在已点亮灯机 **9 米**范围内，可避开潮汐显形。 |
| **亮灯增益** | 亮灯会为附近队友**回满气力**并给予**短暂加速**。 |
| **地图** | 按住 **Tab** 查看港区地图；观战时按 **空格** 切换求生者，按 **G** 以 6 倍速推演剩余时间。 |

### 4. 角色、道具与成长

#### 4.1 可选角色

| 角色 | 阵营 / 定位 | 特质 | 特质效果 | 默认道具 |
| --- | --- | --- | --- | --- |
| 沈砚 | 求生者 / 修灯师 | 精密齿轮 | 引航灯修复速度提高 **22%** | 发条匣 |
| 季舟 | 求生者 / 领航员 | 顺风 | 奔跑气力消耗减少 **38%**，翻越更快 | 风铃 |
| 林苓 | 求生者 / 医师 | 回春 | 救人、治疗与扶起队友的速度提高 **50%** | 药瓶 |
| 余烁 | 求生者 / 信使 | 余晖 | 受击后的加速延长 **1.5 秒**，闸门开启加快 **30%** | 暮雾瓶 |
| 魇灯人 | 猎手 | 摄魂灯 | 释放灯火击中前方目标；每次命中积累 1 点灯威，2 点扩大回响范围，4 点加快疾行 | — |

#### 4.2 求生者道具

| 道具 | 使用方式与效果 | 每局次数 |
| --- | --- | --- |
| 发条匣 | 靠近未亮的灯机时按 **F**，直接修复 **24%** | 2 |
| 药瓶 | 受伤时按 **F**，立即恢复健康 | 1 |
| 风铃 | 按 **F** 获得 **4 秒**加速，并消除疲惫 | 2 |
| 暮雾瓶 | 猎手在 **7 米**内时按 **F**，使其目眩 **2 秒** | 1 |

求生者还可以搜索柜子 / 箱子获取道具（基础 0.8 秒 / 1.6 秒）；躲入柜子可隐藏（离开柜子为单击交互）。

#### 4.3 特质与饰品

| 类别 | 选项 | 效果 |
| --- | --- | --- |
| 求生者特质 | 同灯 | 与队友合修时，你的修复速度提高 **30%** |
| 求生者特质 | 夜航 | 气力恢复加快 **45%** |
| 求生者特质 | 不熄 | 获救时的庇护延长至 **9 秒** |
| 猎手特质 | 缄默 | 击碎木障和封灯的速度提高 **35%** |
| 猎手特质 | 鬼步 | 扛人时移动速度提高 **16%** |
| 猎手特质 | 残照 | 灯火命中的恢复时间缩短 **18%** |
| 猎手饰品 | 碎镜 | 回响标记额外持续 **3 秒** |
| 猎手饰品 | 黑蜡 | 特质的冷却时间减少 **20%** |
| 猎手饰品 | 铜锈 | 封灯每次额外削减 **9%** 进度 |

#### 4.4 猎手技能

| 技能 | 按键 | 效果 |
| --- | --- | --- |
| 逐影 | Q | 向前疾行 **1.1 秒**，冷却 **12 秒** |
| 逆潮 | Q | 令 **13 米**内的行者减速 **4 秒**，冷却 **20 秒** |
| 回响 | R | 释放回响；命中积累的灯威在 2 点 / 4 点时分别扩大范围 / 加快疾行；饰品可延长标记 |
| 摄魂灯 | 鼠标左键 / J | 向镜头方向挥动，近身两次命中击倒；每次命中积累 1 点灯威；扛人时不可攻击 |

### 5. 状态与互动时长

- **状态**：健康 → 倒地 → 被扛 → 缚魂 → 已沉没；成功撤离为已撤离。
- **倒地**：可爬行；未被扛起时可按住 **E** 自救一次（基础 17 秒）。
- **被扛**：按住 **E** 加速挣脱（基础 0.7 秒的挣脱阈值按进度累计）。
- **缚魂**：每阶段 34 秒；被缚期间队友可解救（基础 2.4 秒）；队友可治疗（基础 4 秒）或扶起（基础 3 秒）。
- **木障**：求生者按 **空格** 翻越或推倒木障；猎手长按 **空格** 击碎已放倒的木障（基础 1.3 秒）。

**基础交互时长（`src/data.js` 的 `thresholds`，单位：秒）**

| 交互 | 基础时长 | 交互 | 基础时长 |
| --- | --- | --- | --- |
| 修灯 `lamp` | 26 | 缚魂 `shrine` | 0.85 |
| 抬闸 `gate` | 9 | 扛起 `pickup` | 0.7 |
| 解救 `rescue` | 2.4 | 搜寻箱子 `chest` | 1.6 |
| 扶起 `raise` | 3 | 乘船撤离 `exit` | 0.35 |
| 治疗 `heal` | 4 | 跃入潮井 `hatch` | 0.65 |
| 封灯 `seal` | 1.65 | 自救 `recover` | 17 |
| 击碎木障 `break` | 1.3 | 搜索 `search` | 0.8 |

> 以上为基础值；角色特质、道具、饰品、合修与状态会按规则修正实际所需时间。

### 6. 胜负、积分与段位

| 逃出人数 | 结果 |
| --- | --- |
| 3 或 4 人 | 求生者胜 |
| 0 或 1 人 | 猎手胜 |
| 2 人 | 平局 |

- **积分**：胜方基础 **+17**，败方基础 **−13**，平局基础 **0**。
- **求生者加成**：成功撤离 **+4**，救援贡献最多 **+4**（每 2 次救援折合 2 分，上限 4）。
- **猎手加成**：缚魂贡献最多 **+6**（每次缚魂 +2，上限 6）。
- **扣分保护**：单局扣分不会让总积分低于 0（`delta = max(-rating, base + bonus)`）。
- **段位**：雾岸（0–99）→ 微光（100–199）→ 引航（200–299）→ 守夜（300–399）→ 长明（400–499）→ 星冕（500+）。**本地段位影响人机难度**，不是联网排位。

### 7. 操作速查

| 按键 | 操作 |
| --- | --- |
| **W A S D** | 相对镜头移动 |
| **鼠标 / 方向键** | 转动镜头；指针锁被拒时可拖动，单击画面重新申请锁定 |
| **E** | 按住执行当前交互（柜门单击即可） |
| **空格** | 翻越 / 放倒木障；猎手长按击碎木障 |
| **F** | 求生者道具 |
| **Q** | 猎手特质（逐影 / 逆潮） |
| **R** | 猎手回响 |
| **Shift** | 奔跑（长按） |
| **C** | 潜行（长按） |
| **Tab** | 按住查看港区地图 |
| **Esc / P** | 暂停、设置、规则、退出本局 |
| **观战：空格 / G** | 切换求生者 / 6 倍速推演剩余时间 |

### 8. 新手建议

- 首选 **修灯师沈砚**，利用 +22% 修灯速度快速点亮第一批灯机；发条匣（每局 2 次）留给关键的第 4、5 台灯机或猎手逼近时抢进度。
- 修灯前观察潮汐倒计时：涨潮最后 7 秒不要站在空旷处；亮灯 9 米内、潜行或柜内是安全选择。
- 作为求生者，受伤时不要吝啬药瓶；被扛时持续按住 **E** 挣脱；倒地后先爬向掩体或亮灯再自救。
- 亮灯会为附近队友回满气力并短暂加速，合修还能触发「同灯」+30% 加成（若选择该特质）。
- 作为猎手，先利用摄魂灯远程消耗与封灯拖延节奏；击倒后优先带到远离亮灯与队友的祭坛缚魂；利用 **Q** 逐影 / 逆潮配合灯威层数控制距离。

---

## English

### 1. Match Overview

- **Players and sides**: 5 seats per match — 4 survivors vs 1 hunter. You control one seat and local AI fills the other four; you may also play the hunter against four AI survivors.
- **Map**: a 64 m × 64 m old harbor. Every match generates a seeded mirrored layout with lamp and tide-well positions; roofed alleys, crates, pallets, lockers, gates, and red altars shape the chase.
- **Objective**: survivors light any **5 lamps**, raise a gate, and evacuate; the hunter stops them by downing, carrying, and binding survivors until they sink.
- **Time limit**: **6:30** maximum per match; once the 5th lamp is lit, at most **100 s** remain. Any survivor not evacuated when time expires sinks.
- **No online play**: no accounts, servers, online ladders, or networked matches. Records and ranks live in browser local storage.

### 2. Match Flow

1. **Start**: pick a side and role, then confirm loadout (survivors: role + starting item + one of three traits; hunter: one of three traits + one of three charms).
2. **Repairing lamps**: survivors hold **E** at a lamp. The hunter can seal a lamp (interaction, base 1.65 s) to cut its progress. Lit lamps emit light and act as safe zones and buff sources.
3. **Gates and evacuation**: once any 5 lamps are lit, gates can be opened. A survivor holds **E** at a gate to raise it (base 9 s), then holds **E** to board and evacuate (base 0.35 s). Lit-lamp count and gate state are shown on the HUD.
4. **Tide-well escape**: when only one survivor remains, they can find the green-marked **tide well** and hold interact to jump in (base 0.65 s).
5. **The hunt**: the hunter downs survivors, carries them, and binds them at a red altar. Binding runs three stages of **34 s** each; being bound again advances the stage directly; the third stage sinks the survivor. Teammates can rescue a bound survivor.
6. **Resolution**: the number of escapes decides the winning side; the result screen shows each seat's stats and updates local rating.

### 3. Tide and Light

| Mechanic | Rule |
| --- | --- |
| **Tide cycle** | High tide every **56 s**, with a warning during the final **7 s**. |
| **Avoiding reveal** | Hide in a locker, hold **C** to sneak, or stay within **9 m** of a lit lamp to avoid being revealed by the tide. |
| **Lamp buff** | A lit lamp refills nearby teammates' stamina and grants a brief speed boost. |
| **Map / spectating** | Hold **Tab** for the harbor map; while spectating, press **Space** to switch survivors and **G** to simulate remaining time at 6× speed. |

### 4. Roles, Items, and Loadouts

#### 4.1 Playable Roles

| Role | Side / Class | Trait | Trait effect | Default item |
| --- | --- | --- | --- | --- |
| Shen Yan | Survivor / Lampwright | Precision Gears | Guiding-lamp repair speed +**22%** | Clockwork Box |
| Ji Zhou | Survivor / Navigator | Tailwind | Running stamina cost −**38%**; faster vaults | Wind Chime |
| Lin Ling | Survivor / Physician | Rejuvenation | Rescue, heal, and raise speed +**50%** | Medicine Vial |
| Yu Shuo | Survivor / Courier | Afterglow | Post-hit speed boost lasts **1.5 s** longer; gate opening **30%** faster | Dusk Mist Bottle |
| Yandeng Ren | Hunter | Soul Lamp | Project a lamp strike forward; each hit grants 1 Lamp Might; 2 widens Echo range, 4 speeds up stride | — |

#### 4.2 Survivor Items

| Item | Use and effect | Uses per match |
| --- | --- | --- |
| Clockwork Box | Near an unlit lamp, press **F** to repair **24%** instantly | 2 |
| Medicine Vial | While injured, press **F** to return to healthy immediately | 1 |
| Wind Chime | Press **F** for a **4 s** speed boost and remove exhaustion | 2 |
| Dusk Mist Bottle | When the hunter is within **7 m**, press **F** to daze them for **2 s** | 1 |

Survivors can also search lockers / chests for items (base 0.8 s / 1.6 s). Entering a locker hides you (leaving is a single-click interaction).

#### 4.3 Traits and Charms

| Category | Option | Effect |
| --- | --- | --- |
| Survivor trait | Shared Lamp | Repair speed +**30%** when co-repairing with a teammate |
| Survivor trait | Night Flight | Stamina recovery +**45%** |
| Survivor trait | Unquenched | Protection after rescue extended to **9 s** |
| Hunter trait | Silence | Breaking pallets and sealing lamps **35%** faster |
| Hunter trait | Ghost Step | Carrying movement speed +**16%** |
| Hunter trait | Afterglow | Lamp-hit recovery time −**18%** |
| Hunter charm | Shattered Mirror | Echo mark lasts **3 s** longer |
| Hunter charm | Black Wax | Trait cooldown −**20%** |
| Hunter charm | Verdigris | Each lamp seal removes an extra **9%** progress |

#### 4.4 Hunter Abilities

| Ability | Input | Effect |
| --- | --- | --- |
| Shadowchase | Q | Dash forward for **1.1 s**; **12 s** cooldown |
| Reversing Tide | Q | Slow survivors within **13 m** for **4 s**; **20 s** cooldown |
| Echo | R | Cast Echo; Lamp Might at 2 / 4 expands its range / speeds up stride; charms extend the mark |
| Soul Lamp | LMB / J | Swing toward the camera; two close hits down a survivor; each hit grants 1 Lamp Might; cannot attack while carrying |

### 5. States and Interaction Times

- **States**: Healthy → Downed → Carried → Bound → Sunk; successful evacuation is Escaped.
- **Downed**: can crawl; while not carried, hold **E** to self-recover once (base 17 s).
- **Carried**: hold **E** to struggle faster (base struggle threshold 0.7 s accumulated over progress).
- **Bound**: 34 s per stage; teammates can rescue while bound (base 2.4 s); teammates can heal (base 4 s) or raise (base 3 s).
- **Pallets**: survivors press **Space** to vault or drop pallets; the hunter holds **Space** to smash a dropped pallet (base 1.3 s).

**Base interaction times (`thresholds` in `src/data.js`, seconds)**

| Interaction | Base time | Interaction | Base time |
| --- | --- | --- | --- |
| Repair lamp `lamp` | 26 | Bind `shrine` | 0.85 |
| Raise gate `gate` | 9 | Pick up `pickup` | 0.7 |
| Rescue `rescue` | 2.4 | Search chest `chest` | 1.6 |
| Raise `raise` | 3 | Evacuate `exit` | 0.35 |
| Heal `heal` | 4 | Tide well `hatch` | 0.65 |
| Seal lamp `seal` | 1.65 | Self-recover `recover` | 17 |
| Break pallet `break` | 1.3 | Search locker `search` | 0.8 |

> These are base values; traits, items, charms, co-repair, and states modify actual times as described.

### 6. Results, Rating, and Ranks

| Escapes | Result |
| --- | --- |
| 3 or 4 | Survivors win |
| 0 or 1 | Hunter wins |
| 2 | Draw |

- **Base rating**: win **+17**, loss **−13**, draw **0**.
- **Survivor bonus**: escaped **+4**; rescue contribution up to **+4** (2 points per 2 saves, capped at 4).
- **Hunter bonus**: bind contribution up to **+6** (2 points per bind, capped at 6).
- **Rating floor**: a loss cannot push total rating below 0 (`delta = max(-rating, base + bonus)`).
- **Ranks**: Mist Shore (0–99) → Glimmer (100–199) → Piloting (200–299) → Night Watch (300–399) → Everlight (400–499) → Star Crown (500+). **Local rank scales AI difficulty**; it is not an online ladder.

### 7. Controls Cheat Sheet

| Input | Action |
| --- | --- |
| **W A S D** | Move relative to the camera |
| **Mouse / arrow keys** | Rotate camera; drag if pointer lock is refused, click the view to request lock again |
| **E** | Hold for current interaction (lockers are single-click) |
| **Space** | Vault / drop pallets; hunter holds to smash pallets |
| **F** | Survivor item |
| **Q** | Hunter trait (Shadowchase / Reversing Tide) |
| **R** | Hunter Echo |
| **Shift** | Run (hold) |
| **C** | Sneak (hold) |
| **Tab** | Hold to view harbor map |
| **Esc / P** | Pause, settings, rules, leave match |
| **Spectating: Space / G** | Switch survivor / 6× remaining-time simulation |

### 8. Beginner Tips

- Start with **Shen Yan the Lampwright** and use the +22% repair speed to light the first lamps quickly; save Clockwork Boxes (2 per match) for the critical 4th/5th lamps or when the hunter closes in.
- Watch the tide timer before committing to a repair: avoid open ground in the last 7 s; a lit lamp's 9 m radius, sneaking, or a locker keeps you safe.
- As a survivor, do not hoard Medicine Vials while injured; keep holding **E** while carried; when downed, crawl to cover or a lit lamp before self-recovering.
- Lit lamps refill nearby teammates' stamina and grant a brief speed boost; co-repairing also triggers the +30% Shared Lamp trait if selected.
- As the hunter, use ranged Soul Lamp pressure and lamp sealing to slow the pace; after a down, carry to an altar away from lit lamps and teammates; combine **Q** Shadowchase / Reversing Tide with Lamp Might stacks to control distance.