/**
 * REX realistic sprite set — 15 frames (8 combat states, a 6-frame walk cycle, one jump rise) baked as transparent WebP.
 *
 * Every frame shares one normalised canvas (1280×1680) and one pivot:
 *   pivot.x = 640  → horizontal anchor (lower-body centroid)
 *   pivot.y = 1570 → ground line (lowest sole pixel; jumpkick carries an airborne gap)
 * so the engine can swap frames without re-aligning anything.
 */

export type RexFrame =
  | 'idle' | 'walk1' | 'walk2' | 'walk3' | 'walk4' | 'walk5' | 'walk6'
  | 'jab' | 'hook' | 'heavy' | 'dash' | 'jump' | 'jumpkick' | 'hurt' | 'super';

/** 6-frame walk cycle; the engine advances it from the player's animation clock. */
export const REX_WALK_FRAMES: RexFrame[] = ['walk1', 'walk2', 'walk3', 'walk4', 'walk5', 'walk6'];

export const REX_CANVAS = { w: 1280, h: 1680, pivotX: 640, pivotY: 1570 } as const;

/** Frame whose visible top sits highest — used to derive a uniform display scale. */
const REFERENCE_SPAN = 1528;
/** Rendered figure height in logical playfield pixels (the pixel-art REX stands 41px). */
const TARGET_HEIGHT = 48;
const SPRITE_SCALE = TARGET_HEIGHT / REFERENCE_SPAN;

const FILES: Record<RexFrame, string> = {
  idle: 'images/realistic/rex/idle.webp',
  jab: 'images/realistic/rex/jab.webp',
  hook: 'images/realistic/rex/hook.webp',
  heavy: 'images/realistic/rex/heavy.webp',
  dash: 'images/realistic/rex/dash.webp',
  jumpkick: 'images/realistic/rex/jumpkick.webp',
  hurt: 'images/realistic/rex/hurt.webp',
  super: 'images/realistic/rex/super.webp',
  walk1: 'images/realistic/rex/walk1.webp',
  walk2: 'images/realistic/rex/walk2.webp',
  walk3: 'images/realistic/rex/walk3.webp',
  walk4: 'images/realistic/rex/walk4.webp',
  walk5: 'images/realistic/rex/walk5.webp',
  walk6: 'images/realistic/rex/walk6.webp',
  jump: 'images/realistic/rex/jump.webp'
};

/** ~11 frames per second → one full stride loop lasts about 0.55 s. */
export const REX_WALK_FPS = 11;

export function rexWalkFrame(anim: number): RexFrame {
  const n = REX_WALK_FRAMES.length;
  return REX_WALK_FRAMES[((Math.floor(anim * REX_WALK_FPS) % n) + n) % n];
}

const images = new Map<RexFrame, HTMLImageElement>();
let preloadStarted = false;

export function preloadRexSprites(): void {
  if (preloadStarted || typeof Image === 'undefined') return;
  preloadStarted = true;
  (Object.keys(FILES) as RexFrame[]).forEach((key) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = FILES[key];
    images.set(key, img);
  });
}

function readyFrame(frame: RexFrame): HTMLImageElement | null {
  const img = images.get(frame);
  return img && img.complete && img.naturalWidth > 0 ? img : null;
}

/** True once the idle frame is decoded — used by the select-screen preview. */
export function rexSpritesReady(): boolean {
  preloadRexSprites();
  return readyFrame('idle') !== null;
}

/** Which baked pose to use for a player state, or null to fall back to the pixel renderer. */
export function rexFrameFor(o: { state?: string; pose?: string; weapon?: string | null }): RexFrame | null {
  if (o.weapon) return null;
  switch (o.state) {
    case 'idle':
      return 'idle';
    case 'run':
      return 'dash';
    case 'jump':
      return 'jump';
    case 'jumpkick':
      return 'jumpkick';
    case 'hurt':
    case 'grabbed':
      return 'hurt';
    case 'special':
    case 'super':
      return 'super';
    case 'dashattack':
      return 'heavy';
    case 'attack':
      switch (o.pose) {
        case 'punch1':
          return 'jab';
        case 'punch2':
          return 'hook';
        case 'kick':
          return 'heavy';
        default:
          return 'jab';
      }
    default:
      return null;
  }
}

export interface RexSpriteDraw {
  x: number;
  y: number;
  z?: number;
  facing: number;
  scale?: number;
  frame: RexFrame;
  alpha?: number;
  flash?: boolean;
}

/** Draw one frame with its feet on (x, y). Returns false if the image is not ready yet. */
export function drawRexSprite(g: CanvasRenderingContext2D, o: RexSpriteDraw): boolean {
  preloadRexSprites();
  const img = readyFrame(o.frame);
  if (!img) return false;
  const scale = (o.scale == null ? 1 : o.scale) * SPRITE_SCALE;

  g.save();
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  if (o.alpha != null) g.globalAlpha = o.alpha;
  if (o.flash) g.filter = 'brightness(2.4) saturate(.45) contrast(.9)';
  g.translate(Math.round(o.x), Math.round(o.y - (o.z || 0)));
  g.scale((o.facing == null ? 1 : o.facing) * scale, scale);
  g.drawImage(img, -REX_CANVAS.pivotX, -REX_CANVAS.pivotY);
  g.restore();
  return true;
}

/** Full-body preview for the character-select card. */
export function drawRexPreview(g: CanvasRenderingContext2D, w: number, h: number, frame: RexFrame = 'idle'): boolean {
  preloadRexSprites();
  const img = readyFrame(frame);
  if (!img) return false;
  const s = Math.min(w / REX_CANVAS.w, h / REX_CANVAS.h) * 0.96;
  const dw = REX_CANVAS.w * s;
  const dh = REX_CANVAS.h * s;
  g.save();
  g.clearRect(0, 0, w, h);
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  g.restore();
  return true;
}
