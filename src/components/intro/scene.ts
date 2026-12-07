import {
  AgXToneMapping,
  Color,
  DirectionalLight,
  Fog,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { chevronTexture, heartTexture, sideTexture } from '@/components/three/woodType'
import { INTRO_TIMING } from './timing'

/** CWP night green (see the --home-* tokens). */
const NIGHT = 0x1e3c2c

/** The film's beats, in seconds from the first frame. */
const BEATS = {
  /** The three blocks rise into place, left to right. */
  riseStart: 0.2,
  riseLength: 1.0,
  stagger: 0.16,
  /** One gentle press along the row, like someone typing the mark. */
  press: 1.55,
  /** The blocks drop away as the camera pushes in, just before the wipe starts. */
  leave: INTRO_TIMING.loading / 1000 - 0.15,
  leaveLength: 0.9,
  /** By now the wipe has swept the film away, so it stops drawing. */
  end: (INTRO_TIMING.loading + INTRO_TIMING.wipe) / 1000,
} as const

/** The CWP mark, < heart >, set as three wooden type blocks; the heart is the cherry accent. */
const MARK = [{ glyph: 'left' }, { glyph: 'heart' }, { glyph: 'right' }] as const
const BLOCK = 2.3
const PITCH = 2.5
const FOV = 38
/** Half the row's width, plus a margin, so it always fits across the screen. */
const HALF_WIDTH_TO_FIT = (MARK.length * PITCH) / 2 + 1.2
const NEAREST_Z = 11
const BELOW = -11
/** Index of the +z face in a box's material groups: the side that faces the camera. */
const FRONT_FACE = 4

/** How far back the camera sits so the whole mark fits: further on tall, narrow screens. */
function restingDistance(aspect: number): number {
  const halfFov = Math.tan(((FOV / 2) * Math.PI) / 180)
  return Math.max(NEAREST_Z, HALF_WIDTH_TO_FIT / (halfFov * aspect))
}

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3
const easeInCubic = (t: number) => t * t * t
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))

/**
 * The first-visit film: three wooden type blocks, < ♥ >, rise out of the dark into the CWP mark,
 * get one typing tap, then drop away as the camera pushes in for the wipe. Plain three.js on one
 * canvas; returns a function that stops it and frees the GPU memory. Throws if WebGL is
 * unavailable, so the caller can fall back.
 */
export function startIntroScene(canvas: HTMLCanvasElement): () => void {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = AgXToneMapping

  const scene = new Scene()
  scene.background = new Color(NIGHT)
  const fog = new Fog(NIGHT, 10, 40)
  scene.fog = fog
  const pmrem = new PMREMGenerator(renderer)
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = environment
  scene.environmentIntensity = 0.7

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 120)
  scene.add(new HemisphereLight(0xfff1dc, NIGHT, 0.6))
  const key = new DirectionalLight(0xffe2bd, 3.0)
  key.position.set(-5, 7, 9)
  scene.add(key)

  const geometry = new RoundedBoxGeometry(BLOCK, BLOCK, BLOCK * 0.7, 2, 0.05)
  const textures = [sideTexture(false), sideTexture(true)]
  const materials: MeshStandardMaterial[] = []
  const blocks = MARK.map(({ glyph }, slot) => {
    const isAccent = glyph === 'heart'
    const faceMap = isAccent ? heartTexture(true, 5) : chevronTexture(glyph === 'left', 3 + slot)
    textures.push(faceMap)
    const face = new MeshStandardMaterial({ map: faceMap, roughness: 0.62 })
    const side = new MeshStandardMaterial({ map: textures[isAccent ? 1 : 0], roughness: 0.66 })
    materials.push(face, side)
    const mesh = new Mesh(
      geometry,
      Array.from({ length: 6 }, (_, index) => (index === FRONT_FACE ? face : side)),
    )
    mesh.position.set((slot - (MARK.length - 1) / 2) * PITCH, BELOW, 0)
    scene.add(mesh)
    return mesh
  })

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    // The fog follows the camera distance, so the mark is equally clear on every screen.
    fog.near = restingDistance(camera.aspect) + 2
    fog.far = restingDistance(camera.aspect) + 30
  }
  resize()
  window.addEventListener('resize', resize)

  const start = performance.now()
  let frame = 0
  const render = (now: number) => {
    const t = (now - start) / 1000
    const push = easeInCubic(clamp01((t - BEATS.leave) / BEATS.leaveLength))

    // Camera: a slow dolly in, looking a little down onto the blocks, then a push forward.
    const dolly = easeOutCubic(clamp01(t / 2.4))
    const rest = restingDistance(camera.aspect)
    camera.position.set(Math.sin(t * 0.6) * 0.5, 3.2 - dolly * 1.4, rest + 6 * (1 - dolly) - push * 4)
    camera.lookAt(0, 0, 0)

    blocks.forEach((mesh, slot) => {
      const rise = easeOutCubic(clamp01((t - BEATS.riseStart - slot * BEATS.stagger) / BEATS.riseLength))
      const leave = easeInCubic(clamp01((t - BEATS.leave - slot * 0.06) / BEATS.leaveLength))
      const press = Math.max(0, 1 - Math.abs(t - BEATS.press - slot * 0.16) / 0.14)
      mesh.position.y = BELOW * (1 - rise) + BELOW * leave
      mesh.position.z = -press * 0.35
      // A slight hand-set tilt that squares up as each block lands.
      mesh.rotation.set(0.3 * (1 - rise) - 0.3 * leave, 0, (slot - 1) * 0.02 * (1 - rise))
    })

    renderer.render(scene, camera)
    if (t < BEATS.end) frame = requestAnimationFrame(render)
  }
  frame = requestAnimationFrame(render)

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
    geometry.dispose()
    materials.forEach((material) => material.dispose())
    textures.forEach((texture) => texture.dispose())
    environment.dispose()
    pmrem.dispose()
    renderer.dispose()
  }
}
