# NEON RAGE · 霓虹怒火

**v0.4.0** · 原创 16-bit 风格横版清关动作游戏（React + TypeScript + Vite + Tailwind 重构版），致敬《怒之铁拳》的三人组、街头清版、武器与 Boss 战结构。游戏内像素角色、关卡与音乐均为程序化原创；十名普通敌兵与七名 Boss 的头像使用 gpt-image-2.5 生成，另附独立的全人物档案页。

## 直接开玩

**在线游玩**：<https://john-20260101.github.io/neon-rage/>

REX 可用写实精灵皮肤：设置 → 操作 → `STYLE / REX 角色画风` 切换「写实精灵 / 像素原版」。

REX 可用写实精灵皮肤：设置 → 操作 → `STYLE / REX 角色画风` 切换「写实精灵 / 像素原版」。

本地开发与构建（需要 Node.js 20+）：

```bash
npm install
npm run dev         # http://localhost:5173
npm run build       # 产出 dist/（相对路径，可部署到任意子目录）
npm run build:docs  # 构建并把 dist/ 镜像到 docs/
npm run preview     # 预览构建结果
```

技术栈：React 19 · TypeScript · Vite 8 · Tailwind CSS v4。声音需要一次点击/按键后才会启动。

全人物档案：`public/roster.html`（构建后位于 `/roster.html`；20 名角色：3 名斗士、7 名 Boss、10 名街头敌兵，支持阵营筛选与翻页档案弹层）。游戏封面也提供 `ROSTER ARCHIVE // 全人物档案` 入口。

> 上一代无构建单文件版本（v0.2.33）仍可从 GitHub Releases 下载：<https://github.com/John-20260101/neon-rage/releases/download/v0.2.33/neon-rage.html>

## 部署

- **GitHub Pages（Actions）**：`.github/workflows/pages.yml` 在推送 `main` 后执行 `npm ci && npm run build`，把 `dist/` 作为 Pages artifact 上传并部署；仓库的 Pages 源因此设为 *GitHub Actions*，构建产物无需进入版本库路径。
- **`docs/` 静态镜像**：`npm run build:docs` 重新构建并同步到 `docs/`（含 `.nojekyll`），是同一产物的可托管副本。若需要把 Pages 源切回「`main` / `/docs`」也能直接服务，或整目录同步到其他站点。
- **同步到 `inspiredcube.com/game/neon-rage/`**：取 `docs/`（或 `dist/`）整目录上传即可。

## 操作

| 按键 | 动作 |
| --- | --- |
| `WASD` / 方向键 | 移动、上下走位 |
| `→` `→`（第二下按住） | 跑动；松开后短暂保留冲刺输入窗口 |
| `前前 + J` | 角色专属突进技：火焰崩拳 / 闪电踢 / 烟尘冲撞 |
| `J` / `Z` | 三连击 / 使用手中武器（手枪射击） |
| `K` / `X` | 跳跃；空中再按 `J` 是跳踢 |
| `L` / `C` | 必杀；消耗 HP（HUD 显示 −N HP），被围住时用 |
| `↓ ↓ + L` | 超必杀；消耗 1 枚超必杀核心 |
| `E` / `V` | 抓取 / 膝击 / 投掷 / 拾取道具 |
| `Esc` / `P` | 暂停 |
| `M` | 静音（会记住） |

触屏设备会自动显示左侧方向键和右侧「打 / 跳 / 抓 / 必杀 / 突」按钮；「突」可直接放角色冲刺技，无需双击方向。

## 核心系统

