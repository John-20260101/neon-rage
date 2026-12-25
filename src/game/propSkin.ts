/**
 * Realistic pickup / crate skins — cut from one shared sheet into
 * public/images/realistic/props/*.webp. Drawn only when the realistic
 * sprite toggle is on and the matching image has decoded.
 */

export const PROP_TYPES = [
  'apple', 'milk', 'burger', 'steak',
  'cash', 'moneybag', 'gold',
  'pipe', 'knife', 'pistol',
  'boostSpeed', 'boostAttack', 'boostDefense',
  'overdrive', 'crate', 'barrel'
] as const;

export type PropType = typeof PROP_TYPES[number];

/** Logical draw size, close to the pixel props (crate 24×20, barrel 16×21). */
const PROP_DRAW: Record<PropType, { w?: number; h?: number }> = {
  apple: { h: 12 },
  milk: { h: 14 },
  burger: { h: 12 },
  steak: { h: 11 },
  cash: { w: 16, h: 10 },
  moneybag: { h: 13 },
  gold: { w: 18, h: 12 },
  pipe: { w: 24 },
  knife: { w: 18 },
  pistol: { w: 18 },
  boostSpeed: { h: 13 },
  boostAttack: { h: 13 },
  boostDefense: { h: 13 },
  overdrive: { h: 15 },
  crate: { w: 24, h: 20 },
  barrel: { h: 21 }
};

const REAL_REX_KEY = 'neonRageRealRex';
const images = new Map<PropType, HTMLImageElement>();
let preloadStarted = false;

function isPropType(type: string): type is PropType {
  return (PROP_TYPES as readonly string[]).includes(type);
}

function realisticOn(): boolean {
  try {
    return localStorage.getItem(REAL_REX_KEY) !== '0';
  } catch {
    return true;
  }
}

export function preloadProps(): void {
  if (preloadStarted || typeof Image === 'undefined') return;
  preloadStarted = true;
  for (const type of PROP_TYPES) {
    const img = new Image();
    img.decoding = 'async';
    img.src = `images/realistic/props/${type}.webp`;
    images.set(type, img);
  }
}

function readyImage(type: string): HTMLImageElement | null {
  if (!isPropType(type)) return null;
  preloadProps();
  const img = images.get(type);
  return img && img.complete && img.naturalWidth > 0 ? img : null;
}

function drawSize(type: PropType, img: HTMLImageElement): { dw: number; dh: number } {
  const spec = PROP_DRAW[type];
  const aspect = img.naturalWidth / img.naturalHeight;
  if (spec.w && spec.h) {
    const scale = Math.min(spec.w / img.naturalWidth, spec.h / img.naturalHeight);
    return { dw: img.naturalWidth * scale, dh: img.naturalHeight * scale };
  }
  if (spec.w) return { dw: spec.w, dh: spec.w / aspect };
  const h = spec.h || 12;
  return { dw: h * aspect, dh: h };
}

function glowColor(type: string): string | null {
  if (type === 'boostAttack') return '255,91,107';
  if (type === 'boostDefense') return '87,227,137';
  if (type === 'boostSpeed') return '41,231,255';
  if (type === 'moneybag') return '196,137,74';
  if (type === 'overdrive') return '165,108,255';
  if (type === 'apple' || type === 'burger' || type === 'milk' || type === 'steak') return '87,227,137';
  if (type === 'cash' || type === 'gold') return '255,210,63';
  if (type === 'pipe' || type === 'knife' || type === 'pistol') return '41,231,255';
  return null;
}

/** Draw a bobbing pickup with its bottom on y. Returns false to keep the pixel fallback. */
export function drawRealisticItem(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  type: string,
  t: number
): boolean {
  if (!realisticOn()) return false;
  const img = readyImage(type);
  if (!img || !isPropType(type) || type === 'crate' || type === 'barrel') return false;

  const bob = Math.sin(t * 5 + x * 0.2) * 1.4;
  const yy = y + bob;
  const { dw, dh } = drawSize(type, img);
  const col = glowColor(type);

  g.save();
  if (col) {
    const grd = g.createRadialGradient(x, yy - dh * 0.45, 1, x, yy - dh * 0.45, Math.max(17, dw * 0.7));
    grd.addColorStop(0, `rgba(${col},.26)`);
    grd.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = grd;
    g.fillRect(x - dw, yy - dh - 8, dw * 2, dh + 12);
  }
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, x - dw / 2, yy - dh, dw, dh);
  g.restore();
  return true;
}

/** Draw a crate or barrel with its base on y. Keeps hit-flash and upgrade outline. */
export function drawRealisticCrate(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  type: string,
  flash: boolean,
  t: number,
  upgrade?: string | null
): boolean {
  if (!realisticOn()) return false;
  const kind = type === 'barrel' ? 'barrel' : 'crate';
  const img = readyImage(kind);
  if (!img) return false;

  const hitShake = flash ? Math.sin(t * 70) * 1.4 : 0;
  const { dw, dh } = drawSize(kind, img);

  g.save();
  g.translate(Math.round(x + hitShake), Math.round(y));
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  if (flash) g.filter = 'brightness(2.4) saturate(.45) contrast(.9)';
  g.drawImage(img, -dw / 2, -dh, dw, dh);
  g.filter = 'none';

  if (kind === 'barrel' && upgrade) {
    const c = upgrade === 'attack' ? '#ff5b6b' : upgrade === 'defense' ? '#57e389' : '#29e7ff';
    const pulse = .55 + Math.sin(t * 3) * .25;
    g.globalAlpha = pulse;
    g.strokeStyle = c;
    g.lineWidth = 1;
    g.strokeRect(-dw / 2 + 0.5, -dh + 0.5, dw - 1, dh - 1);
    g.fillStyle = c;
    g.fillRect(-4, -dh - 4, 8, 2);
    g.fillRect(-2, -dh - 6, 4, 2);
    g.globalAlpha = 1;
    g.fillRect(-2, -dh * 0.62, 4, 4);
    g.fillStyle = '#071018';
    g.fillRect(-1, -dh * 0.62 + 1, 2, 2);
  }
  g.restore();
  return true;
}
