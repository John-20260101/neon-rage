/**
 * Realistic sprite skins — baked as transparent WebP, one folder per character.
 *
 * Players (REX / LUNA / BRUNO) share one 15-frame set:
 *   combat : idle, jab, hook, heavy, dash, jumpkick, hurt, super
 *   motion : walk1–walk6 (6-frame cycle), jump (rise)
 *
 * Boss RAZOR carries its own 12-frame set (sword baked into the pose):
 *   combat : idle, slash, sweep, spin, dash, jumpkick, hurt, super
 *   motion : walk1–walk3 (slow predatory stride), down (knocked down)
 *
 * Boss TITAN carries a 10-frame set:
 *   combat : idle, heavy, pound, charge, jumphammer, hurt, down
 *   motion : walk1–walk3 (slow chase stride)
 *
 * Boss VECTOR carries an 11-frame set:
 *   combat : idle, slash, lunge, volley, shoryu, hadou, hurt, down
 *   motion : walk1–walk3 (chase stride)
 *
 * Twin bosses RAVEN and NYX each carry a 9-frame set:
 *   RAVEN combat : idle, flurry, slash, blink, hurt, down
 *   NYX combat   : idle, jab, tornado, dive, hurt, down
 *   motion       : walk1–walk3 (chase stride)
 *
 * Boss THE HOUSE carries an 11-frame set:
 *   combat : idle, cardSlash, cardFan, chipToss, allIn, roulette, hurt, down
 *   motion : walk1–walk3 (chase stride)
 *
 * Final boss V-PRIME carries an 18-frame set split by phase:
 *   phase 1 (machine gun) : aim, gwalk1–gwalk3, mg, jab
 *   phase 2 (bare-handed) : idle, walk1–walk3, heavycombo, dashpunch
 *   phase 3 (flight)      : hover, airvolley, talon, slam
 *   shared                : hurt, down
 *
 * Street thug PUNK carries a 7-frame set:
 *   combat : idle, jab, hurt, down
 *   motion : walk1–walk3
 *
 * Every frame shares one normalised canvas (1280×1680) and one pivot:
 *   pivot.x = 640  → horizontal anchor (lower-body centroid)
 *   pivot.y = 1570 → ground line (lowest sole pixel; jumpkick, shoryu and dive carry an airborne gap)
 * so the engine can swap frames without re-aligning anything.
 */

export type SpriteChar = 'rex' | 'luna' | 'bruno' | 'razor' | 'titan' | 'vector' | 'raven' | 'nyx' | 'house' | 'vprime' | 'punk';

export type SpriteFrame =
  | 'idle' | 'walk1' | 'walk2' | 'walk3' | 'walk4' | 'walk5' | 'walk6'
  | 'jab' | 'hook' | 'heavy' | 'dash' | 'jump' | 'jumpkick' | 'hurt' | 'super'
  | 'slash' | 'sweep' | 'spin' | 'down'
  | 'pound' | 'charge' | 'jumphammer'
  | 'lunge' | 'volley' | 'shoryu' | 'hadou'
  | 'flurry' | 'blink' | 'tornado' | 'dive'
  | 'cardSlash' | 'cardFan' | 'chipToss' | 'allIn' | 'roulette'
  | 'aim' | 'gwalk1' | 'gwalk2' | 'gwalk3' | 'mg' | 'heavycombo' | 'dashpunch'
  | 'hover' | 'airvolley' | 'talon' | 'slam';

export const SPRITE_CHARS: SpriteChar[] = ['rex', 'luna', 'bruno', 'razor', 'titan', 'vector', 'raven', 'nyx', 'house', 'vprime', 'punk'];

export const WALK_FRAMES: SpriteFrame[] = ['walk1', 'walk2', 'walk3', 'walk4', 'walk5', 'walk6'];
const WALK_FRAMES_SHORT: SpriteFrame[] = ['walk1', 'walk2', 'walk3'];
const GUN_WALK_FRAMES: SpriteFrame[] = ['gwalk1', 'gwalk2', 'gwalk3'];

export const SPRITE_CANVAS = { w: 1280, h: 1680, pivotX: 640, pivotY: 1570 } as const;

/** Standing figure height of each character's idle frame inside the normalised canvas. */
const CHAR_SPAN: Record<SpriteChar, number> = {
  rex: 1528,
  luna: 1522,
  bruno: 1540,
  razor: 1558,
  titan: 1551,
  vector: 1552,
  raven: 1552,
  nyx: 1553,
  house: 1546,
  vprime: 1547,
  punk: 1495
};

/**
 * Rendered figure height in logical playfield pixels (pixel-art fighters stand ~41px).
 * BRUNO is a head taller and far broader than REX / LUNA, matching the pixel build 'big'.
 * RAZOR's entity scale (1.12) multiplies on top of this, matching the pixel boss build.
 * TITAN uses the same base height; its entity scale (1.2) makes the figure read larger than RAZOR.
 * VECTOR uses the same base height; its entity scale (1.13) keeps the suited silhouette close to RAZOR.
 * RAVEN and NYX share that boss base; their slimmer builds stay readable beside the player.
 * THE HOUSE and V-PRIME share the same boss base as well.
 * PUNK is a regular-build street thug, so it matches the player height.
 */
