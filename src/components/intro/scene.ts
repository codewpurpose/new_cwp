import {
  AmbientLight,
  Color,
  DirectionalLight,
  Fog,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { logoCells } from './introLogo'
import { INTRO_TIMING } from './timing'

/** CWP palette (see the --home-* tokens in src/app/events-look.css). */
const NIGHT = 0x1e3c2c
const PALETTE = { cream: 0xfcf4e8, sand: 0xf1e7d6, leaf: 0xb2ddb5, forest: 0x397554, moss: 0x2a5038 } as const

/** The film's beats, in seconds from the first frame. */
const BEATS = {
  /** Blocks fly in from deep space and snap into the logo. */
  assembleStart: 0.2,
  assembleLength: 1.25,
  /** How far apart (in time) the left and right edges of the logo land. */
  sweep: 0.55,
  /** The logo bursts outward past the camera, just before the wipe starts. */
  burst: INTRO_TIMING.loading / 1000 - 0.15,
  /** By now the wipe has swept the film away, so it stops drawing. */
  end: (INTRO_TIMING.loading + INTRO_TIMING.wipe) / 1000,
} as const

const DEBRIS_COUNT = 150
const BLOCK = 0.86
const FOV = 42
/** Half the mark's width in blocks, plus a margin, so it always fits across the screen. */
const HALF_WIDTH_TO_FIT = 11.5
const NEAREST_Z = 26

/** How far back the camera sits so the whole mark fits: further on tall, narrow screens. */
function restingDistance(aspect: number): number {
  const halfFov = Math.tan(((FOV / 2) * Math.PI) / 180)
  return Math.max(NEAREST_Z, HALF_WIDTH_TO_FIT / (halfFov * aspect))
}

interface Voxel {
  readonly from: Vector3
  readonly to: Vector3
  readonly spin: Vector3
  readonly delay: number
  readonly burst: Vector3
}

const easeOutQuint = (t: number) => 1 - (1 - t) ** 5
const easeInCubic = (t: number) => t * t * t
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))
const spread = (range: number) => (Math.random() - 0.5) * range

function makeVoxels(): readonly Voxel[] {
  // Two layers deep, so the logo reads as a chunky object when the camera swings past it.
  return logoCells().flatMap((cell) =>
    [0, -1].map((layer): Voxel => {
      const to = new Vector3(cell.x, cell.y, layer * 0.95)
      const from = new Vector3(spread(60), spread(40), -40 - Math.random() * 50)
      const out = to.clone().setZ(0).normalize()
      return {
        from,
        to,
        spin: new Vector3(spread(12), spread(12), spread(12)),
        delay: BEATS.assembleStart + cell.across * BEATS.sweep + Math.random() * 0.2,
        burst: new Vector3(out.x * 16 + spread(6), out.y * 12 + spread(6), 18 + Math.random() * 16),
      }
    }),
  )
}

/**
 * The first-visit film: the camera drifts forward through floating keycap blocks while a swarm of
 * them flies in from the dark and snaps into the CWP mark, which then bursts past the camera.
 * Plain three.js on one canvas; returns a function that stops it and frees the GPU memory.
 * Throws if WebGL is unavailable, so the caller can fall back.
 */
export function startIntroScene(canvas: HTMLCanvasElement): () => void {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new Scene()
  scene.background = new Color(NIGHT)
  const fog = new Fog(NIGHT, 18, 80)
  scene.fog = fog

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 260)
  scene.add(new AmbientLight(0xffffff, 1.1))
  const key = new DirectionalLight(PALETTE.cream, 2.4)
  key.position.set(6, 10, 12)
  const rim = new DirectionalLight(PALETTE.leaf, 1.6)
  rim.position.set(-8, -4, -10)
  scene.add(key, rim)

  const geometry = new RoundedBoxGeometry(BLOCK, BLOCK, BLOCK, 3, 0.14)
  const material = new MeshStandardMaterial({ roughness: 0.55, metalness: 0.05 })

  const voxels = makeVoxels()
  const logo = new InstancedMesh(geometry, material, voxels.length)
  const cells = logoCells()
  voxels.forEach((_, index) => {
    const cell = cells[Math.floor(index / 2)]
    const front = index % 2 === 0
    const color = cell?.part === 'heart' ? (front ? PALETTE.leaf : PALETTE.forest) : front ? PALETTE.cream : PALETTE.sand
    logo.setColorAt(index, new Color(color))
  })
  scene.add(logo)

  const debrisColors = [PALETTE.forest, PALETTE.moss, PALETTE.sand, PALETTE.leaf, PALETTE.cream]
  const debris = new InstancedMesh(geometry, material, DEBRIS_COUNT)
  const debrisState = Array.from({ length: DEBRIS_COUNT }, (_, index) => {
    debris.setColorAt(index, new Color(debrisColors[index % debrisColors.length]))
    return {
      position: new Vector3(spread(70), spread(44), 10 - Math.random() * 90),
      spin: new Vector3(spread(1.2), spread(1.2), spread(1.2)),
      scale: 0.35 + Math.random() * 0.9,
    }
  })
  scene.add(debris)

  const dummy = new Object3D()
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    // The fog follows the camera distance, so the mark is equally clear on every screen.
    fog.near = restingDistance(camera.aspect) - 8
    fog.far = restingDistance(camera.aspect) + 55
  }
  resize()
  window.addEventListener('resize', resize)

  const start = performance.now()
  let frame = 0
  const render = (now: number) => {
    const t = (now - start) / 1000
    const burst = clamp01((t - BEATS.burst) / 0.9)

    // Camera: a slow dolly in with a little sway, then a push forward into the burst.
    const dolly = easeOutQuint(clamp01(t / 2.6))
    camera.position.x = Math.sin(t * 0.7) * 1.4 * (1 - burst)
    camera.position.y = 1.2 - dolly * 1.2
    camera.position.z = restingDistance(camera.aspect) + 22 * (1 - dolly) - burst * 10
    camera.lookAt(0, 0, 0)

    voxels.forEach((voxel, index) => {
      const p = easeOutQuint(clamp01((t - voxel.delay) / BEATS.assembleLength))
      const b = easeInCubic(burst)
      dummy.position.lerpVectors(voxel.from, voxel.to, p).addScaledVector(voxel.burst, b)
      dummy.rotation.set(voxel.spin.x * (1 - p) + b * voxel.spin.x, voxel.spin.y * (1 - p) + b * voxel.spin.y, voxel.spin.z * (1 - p) + b * voxel.spin.z)
      dummy.scale.setScalar(0.25 + 0.75 * p)
      dummy.updateMatrix()
      logo.setMatrixAt(index, dummy.matrix)
    })
    logo.instanceMatrix.needsUpdate = true
    // Once the mark has landed it turns gently, like an object on a turntable.
    logo.rotation.y = Math.sin(t * 0.9) * 0.18 * clamp01((t - 1.6) / 0.6)

    debrisState.forEach((piece, index) => {
      dummy.position.copy(piece.position)
      dummy.position.y += Math.sin(t * 0.6 + index) * 0.6
      dummy.rotation.set(piece.spin.x * t, piece.spin.y * t, piece.spin.z * t)
      dummy.scale.setScalar(piece.scale)
      dummy.updateMatrix()
      debris.setMatrixAt(index, dummy.matrix)
    })
    debris.instanceMatrix.needsUpdate = true

    renderer.render(scene, camera)
    if (t < BEATS.end) frame = requestAnimationFrame(render)
  }
  frame = requestAnimationFrame(render)

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
    geometry.dispose()
    material.dispose()
    logo.dispose()
    debris.dispose()
    renderer.dispose()
  }
}