- **单屏封面与设置**：开始游戏旁打开设置页；操作、生存守则、关于与 BGM 均在游戏内设置中。声音页可用 `W/S` 或鼠标切换 BGM，`A/D` 切换分类；音乐/音效音量可分别调节并保存，静音状态也会记住。
- **操作演示**：设置 → 操作内置两段 GIF 演示，分别对应「冲刺技」REX 崩拳突进与「必杀」LUNA 雷光贯线；只在打开该页时加载，离开后停止播放。
- **六首关卡 Funk BGM**：每关独立曲目，使用切分贝斯、16 分踩镲、铜管切音与 swing；六位 Boss 各有独立 Funk 战斗曲。BGM 采用 8 小节 A/B/C 编排与加花，Boss 战会随阶段叠加强度层。
- **三组音色包**：NEON CLASSIC / MIDNIGHT DRIVE / STEEL PULSE，可随时切换并保存，改变同一批 Funk 曲目的速度、调性和音色。
- **斗士强化**：移动速度、攻击速度、防御各 3 级；每级吃 3 枚芯片。全场 32 个发光强化油桶，每桶固定 1 枚属性芯片。
- **七波敌人**：每关 6 个普通波 + 1 个 Boss 波；普通波数量随难度、波次和 50% 基础增幅变化。
- **Boss 杂兵**：简单无杂兵，普通 2 个，困难 4 个。
- **角色超必杀**：REX「零号通缉令」、LUNA「雷狱圆舞」、BRUNO「陨星断岳」；下下+L 触发，持续约 3 秒，消耗超必杀核心；释放时在施法位置浮现象征斗士的巨型「法相天地」，约 5 秒后渐隐；REX 为三足金乌（火红线条）、LUNA 为应龙（蓝紫线条）、BRUNO 为禺强（金色线条）；采用半实体体积 + 体积光柱 + 接触阴影 + 湿地倒影的混合渲染。
- **封面与难度**：开屏封面主菜单进入 EASY / NORMAL / HARD；难度影响敌人 HP、玩家受伤和初始生命。
- **Boss 出场对话**：六关 Boss 登场时冻结战斗并播放背景/叫嚣台词，可自动推进或跳过；双子各有一句。
- **三名可选斗士**：REX（均衡）、LUNA（高速）、BRUNO（力量），属性、连击速度、必杀伤害均不同。
- **六关**：第九码头 → 七号轻轨 → V 塔天台 → 霓虹花园 → 顶楼赌场 → V 塔核心。第 4 关是 RAVEN / NYX 双子 Boss，第 5 关是 THE HOUSE 牌桌庄家，第 6 关是 V-PRIME 最终三形态 Boss。
- **十种杂兵**：混混、刀锋、重拳、踢手、拳手（侧闪三连拳）、鞭手（远距离两连鞭）、枪手（后撤射击）、塞壬（腾空飞踢）、蝰蛇（后撤扔飞刀）与摔跤手（抓取过肩摔）。
- **两侧入场**：杂兵会从镜头左右两侧进入战场，部分波次由两翼包夹；双子 Boss 也会一左一右登场。
- **Boss 新招式**：RAZOR 增加大范围横扫剑气；TITAN 增加冲刺撞人、跳跃重砸；VECTOR 增加升龙拳与大型波动拳；THE HOUSE 使用纸牌扇、筹码、轮盘和全押冲锋。
- **Boss 强化**：所有 Boss 的拳脚启动更快、攻击距离更远；普通拳脚的出手间隔再次缩短；V-PRIME 的机枪每发子弹造成 10 点伤害。
- **第 4 关双子 Boss**：RAVEN（瞬移斩、四连刀）与 NYX（飞跃踢、三连旋风腿），两人共用一条警告栏但各自有独立血条。
- **最终 Boss V-PRIME**：第一阶段机枪扫射；第二阶段暴走，获得冲刺重拳与三连重击；第三阶段天翔，悬浮空中、俯冲砸地并发射能量弹。
- **敌人血条**：普通敌人头顶显示分段血条，低血量会变黄并闪烁；顶部 HUD 最右侧的杂兵目标栏与斗士块同一行，显示最近交战敌兵的 gpt-image-2.5 头像、名称、血条与「当前/最大」HP；Boss 使用顶部独立大血条和头像。
- **全人物档案**：`roster.html` 以 NEO CITY 人事档案风格收录 20 名角色，按 PLAYABLE / BOSSES / STREET 筛选；点击任意角色打开档案弹层，内含阵营、威胁等级、HP / ATK / SPD / RNG、招式与人物小传；支持 `←` `→` 翻页、`Esc` 关闭、移动端单列阅读。
- **连击与输入缓冲**：快速连按也能稳定打出三连；第三段会击倒。
- **跑动**：双击前方向并按住进入跑动，速度约为走路的 2 倍；松开后仍保留约 0.3 秒的冲刺技输入窗口。
- **抓摔**：靠近人形敌人按 `E`，`J` 膝击，`K` 投掷。投出的敌人会撞倒其他打手。
- **必杀按角色分化**：REX「烈焰升龙」大范围火焰上勾；LUNA「雷光贯线」沿前方 X 轴贯穿一条线；BRUNO「裂地重砸」震击周身地面。必杀会消耗 HP（HUD 显示 −N HP）并短暂无敌。
- **回血道具**：苹果、牛奶、汉堡、牛排，数值各不相同；血量已满时不会误吃。
- **三种武器**：钢管（钝击横扫、命中必倒地、12 点耐久）、小刀（高速连刺）、手枪（6 发子弹，按 `J` 射击，打空自动丢弃）。
- **角色突进技（前前 + J / 触屏「突」）**：REX「崩拳突进」裹挟火焰，LUNA「流光踢」拖出闪电与电火花，BRUNO「蛮牛冲撞」卷起烟尘与碎屑；三者的伤害、突进距离和命中反馈均不同。
- **高分道具**：现金（+500）、钱袋（+1200）、金条（+3000）；从木箱、精英敌人或关卡角落获得。
- **会掉包的敌人**：枪手有概率掉落 3 发手枪，刀锋/蝰蛇可能掉小刀，拳手可能掉汉堡。
- **破坏物与补给**：木箱/油桶会掉落现金、回血道具或武器；每波清场也可能出现补给。
- **街机反馈**：受击停顿、屏幕震动、元素粒子、伤害数字、连击计数、CRT 扫描线与 Synthesizer 配乐。
- **战斗音效**：按 REX / LUNA / BRUNO、武器与轻重攻击分层；覆盖出招风声、拳肉/金属/护甲命中、玩家受击闷哼、击倒落地、普通敌人与 Boss 击败，以及敌方重击前摇提示。
- **最佳分数** 会保存在浏览器本地。

