import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'

export type CameraPreset = 'hero' | 'front' | 'left' | 'inside'
export type LightingMode = 'warm' | 'studio'

export interface SceneCallbacks {
  onTime?: (seconds: number, playing: boolean) => void
  onLoadProgress?: (value: number) => void
  onReady?: () => void
  onError?: (message: string) => void
  onUserInteract?: () => void
}

export const ASSEMBLY_DURATION = 11.4

interface FlightProfile {
  t0: number
  dur: number
  offset: THREE.Vector3
  rot: THREE.Vector3
  mode: 'cubic' | 'back' | 'grow'
}

interface AssemblyItem {
  key: string
  node: THREE.Object3D
  basePos: THREE.Vector3
  baseScale: THREE.Vector3
  profile: FlightProfile
  lineMat: LineMaterial | null
  lineObjects: LineSegments2[]
  ledMats: THREE.MeshStandardMaterial[]
  lightUp: number
  u: number
}

interface DecalBinding {
  mat: THREE.MeshBasicMaterial
  itemKey: string | null
  immediate?: boolean
}

interface WashBinding {
  mat: THREE.MeshBasicMaterial
  itemKey: string
}

interface PulseRing {
  mesh: THREE.Mesh
  times: [number, number][]
}

declare global {
  interface Window {
    __SCENE_READY__?: boolean
    __seek?: (t: number) => void
    __BOOTH_STATS__?: Record<string, number>
  }
}

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v))
}

function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp((x - e0) / (e1 - e0))
  return t * t * (3 - 2 * t)
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function easeOutBack(t: number, s = 0.85) {
  const c3 = s + 1
  return 1 + c3 * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2)
}

function b2t(x: number, y: number, z: number) {
  return new THREE.Vector3(x, z, -y)
}

function bn2t(x: number, y: number, z: number) {
  return new THREE.Vector3(x, z, -y).normalize()
}

function assetUrl(rel: string) {
  const clean = rel.replace(/^\/+/, '')
  return new URL(`/${clean}`, window.location.origin).href
}

