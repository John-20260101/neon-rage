import { useEffect, useRef } from 'react';
import { controls } from '../../game/engine';
import { Art } from '../../game/art';
import { uiStore } from '../../game/uiStore';
import { drawSpritePreview, spriteReady, isSpriteChar } from '../../game/spriteSkin';
import { DIFFICULTY_BG, CHAR_CARD_BG, bg } from '../media';

/* ———————————————————————— difficulty ———————————————————————— */

const DIFFS = [
  {
    key: 'easy', index: '01', tag: 'EASY', name: '简单', en: 'STREET PRACTICE', role: '街头练习', color: '#57e389',
    stats: [['敌人 HP', '80%'], ['受到伤害', '70%'], ['初始生命', '3'], ['敌人数量', '少']] as const,
    desc: '敌人更脆，数量更少。三条命足够走完整条街；Boss 战没有杂兵。'
  },
  {
    key: 'normal', index: '02', tag: 'NORMAL', name: '普通', en: 'STREET STANDARD', role: '标准街头', color: '#ffd23f', badge: '推荐',
    stats: [['敌人 HP', '100%'], ['受到伤害', '100%'], ['初始生命', '2'], ['敌人数量', '标准']] as const,
    desc: '敌人数量标准，节奏原汁原味。两条命；Boss 战有少量杂兵。'
  },
  {
    key: 'hard', index: '03', tag: 'HARD', name: '困难', en: 'NO QUARTERS', role: '一命通关', color: '#ff5b6b',
    stats: [['敌人 HP', '120%'], ['受到伤害', '140%'], ['初始生命', '1'], ['敌人数量', '多']] as const,
    desc: '敌人更多，Boss 更硬，Boss 战杂兵密集。只有一条命，给真正想拆掉 V 塔的人。'
  }
] as const;

