import { Camera, Geometry, Mesh, Program, Renderer, Texture, Transform } from "ogl";
import { buildReliefMap, MAP_SIZE } from "./relief-map";
import { fragment, vertex } from "./relief-shaders";

const TILES = 6;
const COUNT = TILES * TILES;
const TILE = 1 / TILES;

interface Options {
  /** Lower the quality, then give up, when frames take too long. */
  adaptive: boolean;
  /** Called when even the lowest quality cannot keep up. */
  onTooSlow: () => void;
  onFirstFrame: () => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const easeOut = (v: number) => 1 - Math.pow(1 - v, 4);

/** One tile: a subdivided front and back, each with walls down to the middle. */
function tileGeometry(SEGMENTS: number) {
  const local: number[] = [];
  const face: number[] = [];
  const index: number[] = [];
  const push = (x: number, y: number, f: number, surface: number, nx = 0, ny = 0) => {
    local.push(x, y);
    face.push(f, surface, nx, ny);
    return local.length / 2 - 1;
  };
  const quad = (a: number, b: number, c: number, d: number) => index.push(a, b, c, c, b, d);

  for (const f of [1, -1]) {
    const first = local.length / 2;
    const row = SEGMENTS + 1;
    for (let y = 0; y < row; y++)
      for (let x = 0; x < row; x++) push(x / SEGMENTS - 0.5, y / SEGMENTS - 0.5, f, 1);
    for (let y = 0; y < SEGMENTS; y++)
      for (let x = 0; x < SEGMENTS; x++) {
        const i = first + y * row + x;
        quad(i, i + 1, i + row, i + row + 1);
      }
    // Surface height is forced to zero along the edge, so walls are flat quads.
    for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const [ax, ay] = nx ? [nx / 2, -0.5] : [-0.5, ny / 2];
      const [bx, by] = nx ? [nx / 2, 0.5] : [0.5, ny / 2];
      quad(
        push(ax, ay, f, 1, nx, ny), push(bx, by, f, 1, nx, ny),
        push(ax, ay, f, 0, nx, ny), push(bx, by, f, 0, nx, ny),
      );
    }
  }
  return { local: new Float32Array(local), face: new Float32Array(face), index: new Uint16Array(index) };
}