function getProfile(key: string, basePos: THREE.Vector3): FlightProfile {
  const p = (
    t0: number,
    dur: number,
    x: number,
    y: number,
    z: number,
    mode: 'cubic' | 'back' = 'back',
    rx = 0,
    ry = 0,
    rz = 0,
  ): FlightProfile => ({ t0, dur, offset: new THREE.Vector3(x, y, z), rot: new THREE.Vector3(rx, ry, rz), mode })

  switch (key) {
    case 'platform': return p(0.05, 1.05, 0, -3.2, 0, 'cubic')
    case 'floor_leds': return p(0.85, 0.75, 0, -0.8, 0, 'cubic')

    // Outer structural walls: drop from above, slide from left and right
    case 'wall_fl_front': return p(0.95, 1.55, 0, 12, 1.5, 'cubic', 0.07, 0, 0.04)
    case 'wall_fl_left': return p(1.15, 1.6, -11, 4.5, 0, 'back', 0, 0, -0.12)
    case 'wall_fl_inner': return p(1.35, 1.55, -8, 7, 3, 'back', 0.06, 0, -0.1)
    case 'left_header': return p(2.0, 1.3, -2, 10, 0, 'cubic')
    case 'left_rear_wall': return p(1.5, 1.5, -10, 8, -2, 'back', 0, 0, -0.08)
    case 'back_left_wall': return p(1.45, 1.55, -2, 11, -3, 'cubic', 0.07, 0, 0)
    case 'back_right_wall': return p(1.65, 1.55, 2, 11, -3, 'cubic', 0.07, 0, 0)
    case 'slogan_wall': return p(1.55, 1.6, 2, 12, 1.5, 'cubic', 0.08, 0, -0.04)
    case 'about_wall': return p(1.85, 1.5, 11, 7, 0, 'back', 0, 0, 0.09)
    case 'right_rear_wall': return p(1.7, 1.5, 11, 7, -2, 'back', 0, 0, 0.08)
    case 'right_niche_frame': return p(2.2, 1.4, 11, 2, 0, 'back', 0, 0, 0.1)
    case 'back_corridor_wall': return p(2.3, 1.4, 0, 6, -10, 'back', 0.1, 0, 0)
    case 'left_glass_mullions': return p(2.5, 1.3, -9, 0, 0, 'back')

    // Interior partitions slide in from left and right to meet
    case 'partition_r1': return p(2.55, 1.45, 12, 0, 0, 'back', 0, 0, 0.09)
    case 'partition_r2': return p(2.8, 1.45, 12, 0, 0, 'back', 0, 0, 0.09)
    case 'gallery_wall_segs': return p(3.05, 1.4, 9, 0, 0, 'back', 0, 0, 0.06)
    case 'left_inner_frames': return p(2.7, 1.4, -10, 0, 0, 'back', 0, 0, -0.07)
    case 'left_inner_glass': return p(3.5, 1.2, -7, 0, 0, 'cubic')
    case 'red_art_wall': return p(2.9, 1.4, 0, 5, -10, 'back', 0.1, 0, 0)

    // Canopy crown arrives from four sides + top
    case 'canopy_front': return p(3.5, 1.5, 0, 9, 8, 'cubic', 0.1, 0, 0)
    case 'canopy_back': return p(3.65, 1.5, 0, 9, -8, 'cubic', -0.1, 0, 0)
    case 'canopy_left': return p(3.8, 1.5, -8, 9, 0, 'cubic', 0, 0, -0.1)
    case 'canopy_right': return p(3.95, 1.5, 8, 9, 0, 'cubic', 0, 0, 0.1)
    case 'canopy_bridge': return p(4.35, 1.2, 0, 9, 0, 'cubic')
    case 'soffit_leds': return p(5.0, 0.7, 0, 0.5, 0, 'cubic')

    // Black brand bands wrap around corners from outside
    case 'fascia_front': return p(4.4, 1.3, 0, 0, 10, 'back')
    case 'fascia_left': return p(4.6, 1.3, -10, 0, 0, 'back')
    case 'fascia_inner': return p(4.8, 1.2, -8, 0, 0, 'back')
    case 'fascia_left_rear': return p(4.85, 1.2, -10, 0, 0, 'back')
    case 'fascia_right_side': return p(4.75, 1.2, 10, 0, 0, 'back')
    case 'back_fascia_left': return p(4.95, 1.2, 0, 0, -10, 'back')
    case 'back_fascia_right': return p(5.05, 1.2, 0, 0, -10, 'back')
    case 'warranty_text': return p(5.85, 0.8, -1.8, 0, 0, 'cubic')
    case 'wordmark_top': return p(5.15, 1.4, 0, 5.5, 0, 'back', -0.12, 0, 0)

    // Entrance frames, lattice, facade plaques and ceiling rigs
    case 'portal_outer': return p(5.0, 1.35, 0, 3, 10, 'back', 0.06, 0, 0)
    case 'portal_right': return p(5.2, 1.3, 6, 2, 8, 'back', 0.05, 0, 0.05)
    case 'lattice_screen': return p(5.4, 1.45, 0, -4.8, 4, 'back', -0.12, 0, 0)
    case 'slogan_deco': return p(5.95, 0.95, 0, 0, 3, 'back', -0.12, 0, 0)
    case 'about_panel': return p(5.7, 1.1, 5, 0, 0, 'back', 0, 0.15, 0)
    case 'right_niche_mullions': return p(5.6, 1.0, 4, 0, 0, 'cubic')
    case 'right_led_gold': return p(6.1, 0.8, 2.5, 0, 0, 'cubic')
    case 'beams_front': return p(5.6, 1.1, 0, 7, 0, 'cubic')
    case 'beams_mid': return p(5.78, 1.1, 0, 7, 0, 'cubic')
    case 'beams_rear': return p(5.96, 1.1, 0, 7, 0, 'cubic')
    case 'spots_front': return p(6.3, 1.0, 0, 6, 0, 'cubic')
    case 'spots_back': return p(6.45, 1.0, 0, 6, 0, 'cubic')
    case 'spots_sides': return p(6.6, 1.0, 0, 6, 0, 'cubic')
    case 'ceiling_discs': return p(6.85, 1.0, 0, 4, 0, 'cubic')
    case 'gallery_board': return p(6.5, 1.1, 2.5, 0, 0, 'back', 0, -0.25, 0)
    case 'red_art_panel': return p(6.7, 1.2, 0, 2.5, -4, 'back', -0.28, 0.2, 0)
    case 'bay_light_panels': return p(6.9, 1.1, 5, 0, 0, 'back')

    // Interior decoration flies in and settles
    case 'reception_1': return p(7.4, 1.35, -3, 0, 9, 'back', 0, 0.45, 0)
    case 'reception_2': return p(7.55, 1.35, -9, 0, 3, 'back', 0, 0.35, 0)
    case 'reception_3': return p(7.7, 1.35, 9, 0, 3, 'back', 0, -0.4, 0)
    case 'reception_4': return p(7.85, 1.35, -5, 0, 8, 'back', 0, -0.5, 0)
    case 'planter_front': return p(7.2, 1.1, 0, 0, 6, 'back')
    case 'trees_front': return { ...p(8.3, 1.2, 0, -0.35, 0, 'cubic'), mode: 'grow' }
    case 'niche_plants': return { ...p(7.9, 1.3, 0, -0.6, 0, 'cubic'), mode: 'grow' }
    case 'planter_extra_1': return p(8.3, 1.1, 5, 0, 0, 'back')
    case 'planter_extra_2': return p(8.45, 1.1, -5, 0, 0, 'back')
    case 'chandelier_wave': return p(8.2, 1.8, 0, 3.4, 0, 'cubic', 0.05, 0, 0.08)
    case 'chandelier_torus': return p(8.45, 1.6, 0, 3.2, 0, 'cubic', 0.06, 0, -0.06)
  }

  if (key.startsWith('table_')) {
    const n = Number(key.split('_')[1]) || 1
    const rightSide = n >= 4
    const dx = rightSide ? 5 : -5
    const dz = ((n % 3) - 1) * 4
    return p(7.95 + n * 0.16, 1.3, dx, 5.5, dz, 'back', 0.06, rightSide ? -1.1 : 1.1, 0)
  }
  if (key.startsWith('kiosk_')) {
    const n = Number(key.split('_')[1]) || 1
    return p(9.05 + n * 0.12, 1.1, n === 1 ? 0 : n === 2 ? 0 : -6, 1.5, n === 1 ? 6 : n === 2 ? -6 : 0, 'back', 0, n * 0.5, 0)
  }

  // Deterministic fallback by position (radial inward glide)
  const radial = new THREE.Vector3(basePos.x, 0, basePos.z).normalize()
  if (radial.lengthSq() < 0.1) radial.set(1, 0, 0)
  return p(4 + (Math.abs(basePos.x * 7 + basePos.z * 3) % 3), 1.3, radial.x * 9, 4, radial.z * 9, 'back')
}

export class BoothScene {
  private container: HTMLElement
  private callbacks: SceneCallbacks
  private renderer: THREE.WebGLRenderer | null = null
  private scene = new THREE.Scene()
  private camera: THREE.PerspectiveCamera
  private controls: OrbitControls
  private composer: EffectComposer | null = null
  private bloomPass: UnrealBloomPass | null = null
  private pmrem: THREE.PMREMGenerator | null = null
  private envTexture: THREE.Texture | null = null

  private modelRoot = new THREE.Group()
  private assemblyItems: AssemblyItem[] = []
  private assemblyMap = new Map<string, AssemblyItem>()
  private linearLedMeshes: THREE.Mesh[] = []
  private allMaterials: THREE.MeshStandardMaterial[] = []
  private canopyMeshes: THREE.Mesh[] = []
  private decalBindings: DecalBinding[] = []
  private washBindings: WashBinding[] = []
  private decalTextures: THREE.Texture[] = []
  private wordmarkMat: THREE.MeshBasicMaterial | null = null

  private pulseRing: PulseRing | null = null
  private floorGrid: THREE.GridHelper | null = null
  private floorGridMat: THREE.Material | null = null

  private keyLight: THREE.DirectionalLight
  private fillLight: THREE.DirectionalLight
  private hemiLight: THREE.HemisphereLight
  private interiorLights: THREE.PointLight[] = []
  private reflector: Reflector | null = null
  private reflectorMat: THREE.ShaderMaterial | null = null

  private rafId = 0
  private lastTime = 0
  private disposed = false
  private loaded = false
  private visible = true
  private resizeObserver: ResizeObserver | null = null
  private intersectionObserver: IntersectionObserver | null = null

