import { controls } from '../../game/engine';
import type { EndingVm, GameOverVm, PauseVm, ResultVm, StageCardVm } from '../../game/uiStore';
import { AVATAR, ENDING_BG, STAGE_CARD_BG, bg } from '../media';

/* ———————————————————————— stage intro card ———————————————————————— */

export function StageCard({ card }: { card: StageCardVm }) {
  const img = STAGE_CARD_BG[card.number] || STAGE_CARD_BG['01'];
  return (
    <div className="overlay flex items-center justify-center" key={card.number}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(4,2,10,.78), rgba(4,2,10,.42) 44%, rgba(4,2,10,.84)), url("${img}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="stage-card-inner relative z-10 flex flex-col items-center text-center">
        <div className="text-[max(8px,.6cqw)] tracking-[.24em] text-cyan/85">{card.kicker}</div>
        <div className="mt-[.8cqw] flex items-baseline gap-[.6cqw] font-display italic">
          <span className="text-[1.1cqw] tracking-[.2em] text-gold">STAGE</span>
          <span className="text-[3.4cqw] leading-none text-paper">{card.number}</span>
        </div>
        <h2 className="mt-[.5cqw] font-display text-[3.6cqw] italic leading-none tracking-[.02em] text-paper drop-shadow-[0_0_.8cqw_rgba(255,46,99,.45)]">{card.title}</h2>
        <div className="mt-[.7cqw] font-cn text-[1.15cqw] tracking-[.42em] text-paper/85">{card.cn}</div>
        <div className="mt-[1.2cqw] h-px w-[16cqw] bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
        <p className="mt-[1.1cqw] max-w-[36cqw] font-cn text-[max(9px,.78cqw)] leading-[1.8] text-paper/70">{card.desc}</p>
        <div className="mt-[1.8cqw] animate-[nr-pulse_1.6s_ease-in-out_infinite] text-[max(8px,.55cqw)] tracking-[.2em] text-white/40">ENTER 跳过</div>
      </div>
    </div>
  );
}

/* ———————————————————————— pause ———————————————————————— */

