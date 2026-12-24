/**
 * Realistic sprite skins for REX / LUNA / BRUNO — 15 frames each, baked as transparent WebP.
 *
 * Frame set (identical file names for every character):
 *   combat : idle, jab, hook, heavy, dash, jumpkick, hurt, super
 *   motion : walk1–walk6 (6-frame cycle), jump (rise)
 *
 * Every frame shares one normalised canvas (1280×1680) and one pivot:
 *   pivot.x = 640  → horizontal anchor (lower-body centroid)
 *   pivot.y = 1570 → ground line (lowest sole pixel; jumpkick carries an airborne gap)
 * so the engine can swap frames without re-aligning anything.
 */

export type SpriteChar = 'rex' | 'luna' | 'bruno';

export type SpriteFrame =
  | 'idle' | 'walk1' | 'walk2' | 'walk3' | 'walk4' | 'walk5' | 'walk6'
  | 'jab' | 'hook' | 'heavy' | 'dash' | 'jump' | 'jumpkick' | 'hurt' | 'super';

export const SPRITE_CHARS: SpriteChar[] = ['rex', 'luna', 'bruno'];

export const WALK_FRAMES: SpriteFrame[] = ['walk1', 'walk2', 'walk3', 'walk4', 'walk5', 'walk6'];

export const SPRITE_CANVAS = { w: 1280, h: 1680, pivotX: 640, pivotY: 1570 } as const;

/** Tallest standing reference in the normalised canvas — every frame is scaled relative to this. */
const REFERENCE_SPAN = 1528;
/**
 * Rendered figure height in logical playfield pixels (pixel-art fighters stand ~41px).
 * BRUNO is a head taller and far broader than REX / LUNA, matching the pixel build 'big'.
 */
const CHAR_HEIGHT: Record<SpriteChar, number> = { rex: 48, luna: 48, bruno: 53 };
const charScale = (char: SpriteChar) => CHAR_HEIGHT[char] / REFERENCE_SPAN;

const FRAME_FILES: Record<SpriteFrame, string> = {
  idle: 'idle.webp',
  jab: 'jab.webp',
  hook: 'hook.webp',
  heavy: 'heavy.webp',
  dash: 'dash.webp',
  jumpkick: 'jumpkick.webp',
  hurt: 'hurt.webp',
  super: 'super.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp',
  walk4: 'walk4.webp',
  walk5: 'walk5.webp',
  walk6: 'walk6.webp',
  jump: 'jump.webp'
};

/** ~11 frames per second → one full stride loop lasts about 0.55 s. */
export const WALK_FPS = 11;

const images: Record<SpriteChar, Map<SpriteFrame, HTMLImageElement>> = {
  rex: new Map(),
  luna: new Map(),
  bruno: new Map()
};
let preloadStarted = false;

function frameUrl(char: SpriteChar, frame: SpriteFrame): string {
  return `images/realistic/${char}/${FRAME_FILES[frame]}`;
}

export function preloadSprites(): void {
  if (preloadStarted || typeof Image === 'undefined') return;
  preloadStarted = true;
  for (const char of SPRITE_CHARS) {
    for (const frame of Object.keys(FRAME_FILES) as SpriteFrame[]) {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameUrl(char, frame);
      images[char].set(frame, img);
    }
  }
}

function readyFrame(char: SpriteChar, frame: SpriteFrame): HTMLImageElement | null {
  const img = images[char].get(frame);
  return img && img.complete && img.naturalWidth > 0 ? img : null;
}

/** True once a character's idle frame is decoded — used by the select-screen preview. */
export function spriteReady(char: string): boolean {
  if (char !== 'rex' && char !== 'luna' && char !== 'bruno') return false;
  preloadSprites();
  return readyFrame(char, 'idle') !== null;
}

export function isSpriteChar(char: string): char is SpriteChar {
  return char === 'rex' || char === 'luna' || char === 'bruno';
}

/** Which baked pose to use for a player state, or null to fall back to the pixel renderer. */
export function frameForState(o: { state?: string; pose?: string; weapon?: string | null }): SpriteFrame | null {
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

export function walkFrame(anim: number): SpriteFrame {
  const n = WALK_FRAMES.length;
  return WALK_FRAMES[((Math.floor(anim * WALK_FPS) % n) + n) % n];
}

export interface SpriteDraw {
  x: number;
  y: number;
  z?: number;
  facing: number;
  scale?: number;
  alpha?: number;
  flash?: boolean;
}

/** Draw one frame with its feet on (x, y). Returns false if the image is not ready yet. */
export function drawSprite(g: CanvasRenderingContext2D, char: SpriteChar, frame: SpriteFrame, o: SpriteDraw): boolean {
  preloadSprites();
  const img = readyFrame(char, frame);
  if (!img) return false;
  const scale = (o.scale == null ? 1 : o.scale) * charScale(char);

  g.save();
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  if (o.alpha != null) g.globalAlpha = o.alpha;
  if (o.flash) g.filter = 'brightness(2.4) saturate(.45) contrast(.9)';
  g.translate(Math.round(o.x), Math.round(o.y - (o.z || 0)));
  g.scale((o.facing == null ? 1 : o.facing) * scale, scale);
  g.drawImage(img, -SPRITE_CANVAS.pivotX, -SPRITE_CANVAS.pivotY);
  g.restore();
  return true;
}

/** Full-body preview for the character-select card. */
export function drawSpritePreview(g: CanvasRenderingContext2D, w: number, h: number, char: SpriteChar, frame: SpriteFrame = 'idle'): boolean {
  preloadSprites();
  const img = readyFrame(char, frame);
  if (!img) return false;
  const s = Math.min(w / SPRITE_CANVAS.w, h / SPRITE_CANVAS.h) * 0.96;
  const dw = SPRITE_CANVAS.w * s;
  const dh = SPRITE_CANVAS.h * s;
  g.save();
  g.clearRect(0, 0, w, h);
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  g.restore();
  return true;
}
