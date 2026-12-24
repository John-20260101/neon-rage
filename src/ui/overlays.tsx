import { useRef, useState } from 'react';
import { controls } from '../game/engine';
import type { BossTalkVm, SuperBannerVm, ToastVm } from '../game/uiStore';
import { BOSS_IMG, bg } from './media';

/* ———————————————————————— boss dialogue ———————————————————————— */

export function BossTalk({ talk }: { talk: BossTalkVm }) {
  const post = talk.post;
  return (
    <div
      className="absolute inset-0 z-[26] flex items-end bg-[rgba(4,2,10,.5)] pb-[3.4cqw]"
      onClick={() => controls.advanceTalk()}
    >
      <div
        key={talk.index + talk.portraitKey}
        className="flex w-full items-stretch gap-[1.1cqw] border-y border-pink/45 bg-[rgba(6,4,14,.94)] px-[2.2cqw] py-[1.1cqw]"
        style={{ animation: 'nr-talk-in .22s ease-out' }}
      >
        <div
          className="h-[7.8cqw] w-[6.6cqw] min-h-[74px] min-w-[62px] shrink-0 border border-white/20 bg-cover"
          style={bg(BOSS_IMG[talk.portraitKey] || BOSS_IMG.razor)}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-baseline gap-x-[.6cqw]">
            <span className="text-[max(7px,.46cqw)] tracking-[.18em] text-[#ff9f9f]">
              {post ? 'AFTERMATH // 战败' : 'BOSS ENCOUNTER // 出场'}
            </span>
            <b className="font-display text-[max(12px,1.1cqw)] italic tracking-[.04em] text-gold">{talk.speaker}</b>
            <em className="font-cn text-[max(8px,.58cqw)] not-italic text-white/50">{talk.role}</em>
          </div>
          <p className="mt-[.45cqw] font-cn text-[max(10px,.86cqw)] leading-[1.7] text-paper/92">{talk.text}</p>
          <div className="mt-[.6cqw] flex items-center gap-[1cqw] text-[max(7px,.52cqw)] text-white/45">
            <span className="tabular-nums text-cyan/80">{talk.index + 1} / {talk.total}</span>
            <span className="flex-1">ENTER / 点击继续</span>
            <button
              type="button"
              className="ghost-btn !px-[.7cqw] !py-[.25cqw]"
              onClick={(e) => { e.stopPropagation(); controls.skipTalk(); }}
            >
              跳过
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ———————————————————————— overdrive banner ———————————————————————— */

export function SuperBanner({ banner }: { banner: SuperBannerVm }) {
  return (
    <div className="super-banner" key={banner.name} aria-live="polite">
      <span className="text-[max(7px,.5cqw)] tracking-[.24em] text-gold/80">OVERDRIVE // 超必杀</span>
      <b className="font-display text-[2.4cqw] italic leading-none text-paper drop-shadow-[0_0_.6cqw_rgba(255,210,63,.6)]">{banner.name}</b>
      <em className="font-mono text-[max(8px,.55cqw)] not-italic tracking-[.3em] text-gold/75">{banner.en}</em>
    </div>
  );
}

/* ———————————————————————— toast ———————————————————————— */

export function Toast({ toast }: { toast: ToastVm | null }) {
  return (
    <div className={`toast ${toast ? 'show' : ''}`} aria-live="polite">
      {toast?.msg || ''}
    </div>
  );
}

/* ———————————————————————— touch controls ———————————————————————— */

function TouchKey({
  action, label, className = '', onTap
}: { action?: string; label: string; className?: string; onTap?: () => void }) {
  const [pressed, setPressed] = useState(false);
  const pointerId = useRef<number | null>(null);
  const down = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setPressed(true);
    if (action) controls.touchInput(action, true);
    if (onTap) onTap();
    pointerId.current = e.pointerId;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* noop */ }
  };
  const up = (e?: React.PointerEvent<HTMLButtonElement>) => {
    e?.preventDefault();
    if (!pressed) return;
    setPressed(false);
    if (action) controls.touchInput(action, false);
    pointerId.current = null;
  };
  return (
    <button
      type="button"
      aria-label={label}
      className={`touch-key ${pressed ? 'pressed' : ''} ${className}`}
      onPointerDown={down}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={up}
      onLostPointerCapture={up}
      onContextMenu={(e) => e.preventDefault()}
    >
      {label}
    </button>
  );
}

export function TouchControls({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="pointer-events-none absolute inset-0 z-[35] select-none" aria-label="触屏控制">
      <div className="pointer-events-auto absolute bottom-[1.6cqw] left-[1.8cqw] grid h-[13cqw] w-[13cqw] grid-cols-3 grid-rows-3 gap-[.35cqw]">
        <TouchKey action="up" label="▲" className="col-start-2 row-start-1 rounded-[.5cqw] text-[1.4cqw]" />
        <TouchKey action="left" label="◀" className="col-start-1 row-start-2 rounded-[.5cqw] text-[1.4cqw]" />
        <TouchKey action="right" label="▶" className="col-start-3 row-start-2 rounded-[.5cqw] text-[1.4cqw]" />
        <TouchKey action="down" label="▼" className="col-start-2 row-start-3 rounded-[.5cqw] text-[1.4cqw]" />
      </div>
      <div className="pointer-events-auto absolute bottom-[1.6cqw] right-[1.6cqw] flex items-end gap-[.55cqw]">
        <div className="flex flex-col gap-[.45cqw]">
          <TouchKey action="special" label="必杀" className="h-[3.4cqw] w-[4.6cqw] rounded-[.6cqw] text-[1.05cqw] text-gold" />
          <TouchKey action="grab" label="抓" className="h-[3.4cqw] w-[4.6cqw] rounded-[.6cqw] text-[1.1cqw]" />
        </div>
        <div className="flex flex-col gap-[.45cqw]">
          <TouchKey action="jump" label="跳" className="h-[3.4cqw] w-[4.6cqw] rounded-full text-[1.1cqw]" />
          <TouchKey action="dash" label="突" className="h-[3.4cqw] w-[4.6cqw] rounded-full text-[1.1cqw]" />
        </div>
        <TouchKey action="attack" label="打" className="h-[7.4cqw] w-[7.4cqw] rounded-full border-gold/60 text-[1.8cqw] text-gold" />
      </div>
      <button
        type="button"
        aria-label="暂停"
        className="touch-key pointer-events-auto absolute right-[1.8cqw] top-[9.5cqw] h-[3cqw] w-[3.6cqw] rounded-[.5cqw] text-[1.05cqw]"
        onClick={() => controls.togglePause()}
      >
        Ⅱ
      </button>
    </div>
  );
}

/* ———————————————————————— rotate hint ———————————————————————— */

export function RotateHint({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="absolute inset-0 z-[60] flex flex-col items-center justify-center gap-[1cqw] bg-[rgba(4,2,10,.92)] text-[max(12px,1cqw)] text-white/70">
      <span className="font-display text-[4cqw] italic text-gold">↻</span>
      <span className="font-cn">横屏体验更佳</span>
    </div>
  );
}
