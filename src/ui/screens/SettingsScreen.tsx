import { controls } from '../../game/engine';
import type { SettingsTab, SettingsVm } from '../../game/uiStore';

const TABS: { key: SettingsTab; label: string }[] = [
  { key: 'audio', label: '声音' },
  { key: 'controls', label: '操作' },
  { key: 'rank', label: '评级' },
  { key: 'guide', label: '生存守则' },
  { key: 'about', label: '关于' }
];

const PACKS = [
  { key: 'classic', name: 'NEON CLASSIC', cn: '霓虹经典', tag: 'DEFAULT', desc: '放克贝斯、16 分踩镲与铜管切音的街机原味。' },
  { key: 'midnight', name: 'MIDNIGHT DRIVE', cn: '午夜驱动', tag: 'SLOW', desc: '更慢、更暖的放克律动，适合雨夜清街。' },
  { key: 'steel', name: 'STEEL PULSE', cn: '钢铁脉冲', tag: 'FAST', desc: '更快、更硬的放克律动，Boss 战压迫感更强。' }
];

const KEYS: [string, string][] = [
  ['WASD', '移动 / 上下走位'],
  ['→ →', '跑动（第二下按住）'],
  ['→ → + J', '冲刺技（火 / 电 / 尘）'],
  ['J', '连击 / 使用武器'],
  ['K', '跳跃 / 空中踢'],
  ['L', '必杀（消耗 HP）'],
  ['↓ ↓ + L', '超必杀（消耗核心）'],
  ['E', '抓取 / 投掷 / 拾取道具'],
  ['ESC', '暂停']
];

const RANKS = [
  { letter: 'S', color: '#ffd23f', title: '霓虹传说', desc: '5–7 分。快速通关、极少受击，并打出高连击。' },
  { letter: 'A', color: '#ff2e63', title: '街区王牌', desc: '3–4 分。节奏稳定，只挨了少量拳脚。' },
  { letter: 'B', color: '#29e7ff', title: '合格清道夫', desc: '2 分。完成了清场，但还有明显提升空间。' },
  { letter: 'C', color: '#a89bb9', title: '惨胜', desc: '0–1 分。付出了不少代价，先保住性命再谈漂亮。' }
];

const GUIDE: [string, string][] = [
  ['走位比出拳重要。', '用上下方向错开敌人的拳头，再从侧面切入。'],
  ['双击前方向并按住可以跑动。', '跑动中按 J（触屏按「突」）直接放冲刺技：REX 带火焰，LUNA 带闪电，BRUNO 带烟尘。'],
  ['敌人头顶有血条。', '血条变黄、闪红时说明快倒了，优先补刀；Boss 的血量看屏幕顶部。'],
  ['抓取后按 J 膝击，按 K 投掷。', '把打手砸向同伴，能连带击倒。'],
  ['必杀会消耗生命值（HUD 显示 −N HP）。', 'REX「烈焰升龙」范围最大，LUNA「雷光贯线」贯穿前方一条线，BRUNO「裂地重砸」震开周身；被围住时再用。'],
  ['木箱和普通油桶能打碎。', '苹果、牛奶、汉堡和牛排回血；钢管、小刀、手枪都能上手。'],
  ['发光的强化油桶', '会掉出 1 枚属性芯片。全场共 32 个强化油桶；速、攻、防各 3 级，每级需要吃 3 枚。'],
  ['手枪只有 6 发。', '按 J 射击，子弹可以打断敌人；打空后自动丢掉。'],
  ['金条和钱袋是高分道具。', '金条 +3000，钱袋 +1200；看到就别错过。'],
  ['新对手各有套路。', '拳手会侧闪三连拳，鞭手攻击距离很长，枪手会后退放冷枪；塞壬会腾空飞踢，蝰蛇会后退扔飞刀。'],
  ['Boss 会随关卡解锁新招。', '剃刀会大范围横扫，泰坦会冲撞和跳跃重砸，维克托会升龙拳与大型波动拳；顶楼庄家会用纸牌扇、筹码和轮盘逼你走位，看到金色预警先离开原地。'],
  ['摔跤手会抓人。', '被近身抓住会被过肩摔扔出去；保持上下错位，别和它贴脸。'],
  ['第 4 关是双子战。', '渡鸦会瞬移斩与四连刀，夜莺会飞跃踢与三连旋风腿；先集中击倒一个，警告栏会只剩一条血。'],
  ['最终 Boss 有三阶段。', '机枪阶段用跳跃躲弹幕；暴走阶段防冲刺重拳；天翔阶段它会悬浮俯冲，抓落地硬直反击。']
];

