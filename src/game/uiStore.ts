/**
 * UI Store — the single boundary between the imperative game engine and React.
 *
 * The engine only pushes plain snapshot values into this store (no DOM access),
 * React subscribes via `useUi()` (useSyncExternalStore) and renders declaratively.
 */

export type GameMode =
  | 'title'
  | 'difficulty'
  | 'settings'
  | 'select'
  | 'intro'
  | 'playing'
  | 'paused'
  | 'result'
  | 'ending'
  | 'gameover';

export type UpgradeKey = 'speed' | 'attack' | 'defense';
export type SettingsTab = 'audio' | 'controls' | 'rank' | 'guide' | 'about';

export interface UpgradeVm {
  level: number;
  progress: number;
  max: number;
}

export interface BossVm {
  key: string;
  label: string;
  hp: number;
  maxHp: number;
  ratio: number;
  low: boolean;
}

export interface EnemyVm {
  key: string;
  label: string;
  hp: number;
  maxHp: number;
  ratio: number;
  low: boolean;
  accent: string;
}

export interface HudVm {
  charKey: string;
  name: string;
  lives: number;
  ratio: number;
  ghostRatio: number;
  low: boolean;
  weapon: string;
  specialCost: number;
  overdrive: number;
  upgrades: Record<UpgradeKey, UpgradeVm> | null;
  score: string;
  combo: number;
  comboHot: boolean;
  stageLabel: string;
  goal: string;
  bosses: BossVm[];
  enemy: EnemyVm | null;
}

export interface BossTalkVm {
  post: boolean;
  speaker: string;
  role: string;
  text: string;
  portraitKey: string;
  index: number;
  total: number;
}

export interface StageCardVm {
  number: string;
  title: string;
  cn: string;
  desc: string;
  kicker: string;
}

export interface ResultVm {
  final: boolean;
  kicker: string;
  grade: string;
  title: string;
  copy: string;
  nextLabel: string;
  nextSub: string;
  score: string;
  time: string;
  combo: number;
  hits: number;
}

export interface EndingVm {
  charKey: string;
  kicker: string;
  title: string;
  role: string;
  paragraphs: string[];
  score: string;
}

export interface PauseVm {
  difficulty: string;
  charKey: string;
}

export interface GameOverVm {
  score: string;
  stage: string;
}

export interface ToastVm {
  id: number;
  msg: string;
}

export interface SuperBannerVm {
  key: string;
  name: string;
  en: string;
}

export interface SettingsVm {
  tab: SettingsTab;
  musicPack: string;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  /** Realistic sprite skins for REX / LUNA / BRUNO (falls back to pixel art when off or while carrying a weapon). */
  realRex: boolean;
}

export interface UiState {
  mode: GameMode;
  hud: HudVm | null;
  bossTalk: BossTalkVm | null;
  stageCard: StageCardVm | null;
  result: ResultVm | null;
  ending: EndingVm | null;
  pause: PauseVm | null;
  gameover: GameOverVm | null;
  toast: ToastVm | null;
  superBanner: SuperBannerVm | null;
  settings: SettingsVm;
  selectedDifficulty: string;
  selectedChar: string;
  best: number;
  touch: boolean;
  lastHitAt: number;
}

const initialState: UiState = {
  mode: 'title',
  hud: null,
  bossTalk: null,
  stageCard: null,
  result: null,
  ending: null,
  pause: null,
  gameover: null,
  toast: null,
  superBanner: null,
  settings: { tab: 'audio', musicPack: 'classic', musicVolume: 0.7, sfxVolume: 0.8, muted: false, realRex: true },
  selectedDifficulty: 'normal',
  selectedChar: 'rex',
  best: 0,
  touch: false,
  lastHitAt: 0
};

type Listener = () => void;

