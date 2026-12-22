/**
 * Draws the two faces of the slab as height maps, entirely in code (no asset to
 * download). Channels: R = front height, G = back height, B/A = the same two
 * heights heavily blurred, used by the shader for ambient occlusion.
 */
export const MAP_SIZE = 768;

type Ctx = CanvasRenderingContext2D;
const grey = (h: number) => `rgb(${Math.round(h * 255)},0,0)`;

const GROUND = 0.12;
const BAND = 0.5;
const RAISED = 1;
const INCISED = 0.66;

/** Border band of alternating triangles, shared by both faces. */
function drawFrame(c: Ctx) {
  c.fillStyle = grey(GROUND);
  c.fillRect(0, 0, 1, 1);

  c.strokeStyle = grey(BAND);
  c.lineWidth = 0.016;
  c.strokeRect(0.028, 0.028, 0.944, 0.944);
  c.strokeRect(0.128, 0.128, 0.744, 0.744);

  const count = 12;
  const start = 0.05;
  const step = 0.9 / count;
  c.fillStyle = grey(0.72);
  for (let side = 0; side < 4; side++) {
    c.save();
    c.translate(0.5, 0.5);
    c.rotate((side * Math.PI) / 2);
    c.translate(-0.5, -0.5);
    for (let i = 1; i < count - 1; i++) {
      const x = start + i * step;
      c.beginPath();
      c.moveTo(x + 0.006, 0.108);
      c.lineTo(x + step - 0.006, 0.108);
      c.lineTo(x + step / 2, 0.048);
      c.fill();
    }
    // Corner disc
    c.beginPath();
    c.arc(0.079, 0.079, 0.027, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
}

/** Thick raised stroke with a thin groove along its centre. */
function relief(c: Ctx, path: Path2D, width: number) {
  c.lineJoin = "miter";
  c.lineCap = "butt";
  c.strokeStyle = grey(RAISED);
  c.lineWidth = width;
  c.stroke(path);
  c.strokeStyle = grey(INCISED);
  c.lineWidth = width * 0.12;
  c.stroke(path);
}

function drawInitials(c: Ctx) {
  drawFrame(c);
  const w = 0.1;
  const p = new Path2D();
  p.moveTo(0.24, 0.8);
  p.lineTo(0.24, 0.25);
  p.lineTo(0.345, 0.25);
  p.arc(0.345, 0.39, 0.14, -Math.PI / 2, Math.PI / 2);
  p.lineTo(0.24, 0.53);
  relief(c, p, w);

  const e = new Path2D();
  e.moveTo(0.81, 0.25);
  e.lineTo(0.61, 0.25);
  e.lineTo(0.61, 0.75);
  e.lineTo(0.81, 0.75);
  e.moveTo(0.61, 0.5);
  e.lineTo(0.775, 0.5);
  relief(c, e, w);

  // Dots filling the empty corner under the bowl of the P
  c.fillStyle = grey(0.72);
  for (const [x, y] of [[0.36, 0.67], [0.45, 0.67], [0.36, 0.76], [0.45, 0.76]]) {
    c.beginPath();
    c.arc(x, y, 0.025, 0, Math.PI * 2);
    c.fill();
  }
}

function drawCode(c: Ctx) {
  drawFrame(c);
  const w = 0.088;
  const p = new Path2D();
  p.moveTo(0.38, 0.32);
  p.lineTo(0.22, 0.5);
  p.lineTo(0.38, 0.68);
  p.moveTo(0.62, 0.32);
  p.lineTo(0.78, 0.5);
  p.lineTo(0.62, 0.68);
  p.moveTo(0.555, 0.25);
  p.lineTo(0.445, 0.75);
  relief(c, p, w);
}

function rasterise(draw: (c: Ctx) => void): Float32Array | null {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = MAP_SIZE;
  const c = canvas.getContext("2d", { willReadFrequently: true });
  if (!c) return null;
  c.scale(MAP_SIZE, MAP_SIZE);
  draw(c);
  const px = c.getImageData(0, 0, MAP_SIZE, MAP_SIZE).data;
  const out = new Float32Array(MAP_SIZE * MAP_SIZE);
  // A slight warp keeps the edges from looking machine cut.
  for (let y = 0; y < MAP_SIZE; y++) {
    for (let x = 0; x < MAP_SIZE; x++) {
      const wx = Math.sin(y * 0.031) * 1.5 + Math.sin(y * 0.083 + x * 0.02) * 0.9;
      const wy = Math.sin(x * 0.027 + 1.7) * 1.5 + Math.sin(x * 0.091 + y * 0.017) * 0.9;
      const sx = Math.min(MAP_SIZE - 1, Math.max(0, Math.round(x + wx)));
      const sy = Math.min(MAP_SIZE - 1, Math.max(0, Math.round(y + wy)));
      out[y * MAP_SIZE + x] = px[(sy * MAP_SIZE + sx) * 4] / 255;
    }
  }
  return out;
}

/** Repeated box blur (≈ gaussian), running sum so cost ignores the radius. */
function blur(src: Float32Array, radius: number, passes: number) {
  const n = MAP_SIZE;
  let a = src.slice();
  let b = new Float32Array(src.length);
  const norm = 1 / (radius * 2 + 1);
  for (let pass = 0; pass < passes * 2; pass++) {
    // Each pass blurs rows and transposes, so two passes cover both axes.
    for (let y = 0; y < n; y++) {
      const row = y * n;
      let sum = 0;
      for (let k = -radius; k <= radius; k++) sum += a[row + Math.min(n - 1, Math.max(0, k))];
      for (let x = 0; x < n; x++) {
        b[x * n + y] = sum * norm;
        sum += a[row + Math.min(n - 1, x + radius + 1)] - a[row + Math.max(0, x - radius)];
      }
    }
    [a, b] = [b, a];
  }
  return a;
}

export function buildReliefMap(): Uint8Array | null {
  const front = rasterise(drawInitials);
  const back = rasterise(drawCode);
  if (!front || !back) return null;
  const channels = [blur(front, 2, 2), blur(back, 2, 2), blur(front, 16, 2), blur(back, 16, 2)];
  const data = new Uint8Array(MAP_SIZE * MAP_SIZE * 4);
  for (let i = 0; i < MAP_SIZE * MAP_SIZE; i++) {
    for (let ch = 0; ch < 4; ch++) data[i * 4 + ch] = Math.round(channels[ch][i] * 255);
  }
  return data;
}
