import { controls } from '../../game/engine';

export function TitleScreen({ best }: { best: number }) {
  const bestLabel = `BEST ${String(Math.max(0, best)).padStart(6, '0')}`;
  return (
    <div
      className="overlay overflow-hidden"
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(4,2,10,.95) 0%, rgba(4,2,10,.84) 40%, rgba(4,2,10,.3) 68%, rgba(4,2,10,.6) 100%), url("images/keyart/title.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="title-rays" aria-hidden />
      <div className="relative z-10 flex h-full flex-col justify-center px-[5cqw] py-[3cqw]">
        <div className="flex items-center gap-[.8cqw] text-[max(7px,.52cqw)] tracking-[.22em] text-gold/90">
          <span className="border border-gold/40 px-[.5cqw] py-[.15cqw]">GAME COVER</span>
          <span className="text-white/35">//</span>
          <span>NEO CITY 199X</span>
        </div>
        <div className="eyebrow mt-[1.1cqw]">
          NEO CITY <span>//</span> 199X <span>//</span> ARCADE
        </div>

        <h1 className="mt-[.6cqw] font-display text-[12.4cqw] font-black uppercase italic leading-[.8] tracking-[-.01em]" aria-label="Neon Rage">
          <span className="logo-neon block">NEON</span>
          <span className="logo-rage block">RAGE</span>
        </h1>

        <div className="mt-[1.2cqw] flex items-center gap-[1cqw]">
          <span className="font-cn text-[1.5cqw] tracking-[.42em] text-paper/90">霓虹怒火</span>
          <span className="text-[max(8px,.6cqw)] tracking-[.14em] text-cyan/80">v0.3.0</span>
        </div>

        <p className="mt-[1.2cqw] max-w-[34cqw] font-cn text-[max(10px,.82cqw)] leading-[1.75] text-paper/85">
          当法律沉睡，拳头就是黎明。
          <br />
          选择难度，今晚由你清街。
        </p>

        <div className="mt-[2cqw] flex flex-wrap items-center gap-[1cqw]">
          <button type="button" className="arcade-btn" onClick={() => controls.startFromTitle()}>
            <span className="flex flex-col items-start">
              <span className="btn-main">开始游戏</span>
              <span className="btn-sub">PRESS ENTER / 点击开始</span>
            </span>
          </button>
          <button
            type="button"
            className="ghost-btn border-white/25 px-[1.4cqw] py-[.85cqw] text-[max(10px,.95cqw)] text-paper/85"
            onClick={() => controls.openSettingsPanel('audio')}
          >
            <span className="block">游戏设置</span>
            <span className="mt-[.15cqw] block text-[max(7px,.5cqw)] tracking-[.14em] text-white/45">S / SETTINGS</span>
          </button>
        </div>

        <div className="mt-[1.8cqw] flex items-center gap-[1.2cqw] text-[max(8px,.62cqw)] tracking-[.16em] text-white/45">
          <span className="text-pink/90">NEXT // 选择难度</span>
          <a href="roster.html" className="text-cyan/70 transition hover:text-cyan">
            ROSTER ARCHIVE <span className="opacity-60">// 全人物档案 ↗</span>
          </a>
        </div>

        <div className="mt-[1.5cqw] flex flex-wrap gap-x-[1.4cqw] gap-y-[.3cqw] text-[max(8px,.55cqw)] tracking-[.16em] text-white/55">
          <span>1 PLAYER</span>
          <span>ORIGINAL PIXEL BEAT 'EM UP</span>
          <span>6 STAGES</span>
          <span>3 DIFFICULTIES</span>
          <span className="text-gold/80">{bestLabel}</span>
        </div>
      </div>

      <div className="pointer-events-none absolute right-[4cqw] top-[14%] z-10 -rotate-6 border-y border-white/25 px-[1.2cqw] py-[.6cqw] text-right font-display text-[1.15cqw] uppercase italic leading-[1.15] tracking-[.18em] text-white/45">
        <span className="block">NEO CITY</span>
        <span className="block">TRUTH</span>
        <span className="block">JUSTICE</span>
        <span className="block">STREET</span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-between border-t border-white/10 bg-black/35 px-[2cqw] py-[.6cqw] text-[max(7px,.5cqw)] tracking-[.2em] text-white/35">
        <span>SYNDICATE CONTROL: 89%</span>
        <span>//</span>
        <span>POLICE RESPONSE: 0%</span>
        <span>//</span>
        <span>STREET JUSTICE: ONLINE</span>
      </div>
    </div>
  );
}