function sameHud(a: HudVm | null, b: HudVm | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  if (
    a.charKey !== b.charKey || a.name !== b.name || a.lives !== b.lives ||
    a.ratio !== b.ratio || a.ghostRatio !== b.ghostRatio || a.low !== b.low ||
    a.weapon !== b.weapon || a.specialCost !== b.specialCost || a.overdrive !== b.overdrive ||
    a.score !== b.score || a.combo !== b.combo || a.comboHot !== b.comboHot ||
    a.stageLabel !== b.stageLabel || a.goal !== b.goal
  ) return false;
  const ua = a.upgrades, ub = b.upgrades;
  if (!!ua !== !!ub) return false;
  if (ua && ub) {
    for (const k of ['speed', 'attack', 'defense'] as const) {
      if (ua[k].level !== ub[k].level || ua[k].progress !== ub[k].progress || ua[k].max !== ub[k].max) return false;
    }
  }
  if (a.bosses.length !== b.bosses.length) return false;
  for (let i = 0; i < a.bosses.length; i++) {
    const x = a.bosses[i], y = b.bosses[i];
    if (x.key !== y.key || x.label !== y.label || x.hp !== y.hp || x.maxHp !== y.maxHp || x.ratio !== y.ratio || x.low !== y.low) return false;
  }
  const ea = a.enemy, eb = b.enemy;
  if (!!ea !== !!eb) return false;
  if (ea && eb && (ea.key !== eb.key || ea.label !== eb.label || ea.hp !== eb.hp || ea.maxHp !== eb.maxHp || ea.ratio !== eb.ratio || ea.low !== eb.low || ea.accent !== eb.accent)) return false;
  return true;
}

/** Imperative facade the engine talks to. Every setter diffs & notifies only on change. */
class UiStore {
  private state: UiState = initialState;
  private listeners = new Set<Listener>();
  private toastSeq = 0;
  private flashEl: HTMLElement | null = null;

  getState = (): UiState => this.state;

  subscribe = (fn: Listener): (() => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  private emit() {
    for (const fn of this.listeners) fn();
  }

  private patch(partial: Partial<UiState>) {
    this.state = { ...this.state, ...partial };
    this.emit();
  }

  /* ——— imperative, per-frame channel: never triggers React renders ——— */
  bindFlashElement(el: HTMLElement | null) {
    this.flashEl = el;
  }

  setFlash(opacity: number) {
    if (this.flashEl) this.flashEl.style.opacity = opacity.toFixed(2);
  }

  /* ——— discrete UI state ——— */
  setMode(mode: GameMode) {
    if (this.state.mode === mode) return;
    this.patch({ mode });
  }

  setTouch(touch: boolean) {
    if (this.state.touch === touch) return;
    this.patch({ touch });
  }

  setBest(best: number) {
    if (this.state.best === best) return;
    this.patch({ best });
  }

  setHud(hud: HudVm) {
    if (sameHud(this.state.hud, hud)) return;
    this.patch({ hud });
  }

  setBossTalk(bossTalk: BossTalkVm | null) {
    this.patch({ bossTalk });
  }

  setStageCard(stageCard: StageCardVm | null) {
    this.patch({ stageCard });
  }

  setResult(result: ResultVm | null) {
    this.patch({ result });
  }

  setEnding(ending: EndingVm | null) {
    this.patch({ ending });
  }

  setPause(pause: PauseVm | null) {
    this.patch({ pause });
  }

  setGameOver(gameover: GameOverVm | null) {
    this.patch({ gameover });
  }

  toast(msg: string) {
    this.patch({ toast: { id: ++this.toastSeq, msg } });
  }

  clearToast() {
    if (this.state.toast) this.patch({ toast: null });
  }

  setSuperBanner(superBanner: SuperBannerVm | null) {
    this.patch({ superBanner });
  }

  setSettings(patch: Partial<SettingsVm>) {
    this.patch({ settings: { ...this.state.settings, ...patch } });
  }

  setSelection(patch: { selectedDifficulty?: string; selectedChar?: string }) {
    this.patch(patch);
  }

  resetOverlays() {
    this.patch({
      bossTalk: null,
      stageCard: null,
      result: null,
      ending: null,
      pause: null,
      gameover: null,
      superBanner: null
    });
  }
}

export const uiStore = new UiStore();