function PanelTitle({ en, cn }: { en: string; cn: string }) {
  return (
    <div className="flex items-baseline gap-[.7cqw] border-b border-white/12 pb-[.5cqw]">
      <b className="font-display text-[.95cqw] italic tracking-[.08em] text-gold">{en}</b>
      <span className="font-cn text-[max(8px,.58cqw)] text-white/45">{cn}</span>
    </div>
  );
}

export function SettingsScreen({ settings }: { settings: SettingsVm }) {
  const tab = settings.tab;
  return (
    <div className="overlay flex items-center justify-center bg-[rgba(4,2,10,.55)] px-[3cqw] py-[2cqw]">
      <div className="flex max-h-full w-[76cqw] flex-col border border-white/15 bg-[linear-gradient(160deg,#151026,#0a0713)] shadow-[0_1cqw_3cqw_rgba(0,0,0,.7)]">
        <div className="flex items-start justify-between gap-[1cqw] px-[1.8cqw] pt-[1.4cqw]">
          <div>
            <div className="eyebrow">SYSTEM <span>//</span> CONFIG</div>
            <h2 className="mt-[.25cqw] font-display text-[1.6cqw] italic">游戏设置</h2>
            <p className="mt-[.2cqw] font-cn text-[max(8px,.6cqw)] text-muted">音乐、操作与生存守则都在这里。</p>
          </div>
          <button type="button" className="ghost-btn" onClick={() => controls.closeSettings()}>返回封面</button>
        </div>

        <div className="mt-[1cqw] flex gap-[.2cqw] border-b border-white/10 px-[1.8cqw]" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => controls.setSettingsTab(t.key)}
              className={`border-b-2 px-[1cqw] pb-[.45cqw] font-cn text-[max(9px,.7cqw)] transition ${
                tab === t.key ? 'border-gold text-gold' : 'border-transparent text-white/45 hover:text-white/80'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-[1.8cqw] py-[1.2cqw] font-cn text-[max(9px,.68cqw)] leading-[1.7]">
          {tab === 'audio' && (
            <div className="space-y-[1cqw]">
              <PanelTitle en="BGM PACK" cn="背景音乐风格" />
              <div className="grid gap-[.55cqw]">
                {PACKS.map((p) => {
                  const on = settings.musicPack === p.key;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => controls.selectMusicPack(p.key)}
                      className={`flex items-center gap-[.8cqw] border px-[.9cqw] py-[.65cqw] text-left transition ${
                        on ? 'border-cyan/60 bg-cyan/8' : 'border-white/10 bg-white/[.02] hover:border-white/25'
                      }`}
                    >
                      <span className={`grid h-[1cqw] w-[1cqw] shrink-0 place-items-center rounded-full border ${on ? 'border-cyan' : 'border-white/35'}`}>
                        {on && <i className="h-[.45cqw] w-[.45cqw] rounded-full bg-cyan" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <b className="text-[max(9px,.72cqw)] tracking-[.06em] text-paper">{p.name}</b>
                        <em className="ml-[.5cqw] not-italic text-white/50">{p.cn}</em>
                        <small className="mt-[.15cqw] block text-[max(8px,.58cqw)] text-white/50">{p.desc}</small>
                      </span>
                      <span className="shrink-0 text-[max(7px,.5cqw)] tracking-[.16em] text-white/35">{p.tag}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[max(8px,.6cqw)] text-white/55">
                当前：<span className="text-cyan">{PACKS.find((p) => p.key === settings.musicPack)?.name || settings.musicPack}</span>
              </p>

              <div className="border border-white/10 bg-white/[.02] p-[.9cqw]">
                <div className="flex items-baseline gap-[.6cqw]">
                  <b className="text-[max(9px,.7cqw)] tracking-[.12em] text-gold">MIX</b>
                  <span className="text-[max(8px,.58cqw)] text-white/45">音量</span>
                </div>
                <div className="mt-[.6cqw] space-y-[.55cqw]">
                  <label className="flex items-center gap-[.8cqw] text-[max(8px,.62cqw)]">
                    <span className="w-[3cqw] text-white/65">音乐</span>
                    <input
                      type="range" min={0} max={100} step={1}
                      value={Math.round(settings.musicVolume * 100)}
                      onChange={(e) => controls.setMusicVolume(Number(e.target.value) / 100)}
                      className="h-[.3cqw] flex-1 accent-[#ffd23f]"
                      aria-label="音乐音量"
                    />
                    <output className="w-[3cqw] text-right tabular-nums text-white/60">{Math.round(settings.musicVolume * 100)}%</output>
                  </label>
                  <label className="flex items-center gap-[.8cqw] text-[max(8px,.62cqw)]">
                    <span className="w-[3cqw] text-white/65">音效</span>
                    <input
                      type="range" min={0} max={100} step={1}
                      value={Math.round(settings.sfxVolume * 100)}
                      onChange={(e) => controls.setSfxVolume(Number(e.target.value) / 100)}
                      className="h-[.3cqw] flex-1 accent-[#ffd23f]"
                      aria-label="音效音量"
                    />
                    <output className="w-[3cqw] text-right tabular-nums text-white/60">{Math.round(settings.sfxVolume * 100)}%</output>
                  </label>
                </div>
              </div>
            </div>
          )}

          {tab === 'controls' && (
            <div className="space-y-[1cqw]">
              <PanelTitle en="HOW TO FIGHT" cn="操作" />
              <div className="grid grid-cols-2 gap-x-[1.6cqw] gap-y-[.4cqw]">
                {KEYS.map(([k, label]) => (
                  <div key={k} className="flex items-center gap-[.7cqw] border-b border-white/8 pb-[.35cqw] text-[max(9px,.66cqw)]">
                    <kbd className="min-w-[4.4cqw] text-center">{k}</kbd>
                    <span className="text-white/65">{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-[1cqw] border border-white/10 bg-white/[.02] p-[.9cqw]">
                <div className="flex items-baseline gap-[.6cqw]">
                  <b className="text-[max(8px,.6cqw)] tracking-[.14em] text-gold">STYLE</b>
                  <span className="text-[max(8px,.55cqw)] text-white/40">画风 · 角色与关卡场景 · 主角、全部 BOSS 与 PUNK / BLADE / BRUTE / KICKER / BOXER / LASH / GUNNER / SIREN / VIPER / WRECKER</span>
                </div>
                <div className="mt-[.6cqw] grid grid-cols-2 gap-[.55cqw]">
                  {[
                    { on: settings.realRex, label: '写实精灵', sub: 'REALISTIC SPRITES', val: true },
                    { on: !settings.realRex, label: '像素原版', sub: '16-BIT PIXEL', val: false }
                  ].map((o) => (
                    <button
                      key={o.label}
                      type="button"
                      aria-pressed={o.on}
                      onClick={() => controls.setRealRex(o.val)}
                      className={`border px-[.8cqw] py-[.5cqw] text-left transition ${
                        o.on ? 'border-cyan/60 bg-cyan/8' : 'border-white/10 bg-white/[.02] hover:border-white/25'
                      }`}
                    >
                      <b className="block font-cn text-[max(9px,.68cqw)] text-paper">{o.label}</b>
                      <small className="block text-[max(7px,.5cqw)] tracking-[.1em] text-white/45">{o.sub}</small>
                    </button>
                  ))}
                </div>
                <p className="mt-[.5cqw] text-[max(8px,.55cqw)] text-white/50">
                  写实版让角色使用写实立绘，关卡使用写实远景、中景与地面；拾取武器、被抓或倒地时角色自动回到像素画。关卡图尚未就绪时仍显示像素场景。
                </p>
              </div>

              <div className="mt-[1cqw]">
                <div className="flex items-baseline gap-[.6cqw]">
                  <b className="text-[max(8px,.6cqw)] tracking-[.14em] text-gold">MOVE DEMO</b>
                  <span className="text-[max(8px,.55cqw)] text-white/40">招式演示</span>
                </div>
                <div className="mt-[.6cqw] grid grid-cols-2 gap-[.9cqw]">
                  {[
                    { src: 'images/demos/rex-rush.gif', badge: '冲刺技', who: 'REX', move: '崩拳突进', key: '→ → + J' },
                    { src: 'images/demos/luna-lightning-line.gif', badge: '必杀', who: 'LUNA', move: '雷光贯线', key: 'L' }
                  ].map((d) => (
                    <figure key={d.src} className="border border-white/12 bg-black/30">
                      <div className="relative">
                        <img src={d.src} alt={`${d.who} ${d.move}`} className="block w-full" loading="lazy" />
                        <span className="absolute left-[.4cqw] top-[.4cqw] border border-gold/50 bg-black/60 px-[.35cqw] text-[max(7px,.5cqw)] text-gold">{d.badge}</span>
                      </div>
                      <figcaption className="flex items-center justify-between px-[.6cqw] py-[.35cqw]">
                        <div className="flex items-baseline gap-[.4cqw]">
                          <b className="text-[max(8px,.6cqw)] text-paper">{d.who}</b>
                          <span className="text-[max(8px,.58cqw)] text-white/55">{d.move}</span>
                        </div>
                        <kbd>{d.key}</kbd>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'rank' && (
            <div className="space-y-[.7cqw]">
              <PanelTitle en="SCORE RANK" cn="评级" />
              {RANKS.map((r) => (
                <div key={r.letter} className="flex items-center gap-[.9cqw] border-b border-white/8 pb-[.55cqw]">
                  <span className="w-[2.6cqw] font-display text-[1.6cqw] italic leading-none" style={{ color: r.color }}>{r.letter}</span>
                  <div>
                    <b className="font-cn text-[max(9px,.72cqw)] text-paper">{r.title}</b>
                    <span className="ml-[.6cqw] text-[max(8px,.6cqw)] text-white/55">{r.desc}</span>
                  </div>
                </div>
              ))}
              <p className="text-[max(8px,.6cqw)] leading-[1.8] text-white/55">
                评级分：通关时间 &lt;2:10 +2、&lt;3:10 +1；受击 ≤1 +3、≤3 +2、≤6 +1；最高连击 ≥20 +2、≥12 +1。S ≥5，A ≥3，B = 2，C ≤1。
              </p>
            </div>
          )}

          {tab === 'guide' && (
            <div className="space-y-[.6cqw]">
              <PanelTitle en="STREET WISDOM" cn="生存守则" />
              <ul className="space-y-[.4cqw]">
                {GUIDE.map(([b, text]) => (
                  <li key={b} className="flex gap-[.5cqw] text-[max(8px,.62cqw)] leading-[1.75] text-white/65">
                    <span className="mt-[.45cqw] h-[.28cqw] w-[.28cqw] shrink-0 rotate-45 bg-gold" />
                    <span><b className="text-paper">{b}</b>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-[.7cqw]">
              <PanelTitle en="ABOUT" cn="关于" />
              <p className="text-[max(9px,.68cqw)] leading-[1.8] text-white/70">
                《霓虹怒火》是一部受 16-bit 清版动作经典启发的原创同人作品。角色、像素画面、关卡、音乐均为程序化原创，不使用原作美术或音频素材。
              </p>
              <p className="text-[max(8px,.58cqw)] text-white/40">SEGA、Streets of Rage 及相关商标归其权利人所有。本作非商业、非官方作品。</p>
              <p className="text-[max(8px,.58cqw)] tracking-[.08em] text-white/35">NEON RAGE // NEO CITY ARCADE // BUILT WITH REACT + TYPESCRIPT + VITE + TAILWIND</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-[1cqw] border-t border-white/10 px-[1.8cqw] py-[.8cqw] text-[max(8px,.55cqw)] text-white/40">
          <span className="flex items-center gap-[.4cqw]">
            <kbd>←</kbd><kbd>→</kbd> 切换分类 <kbd className="ml-[.5cqw]">ESC</kbd> 返回封面
          </span>
          <button type="button" className="arcade-btn compact" onClick={() => controls.closeSettings()}>
            <span className="flex flex-col items-start">
              <span className="btn-main">返回封面</span>
              <span className="btn-sub">ESC</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