export function DifficultyScreen({ selected }: { selected: string }) {
  return (
    <div className="overlay flex flex-col justify-center gap-[1.6cqw] bg-[radial-gradient(ellipse_at_center,rgba(5,3,11,.88),rgba(5,3,11,.97))] px-[3.6cqw] py-[2.4cqw]">
      <div>
        <div className="eyebrow">DIFFICULTY <span>//</span> 选择难度</div>
        <h2 className="mt-[.5cqw] font-display text-[2.5cqw] italic tracking-[.02em]">今晚，打多狠？</h2>
        <p className="mt-[.45cqw] font-cn text-[max(9px,.72cqw)] text-muted">难度会影响敌人血量、你受到的伤害和剩余生命。选错了不能中途改。</p>
      </div>

      <div className="grid flex-1 min-h-0 grid-cols-3 gap-[1.1cqw]">
        {DIFFS.map((d) => {
          const active = selected === d.key;
          return (
            <button
              key={d.key}
              type="button"
              aria-pressed={active}
              onClick={() => controls.selectDifficulty(d.key)}
              onDoubleClick={() => { controls.selectDifficulty(d.key); controls.confirmDifficulty(); }}
              className={`group relative flex h-full flex-col overflow-hidden border bg-[#0b0816] p-[1.2cqw] text-left transition duration-200 ${
                active ? 'border-gold/80 -translate-y-[.3cqw]' : 'border-white/12 hover:border-white/30'
              }`}
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(6,4,14,.7) 0%, rgba(6,4,14,.15) 38%, rgba(6,4,14,.2) 62%, rgba(6,4,14,.9) 100%), url("${DIFFICULTY_BG[d.key]}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: active ? '0 .6cqw 2cqw rgba(0,0,0,.55), 0 0 1.6cqw rgba(255,210,63,.18)' : undefined
              }}
            >
              <div className="flex items-center justify-between text-[max(8px,.55cqw)] tracking-[.2em]" style={{ color: d.color }}>
                <span>{d.tag}</span>
                <span className="text-white/35">{d.index}</span>
              </div>
              <div className="mt-[.8cqw] flex items-baseline gap-[.5cqw]">
                <b className="font-display text-[1.7cqw] italic" style={{ color: d.color }}>{d.name}</b>
                <span className="text-[max(8px,.55cqw)] tracking-[.14em] text-white/55">{d.en}</span>
              </div>
              <div className="mt-[.15cqw] flex items-center gap-[.5cqw] font-cn text-[max(9px,.68cqw)] text-white/70">
                {d.role}
                {'badge' in d && d.badge && (
                  <span className="border border-gold/60 px-[.35cqw] text-[max(7px,.5cqw)] tracking-[.1em] text-gold">{d.badge}</span>
                )}
              </div>
              <div className="mt-[1cqw] grid grid-cols-2 gap-x-[1cqw] gap-y-[.35cqw]">
                {d.stats.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between border-b border-white/10 pb-[.2cqw] text-[max(8px,.62cqw)]">
                    <span className="text-white/45">{k}</span>
                    <b className="tabular-nums">{v}</b>
                  </div>
                ))}
              </div>
              <p className="mt-auto font-cn text-[max(8px,.62cqw)] leading-[1.65] text-white/60">{d.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-[1cqw]">
        <div className="flex items-center gap-[.5cqw] text-[max(8px,.6cqw)] text-white/45">
          <kbd>←</kbd><kbd>→</kbd> 选择难度 <kbd className="ml-[.6cqw]">ENTER</kbd> 确认 <kbd className="ml-[.6cqw]">ESC</kbd> 返回封面
        </div>
        <div className="flex items-center gap-[.8cqw]">
          <button type="button" className="ghost-btn" onClick={() => controls.backFromDifficulty()}>返回封面</button>
          <button type="button" className="arcade-btn compact" onClick={() => controls.confirmDifficulty()}>
            <span className="flex flex-col items-start">
              <span className="btn-main">确认难度</span>
              <span className="btn-sub">ENTER</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ———————————————————————— character select ———————————————————————— */

const FIGHTERS = [
  {
    key: 'rex', index: '01', tag: 'BALANCED', name: 'REX', cn: '雷克斯', role: '街头拳王 · 全能', color: '#ff2e63',
    bars: [['力', 70], ['速', 70], ['技', 78]] as const,
    desc: '前特警。三连拳稳定；前前+J「崩拳突进」可击倒一排。',
    trait: '崩拳突进 · 回旋风暴', special: '必杀 −7 HP'
  },
  {
    key: 'luna', index: '02', tag: 'FAST', name: 'LUNA', cn: '露娜', role: '夜行舞者 · 速度', color: '#7a3df0',
    bars: [['力', 58], ['速', 94], ['技', 86]] as const,
    desc: '夜行舞者。出拳最快；前前+J「流光踢」突进距离最远。',
    trait: '流光踢 · 空中压制', special: '必杀 −6 HP'
  },
  {
    key: 'bruno', index: '03', tag: 'POWER', name: 'BRUNO', cn: '布鲁诺', role: '码头重锤 · 力量', color: '#ffd23f',
    bars: [['力', 96], ['速', 52], ['技', 66]] as const,
    desc: '码头重锤。抗击打；前前+J「蛮牛冲撞」伤害最高。',
    trait: '蛮牛冲撞 · 硬抗围攻', special: '必杀 −12 HP'
  }
] as const;

function CharPreview({ charKey }: { charKey: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const g = c?.getContext('2d');
    if (!c || !g) return;
    g.imageSmoothingEnabled = false;
    let id = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const skin = isSpriteChar(charKey) && uiStore.getState().settings.realRex && spriteReady(charKey) ? charKey : null;
      if (skin) {
        drawSpritePreview(g, c.width, c.height, skin, 'idle');
      } else {
        g.imageSmoothingEnabled = false;
        Art.drawPreview(g, c.width, c.height, charKey, (now - t0) / 1000);
      }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [charKey]);
  return <canvas ref={ref} width={120} height={136} className="h-[8.2cqw] w-[7.2cqw] [image-rendering:pixelated]" />;
}

export function SelectScreen({ selected, difficulty }: { selected: string; difficulty: string }) {
  return (
    <div className="overlay flex flex-col justify-center gap-[1.3cqw] bg-[radial-gradient(ellipse_at_center,rgba(5,3,11,.84),rgba(5,3,11,.95))] px-[3.4cqw] py-[2.2cqw]">
      <div className="flex items-end justify-between">
        <div>
          <div className="eyebrow">CHARACTER SELECT <span>//</span> 选择斗士</div>
          <h2 className="mt-[.45cqw] font-display text-[2.4cqw] italic">今晚，谁去清街？</h2>
          <p className="mt-[.4cqw] font-cn text-[max(9px,.7cqw)] text-muted">三人三套打法。选一个，把 V 先生的打手赶出霓虹区。</p>
        </div>
        <div className="border border-cyan/40 px-[.8cqw] py-[.35cqw] text-[max(8px,.6cqw)] tracking-[.18em] text-cyan">
          DIFFICULTY // {difficulty}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-[1.1cqw]">
        {FIGHTERS.map((f) => {
          const active = selected === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => controls.selectChar(f.key)}
              onDoubleClick={() => controls.confirmChar(f.key)}
              className={`relative overflow-hidden border bg-[#0b0816] p-[1.1cqw] text-left transition duration-200 ${
                active ? 'border-gold/80 -translate-y-[.25cqw]' : 'border-white/12 hover:border-white/30'
              }`}
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(7,5,14,.55), rgba(7,5,14,.92)), url("${CHAR_CARD_BG[f.key]}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center top',
                boxShadow: active ? '0 .6cqw 2cqw rgba(0,0,0,.5)' : undefined
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-[.5cqw]">
                  <CharPreview charKey={f.key} />
                  <div>
                    <div className="text-[max(8px,.55cqw)] tracking-[.2em]" style={{ color: f.color }}>{f.tag}</div>
                    <div className="mt-[.25cqw] font-display text-[1.35cqw] italic leading-none">{f.name}</div>
                    <div className="font-cn text-[max(9px,.66cqw)] text-white/60">{f.cn}</div>
                  </div>
                </div>
                <span className="text-[max(8px,.55cqw)] text-white/30">{f.index}</span>
              </div>

              <div className="mt-[.6cqw] font-cn text-[max(9px,.68cqw)] text-white/75">{f.role}</div>

              <div className="mt-[.55cqw] space-y-[.3cqw]">
                {f.bars.map(([k, v]) => (
                  <div key={k} className="flex items-center gap-[.5cqw] text-[max(8px,.58cqw)]">
                    <span className="w-[1cqw] text-white/50">{k}</span>
                    <span className="h-[.45cqw] flex-1 overflow-hidden bg-white/10">
                      <i className="block h-full" style={{ width: `${v}%`, background: f.color }} />
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-[.65cqw] min-h-[3.4cqw] font-cn text-[max(8px,.62cqw)] leading-[1.6] text-white/65">{f.desc}</p>
              <div className="mt-[.4cqw] flex items-center justify-between gap-[.4cqw] text-[max(8px,.58cqw)]">
                <span className="truncate font-cn text-white/55">{f.trait}</span>
                <span className="shrink-0 text-gold/85">{f.special}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-[1cqw]">
        <div className="flex items-center gap-[.5cqw] text-[max(8px,.6cqw)] text-white/45">
          <kbd>←</kbd><kbd>→</kbd> 选择 <kbd className="ml-[.6cqw]">ENTER</kbd> 出战 <kbd className="ml-[.6cqw]">ESC</kbd> 返回
        </div>
        <div className="flex items-center gap-[.8cqw]">
          <button type="button" className="ghost-btn" onClick={() => controls.backFromSelect()}>返回</button>
          <button type="button" className="arcade-btn compact" onClick={() => controls.confirmChar()}>
            <span className="flex flex-col items-start">
              <span className="btn-main">确认出战</span>
              <span className="btn-sub">ENTER</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export { bg as _bg };