export function PauseScreen({ pause }: { pause: PauseVm }) {
  const rows: [string, string][] = [
    ['WASD / 方向键', '移动'], ['J', '连击'], ['K', '跳跃'], ['L', '必杀（−HP）'],
    ['↓ ↓ + L', '超必杀（消耗核心）'], ['E', '抓取 / 投掷 / 拾取道具'],
    ['→ →', '跑动（第二下按住）'], ['→ → + J', '角色冲刺技']
  ];
  return (
    <div className="overlay flex items-center justify-center bg-[rgba(4,2,10,.55)]">
      <div className="modal-card">
        <div className="pointer-events-none absolute -right-[1cqw] -top-[1cqw] h-[7cqw] w-[5.6cqw] border border-white/15 bg-cover" style={bg(AVATAR[pause.charKey] || AVATAR.rex)} />
        <div className="eyebrow">SYSTEM <span>//</span> PAUSED</div>
        <h2 className="mt-[.3cqw] font-display text-[2.2cqw] italic">暂停</h2>
        <p className="mt-[.3cqw] font-cn text-[max(9px,.68cqw)] text-muted">喘口气。外面还有整条街的人等着挨揍。</p>
        <div className="mt-[.8cqw] inline-flex items-baseline gap-[.5cqw] border border-white/12 px-[.6cqw] py-[.25cqw] text-[max(8px,.6cqw)]">
          当前难度 <b className="text-gold">{pause.difficulty}</b>
        </div>
        <div className="mt-[.9cqw] grid grid-cols-2 gap-x-[1cqw] gap-y-[.3cqw] text-[max(8px,.6cqw)]">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center gap-[.5cqw] text-white/60">
              <kbd>{k}</kbd><span>{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-[1.2cqw] flex flex-wrap items-center gap-[.7cqw]">
          <button type="button" className="arcade-btn compact" onClick={() => controls.resume()}>
            <span className="flex items-center gap-[.7cqw]">
              <span className="btn-main">继续</span><span className="btn-sub">ESC</span>
            </span>
          </button>
          <button type="button" className="ghost-btn" onClick={() => controls.restartStage()}>重开本关</button>
          <button type="button" className="ghost-btn danger" onClick={() => controls.quitToTitle()}>回到标题</button>
        </div>
      </div>
    </div>
  );
}

/* ———————————————————————— stage clear ———————————————————————— */

const GRADE_COLOR: Record<string, string> = { S: '#ffd23f', A: '#ff2e63', B: '#29e7ff', C: '#a89bb9' };

export function ResultScreen({ result }: { result: ResultVm }) {
  const stats: [string, string | number][] = [
    ['SCORE', result.score], ['TIME', result.time], ['MAX COMBO', `×${result.combo}`], ['HITS TAKEN', result.hits]
  ];
  return (
    <div className="overlay flex items-center justify-center bg-[rgba(4,2,10,.55)]">
      <div className="modal-card">
        <div className="eyebrow">{result.kicker}</div>
        <div className="pointer-events-none absolute right-[2.2cqw] top-[2.2cqw] font-display text-[6.2cqw] italic leading-none" style={{ color: GRADE_COLOR[result.grade] || '#fff' }}>
          {result.grade}
        </div>
        <h2 className="mt-[.4cqw] max-w-[42cqw] font-display text-[2.1cqw] italic">{result.title}</h2>
        <p className="mt-[.35cqw] max-w-[44cqw] font-cn text-[max(9px,.68cqw)] leading-[1.7] text-muted">{result.copy}</p>
        <div className="mt-[1cqw] grid grid-cols-4 gap-[.6cqw] border-y border-white/10 py-[.7cqw]">
          {stats.map(([k, v]) => (
            <div key={k}>
              <div className="text-[max(7px,.5cqw)] tracking-[.14em] text-white/40">{k}</div>
              <div className="mt-[.15cqw] text-[max(10px,.9cqw)] font-bold tabular-nums text-paper">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-[1.1cqw] flex flex-wrap items-center gap-[.7cqw]">
          <button type="button" className="arcade-btn compact" onClick={() => controls.nextFromResult()}>
            <span className="flex flex-col items-start">
              <span className="btn-main">{result.nextLabel}</span>
              <span className="btn-sub">{result.nextSub}</span>
            </span>
          </button>
          <button type="button" className="ghost-btn" onClick={() => controls.quitToTitle()}>回到标题</button>
        </div>
      </div>
    </div>
  );
}

/* ———————————————————————— ending ———————————————————————— */

export function EndingScreen({ ending }: { ending: EndingVm }) {
  const img = ENDING_BG[ending.charKey] || ENDING_BG.rex;
  return (
    <div className="overlay overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={bg(img)} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,2,10,.93)_0%,rgba(4,2,10,.78)_46%,rgba(4,2,10,.28)_100%)]" />
      <div className="relative z-10 flex h-full flex-col justify-center px-[5cqw]">
        <div className="flex items-center gap-[1.2cqw]">
          <div className="h-[7.4cqw] w-[5.6cqw] shrink-0 border border-white/20 bg-cover" style={bg(AVATAR[ending.charKey] || AVATAR.rex)} />
          <div>
            <div className="text-[max(8px,.6cqw)] tracking-[.22em] text-cyan/85">{ending.kicker}</div>
            <h2 className="mt-[.3cqw] font-display text-[2.6cqw] italic leading-none">{ending.title}</h2>
            <p className="mt-[.4cqw] font-cn text-[max(9px,.68cqw)] text-white/55">{ending.role}</p>
          </div>
        </div>
        <div className="mt-[1.4cqw] max-w-[44cqw] space-y-[.6cqw] border-l-2 border-gold/50 pl-[1.1cqw]">
          {ending.paragraphs.map((p, i) => (
            <p key={i} className="font-cn text-[max(9px,.76cqw)] leading-[1.85] text-paper/80">{p}</p>
          ))}
        </div>
        <div className="mt-[1.6cqw] flex items-center gap-[1.2cqw]">
          <span className="text-[max(9px,.72cqw)] tracking-[.16em] text-gold">{ending.score}</span>
          <button type="button" className="arcade-btn compact" onClick={() => controls.replayEnding()}>
            <span className="flex flex-col items-start">
              <span className="btn-main">再来一局</span><span className="btn-sub">SELECT FIGHTER</span>
            </span>
          </button>
          <button type="button" className="ghost-btn" onClick={() => controls.titleFromEnding()}>回到标题</button>
        </div>
      </div>
    </div>
  );
}

/* ———————————————————————— game over ———————————————————————— */

export function GameOverScreen({ gameover }: { gameover: GameOverVm }) {
  return (
    <div className="overlay flex items-center justify-center bg-[rgba(4,2,10,.62)]">
      <div className="modal-card text-center">
        <div className="eyebrow">SYSTEM <span>//</span> FLATLINED</div>
        <h2 className="mt-[.4cqw] font-display text-[3.4cqw] italic leading-none text-blood drop-shadow-[0_0_.8cqw_rgba(255,46,99,.5)]">GAME OVER</h2>
        <p className="mt-[.5cqw] font-cn text-[max(9px,.68cqw)] text-muted">霓虹还没熄灭，但今晚的你倒下了。</p>
        <div className="mt-[.9cqw] inline-flex gap-[2cqw] border-y border-white/10 py-[.7cqw]">
          <div>
            <div className="text-[max(7px,.5cqw)] tracking-[.14em] text-white/40">FINAL SCORE</div>
            <div className="text-[max(11px,.95cqw)] font-bold tabular-nums">{gameover.score}</div>
          </div>
          <div>
            <div className="text-[max(7px,.5cqw)] tracking-[.14em] text-white/40">STAGE</div>
            <div className="text-[max(11px,.95cqw)] font-bold tabular-nums">{gameover.stage}</div>
          </div>
        </div>
        <div className="mt-[1.1cqw] flex items-center justify-center gap-[.7cqw]">
          <button type="button" className="arcade-btn compact" onClick={() => controls.retryStage()}>
            <span className="flex flex-col items-start">
              <span className="btn-main">再战一次</span><span className="btn-sub">重开本关</span>
            </span>
          </button>
          <button type="button" className="ghost-btn" onClick={() => controls.quitToTitle()}>回到标题</button>
        </div>
      </div>
    </div>
  );
}
