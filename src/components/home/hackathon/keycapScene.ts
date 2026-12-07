import {
  AgXToneMapping,
  type CanvasTexture,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { letterTexture, sideTexture } from "@/components/three/woodType";

/**
 * The hackathon promo: wooden type blocks (the same set as the HELLO render)
 * rise into place as a word, get "typed" in a gentle wave, then slide away and
 * come back as the next word. Facts only, so every word is true today (no date).
 */
export const WORDS = ["HACK", "3 DAYS", "FREE", "ONLINE"] as const;

const MAX_KEYS = Math.max(...WORDS.map((word) => word.length));
const KEY = 1;
const PITCH = 1.1;
const FOV = 34;
/** Half the widest word, plus a margin, so it always fits across the canvas. */
const HALF_WIDTH_TO_FIT = (MAX_KEYS * PITCH) / 2 + 0.6;
const NEAREST_Z = 9;
/** Seconds spent on each beat of a word. */
const BEAT = { rise: 0.9, stagger: 0.09, hold: 2.6, leave: 0.8 } as const;
const WORD_LENGTH = BEAT.rise + BEAT.stagger * MAX_KEYS + BEAT.hold + BEAT.leave;
/** Index of the +z face in a box's material groups: the side that faces the camera. */
const FRONT_FACE = 4;
/** Where blocks wait below the stage, out of shot. */
const BELOW = -5.5;

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const easeInCubic = (t: number) => t * t * t;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

interface Key {
  readonly mesh: Mesh;
  readonly face: MeshStandardMaterial;
  readonly side: MeshStandardMaterial;
  /** A slight hand-set misalignment, different for every block. */
  tilt: number;
}

export interface HackathonScene {
  readonly start: () => void;
  readonly stop: () => void;
  readonly resize: (width: number, height: number) => void;
  readonly setPointer: (x: number, y: number) => void;
  readonly dispose: () => void;
}

/** Builds the scene on a canvas. Throws if WebGL is unavailable, so the caller can fall back. */
export function createHackathonScene(canvas: HTMLCanvasElement, isReducedMotion: boolean): HackathonScene {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = AgXToneMapping;
  const scene = new Scene();
  // Soft studio reflections from a neutral room, plus one warm key from the upper left.
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;
  scene.environmentIntensity = 0.7;
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  scene.add(new HemisphereLight(0xfff1dc, 0x1e3c2c, 0.6));
  const key = new DirectionalLight(0xffe2bd, 3.0);
  key.position.set(-4, 5, 7);
  scene.add(key);

  const textures = new Map<string, CanvasTexture>();
  const textureFor = (id: string, make: () => CanvasTexture) => {
    const cached = textures.get(id) ?? make();
    textures.set(id, cached);
    return cached;
  };
  // A crisp block with a hairline edge, not a moulded plastic keycap.
  const keyGeometry = new RoundedBoxGeometry(KEY, KEY, KEY * 0.7, 2, 0.025);
  const keys: Key[] = Array.from({ length: MAX_KEYS }, () => {
    const face = new MeshStandardMaterial({ roughness: 0.62 });
    const side = new MeshStandardMaterial({ roughness: 0.66 });
    const materials = Array.from({ length: 6 }, (_, index) => (index === FRONT_FACE ? face : side));
    const mesh = new Mesh(keyGeometry, materials);
    mesh.position.set(0, BELOW, 0);
    scene.add(mesh);
    return { mesh, face, side, tilt: 0 };
  });

  let wordIndex = -1;
  const showWord = (index: number) => {
    wordIndex = index;
    const word = WORDS[index];
    keys.forEach((block, slot) => {
      const char = word[slot] ?? " ";
      const isAccent = slot === 0;
      block.mesh.visible = char !== " ";
      block.face.map = textureFor(`${char}:${isAccent}`, () => letterTexture(char, isAccent, 3 + slot));
      block.side.map = textureFor(`side:${isAccent}`, () => sideTexture(isAccent));
      block.face.needsUpdate = true;
      block.side.needsUpdate = true;
      block.tilt = (((index * 7 + slot * 13) % 9) - 4) * 0.008;
    });
  };

  const place = (rawTime: number) => {
    // A frame's timestamp can be a little earlier than the moment start() ran.
    const time = Math.max(0, rawTime);
    const index = Math.floor(time / WORD_LENGTH) % WORDS.length;
    if (index !== wordIndex) showWord(index);
    const local = time % WORD_LENGTH;
    const word = WORDS[index];
    const leaveAt = WORD_LENGTH - BEAT.leave;
    keys.forEach((block, slot) => {
      const target = new Vector3((slot - (word.length - 1) / 2) * PITCH, 0, 0);
      const rise = easeOutCubic(clamp01((local - slot * BEAT.stagger) / BEAT.rise));
      const leave = easeInCubic(clamp01((local - leaveAt - slot * BEAT.stagger * 0.5) / BEAT.leave));
      // A wave of key presses while the word holds, left to right, like someone typing it.
      const pressAt = BEAT.rise + BEAT.stagger * MAX_KEYS + 0.35 + slot * 0.18;
      const press = Math.max(0, 1 - Math.abs(local - pressAt) / 0.14);
      block.mesh.position.set(target.x, BELOW * (1 - rise) + BELOW * leave, -press * 0.18);
      block.mesh.rotation.set(0.25 * (1 - rise) - 0.25 * leave, 0, block.tilt);
    });
  };

  const pointer = { x: 0, y: 0 };
  let restZ = NEAREST_Z;
  const resize = (width: number, height: number) => {
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const halfFov = Math.tan(((FOV / 2) * Math.PI) / 180);
    restZ = Math.max(NEAREST_Z, HALF_WIDTH_TO_FIT / (halfFov * camera.aspect));
    camera.updateProjectionMatrix();
  };

  const draw = (time: number) => {
    place(time);
    // Looking slightly down on the blocks, so their tops catch the key light.
    camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.06;
    camera.position.y += (1.6 + pointer.y * 0.5 - camera.position.y) * 0.06;
    camera.position.z = restZ;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };

  let frame = 0;
  let startedAt = 0;
  let elapsed = 0;
  const loop = (now: number) => {
    elapsed = Math.max(0, (now - startedAt) / 1000);
    draw(elapsed);
    frame = requestAnimationFrame(loop);
  };

  // Reduced motion: the first word, set and still.
  const stillTime = BEAT.rise + BEAT.stagger * MAX_KEYS + 1.6;

  return {
    start: () => {
      if (isReducedMotion) {
        camera.position.y = 1.6;
        return draw(stillTime);
      }
      if (frame) return;
      startedAt = performance.now() - elapsed * 1000;
      frame = requestAnimationFrame(loop);
    },
    stop: () => {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    resize: (width, height) => {
      resize(width, height);
      if (isReducedMotion || !frame) draw(isReducedMotion ? stillTime : elapsed);
    },
    setPointer: (x, y) => {
      if (isReducedMotion) return;
      pointer.x = x;
      pointer.y = y;
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      keyGeometry.dispose();
      keys.forEach((block) => {
        block.face.dispose();
        block.side.dispose();
      });
      textures.forEach((texture) => texture.dispose());
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
