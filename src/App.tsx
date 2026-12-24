import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { uiStore } from './game/uiStore';
import { controls, debugApi, handleGameKeyDown, handleGameKeyUp, mountGame, releaseAllKeys } from './game/engine';
import { Hud, BossBars } from './ui/hud/Hud';
import { TitleScreen } from './ui/screens/TitleScreen';
import { DifficultyScreen, SelectScreen } from './ui/screens/SetupScreens';
import { SettingsScreen } from './ui/screens/SettingsScreen';
import { EndingScreen, GameOverScreen, PauseScreen, ResultScreen, StageCard } from './ui/screens/RunScreens';
import { BossTalk, RotateHint, SuperBanner, Toast, TouchControls } from './ui/overlays';

function useUi() {
  return useSyncExternalStore(uiStore.subscribe, uiStore.getState, uiStore.getState);
}

export default function App() {
  const ui = useUi();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);

  // Mount the engine once; it owns the requestAnimationFrame loop.
  useEffect(() => {
    if (!canvasRef.current) return;
    const dispose = mountGame(canvasRef.current);
    (window as unknown as { __NEON_RAGE__: typeof debugApi }).__NEON_RAGE__ = debugApi;
    return () => { if (typeof dispose === 'function') dispose(); };
  }, []);

  // Imperative per-frame channel (damage flash) bypasses React.
  useEffect(() => {
    uiStore.bindFlashElement(flashRef.current);
    return () => uiStore.bindFlashElement(null);
  }, []);

  // Global keyboard input (keydown/keyup/blur).
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => handleGameKeyDown(e);
    const onKeyUp = (e: KeyboardEvent) => handleGameKeyUp(e);
    const onBlur = () => releaseAllKeys();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  // Touch capability detection.
  useEffect(() => {
    const isTouch = navigator.maxTouchPoints > 0 || window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isTouch) controls.setTouchMode(true);
  }, []);

  // Fullscreen state.
  useEffect(() => {
    const onChange = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // Portrait hint (touch, narrow viewport).
  const [portrait, setPortrait] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(orientation: portrait)');
    const update = () => setPortrait(mq.matches && window.innerWidth < 900);
    update();
    mq.addEventListener('change', update);
    window.addEventListener('resize', update);
    return () => {
      mq.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        const req = document.documentElement.requestFullscreen;
        if (req) void req.call(document.documentElement)?.catch?.(() => {});
      } else {
        void document.exitFullscreen?.()?.catch?.(() => {});
      }
    } catch { /* noop */ }
  };

  const inGame = ui.mode === 'playing' || ui.mode === 'intro';
  const showTouch = ui.touch && inGame && !ui.bossTalk;

  const screen = useMemo(() => {
    switch (ui.mode) {
      case 'title':
        return <TitleScreen best={ui.best} />;
      case 'difficulty':
        return <DifficultyScreen selected={ui.selectedDifficulty} />;
      case 'settings':
        return <SettingsScreen settings={ui.settings} />;
      case 'select':
        return <SelectScreen selected={ui.selectedChar} difficulty={gameDifficultyName()} />;
      case 'intro':
        return ui.stageCard ? <StageCard card={ui.stageCard} /> : null;
      case 'playing':
        return ui.hud ? <Hud hud={ui.hud} /> : null;
      case 'paused':
        return ui.pause ? <PauseScreen pause={ui.pause} /> : null;
      case 'result':
        return ui.result ? <ResultScreen result={ui.result} /> : null;
      case 'ending':
        return ui.ending ? <EndingScreen ending={ui.ending} /> : null;
      case 'gameover':
        return ui.gameover ? <GameOverScreen gameover={ui.gameover} /> : null;
      default:
        return null;
    }
  }, [ui.mode, ui.best, ui.selectedDifficulty, ui.selectedChar, ui.settings, ui.stageCard, ui.hud, ui.pause, ui.result, ui.ending, ui.gameover]);

  return (
    <div className="relative z-10 mx-auto flex min-h-svh w-[min(1488px,calc(100%-16px))] flex-col justify-center py-2">
      <header className="flex items-center gap-4 px-1 pb-4">
        <div
          className="relative grid h-[46px] w-[46px] shrink-0 place-items-center bg-paper font-display text-[22px] italic leading-[.8] text-ink"
          style={{ transform: 'skew(-7deg)', boxShadow: '5px 5px 0 rgba(255,46,99,.75)' }}
          aria-hidden
        >
          NR<i className="absolute bottom-0.5 right-0.5 font-mono text-[6px] not-italic tracking-[.08em]">199X</i>
        </div>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[9px] tracking-[.22em] text-cyan/80">NEO CITY ARCADE ARCHIVE</span>
          <strong className="font-display text-[17px] tracking-[.06em]">
            NEON RAGE <em className="ml-2 font-cn text-[11px] not-italic tracking-[.2em] text-muted">霓虹怒火</em>
          </strong>
        </div>
        <div className="ml-auto flex gap-2">
          <button
            type="button"
            className="border border-white/12 bg-white/[.035] px-3 py-2 text-[10px] tracking-[.08em] text-muted transition hover:border-cyan/45 hover:bg-cyan/10 hover:text-paper"
            onClick={() => controls.toggleMute()}
            aria-label="开关声音"
            title="声音 (M)"
          >
            {ui.settings.muted ? '♪ OFF' : '♪ ON'}
          </button>
          <button
            type="button"
            className="border border-white/12 bg-white/[.035] px-3 py-2 text-[10px] tracking-[.08em] text-muted transition hover:border-cyan/45 hover:bg-cyan/10 hover:text-paper"
            onClick={toggleFullscreen}
            aria-label="全屏"
            title="全屏"
          >
            {fullscreen ? '⛶ 退出' : '⛶ 全屏'}
          </button>
        </div>
      </header>

      <section className="cabinet" aria-label="Neon Rage 游戏机">
        <div className="flex items-center gap-3 px-1 pb-2 pt-px text-[8px] tracking-[.22em] text-[#776b88]" aria-hidden>
          <span>NEO CITY</span>
          <i className="h-px flex-1 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,.18)_0_3px,transparent_3px_7px)]" />
          <span>1 PLAYER</span>
          <i className="h-px flex-1 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,.18)_0_3px,transparent_3px_7px)]" />
          <span>INSERT FIST</span>
        </div>

        <div className="screen" onContextMenu={(e) => e.preventDefault()}>
          <canvas
            ref={canvasRef}
            width={480}
            height={270}
            tabIndex={0}
            aria-label="游戏画面"
            className="absolute inset-0 block h-full w-full [image-rendering:pixelated] focus:outline-none"
            style={{ background: '#05030a', filter: 'saturate(1.08) brightness(1.06) contrast(1.02)' }}
          />

          <div className="fx-scanlines pointer-events-none absolute inset-0 z-[12]" aria-hidden />
          <div className="fx-vignette pointer-events-none absolute inset-0 z-[12]" aria-hidden />
          <div className="fx-glass pointer-events-none absolute inset-0 z-[12]" aria-hidden />
          <div
            ref={flashRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[13] opacity-0 transition-opacity duration-150"
            style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(255,20,55,.55) 100%)' }}
          />

          {screen}
          {ui.mode === 'playing' && ui.hud && <BossBars bosses={ui.hud.bosses} />}
          {ui.bossTalk && <BossTalk talk={ui.bossTalk} />}
          {ui.superBanner && <SuperBanner banner={ui.superBanner} />}
          {!ui.bossTalk && (ui.mode === 'playing' || ui.mode === 'intro') && <Toast toast={ui.toast} />}
          <TouchControls visible={showTouch} />
          <RotateHint visible={ui.touch && portrait} />
        </div>

        <div className="flex items-center justify-between px-1 pb-0.5 pt-2 text-[7px] tracking-[.18em] text-[#6e637e]" aria-hidden>
          <span>NEON RAGE™ / NEO CITY ARCADE</span>
          <span className="flex gap-[5px]">
            <i className="h-1 w-1 rounded-full bg-pink shadow-[0_0_6px_#ff2e63]" />
            <i className="h-1 w-1 rounded-full bg-cyan shadow-[0_0_6px_#29e7ff]" />
            <i className="h-1 w-1 rounded-full bg-gold shadow-[0_0_6px_#ffd23f]" />
          </span>
          <span>ORIGINAL 16-BIT-STYLE BEAT 'EM UP</span>
        </div>
      </section>
    </div>
  );
}

/** Difficulty label shown on the select screen. */
function gameDifficultyName(): string {
  const state = uiStore.getState();
  const map: Record<string, string> = { easy: 'EASY', normal: 'NORMAL', hard: 'HARD' };
  return map[state.selectedDifficulty] || 'NORMAL';
}