  private timeSec = 0
  private playing = true
  private seekScrubbing = false
  private userInteractedCamera = false
  private autoRotateEnabled = true
  private autoRotateResumeAt = 0
  private cutaway = false
  private cutawayAmount = 0
  private lightingMode: LightingMode = 'warm'
  private lightingBlend = 0
  private lastReportedTime = -1

  private cameraTween: {
    startPos: THREE.Vector3
    endPos: THREE.Vector3
    startTarget: THREE.Vector3
    endTarget: THREE.Vector3
    elapsed: number
    duration: number
  } | null = null

  private studioBg = new THREE.Color('#070709')
  private warmBg = new THREE.Color('#070709')
  private keyWarmColor = new THREE.Color('#ffe7c8')
  private keyStudioColor = new THREE.Color('#eef4f6')
  private reducedMotion = false
  private isSoftwareGL = false
  private fpsEma = 60
  private forceRender = true

  constructor(container: HTMLElement, callbacks: SceneCallbacks = {}) {
    this.container = container
    this.callbacks = callbacks
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (this.reducedMotion) {
      this.timeSec = ASSEMBLY_DURATION
      this.playing = false
    }

    this.scene.background = this.studioBg.clone()
    this.scene.fog = new THREE.Fog(this.studioBg.clone(), 46, 115)
    this.scene.add(this.modelRoot)

    const width = Math.max(container.clientWidth, 1)
    const height = Math.max(container.clientHeight, 1)
    this.camera = new THREE.PerspectiveCamera(35, width / height, 0.2, 165)
    this.placeCameraSpherical(-1.02, 0.30, this.getBaseDistance() * 1.12, new THREE.Vector3(0, 2.0, 0))

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4))
    this.renderer.setSize(width, height)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.shadowMap.needsUpdate = true
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 0.92
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.info.autoReset = false
    this.renderer.domElement.style.display = 'block'
    this.renderer.domElement.style.width = '100%'
    this.renderer.domElement.style.height = '100%'
    this.renderer.domElement.style.touchAction = 'none'
    container.appendChild(this.renderer.domElement)

    const gl = this.renderer.getContext()
    const dbgExt = gl.getExtension('WEBGL_debug_renderer_info')
    const gpuName = dbgExt ? String(gl.getParameter(dbgExt.UNMASKED_RENDERER_WEBGL)) : ''
    this.isSoftwareGL = /swiftshader|llvmpipe|software/i.test(gpuName)
    if (this.isSoftwareGL) this.renderer.setPixelRatio(1)

    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    this.controls.target.set(0, 2.0, 0)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.065
    this.controls.enablePan = false
    this.controls.rotateSpeed = 0.72
    this.controls.zoomSpeed = 0.8
    this.controls.minDistance = 11
    this.controls.maxDistance = 62
    this.controls.minPolarAngle = 0.22
    this.controls.maxPolarAngle = Math.PI / 2 - 0.06
    this.controls.autoRotate = false
    this.controls.autoRotateSpeed = 0.5
    this.controls.update()

    this.controls.addEventListener('start', () => {
      this.cameraTween = null
      this.userInteractedCamera = true
      this.callbacks.onUserInteract?.()
    })
    this.controls.addEventListener('end', () => {
      this.autoRotateResumeAt = performance.now() + 3800
    })

    this.pmrem = new THREE.PMREMGenerator(this.renderer)
    const roomEnv = new RoomEnvironment()
    this.envTexture = this.pmrem.fromScene(roomEnv, 0.04).texture
    this.scene.environment = this.envTexture
    this.scene.environmentIntensity = 0.3
    roomEnv.dispose()

    this.hemiLight = new THREE.HemisphereLight('#eef2f5', '#282c29', 0.62)
    this.scene.add(this.hemiLight)

    this.keyLight = new THREE.DirectionalLight('#ffe4c2', 2.35)
    this.keyLight.position.set(-12, 15, 14)
    this.keyLight.castShadow = true
    const shadowSize = this.isSoftwareGL || width < 700 ? 1024 : 2048
    this.keyLight.shadow.mapSize.set(shadowSize, shadowSize)
    this.keyLight.shadow.camera.left = -12
    this.keyLight.shadow.camera.right = 12
    this.keyLight.shadow.camera.top = 12
    this.keyLight.shadow.camera.bottom = -12
    this.keyLight.shadow.camera.near = 1
    this.keyLight.shadow.camera.far = 48
    this.keyLight.shadow.normalBias = 0.035
    this.keyLight.shadow.bias = -0.0003
    this.scene.add(this.keyLight)

    this.fillLight = new THREE.DirectionalLight('#b4d0dc', 0.85)
    this.fillLight.position.set(13, 9, -11)
    this.scene.add(this.fillLight)

    const practicalPositions = [
      b2t(-4.4, 1.2, 3.2), b2t(-4.2, 3.1, 3.1), b2t(4.2, -0.6, 3.2),
      b2t(4.3, 2.8, 3.2), b2t(-4.8, -3.4, 3.5), b2t(4.8, -3.6, 3.4),
    ]
    for (const p of practicalPositions) {
      const pl = new THREE.PointLight('#ffcb86', 0, 11.5, 1.65)
      pl.position.copy(p)
      this.scene.add(pl)
      this.interiorLights.push(pl)
    }

    this.buildGround()
    this.buildPulseRing()

    const rt = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      samples: this.isSoftwareGL || width < 700 ? 0 : 4,
    })
    this.composer = new EffectComposer(this.renderer, rt)
    this.composer.addPass(new RenderPass(this.scene, this.camera))
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.2, 0.42, 1.2)
    this.composer.addPass(this.bloomPass)
    this.composer.addPass(new OutputPass())

    this.resizeObserver = new ResizeObserver(() => this.handleResize())
    this.resizeObserver.observe(container)
    this.intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[0]
      this.visible = entry ? entry.isIntersecting : true
    }, { threshold: 0.02 })
    this.intersectionObserver.observe(container)

    window.__BOOTH_STATS__ = { calls: 0, triangles: 0, fps: 0, asmCount: 0 }
    window.__seek = (seconds: number) => {
      this.playing = false
      this.userInteractedCamera = true
      this.autoRotateResumeAt = performance.now() + 600000
      this.timeSec = clamp(seconds, 0, ASSEMBLY_DURATION)
      this.applyTeaserCamera(this.timeSec)
      this.forceRender = true
      this.updateAssemblyState(0)
      this.renderFrame()
      this.callbacks.onTime?.(this.timeSec, this.playing)
    }

    this.lastTime = performance.now()
    this.animate()
    void this.loadModel()
  }

  private getBaseDistance() {
    const tanV = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5))
    const tanH = Math.max(tanV * (this.camera.aspect || 1.2), 0.12)
    const byWidth = 11.8 / tanH
    const byHeight = 7.2 / tanV
    return Math.max(byWidth, byHeight) * 1.03
  }

  private placeCameraSpherical(theta: number, elevation: number, distance: number, target: THREE.Vector3) {
    const horiz = Math.cos(elevation) * distance
    this.camera.position.set(
      target.x + Math.sin(theta) * horiz,
      target.y + Math.sin(elevation) * distance,
      target.z + Math.cos(theta) * horiz,
    )
    this.camera.lookAt(target)
  }

  private applyTeaserCamera(sec: number) {
    const keys = [
      { t: 0, theta: -1.02, elev: 0.30, d: 1.14 },
      { t: 3.0, theta: -0.84, elev: 0.25, d: 1.15 },
      { t: 5.5, theta: -0.42, elev: 0.41, d: 1.16 },
      { t: 8.2, theta: -0.72, elev: 0.35, d: 1.10 },
      { t: 10.8, theta: -0.66, elev: 0.33, d: 1.0 },
      { t: ASSEMBLY_DURATION + 1, theta: -0.66, elev: 0.33, d: 1.0 },
    ]
    let a = keys[0]
    let b = keys[1]
    for (let i = 0; i < keys.length - 1; i++) {
      if (sec >= keys[i].t && sec <= keys[i + 1].t) {
        a = keys[i]
        b = keys[i + 1]
        break
      }
    }
    const u = smoothstep(a.t, b.t, sec)
    const theta = a.theta + (b.theta - a.theta) * u
    const elev = a.elev + (b.elev - a.elev) * u
    const dist = this.getBaseDistance() * (a.d + (b.d - a.d) * u)
    this.placeCameraSpherical(theta, elev, dist, this.controls.target)
  }

  private buildGround() {
    const shader = {
      name: 'EcowatFloorReflector',
      uniforms: {
        color: { value: null },
        tDiffuse: { value: null },
        textureMatrix: { value: null },
        bgColor: { value: this.studioBg.clone() },
        uReflect: { value: 0.24 },
      },
      vertexShader: /* glsl */`
        uniform mat4 textureMatrix;
        varying vec4 vUv;
        varying vec2 vLocal;
        #include <common>
        #include <logdepthbuf_pars_vertex>
        void main() {
          vLocal = position.xy;
          vUv = textureMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          #include <logdepthbuf_vertex>
        }
      `,
      fragmentShader: /* glsl */`
        uniform vec3 color;
        uniform sampler2D tDiffuse;
        uniform vec3 bgColor;
        uniform float uReflect;
        varying vec4 vUv;
        varying vec2 vLocal;
        #include <logdepthbuf_pars_fragment>
        void main() {
          vec3 refl = texture2DProj(tDiffuse, vUv).rgb;
          float r = length(vLocal);
          float fade = 1.0 - smoothstep(11.0, 56.0, r);
          vec3 base = bgColor + refl * uReflect * fade;
          gl_FragColor = vec4(base, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    }
    this.reflector = new Reflector(new THREE.CircleGeometry(68, 64), {
      textureWidth: this.isSoftwareGL ? 256 : 512,
      textureHeight: this.isSoftwareGL ? 256 : 512,
      color: 0x3a3f3c,
      multisample: 0,
      clipBias: 0.003,
      shader,
    })
    this.reflector.rotation.x = -Math.PI / 2
    this.reflector.position.y = -0.268
    this.scene.add(this.reflector)
    this.reflectorMat = this.reflector.material as THREE.ShaderMaterial
    // Keep mirror reflection clean: exclude wireframe guide lines & ultra-thin LED bars
    const origBeforeRender = this.reflector.onBeforeRender.bind(this.reflector)
    this.reflector.onBeforeRender = (renderer, scene, camera, geometry, material, group) => {
      const hidden: THREE.Object3D[] = []
      for (const item of this.assemblyItems) {
        for (const lo of item.lineObjects) {
          if (lo.visible) { hidden.push(lo); lo.visible = false }
        }
      }
      for (const m of this.linearLedMeshes) {
        if (m.visible) { hidden.push(m); m.visible = false }
      }
      if (this.floorGrid) { hidden.push(this.floorGrid); this.floorGrid.visible = false }
      try {
        origBeforeRender(renderer, scene, camera, geometry, material, group)
      } finally {
        for (const o of hidden) o.visible = true
      }
    }

    const shadowCatcher = new THREE.Mesh(
      new THREE.CircleGeometry(24, 48),
      new THREE.ShadowMaterial({ color: '#050807', opacity: 0.5, transparent: true }),
    )
    shadowCatcher.rotation.x = -Math.PI / 2
    shadowCatcher.position.y = -0.258
    shadowCatcher.receiveShadow = true
    this.scene.add(shadowCatcher)

    // Soft studio grid on floor for spatial reference during assembly
    this.floorGrid = new THREE.GridHelper(38, 38, 0x52685b, 0x2c3b33)
    this.floorGrid.position.y = -0.25
    const gridMat = Array.isArray(this.floorGrid.material) ? this.floorGrid.material[0] : this.floorGrid.material
    this.floorGridMat = gridMat
    gridMat.transparent = true
    gridMat.opacity = 0.22
    gridMat.depthWrite = false
    this.scene.add(this.floorGrid)
  }

  private buildPulseRing() {
    const geo = new THREE.RingGeometry(0.92, 1.0, 96)
    const mat = new THREE.MeshBasicMaterial({
      color: '#f3c979',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.rotation.x = -Math.PI / 2
    mesh.position.y = 0.03
    mesh.visible = false
    this.scene.add(mesh)
    this.pulseRing = {
      mesh,
      times: [[1.08, 2.2], [5.4, 6.5], [10.25, 11.4]],
    }
  }

  private async loadModel() {
    try {
      const loader = new GLTFLoader()
      const gltf = await loader.loadAsync(assetUrl('models/ecowat-booth.glb'), (ev) => {
        if (ev.total > 0) this.callbacks.onLoadProgress?.(clamp(ev.loaded / ev.total))
      })
      if (this.disposed) return
      this.callbacks.onLoadProgress?.(1)
      this.modelRoot.add(gltf.scene)
      this.modelRoot.updateMatrixWorld(true)

      // Collect top-level ASM_* pivot groups
      const asmNodes: THREE.Object3D[] = []
      for (const child of [...gltf.scene.children]) {
        if (child.name.startsWith('ASM_')) asmNodes.push(child)
      }

      // Fallback: if exporter wrapped nodes, search deeper
      if (asmNodes.length === 0) {
        gltf.scene.traverse((o) => {
          if (o.name.startsWith('ASM_')) asmNodes.push(o)
        })
      }

      for (const node of asmNodes) {
        const key = node.name.replace(/^ASM_/, '')
        const meshes: THREE.Mesh[] = []
        node.traverse((o) => {
          if ((o as THREE.Mesh).isMesh) meshes.push(o as THREE.Mesh)
        })

        const ledMats: THREE.MeshStandardMaterial[] = []
        const lineMat = new LineMaterial({
          color: '#f5d78e',
          linewidth: 2.3,
          transparent: true,
          alphaToCoverage: !this.isSoftwareGL,
          opacity: 0,
          depthWrite: false,
          dashed: false,
        })
        lineMat.resolution.set(this.container.clientWidth, this.container.clientHeight)
        const lineObjects: LineSegments2[] = []

        for (const mesh of meshes) {
          const rawMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
          const std = (rawMat as THREE.MeshStandardMaterial).clone()
          mesh.material = std
          const name = std.name || mesh.name
          const isGlass = name === 'MAT_Glass'
          const isCanopy = name === 'MAT_Canopy'
          const isLED = name.startsWith('MAT_LED')
          const isText = name === 'MAT_LogoGlow'
          const isFoliage = name.startsWith('MAT_Foliage') || name === 'MAT_Bark'

          this.allMaterials.push(std)
          if (isLED) {
            ledMats.push(std)
            if (name === 'MAT_LED_Soft') this.linearLedMeshes.push(mesh)
            mesh.receiveShadow = false // emissive strips never get broken by shadow acne
            std.emissiveIntensity = 0.05
          }
          if (isGlass) {
            std.roughness = 0.12
            std.metalness = 0.18
            std.depthWrite = false
          } else {
            // Offset solid surfaces slightly back so edge overlays never z-fight or dash
            std.polygonOffset = true
            std.polygonOffsetFactor = 2
            std.polygonOffsetUnits = 4
          }
          // Architectural material realism: satin paint, anodized aluminum, stucco & carpet relief
          if (name === 'MAT_Ivory') { std.roughness = 0.54; std.envMapIntensity = 0.5 }
          if (name === 'MAT_Canopy') { std.roughness = 0.5; std.envMapIntensity = 0.5 }
          if (name === 'MAT_Charcoal') { std.roughness = 0.34; std.metalness = 0.16; std.envMapIntensity = 0.85 }
          if (name === 'MAT_BeamBlack') { std.roughness = 0.3; std.metalness = 0.55 }
          if (name === 'MAT_Plaster' && std.map) { std.bumpMap = std.map; std.bumpScale = 0.018; std.roughness = 0.88 }
          if (name === 'MAT_Carpet' && std.map) { std.bumpMap = std.map; std.bumpScale = 0.01; std.roughness = 0.95 }

          mesh.castShadow = !isGlass && !isLED
          mesh.receiveShadow = !isGlass && !isLED

          if (isCanopy) this.canopyMeshes.push(mesh)

          if (!isFoliage && !isGlass && !isLED && !isText) {
            const edges = new THREE.EdgesGeometry(mesh.geometry, 27)
            const posArr = edges.getAttribute('position').array as Float32Array
            const filtered: number[] = []
            for (let i = 0; i < posArr.length; i += 6) {
              const dx = posArr[i + 3] - posArr[i]
              const dy = posArr[i + 4] - posArr[i + 1]
              const dz = posArr[i + 5] - posArr[i + 2]
              if (dx * dx + dy * dy + dz * dz >= 0.16 * 0.16) {
                for (let k = 0; k < 6; k++) filtered.push(posArr[i + k])
              }
            }
            if (filtered.length >= 6) {
              const lineGeo = new LineSegmentsGeometry()
              lineGeo.setPositions(filtered)
              const line = new LineSegments2(lineGeo, lineMat)
              line.renderOrder = 5
              line.visible = false
              mesh.add(line)
              lineObjects.push(line)
            }
            edges.dispose()
          }
        }

        const basePos = node.position.clone()
        const baseScale = node.scale.clone()
        const profile = getProfile(key, basePos)
        const item: AssemblyItem = {
          key,
          node,
          basePos,
          baseScale,
          profile,
          lineMat: lineObjects.length ? lineMat : null,
          lineObjects,
          ledMats,
          lightUp: 0,
          u: 0,
        }
        if (!lineObjects.length) lineMat.dispose()
        this.assemblyItems.push(item)
        this.assemblyMap.set(key, item)
      }

      await this.buildDecalsAndWordmark()
      if (this.disposed) return

      this.loaded = true
      this.updateAssemblyState(0)
      this.renderFrame()
      window.__BOOTH_STATS__!.asmCount = this.assemblyItems.length
      window.__SCENE_READY__ = true

      const params = new URLSearchParams(window.location.search)
      const tParam = params.get('t')
      if (tParam !== null && Number.isFinite(Number(tParam))) {
        window.__seek?.(Number(tParam))
      }
      this.callbacks.onTime?.(this.timeSec, this.playing)
      this.callbacks.onReady?.()
    } catch (err) {
      console.error('Booth model load failed', err)
      this.callbacks.onError?.('بارگذاری مدل سه‌بعدی ممکن نشد؛ نمای ثابت نمایش داده شده است.')
    }
  }

  private async buildDecalsAndWordmark() {
    const loader = new THREE.TextureLoader()
    const [lightTex, darkTex, wordTex, washTex] = await Promise.all([
      loader.loadAsync(assetUrl('textures/logo-light.png')),
      loader.loadAsync(assetUrl('textures/logo-dark.png')),
      loader.loadAsync(assetUrl('textures/wordmark-top.png')),
      loader.loadAsync(assetUrl('textures/wall-wash.png')),
    ])
    if (this.disposed) return
    for (const t of [lightTex, darkTex, wordTex, washTex]) {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 8
    }
    this.decalTextures.push(lightTex, darkTex, wordTex, washTex)
    const aspect = lightTex.image.width / lightTex.image.height

    const makeOrientedPlane = (width: number, height: number, normal: THREE.Vector3, mat: THREE.Material) => {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat)
      const up = new THREE.Vector3(0, 1, 0)
      const right = new THREE.Vector3().crossVectors(up, normal).normalize()
      const trueUp = new THREE.Vector3().crossVectors(normal, right).normalize()
      plane.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, trueUp, normal))
      plane.renderOrder = 4
      return plane
    }

    const attachLogo = (
      itemKey: string,
      posB: [number, number, number],
      normalB: [number, number, number],
      width: number,
      tex: THREE.Texture,
      glow = true,
    ) => {
      const item = this.assemblyMap.get(itemKey)
      if (!item) return
      const height = width / aspect
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: !glow,
      })
      if (glow) mat.color.setRGB(1.35, 1.28, 1.12)
      const normal = bn2t(...normalB)
      const plane = makeOrientedPlane(width, height, normal, mat)
      const worldPos = b2t(...posB).addScaledVector(normal, 0.014)
      // Parent to assembly pivot group so the logo flies with its fascia band
      plane.position.copy(worldPos).sub(item.basePos)
      item.node.add(plane)
      this.decalBindings.push({ mat, itemKey })
    }

    attachLogo('fascia_front', [-5.15, -5.405, 3.28], [0, -1, 0], 1.28, lightTex)
    attachLogo('fascia_inner', [-2.875, -3.28, 3.22], [1, 0, 0], 1.12, lightTex)
    attachLogo('fascia_right_side', [7.285, 3.04, 3.20], [1, 0, 0], 1.40, lightTex)
    attachLogo('back_fascia_right', [4.28, 5.385, 3.12], [0, 1, 0], 1.36, lightTex)
    attachLogo('fascia_left_rear', [-7.28, 3.65, 3.18], [-1, 0, 0], 1.18, lightTex)
    attachLogo('wall_fl_front', [-5.15, -4.85, 3.85], [0, 1, 0], 0.8, darkTex, false)

    // Warm spotlight pools on white walls above brand bands (signature of PDF renders)
    const addWallWash = (itemKey: string, posB: [number, number, number], normalB: [number, number, number]) => {
      const item = this.assemblyMap.get(itemKey)
      if (!item) return
      const mat = new THREE.MeshBasicMaterial({
        map: washTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
      mat.color.setRGB(0.95, 0.62, 0.28)
      const normal = bn2t(...normalB)
      const plane = makeOrientedPlane(1.45, 0.95, normal, mat)
      const worldPos = b2t(...posB).addScaledVector(normal, 0.012)
      plane.position.copy(worldPos).sub(item.basePos)
      item.node.add(plane)
      this.washBindings.push({ mat, itemKey })
    }
    for (const x of [-6.0, -4.95, -3.95]) addWallWash('fascia_front', [x, -5.135, 4.03], [0, -1, 0])
    for (const y of [-4.35, -3.3, -2.25]) addWallWash('fascia_left', [-7.045, y, 4.03], [-1, 0, 0])
    for (const y of [1.8, 3.05, 4.3]) addWallWash('fascia_right_side', [7.045, y, 4.0], [1, 0, 0])
    for (const x of [-6.0, -4.6, -3.2, -1.9]) addWallWash('back_fascia_left', [x, 5.155, 3.94], [0, 1, 0])
    for (const x of [1.9, 3.2, 4.6, 6.0]) addWallWash('back_fascia_right', [x, 5.155, 3.94], [0, 1, 0])

    // Rooftop glowing wordmark as its own assembly node dropping from above
    const wordKey = 'wordmark_top'
    const group = new THREE.Group()
    group.name = `ASM_${wordKey}`
    const wordPos = b2t(-4.05, -5.98, 5.44)
    group.position.copy(wordPos)
    const h = 3.55 / (wordTex.image.width / wordTex.image.height)
    const mat = new THREE.MeshBasicMaterial({
      map: wordTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
      side: THREE.FrontSide,
    })
    mat.color.setRGB(1.18, 1.12, 0.96)
    const plane = makeOrientedPlane(3.55, h, new THREE.Vector3(0, 0, 1), mat)
    group.add(plane)
    this.modelRoot.add(group)
    this.wordmarkMat = mat

    const profile = getProfile(wordKey, group.position.clone())
    const item: AssemblyItem = {
      key: wordKey,
      node: group,
      basePos: group.position.clone(),
      baseScale: group.scale.clone(),
      profile,
      lineMat: null,
      lineObjects: [],
      ledMats: [],
      lightUp: 0,
      u: 0,
    }
    this.assemblyItems.push(item)
    this.assemblyMap.set(wordKey, item)
    this.decalBindings.push({ mat, itemKey: wordKey })
  }

  private updateAssemblyState(dt: number) {
    if (dt > 0 && this.playing) {
      this.timeSec = Math.min(ASSEMBLY_DURATION, this.timeSec + dt)
      if (this.timeSec >= ASSEMBLY_DURATION) this.playing = false
    }
    if (this.playing && !this.userInteractedCamera && !this.cameraTween && !this.seekScrubbing) {
      this.applyTeaserCamera(this.timeSec)
    }

    const sec = this.timeSec
    const cutTarget = this.cutaway ? 1 : 0
    this.cutawayAmount += (cutTarget - this.cutawayAmount) * (dt > 0 ? 1 - Math.exp(-Math.min(dt, 1) * 6) : 1)

    const lightTarget = this.lightingMode === 'studio' ? 1 : 0
    this.lightingBlend += (lightTarget - this.lightingBlend) * (dt > 0 ? 1 - Math.exp(-Math.min(dt, 1) * 4) : 1)
    const lb = this.lightingBlend

    const interiorGlow = smoothstep(8.4, 10.9, sec)
    this.keyLight.color.copy(this.keyWarmColor).lerp(this.keyStudioColor, lb)
    this.keyLight.intensity = (2.35 + lb * 0.8) * (0.65 + 0.35 * smoothstep(0.5, 3.5, sec))
    this.fillLight.intensity = 0.85 + lb * 0.65
    this.hemiLight.intensity = (0.62 + lb * 0.55) * (0.85 + 0.15 * smoothstep(1, 4, sec))
    this.scene.environmentIntensity = 0.22 + lb * 0.22
    for (const pl of this.interiorLights) pl.intensity = 6.2 * interiorGlow * (1 - lb * 0.4)
    if (this.bloomPass) this.bloomPass.strength = (0.07 + 0.12 * interiorGlow) * (1 - lb * 0.4)

    if (this.reflectorMat) {
      this.reflectorMat.uniforms.bgColor.value.copy(this.warmBg)
      this.reflectorMat.uniforms.uReflect.value = 0.08 + 0.14 * smoothstep(3, 9, sec)
    }

    // Ground reference grid fades out as booth takes shape
    if (this.floorGridMat) {
      this.floorGridMat.opacity = 0.22 * (1 - smoothstep(6.5, 10.2, sec))
    }

    // Assembly motion per group
    for (const item of this.assemblyItems) {
      const { t0, dur, offset, rot, mode } = item.profile
      const raw = clamp((sec - t0) / dur)
      item.u = raw
      const node = item.node

      if (sec < t0) {
        node.visible = false
        for (const lo of item.lineObjects) lo.visible = false
        continue
      }
      node.visible = true

      if (mode === 'grow') {
        const sEase = easeOutBack(raw, 1.35)
        const s = Math.max(0.001, sEase)
        node.scale.set(item.baseScale.x * s, item.baseScale.y * s, item.baseScale.z * s)
        node.position.copy(item.basePos).addScaledVector(offset, 1 - easeOutCubic(raw))
        node.rotation.set(0, 0, 0)
      } else {
        const pEase = mode === 'cubic' ? easeOutCubic(raw) : easeOutBack(raw, 0.85)
        const rEase = easeOutCubic(raw)
        node.position.copy(item.basePos).addScaledVector(offset, 1 - pEase)
        node.rotation.set(rot.x * (1 - rEase), rot.y * (1 - rEase), rot.z * (1 - rEase))
        node.scale.copy(item.baseScale)
      }

      // Crisp fat guide outlines while flying; vanish cleanly after seating
      const sinceLand = sec - (t0 + dur)
      const lineOpacity = sinceLand < 0 ? smoothstep(t0, t0 + 0.18, sec) * 0.95 : (1 - smoothstep(0, 0.65, sinceLand)) * 0.95
      if (item.lineMat) {
        item.lineMat.opacity = lineOpacity
        const showLines = lineOpacity > 0.01
        for (const lo of item.lineObjects) lo.visible = showLines
      }

      // LEDs ignite once their carrier lands
      item.lightUp = smoothstep(t0 + dur * 0.78, t0 + dur + 0.65, sec)
      for (const lm of item.ledMats) lm.emissiveIntensity = lm.name === 'MAT_LED_Warm' ? 3.0 * item.lightUp : 2.3 * item.lightUp
    }

    // Ensure canopy cutaway opacity independent of flight
    for (const m of this.canopyMeshes) {
      const mat = m.material as THREE.MeshStandardMaterial
      const op = 1 - this.cutawayAmount * 0.92
      const wantTransparent = this.cutawayAmount > 0.01 || op < 0.99
      if (mat.transparent !== wantTransparent) {
        mat.transparent = wantTransparent
        mat.needsUpdate = true
      }
      mat.opacity = op
      mat.depthWrite = this.cutawayAmount < 0.05
    }

    // Warm wall-wash pools follow light ignition of their fascia bands
    for (const w of this.washBindings) {
      const item = this.assemblyMap.get(w.itemKey)
      w.mat.opacity = 0.34 * (item ? item.lightUp : 1)
    }

    // Logo decals glow on when their parent part seats
    for (const b of this.decalBindings) {
      const item = b.itemKey ? this.assemblyMap.get(b.itemKey) : null
      let op = item ? item.lightUp : 1
      if (b.mat === this.wordmarkMat) op *= (1 - this.cutawayAmount * 0.96)
      b.mat.opacity = op
    }

    // Golden landing ripple on key milestones
    if (this.pulseRing) {
      let activeOpacity = 0
      let activeScale = 10
      for (const [tA, tB] of this.pulseRing.times) {
        if (sec >= tA && sec <= tB) {
          const u = (sec - tA) / (tB - tA)
          activeScale = 8.2 + easeOutCubic(u) * 7.5
          activeOpacity = Math.sin(u * Math.PI) * 0.36
          break
        }
      }
      this.pulseRing.mesh.visible = activeOpacity > 0.005
      if (this.pulseRing.mesh.visible) {
        this.pulseRing.mesh.scale.set(activeScale, activeScale, 1)
        ;(this.pulseRing.mesh.material as THREE.MeshBasicMaterial).opacity = activeOpacity
      }
    }

    if (Math.abs(this.timeSec - this.lastReportedTime) > 0.025 || this.timeSec === ASSEMBLY_DURATION || this.timeSec === 0) {
      this.lastReportedTime = this.timeSec
      this.callbacks.onTime?.(this.timeSec, this.playing)
    }
  }

  private renderFrame() {
    if (!this.renderer || this.disposed) return
    this.controls.update()
    this.renderer.info.reset()
    this.composer?.render()
  }

  private animate = () => {
    if (this.disposed) return
    this.rafId = requestAnimationFrame(this.animate)
    const now = performance.now()
    const rawDt = (now - this.lastTime) / 1000
    const dt = Math.min(Math.max(rawDt, 0.001), 3)
    this.lastTime = now
    if (!this.visible || document.hidden) return

    if (this.loaded) {
      if (this.cameraTween) {
        const tw = this.cameraTween
        tw.elapsed += dt
        const k = easeInOutCubic(clamp(tw.elapsed / tw.duration))
        this.camera.position.lerpVectors(tw.startPos, tw.endPos, k)
        this.controls.target.lerpVectors(tw.startTarget, tw.endTarget, k)
        if (tw.elapsed >= tw.duration) this.cameraTween = null
      }
      const allowAuto = this.autoRotateEnabled && this.timeSec >= ASSEMBLY_DURATION - 0.05 && now > this.autoRotateResumeAt && !this.cameraTween
      this.controls.autoRotate = allowAuto
    }

    const cutMoving = Math.abs((this.cutaway ? 1 : 0) - this.cutawayAmount) > 0.005
    const lightMoving = Math.abs((this.lightingMode === 'studio' ? 1 : 0) - this.lightingBlend) > 0.005
    const timelineMoving = this.loaded && this.playing

    this.updateAssemblyState(dt)
    const controlsChanged = this.controls.update()
    const shouldRender = timelineMoving || cutMoving || lightMoving || this.cameraTween !== null || this.controls.autoRotate || controlsChanged || this.forceRender

    if (shouldRender) {
      if (this.renderer) {
        if (timelineMoving || cutMoving) this.renderer.shadowMap.needsUpdate = true
        this.renderer.info.reset()
        this.composer?.render()
      }
      this.forceRender = false
      if (window.__BOOTH_STATS__ && this.renderer) {
        window.__BOOTH_STATS__.calls = this.renderer.info.render.calls
        window.__BOOTH_STATS__.triangles = this.renderer.info.render.triangles
        if (rawDt > 0.001) this.fpsEma = this.fpsEma * 0.9 + (1 / rawDt) * 0.1
        window.__BOOTH_STATS__.fps = Math.round(this.fpsEma)
      }
    }
  }

  private handleResize() {
    if (!this.renderer || this.disposed) return
    this.forceRender = true
    const w = Math.max(this.container.clientWidth, 1)
    const h = Math.max(this.container.clientHeight, 1)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w, h)
    this.composer?.setSize(w, h)
    for (const item of this.assemblyItems) {
      if (item.lineMat) item.lineMat.resolution.set(w, h)
    }
  }

  replay() {
    this.forceRender = true
    this.timeSec = 0
    this.playing = true
    this.seekScrubbing = false
    this.userInteractedCamera = false
    this.cameraTween = null
    this.autoRotateResumeAt = performance.now() + ASSEMBLY_DURATION * 1000
    this.callbacks.onTime?.(this.timeSec, this.playing)
  }

  togglePlay() {
    this.forceRender = true
    if (this.playing) {
      this.playing = false
    } else {
      if (this.timeSec >= ASSEMBLY_DURATION - 0.02) this.timeSec = 0
      this.playing = true
      this.userInteractedCamera = false
      this.seekScrubbing = false
    }
    this.callbacks.onTime?.(this.timeSec, this.playing)
  }

  seekTime(seconds: number, autoplay = false) {
    this.forceRender = true
    this.timeSec = clamp(seconds, 0, ASSEMBLY_DURATION)
    this.playing = autoplay
    if (autoplay) {
      this.userInteractedCamera = false
      this.seekScrubbing = false
    } else {
      this.seekScrubbing = true
    }
    this.updateAssemblyState(0)
    this.renderFrame()
    this.callbacks.onTime?.(this.timeSec, this.playing)
  }

  setAutoRotate(enabled: boolean) {
    this.autoRotateEnabled = enabled
    if (enabled) this.autoRotateResumeAt = performance.now() + 200
  }

  setCutaway(enabled: boolean) {
    this.forceRender = true
    this.cutaway = enabled
  }

  setLightingMode(mode: LightingMode) {
    this.forceRender = true
    this.lightingMode = mode
  }

  goToPreset(preset: CameraPreset) {
    this.forceRender = true
    const presets: Record<CameraPreset, { theta: number; elev: number; target: THREE.Vector3; distFactor: number }> = {
      hero: { theta: -0.66, elev: 0.33, target: new THREE.Vector3(0, 1.95, 0), distFactor: 1 },
      front: { theta: 0, elev: 0.16, target: new THREE.Vector3(0.3, 2.05, 0), distFactor: 0.96 },
      left: { theta: -Math.PI / 2, elev: 0.19, target: new THREE.Vector3(0, 2.0, 0), distFactor: 0.96 },
      inside: { theta: -0.52, elev: 1.02, target: new THREE.Vector3(0, 1.5, 0), distFactor: 0.95 },
    }
    const cfg = presets[preset]
    const dist = this.getBaseDistance() * cfg.distFactor
    const horiz = Math.cos(cfg.elev) * dist
    const endPos = new THREE.Vector3(
      cfg.target.x + Math.sin(cfg.theta) * horiz,
      cfg.target.y + Math.sin(cfg.elev) * dist,
      cfg.target.z + Math.cos(cfg.theta) * horiz,
    )
    this.userInteractedCamera = true
    if (this.reducedMotion) {
      this.camera.position.copy(endPos)
      this.controls.target.copy(cfg.target)
      this.controls.update()
      return
    }
    this.cameraTween = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget: cfg.target.clone(),
      elapsed: 0,
      duration: 1.25,
    }
  }

  rotateBy(deltaTheta: number, deltaElev = 0) {
    this.forceRender = true
    this.userInteractedCamera = true
    this.cameraTween = null
    const offset = this.camera.position.clone().sub(this.controls.target)
    const sph = new THREE.Spherical().setFromVector3(offset)
    sph.theta += deltaTheta
    sph.phi = clamp(sph.phi - deltaElev, 0.25, Math.PI / 2 - 0.07)
    offset.setFromSpherical(sph)
    this.camera.position.copy(this.controls.target).add(offset)
    this.controls.update()
  }

  captureImage() {
    if (!this.renderer) return
    this.renderFrame()
    this.renderer.domElement.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'ecowat-3d-booth.png'
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 2000)
    }, 'image/png')
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.rafId)
    this.resizeObserver?.disconnect()
    this.intersectionObserver?.disconnect()
    this.controls.dispose()
    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (mesh.geometry) mesh.geometry.dispose()
      const material = mesh.material as THREE.Material | THREE.Material[] | undefined
      if (Array.isArray(material)) material.forEach((m) => m.dispose())
      else if (material) material.dispose()
    })
    for (const item of this.assemblyItems) item.lineMat?.dispose()
    this.decalTextures.forEach((t) => t.dispose())
    this.envTexture?.dispose()
    this.pmrem?.dispose()
    this.reflector?.dispose()
    this.composer?.dispose()
    this.renderer?.dispose()
    if (this.renderer?.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement)
    }
    if (window.__seek) delete window.__seek
    window.__SCENE_READY__ = false
  }
}
