/**
 * Realistic stage skins — three parallax WebP layers per stage.
 *
 *   far     opaque panorama (sky + distant buildings), 0.13× scroll
 *   mid     transparent structures, 0.37× scroll, canvas bottom on the horizon
 *   ground  opaque seamless tile, 1:1 with the camera, drawn from y = 170
 *
 * Files live at images/realistic/stages/<01..06>/{far,mid,ground}.webp
 * and are authored at 4× the logical 480×270 playfield.
 * drawRealStage returns false until every layer of that stage has decoded,
 * so the caller can keep the procedural pixel scene as a fallback.
 */

const STAGE_COUNT = 6;
const LAYERS = ['far', 'mid', 'ground'] as const;
type StageLayer = (typeof LAYERS)[number];

const FAR_PARALLAX = 0.13;
const MID_PARALLAX = 0.37;
const GROUND_Y = 170;
const GROUND_H = 100;

type StageImages = Record<StageLayer, HTMLImageElement | null>;

const stages: StageImages[] = Array.from({ length: STAGE_COUNT }, () => ({
  far: null,
  mid: null,
  ground: null
}));
let preloadStarted = false;

function stageFolder(index: number): string {
  return String(index + 1).padStart(2, '0');
}

function layerUrl(index: number, layer: StageLayer): string {
  return `images/realistic/stages/${stageFolder(index)}/${layer}.webp`;
}

/** Kick off decoding of every stage layer. Safe to call more than once. */
export function preloadStageSkins(): void {
  if (preloadStarted || typeof Image === 'undefined') return;
  preloadStarted = true;
  for (let i = 0; i < STAGE_COUNT; i++) {
    for (const layer of LAYERS) {
      const img = new Image();
      img.decoding = 'async';
      img.src = layerUrl(i, layer);
      stages[i][layer] = img;
    }
  }
}

function readyLayer(index: number, layer: StageLayer): HTMLImageElement | null {
  const img = stages[index]?.[layer];
  return img && img.complete && img.naturalWidth > 0 ? img : null;
}

function wrapOffset(camX: number, parallax: number, width: number): number {
  if (width <= 0) return 0;
  const raw = (camX * parallax) % width;
  return raw < 0 ? raw + width : raw;
}

function drawTiled(
  g: CanvasRenderingContext2D,
  img: HTMLImageElement,
  camX: number,
  parallax: number,
  destY: number,
  destW: number,
  destH: number,
  viewW: number
): void {
  const off = wrapOffset(camX, parallax, destW);
  for (let x = -off; x < viewW; x += destW) {
    g.drawImage(img, Math.round(x), destY, destW, destH);
  }
}

/**
 * Draw far, mid, and ground for `index` (0-based). Returns false when any
 * layer is missing or still loading so the pixel background can stand in.
 */
export function drawRealStage(
  g: CanvasRenderingContext2D,
  index: number,
  camX: number,
  W: number,
  H: number
): boolean {
  preloadStageSkins();
  if (index < 0 || index >= STAGE_COUNT) return false;

  const far = readyLayer(index, 'far');
  const mid = readyLayer(index, 'mid');
  const ground = readyLayer(index, 'ground');
  if (!far || !mid || !ground) return false;

  const farH = H;
  const farW = far.naturalWidth * (farH / far.naturalHeight);
  const midH = H;
  const midW = mid.naturalWidth * (midH / mid.naturalHeight);
  const groundH = GROUND_H;
  const groundW = ground.naturalWidth * (groundH / ground.naturalHeight);

  g.save();
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  drawTiled(g, far, camX, FAR_PARALLAX, 0, farW, farH, W);
  drawTiled(g, mid, camX, MID_PARALLAX, H - midH, midW, midH, W);
  drawTiled(g, ground, camX, 1, GROUND_Y, groundW, groundH, W);
  g.restore();
  return true;
}
