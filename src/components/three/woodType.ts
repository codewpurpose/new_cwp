import { CanvasTexture, SRGBColorSpace } from "three";

/**
 * Wooden type blocks for the three.js scenes (hackathon promo, first-visit intro), matching the
 * HELLO render: maple blocks with forest-green serif faces, and a cherry accent block with cream.
 * Textures are drawn on a canvas, so nothing extra is downloaded.
 */
export const WOOD = { maple: "#eccfa4", mapleGrain: "#c9a77c", cherry: "#9a5f3a", cherryGrain: "#7f4a2b" } as const;
export const INK = { forest: "#2f6448", cream: "#f6ecdc" } as const;
export const SERIF = `Georgia, "Times New Roman", serif`;
const SIZE = 256;

/** A small seeded random, so every visit gets the same grain. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

/** Straight wood grain: a base colour with fine, uneven darker lines running top to bottom. */
function drawGrain(context: CanvasRenderingContext2D, isAccent: boolean, seed: number) {
  const random = seeded(seed);
  context.fillStyle = isAccent ? WOOD.cherry : WOOD.maple;
  context.fillRect(0, 0, SIZE, SIZE);
  context.strokeStyle = isAccent ? WOOD.cherryGrain : WOOD.mapleGrain;
  for (let line = 0; line < 70; line += 1) {
    const x = random() * SIZE;
    context.globalAlpha = 0.08 + random() * 0.22;
    context.lineWidth = 0.6 + random() * 2.2;
    context.beginPath();
    context.moveTo(x, 0);
    context.bezierCurveTo(x + (random() - 0.5) * 10, SIZE / 3, x + (random() - 0.5) * 10, (SIZE * 2) / 3, x, SIZE);
    context.stroke();
  }
  context.globalAlpha = 1;
}

function toTexture(draw: (context: CanvasRenderingContext2D) => void): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext("2d");
  if (context) draw(context);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** The plain grain for a block's sides. */
export function sideTexture(isAccent: boolean): CanvasTexture {
  return toTexture((context) => drawGrain(context, isAccent, isAccent ? 11 : 7));
}

/** A block face with one character in serif type. */
export function letterTexture(char: string, isAccent: boolean, seed: number): CanvasTexture {
  return toTexture((context) => {
    drawGrain(context, isAccent, seed);
    context.fillStyle = isAccent ? INK.cream : INK.forest;
    context.font = `700 ${SIZE * 0.66}px ${SERIF}`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(char, SIZE / 2, SIZE * 0.55);
  });
}

/** A block face with the CWP heart, drawn as a path so it never depends on a font having ♥. */
export function heartTexture(isAccent: boolean, seed: number): CanvasTexture {
  return toTexture((context) => {
    drawGrain(context, isAccent, seed);
    const s = SIZE;
    context.fillStyle = isAccent ? INK.cream : INK.forest;
    context.beginPath();
    context.moveTo(s * 0.5, s * 0.78);
    context.bezierCurveTo(s * 0.2, s * 0.58, s * 0.16, s * 0.4, s * 0.24, s * 0.31);
    context.bezierCurveTo(s * 0.33, s * 0.21, s * 0.46, s * 0.24, s * 0.5, s * 0.35);
    context.bezierCurveTo(s * 0.54, s * 0.24, s * 0.67, s * 0.21, s * 0.76, s * 0.31);
    context.bezierCurveTo(s * 0.84, s * 0.4, s * 0.8, s * 0.58, s * 0.5, s * 0.78);
    context.fill();
  });
}

/** A block face with one of the logo's chevrons, < or >, drawn as a thick rounded stroke. */
export function chevronTexture(pointsLeft: boolean, seed: number): CanvasTexture {
  return toTexture((context) => {
    drawGrain(context, false, seed);
    const s = SIZE;
    const tip = pointsLeft ? s * 0.3 : s * 0.7;
    const tail = pointsLeft ? s * 0.68 : s * 0.32;
    context.strokeStyle = INK.forest;
    context.lineWidth = s * 0.11;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(tail, s * 0.24);
    context.lineTo(tip, s * 0.5);
    context.lineTo(tail, s * 0.76);
    context.stroke();
  });
}