const CHAR_HEIGHT: Record<SpriteChar, number> = {
  rex: 48, luna: 48, bruno: 53, razor: 60, titan: 60, vector: 60, raven: 60, nyx: 60, house: 60, vprime: 60, punk: 48
};
const charScale = (char: SpriteChar) => CHAR_HEIGHT[char] / CHAR_SPAN[char];

const PLAYER_FILES: Partial<Record<SpriteFrame, string>> = {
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

/** RAZOR only ships the frames its boss move set actually uses. */
const RAZOR_FILES: Partial<Record<SpriteFrame, string>> = {
  idle: 'idle.webp',
  slash: 'slash.webp',
  sweep: 'sweep.webp',
  spin: 'spin.webp',
  dash: 'dash.webp',
  jumpkick: 'jumpkick.webp',
  hurt: 'hurt.webp',
  super: 'super.webp',
  down: 'down.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp'
};

/** TITAN only ships the frames its boss move set actually uses. */
const TITAN_FILES: Partial<Record<SpriteFrame, string>> = {
  idle: 'idle.webp',
  heavy: 'heavy.webp',
  pound: 'pound.webp',
  charge: 'charge.webp',
  jumphammer: 'jumphammer.webp',
  hurt: 'hurt.webp',
  down: 'down.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp'
};

/** VECTOR only ships the frames its boss move set actually uses. */
const VECTOR_FILES: Partial<Record<SpriteFrame, string>> = {
  idle: 'idle.webp',
  slash: 'slash.webp',
  lunge: 'lunge.webp',
  volley: 'volley.webp',
  shoryu: 'shoryu.webp',
  hadou: 'hadou.webp',
  hurt: 'hurt.webp',
  down: 'down.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp'
};

/** RAVEN only ships the frames its twin-boss move set actually uses. */
const RAVEN_FILES: Partial<Record<SpriteFrame, string>> = {
  idle: 'idle.webp',
  flurry: 'flurry.webp',
  slash: 'slash.webp',
  blink: 'blink.webp',
  hurt: 'hurt.webp',
  down: 'down.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp'
};

/** NYX only ships the frames its twin-boss move set actually uses. */
const NYX_FILES: Partial<Record<SpriteFrame, string>> = {
  idle: 'idle.webp',
  jab: 'jab.webp',
  tornado: 'tornado.webp',
  dive: 'dive.webp',
  hurt: 'hurt.webp',
  down: 'down.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp'
};

/** THE HOUSE only ships the frames its card-dealer move set actually uses. */
const HOUSE_FILES: Partial<Record<SpriteFrame, string>> = {
  idle: 'idle.webp',
  cardSlash: 'cardSlash.webp',
  cardFan: 'cardFan.webp',
  chipToss: 'chipToss.webp',
  allIn: 'allIn.webp',
  roulette: 'roulette.webp',
  hurt: 'hurt.webp',
  down: 'down.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp'
};

/** V-PRIME ships one pose group per phase (gun, bare-handed, flight). */
const VPRIME_FILES: Partial<Record<SpriteFrame, string>> = {
  idle: 'idle.webp',
  aim: 'aim.webp',
  mg: 'mg.webp',
  jab: 'jab.webp',
  heavycombo: 'heavycombo.webp',
  dashpunch: 'dashpunch.webp',
  hover: 'hover.webp',
  airvolley: 'airvolley.webp',
  talon: 'talon.webp',
  slam: 'slam.webp',
  hurt: 'hurt.webp',
  down: 'down.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp',
  gwalk1: 'gwalk1.webp',
  gwalk2: 'gwalk2.webp',
  gwalk3: 'gwalk3.webp'
};

/** PUNK only throws jabs, so it ships the minimal enemy set. */
const PUNK_FILES: Partial<Record<SpriteFrame, string>> = {
  idle: 'idle.webp',
  jab: 'jab.webp',
  hurt: 'hurt.webp',
  down: 'down.webp',
  walk1: 'walk1.webp',
  walk2: 'walk2.webp',
  walk3: 'walk3.webp'
};

const CHAR_FILES: Record<SpriteChar, Partial<Record<SpriteFrame, string>>> = {
  rex: PLAYER_FILES,
  luna: PLAYER_FILES,
  bruno: PLAYER_FILES,
  razor: RAZOR_FILES,
  titan: TITAN_FILES,
  vector: VECTOR_FILES,
  raven: RAVEN_FILES,
  nyx: NYX_FILES,
  house: HOUSE_FILES,
  vprime: VPRIME_FILES,
  punk: PUNK_FILES
};

/** ~11 frames per second → one full stride loop lasts about 0.55 s. */
export const WALK_FPS = 11;

const images: Record<SpriteChar, Map<SpriteFrame, HTMLImageElement>> = {
  rex: new Map(),
  luna: new Map(),
  bruno: new Map(),
  razor: new Map(),
  titan: new Map(),
  vector: new Map(),
  raven: new Map(),
  nyx: new Map(),
  house: new Map(),
  vprime: new Map(),
  punk: new Map()
};
let preloadStarted = false;

function frameUrl(char: SpriteChar, file: string): string {
  return `images/realistic/${char}/${file}`;
}

export function preloadSprites(): void {
  if (preloadStarted || typeof Image === 'undefined') return;
  preloadStarted = true;
  for (const char of SPRITE_CHARS) {
    const files = CHAR_FILES[char];
    for (const frame of Object.keys(files) as SpriteFrame[]) {
      const file = files[frame];
      if (!file) continue;
      const img = new Image();
      img.decoding = 'async';
      img.src = frameUrl(char, file);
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
  if (!isSpriteChar(char)) return false;
  preloadSprites();
  return readyFrame(char, 'idle') !== null;
}

export function isSpriteChar(char: string): char is SpriteChar {
  return (SPRITE_CHARS as string[]).includes(char);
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

/** Enemy move ids → baked frame. */
const BOSS_ATTACKS: Partial<Record<SpriteChar, Record<string, SpriteFrame>>> = {
  razor: { slash: 'slash', sweep: 'sweep', spin: 'spin', dash: 'dash' },
  titan: { heavy: 'heavy', pound: 'pound', charge: 'charge', jumphammer: 'jumphammer' },
  vector: { slash: 'slash', lunge: 'lunge', volley: 'volley', shoryu: 'shoryu', hadou: 'hadou' },
  raven: { flurry: 'flurry', slash: 'slash', blink: 'blink' },
  nyx: { jab: 'jab', tornado: 'tornado', dive: 'dive' },
  house: { cardSlash: 'cardSlash', cardFan: 'cardFan', chipToss: 'chipToss', allIn: 'allIn', roulette: 'roulette' },
  vprime: {
    mg: 'mg', jab: 'jab', heavycombo: 'heavycombo', dashpunch: 'dashpunch',
    airvolley: 'airvolley', talon: 'talon', slam: 'slam'
  },
  punk: { jab: 'jab' }
};

const BOSS_ATTACK_FALLBACK: Partial<Record<SpriteChar, SpriteFrame>> = {
  razor: 'slash',
  titan: 'heavy',
  vector: 'slash',
  raven: 'slash',
  nyx: 'jab',
  house: 'cardSlash',
  vprime: 'heavycombo',
  punk: 'jab'
};

type SpriteEnemy = 'razor' | 'titan' | 'vector' | 'raven' | 'nyx' | 'house' | 'vprime' | 'punk';
const SPRITE_ENEMIES: SpriteEnemy[] = ['razor', 'titan', 'vector', 'raven', 'nyx', 'house', 'vprime', 'punk'];

export function isSpriteEnemy(type: string | undefined): type is SpriteEnemy {
  return !!type && (SPRITE_ENEMIES as string[]).includes(type);
}

function usesShortWalk(char: SpriteChar): boolean {
  return isSpriteEnemy(char);
}

/** V-PRIME's resting pose depends on phase: rifle ready, bare-handed, or levitating. */
function vprimeRest(o: { phase?: number; weapon?: string | null }): SpriteFrame {
  if (o.phase === 3) return 'hover';
  return o.weapon ? 'aim' : 'idle';
}

/**
 * Which baked pose to use for an enemy state, or null to fall back to the pixel renderer.
 * Only the enemies in SPRITE_ENEMIES have sprite skins; every other enemy returns null.
 */
export function frameForEnemy(o: {
  type?: string; state?: string; attackId?: string | null; phase?: number; weapon?: string | null;
}): SpriteFrame | null {
  if (!isSpriteEnemy(o.type)) return null;
  switch (o.state) {
    case 'dead':
    case 'down':
    case 'thrown':
      return 'down';
    case 'hurt':
    case 'grabbed':
      return 'hurt';
    case 'attack': {
      const attacks = BOSS_ATTACKS[o.type] || {};
      return attacks[o.attackId || ''] || BOSS_ATTACK_FALLBACK[o.type] || 'idle';
    }
    case 'chase':
    case 'enter':
      if (o.type === 'vprime' && o.phase === 3) return 'hover';
      return o.type === 'vprime' && o.weapon ? 'gwalk1' : 'walk1';
    default:
      return o.type === 'vprime' ? vprimeRest(o) : 'idle';
  }
}

/** True for the resting frames that should switch to a stride while the entity moves. */
export function isRestFrame(frame: SpriteFrame | null): boolean {
  return frame === 'idle' || frame === 'aim';
}

/** True for the first frame of a stride cycle (static chase pose before animation). */
export function isStrideStart(frame: SpriteFrame | null): boolean {
  return frame === 'walk1' || frame === 'gwalk1';
}

export function walkFrame(anim: number, char: SpriteChar = 'rex', armed = false): SpriteFrame {
  const set = armed ? GUN_WALK_FRAMES : usesShortWalk(char) ? WALK_FRAMES_SHORT : WALK_FRAMES;
  const n = set.length;
  return set[((Math.floor(anim * WALK_FPS) % n) + n) % n];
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