export function createReliefScene(canvas: HTMLCanvasElement, { adaptive, onTooSlow, onFirstFrame }: Options) {
  const map = buildReliefMap();
  if (!map) return null;

  const small = window.innerWidth < 768;
  // Visible units across the canvas; the slab itself is 1 unit wide.
  const view = small ? 1.24 : 1.36;
  let dpr = Math.min(window.devicePixelRatio || 1, small ? 1.75 : 1.5);
  const renderer = new Renderer({ canvas, dpr, alpha: true, antialias: true, webgl: 2 });
  const gl = renderer.gl;
  gl.clearColor(0, 0, 0, 0);

  const camera = new Camera(gl, { fov: 26 });
  const scene = new Transform();
  const { local, face, index } = tileGeometry(small ? 20 : 30);
  const offsets = new Float32Array(COUNT * 2);
  const poses = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    offsets[i * 2] = ((i % TILES) + 0.5) * TILE - 0.5;
    offsets[i * 2 + 1] = (Math.floor(i / TILES) + 0.5) * TILE - 0.5;
  }

  const geometry = new Geometry(gl, {
    aLocal: { size: 2, data: local },
    aFace: { size: 4, data: face },
    aOffset: { size: 2, data: offsets, instanced: 1 },
    aPose: { size: 4, data: poses, instanced: 1, usage: gl.DYNAMIC_DRAW },
    index: { data: index },
  });

  const texture = new Texture(gl, {
    image: map, width: MAP_SIZE, height: MAP_SIZE, flipY: false,
    generateMipmaps: true, minFilter: gl.LINEAR_MIPMAP_LINEAR,
  });
  const light = [-1, 1, 1.2];
  const uniforms = {
    tMap: { value: texture },
    uTile: { value: TILE },
    uThickness: { value: 0.075 },
    uAmp: { value: 0.034 },
    uLight: { value: light },
    uCamera: { value: camera.position },
    uSteps: { value: small ? 8 : 14 },
  };
  const program = new Program(gl, { vertex, fragment, uniforms, cullFace: false });
  const slab = new Mesh(gl, { geometry, program, frustumCulled: false });
  slab.setParent(scene);

  const pointer = { x: -0.35, y: 0.45 };
  const eased = { ...pointer };
  let lastMove = -Infinity;
  let scroll = 0;
  let turned = 0;
  // Click ripple: every tile chases its own target after a delay.
  const extra = new Float32Array(COUNT);
  const extraTarget = new Float32Array(COUNT);
  const extraDelay = new Float32Array(COUNT);

  let frame = 0;
  let running = false;
  let previous = 0;
  let elapsed = 0;
  let samples = 0;
  let slowTime = 0;
  let first = true;

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement ?? canvas;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.perspective({ aspect: w / h });
    // Fit the slab (1 unit wide, plus room to tilt) in the smaller dimension.
    camera.position.set(0, 0, view / (2 * Math.tan((13 * Math.PI) / 180)) / Math.min(1, w / h));
  }

  function readScroll() {
    const box = canvas.getBoundingClientRect();
    const top = box.top + window.scrollY;
    // Flip while the slab is still in view: done once it is half way out.
    const end = Math.max(top + box.height * 0.5, window.innerHeight * 0.45);
    scroll = clamp01(window.scrollY / end);
  }

  function onPointer(e: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    pointer.x = Math.max(-1, Math.min(1, (e.clientX - box.left - box.width / 2) / (box.width * 0.7)));
    pointer.y = Math.max(-1, Math.min(1, -(e.clientY - box.top - box.height / 2) / (box.height * 0.7)));
    lastMove = elapsed;
  }

  function onClick(e: MouseEvent) {
    const box = canvas.getBoundingClientRect();
    const scale = Math.min(box.width, box.height) / view;
    const x = (e.clientX - box.left - box.width / 2) / scale;
    const y = -(e.clientY - box.top - box.height / 2) / scale;
    turned++;
    for (let i = 0; i < COUNT; i++) {
      extraTarget[i] = turned * Math.PI;
      extraDelay[i] = Math.hypot(offsets[i * 2] - x, offsets[i * 2 + 1] - y) * 0.55;
    }
  }

  function degrade(dt: number) {
    // Ignore the first frames (shader compilation) and tab-switch gaps.
    if (++samples < 12 || dt > 0.5) return;
    slowTime = dt > 1 / 26 ? slowTime + dt : Math.max(0, slowTime - dt * 2);
    if (slowTime < 1.2) return;
    slowTime = 0;
    samples = 0;
    if (dpr > 1) {
      dpr = 1;
      renderer.dpr = 1;
      uniforms.uSteps.value = 5;
      resize();
    } else {
      stop();
      onTooSlow();
    }
  }

  function tick(now: number) {
    if (!running) return;
    frame = requestAnimationFrame(tick);
    const raw = previous ? (now - previous) / 1000 : 1 / 60;
    previous = now;
    const dt = Math.min(raw, 0.1);
    elapsed += dt;

    // Without a recent pointer the light drifts by itself.
    const idle = elapsed - lastMove > 3;
    const tx = idle ? Math.sin(elapsed * 0.45 - 0.6) * 0.75 : pointer.x;
    const ty = idle ? 0.35 + Math.cos(elapsed * 0.33) * 0.3 : pointer.y;
    const k = 1 - Math.exp(-dt * (idle ? 1.6 : 5));
    eased.x += (tx - eased.x) * k;
    eased.y += (ty - eased.y) * k;

    light[0] = eased.x * 1.5;
    light[1] = eased.y * 1.35 + 0.1;
    light[2] = 0.85;
    slab.rotation.y = -0.2 + eased.x * 0.3 + scroll * 0.35;
    slab.rotation.x = 0.06 - eased.y * 0.2 - scroll * 0.18;
    slab.rotation.z = 0.035 - scroll * 0.09;
    slab.position.y = Math.sin(elapsed * 0.8) * 0.008;

    for (let i = 0; i < COUNT; i++) {
      const ox = offsets[i * 2];
      const oy = offsets[i * 2 + 1];
      // Assembly: tiles arrive from the lower left to the upper right.
      const arrive = easeOut(clamp01((elapsed - (ox + oy + 1) * 0.42) / 1.15));
      const away = 1 - arrive;
      const flip = smooth(clamp01(scroll * 2 - (ox - oy + 1) * 0.5));
      if (extraDelay[i] > 0) extraDelay[i] -= dt;
      else extra[i] += (extraTarget[i] - extra[i]) * (1 - Math.exp(-dt * 6));

      const angle = flip * Math.PI + extra[i] - away * Math.PI * 0.9;
      const lift = Math.abs(Math.sin(angle));
      poses[i * 4] = angle;
      poses[i * 4 + 1] = away * ox * 0.9;
      poses[i * 4 + 2] = away * (oy * 0.9 - 0.5);
      poses[i * 4 + 3] = lift * 0.1 + away * 0.7;
    }
    geometry.attributes.aPose.needsUpdate = true;
    renderer.render({ scene, camera });
    if (first) {
      first = false;
      onFirstFrame();
    }
    if (adaptive) degrade(raw);
  }

  function start() {
    if (running) return;
    running = true;
    previous = 0;
    frame = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(frame);
  }

  // Render only while the slab is on screen and the tab is visible.
  let onScreen = false;
  const sync = () => (onScreen && !document.hidden ? start() : stop());
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  const sizes = new ResizeObserver(() => {
    resize();
    readScroll();
  });
  const onLost = (e: Event) => {
    e.preventDefault();
    stop();
    onTooSlow();
  };

  resize();
  readScroll();
  visibility.observe(canvas);
  sizes.observe(canvas.parentElement ?? canvas);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("scroll", readScroll, { passive: true });
  window.addEventListener("pointermove", onPointer, { passive: true });
  canvas.addEventListener("click", onClick);
  canvas.addEventListener("webglcontextlost", onLost);

  return function dispose() {
    stop();
    visibility.disconnect();
    sizes.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("scroll", readScroll);
    window.removeEventListener("pointermove", onPointer);
    canvas.removeEventListener("click", onClick);
    canvas.removeEventListener("webglcontextlost", onLost);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
