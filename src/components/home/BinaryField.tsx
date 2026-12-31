"use client";

import { useEffect, useRef } from "react";

const CELL_DESKTOP = 28;
const CELL_PHONE = 20;
const TICK_MS = 100;
const WAVE_SPEED = 16; // cells per second
const WAVE_WIDTH = 2; // cells
const ON_THRESHOLD = 0.15;
const TRAIL_MS = 900;
const TRAIL_RADIUS = 1.6; // cells
const IDLE_WAVE_MS = 3600;
const FIRST_WAVE_MS = 500;

type Point = { x: number; y: number; start: number };

/** Smooth drifting blobs, quantised to on/off cells. */
function isOn(col: number, row: number, cols: number, rows: number, t: number): boolean {
  const s =
    Math.sin(col * 0.21 + t * 0.55) +
    Math.sin(row * 0.43 - t * 0.4) +
    Math.sin((col + row) * 0.15 + t * 0.3) +
    Math.sin(Math.hypot(col - cols * 0.62, row - rows * 0.45) * 0.33 - t * 0.75);
  return s > ON_THRESHOLD;
}

/** True when an odd number of rings is passing over this cell. */
function hitByWave(col: number, row: number, waves: readonly Point[], now: number): boolean {
  let flips = false;
  for (const wave of waves) {
    const radius = ((now - wave.start) / 1000) * WAVE_SPEED;
    if (Math.abs(Math.hypot(col - wave.x, row - wave.y) - radius) < WAVE_WIDTH) flips = !flips;
  }
  return flips;
}

/** Cells near the recent pointer path, as "col,row" keys. */
function trailCells(trail: readonly Point[]): Set<string> {
  const cells = new Set<string>();
  const reach = Math.ceil(TRAIL_RADIUS);
  for (const point of trail) {
    const baseCol = Math.floor(point.x);
    const baseRow = Math.floor(point.y);
    for (let row = baseRow - reach; row <= baseRow + reach; row += 1) {
      for (let col = baseCol - reach; col <= baseCol + reach; col += 1) {
        if (Math.hypot(col + 0.5 - point.x, row + 0.5 - point.y) <= TRAIL_RADIUS) cells.add(`${col},${row}`);
      }
    }
  }
  return cells;
}

/**
 * A field of 0s and 1s: blobs of 1s drift across it, the pointer flips the
 * bits it passes over, and a click or tap sends a ring outwards that flips
 * every bit in its path. When nobody touches it, a ring starts on its own now
 * and then. Decorative, so hidden from screen readers; with reduced motion it
 * draws one still frame.
 */
export function BinaryField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const styles = getComputedStyle(canvas);
    const ink = styles.getPropertyValue("--home-forest").trim() || "#397554";
    const paper = styles.getPropertyValue("--home-white").trim() || "#fffbf5";
    const family = styles.fontFamily || "ui-monospace, monospace";
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let waves: Point[] = [];
    let trail: Point[] = [];
    let cell = CELL_DESKTOP;
    let cols = 0;
    let rows = 0;
    let frame = 0;
    let lastTick = 0;
    let lastWaveAt = 0;

    const addWave = (x: number, y: number, start: number) => {
      waves = [...waves, { x, y, start }];
      lastWaveAt = start;
    };

    const draw = (now: number) => {
      const t = isStill ? 0 : now / 1000;
      const maxRadius = Math.hypot(cols, rows) + WAVE_WIDTH;
      waves = waves.filter((wave) => ((now - wave.start) / 1000) * WAVE_SPEED < maxRadius);
      trail = trail.filter((point) => now - point.start < TRAIL_MS);
      const touched = trailCells(trail);
      ctx.clearRect(0, 0, cols * cell, rows * cell);
      ctx.font = `600 ${Math.round(cell * 0.48)}px ${family}`;
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const flipped = hitByWave(col, row, waves, now) !== touched.has(`${col},${row}`);
          const on = isOn(col, row, cols, rows, t) !== flipped;
          const x = col * cell;
          const y = row * cell;
          if (on) {
            ctx.fillStyle = ink;
            ctx.fillRect(x, y, cell, cell);
          }
          ctx.fillStyle = on ? paper : ink;
          ctx.globalAlpha = on ? 1 : 0.3;
          ctx.fillText(on ? "1" : "0", x + cell / 2, y + cell / 2 + 1);
          ctx.globalAlpha = 1;
        }
      }
    };

    const loop = (now: number) => {
      if (now - lastWaveAt > IDLE_WAVE_MS) addWave(Math.random() * cols, Math.random() * rows, now);
      if (now - lastTick >= TICK_MS) {
        lastTick = now;
        draw(now);
      }
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (isStill || frame) return;
      // The first ring comes soon after the field scrolls in, so it reads as alive.
      lastWaveAt = performance.now() - IDLE_WAVE_MS + FIRST_WAVE_MS;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cell = width < 640 ? CELL_PHONE : CELL_DESKTOP;
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      draw(performance.now());
    };

    const toCells = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      return { x: (event.clientX - box.left) / cell, y: (event.clientY - box.top) / cell, start: performance.now() };
    };
    const handleDown = (event: PointerEvent) => {
      const point = toCells(event);
      addWave(point.x, point.y, point.start);
      if (isStill) draw(point.start + 600);
    };
    const handleMove = (event: PointerEvent) => {
      if (isStill || event.pointerType === "touch") return;
      trail = [...trail, toCells(event)];
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    viewObserver.observe(canvas);
    canvas.addEventListener("pointerdown", handleDown);
    canvas.addEventListener("pointermove", handleMove);

    return () => {
      stop();
      sizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener("pointerdown", handleDown);
      canvas.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`home-binary-canvas ${className ?? ""}`} />;
}