## 文件

```
index.html              Vite 入口
src/
  main.tsx              React 挂载点
  App.tsx               机柜外壳 + 按模式装配界面
  index.css             Tailwind 入口：@theme 设计令牌 + 街机组件层
  game/
    uiStore.ts          React ↔ 引擎唯一边界（useSyncExternalStore 外部 store）
    engine.ts           游戏内核（战斗、AI、波次、渲染），不再触碰 DOM
    rexSprite.ts        REX 写实精灵皮肤：8 帧归一化立绘的加载与绘制
    rexSprite.ts        REX 写实精灵皮肤：8 帧归一化立绘的加载与绘制
    audio.ts            Web Audio 合成器：六关 Funk/Boss 循环曲 + 音效
    art.ts              程序化像素角色、动画、背景与关卡视差
  ui/
    hud/Hud.tsx         HUD、Boss 血条、目标敌兵卡
    screens/            标题 / 难度 / 选人 / 设置 / 关卡卡 / 暂停 / 结算 / 结局
    overlays.tsx        Boss 对话、超必杀横幅、Toast、触屏控制、横屏提示
    media.ts            图片资源路径映射
public/
  images/               角色、Boss、敌兵、关卡、结局等静态图片
  images/realistic/rex/ REX 写实精灵 8 帧（WebP，透明底）
  images/realistic/rex/ REX 写实精灵 8 帧（WebP，透明底）
  roster.html/.js/.css  全人物档案页（原生实现，独立于游戏 SPA）
screenshots/            关卡、Boss、招式与移动端截图
.github/workflows/      pages.yml —— 构建 dist/ 并部署到 GitHub Pages
scripts/sync-docs.mjs   dist → docs 镜像脚本
docs/                   npm run build:docs 产物（静态镜像，随仓库提交）
dist/                   npm run build 产物（已忽略）
```

## 截图

![标题画面](screenshots/title.png)

| 第 4 关双子 Boss | 最终 Boss 第三形态 |
| --- | --- |
| ![RAVEN / NYX](screenshots/twin-boss.png) | ![V-PRIME P3](screenshots/vprime-phase3.png) |

| RAZOR 横扫 | 摔跤手过肩摔 |
| --- | --- |
| ![RAZOR sweep](screenshots/razor-sweep.png) | ![shoulder throw](screenshots/shoulder-throw.png) |

| REX 烈焰升龙 | LUNA 雷光贯线 |
| --- | --- |
| ![REX flame uppercut](screenshots/rex-special.png) | ![LUNA lightning line](screenshots/luna-special.png) |

| BRUNO 裂地重砸 | BRUNO 蛮牛冲撞 |
| --- | --- |
| ![BRUNO ground slam](screenshots/bruno-special.png) | ![BRUNO headbutt](screenshots/bruno-headbutt.png) |

| 游戏封面 | 难度选择 |
| --- | --- |
| ![cover](screenshots/cover.png) | ![difficulty](screenshots/difficulty.png) |

| 游戏设置 | 斗士强化油桶 |
| --- | --- |
| ![settings](screenshots/settings.png) | ![upgrade](screenshots/upgrade.png) |

![Boss 出场对话](screenshots/boss-talk.png)

## 说明

- 本作是非商业同人作品，与 SEGA 及相关权利人无关联。
- `Streets of Rage` / `怒之铁拳` 相关商标归其权利人所有。
