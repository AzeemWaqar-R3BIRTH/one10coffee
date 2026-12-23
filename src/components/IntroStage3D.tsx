import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Volume2, VolumeX, ArrowRight, SkipForward } from 'lucide-react';
import { AGENCY_CONFIG, CLIENT_CONFIG } from '../data/proposalData';
import { getTimelineProgress } from '../utils/growthMap';
import { RexMediaLogo } from './RexMediaLogo';

interface IntroStage3DProps {
  onEnterProposal: () => void;
}

function getResponsiveCameraConfig(aspect: number) {
  if (aspect < 0.72) {
    return { fov: 46, camZ: 7.6, camY: 2.85, lookY: 0.28 };
  }
  if (aspect < 1.1) {
    return { fov: 42, camZ: 6.2, camY: 2.55, lookY: 0.34 };
  }
  return { fov: 39, camZ: 5.55, camY: 2.38, lookY: 0.36 };
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#241812';
    ctx.fillRect(0, 0, 512, 512);

    // Rich walnut plank grain stripes
    for (let y = 0; y < 512; y += 6) {
      const tone = Math.sin(y * 0.08) * 8 + ((y % 128 === 0) ? -14 : 0);
      const r = Math.max(12, Math.min(60, 38 + tone));
      const g = Math.max(8, Math.min(44, 24 + tone * 0.65));
      const b = Math.max(6, Math.min(34, 18 + tone * 0.45));
      ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
      ctx.fillRect(0, y, 512, 6);
    }
    // Fine organic wood fibers
    for (let i = 0; i < 650; i++) {
      const x = Math.abs((Math.sin(i * 14.37) * 43758.5453) % 1) * 512;
      const y = Math.abs((Math.sin(i * 63.91) * 24634.6345) % 1) * 512;
      const len = 30 + (i % 60);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(18, 10, 6, 0.35)' : 'rgba(92, 60, 38, 0.16)';
      ctx.fillRect(x, y, len, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createSteakSearTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Deep Maillard caramelized brown crust base
    const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 320);
    grad.addColorStop(0, '#6B361A');
    grad.addColorStop(0.65, '#4A220F');
    grad.addColorStop(1, '#2D1308');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Rich caramelized char variation & peppercorn crust texture
    for (let i = 0; i < 1400; i++) {
      const x = Math.abs((Math.sin(i * 17.13) * 39182.21) % 1) * 512;
      const y = Math.abs((Math.sin(i * 49.77) * 19482.55) % 1) * 512;
      if (i % 9 === 0) {
        ctx.fillStyle = 'rgba(218, 165, 118, 0.24)'; // rendered fat crisp flecks
      } else if (i % 4 === 0) {
        ctx.fillStyle = 'rgba(18, 8, 4, 0.45)'; // cracked black pepper
      } else {
        ctx.fillStyle = 'rgba(84, 40, 18, 0.35)';
      }
      ctx.beginPath();
      ctx.arc(x, y, 1.4 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp crosshatch char grill stripes
    ctx.strokeStyle = 'rgba(20, 8, 4, 0.72)';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    for (let offset = -400; offset <= 800; offset += 84) {
      ctx.beginPath();
      ctx.moveTo(offset, -40);
      ctx.lineTo(offset + 340, 560);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(offset + 340, -40);
      ctx.lineTo(offset, 560);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createSteakSideTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#3B1A0D';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      const x = Math.abs((Math.sin(i * 19.7) * 39182.21) % 1) * 256;
      const y = Math.abs((Math.sin(i * 43.3) * 19482.55) % 1) * 256;
      ctx.fillStyle = i % 5 === 0 ? 'rgba(186, 130, 82, 0.22)' : 'rgba(22, 9, 4, 0.38)';
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createSteamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(255, 245, 230, 0.42)');
    grad.addColorStop(0.45, 'rgba(255, 240, 220, 0.16)');
    grad.addColorStop(1, 'rgba(255, 240, 220, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSteakInteriorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Seared dark brown edge framing rich juicy medium-rare center
    ctx.fillStyle = '#3B1A0D';
    ctx.fillRect(0, 0, 512, 256);

    const centerGrad = ctx.createRadialGradient(256, 128, 20, 256, 128, 235);
    centerGrad.addColorStop(0, '#B92B38');   // juicy ruby center
    centerGrad.addColorStop(0.55, '#CF4A53'); // rosy medium-rare band
    centerGrad.addColorStop(0.84, '#9E5349'); // seared warm transitional ring
    centerGrad.addColorStop(1, '#3D1C0F');    // dark crust perimeter
    ctx.fillStyle = centerGrad;
    ctx.fillRect(14, 14, 484, 228);

    // Delicate marbled intramuscular fat & juicy muscle grain highlights
    for (let i = 0; i < 420; i++) {
      const x = 32 + Math.abs((Math.sin(i * 23.1) * 41234.5) % 1) * 448;
      const y = 24 + Math.abs((Math.sin(i * 51.7) * 18372.3) % 1) * 208;
      ctx.fillStyle = i % 5 === 0 ? 'rgba(255, 228, 215, 0.28)' : 'rgba(130, 18, 28, 0.26)';
      ctx.beginPath();
      ctx.ellipse(x, y, 5 + (i % 8), 1.8, (i % 6) * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoundedBoardShape(width: number, depth: number, radius: number): THREE.Shape {
  const hw = width / 2;
  const hd = depth / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + radius, -hd);
  s.lineTo(hw - radius, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + radius);
  s.lineTo(hw, hd - radius);
  s.quadraticCurveTo(hw, hd, hw - radius, hd);
  s.lineTo(-hw + radius, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - radius);
  s.lineTo(-hw, -hd + radius);
  s.quadraticCurveTo(-hw, -hd, -hw + radius, -hd);
  return s;
}

// Authentic asymmetric tapered Ribeye / Sirloin steak silhouette split cleanly at x = 0
function createSteakHalfShape(side: 'left' | 'right'): THREE.Shape {
  const s = new THREE.Shape();
  if (side === 'left') {
    s.moveTo(0, -0.42);
    // Natural front waist curve tapering out to classic narrow steak tail on lower-left
    s.bezierCurveTo(-0.34, -0.36, -0.78, -0.54, -1.16, -0.38);
    s.bezierCurveTo(-1.38, -0.28, -1.42, -0.02, -1.24, 0.22);
    s.bezierCurveTo(-1.04, 0.48, -0.62, 0.62, 0, 0.58);
    s.lineTo(0, -0.42);
  } else {
    s.moveTo(0, 0.58);
    // Broad plump ribeye cap lobe on upper-right tapering nicely around front loin corner
    s.bezierCurveTo(0.42, 0.66, 0.88, 0.72, 1.16, 0.42);
    s.bezierCurveTo(1.36, 0.2, 1.32, -0.22, 1.04, -0.44);
    s.bezierCurveTo(0.76, -0.64, 0.34, -0.5, 0, -0.42);
    s.lineTo(0, 0.58);
  }
  s.closePath();
  return s;
}

export function IntroStage3D({ onEnterProposal }: IntroStage3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const triggerCutRef = useRef<() => void>(() => {});
  const onEnterRef = useRef(onEnterProposal);
  onEnterRef.current = onEnterProposal;

  const [soundOn, setSoundOn] = useState(false);
  const soundOnRef = useRef(false);
  soundOnRef.current = soundOn;

  const [stagePhase, setStagePhase] = useState<'idle' | 'cut' | 'open'>('idle');
  const [diveFadeOpacity, setDiveFadeOpacity] = useState(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const playTone = (mode: 'toggle' | 'cut') => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;

      if (mode === 'toggle') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(587, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
        return;
      }

      // Warm steakhouse knife slice + subtle sizzle swell + arrival chord
      const lowOsc = ctx.createOscillator();
      const lowGain = ctx.createGain();
      lowOsc.type = 'sine';
      lowOsc.frequency.setValueAtTime(175, now);
      lowOsc.frequency.exponentialRampToValueAtTime(110, now + 0.6);
      lowGain.gain.setValueAtTime(0.01, now);
      lowGain.gain.linearRampToValueAtTime(0.12, now + 0.12);
      lowGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
      lowOsc.connect(lowGain);
      lowGain.connect(ctx.destination);
      lowOsc.start(now);
      lowOsc.stop(now + 0.72);

      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(523.25, now + 0.35);
      chime.frequency.exponentialRampToValueAtTime(783.99, now + 1.05);
      chimeGain.gain.setValueAtTime(0.001, now + 0.35);
      chimeGain.gain.linearRampToValueAtTime(0.08, now + 0.52);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chime.start(now + 0.35);
      chime.stop(now + 1.3);
    } catch {
      // Ignore blocked audio context
    }
  };

  const playCutAudio = () => {
    if (!soundOnRef.current) return;
    playTone('cut');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onEnterRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x110b08);
    scene.fog = new THREE.FogExp2(0x110b08, 0.048);

    let camCfg = getResponsiveCameraConfig(width / Math.max(1, height));
    const camera = new THREE.PerspectiveCamera(camCfg.fov, width / Math.max(1, height), 0.1, 80);
    camera.position.set(0, camCfg.camY, camCfg.camZ);
    camera.lookAt(0, camCfg.lookY, 0);

    // Rich Warm Steakhouse Studio Lighting (3-point + warm bistro sconce ambiance)
    const hemi = new THREE.HemisphereLight(0xffedd5, 0x1c1410, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.35);
    keyLight.position.set(4.5, 6.8, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf97316, 1.55);
    rimLight.position.set(-4.6, 3.6, -3.2);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xf59e0b, 1.4, 9.5, 1.4);
    warmFill.position.set(0, 2.1, 1.9);
    scene.add(warmFill);

    const backAmbientLeft = new THREE.PointLight(0xea580c, 3.4, 12, 1.5);
    backAmbientLeft.position.set(-3.4, 2.9, -4.1);
    scene.add(backAmbientLeft);

    const backAmbientRight = new THREE.PointLight(0xf59e0b, 3.2, 12, 1.5);
    backAmbientRight.position.set(3.4, 2.9, -4.1);
    scene.add(backAmbientRight);

    const woodTex = createWoodTexture();
    const searTex = createSteakSearTexture();
    const sideCrustTex = createSteakSideTexture();
    const steamTex = createSteamTexture();
    const interiorTex = createSteakInteriorTexture();
    const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    woodTex.anisotropy = maxAniso;
    searTex.anisotropy = maxAniso;
    sideCrustTex.anisotropy = maxAniso;
    interiorTex.anisotropy = maxAniso;

    // Calibrated PBR Materials (>= 0.25 roughness delta between adjacent parts)
    const matTableWood = new THREE.MeshStandardMaterial({
      map: woodTex,
      color: 0x3a261a,
      roughness: 0.62,
      metalness: 0.06,
    });
    const matBoardSlate = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.78, metalness: 0.08 });
    const matWallPlaster = new THREE.MeshStandardMaterial({ color: 0x1e1511, roughness: 0.9, metalness: 0.0 });
    const matTimberSlat = new THREE.MeshStandardMaterial({ color: 0x2e1d14, roughness: 0.68, metalness: 0.04 });
    const matOrangeAccent = new THREE.MeshStandardMaterial({
      color: 0xea580c,
      roughness: 0.22,
      metalness: 0.25,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.22,
    });
    const matPendantGlow = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf97316,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const matSteakTop = new THREE.MeshStandardMaterial({
      map: searTex,
      color: 0xffffff,
      roughness: 0.56,
      metalness: 0.04,
    });
    const matSteakSide = new THREE.MeshStandardMaterial({
      map: sideCrustTex,
      color: 0xffffff,
      roughness: 0.74,
      metalness: 0.02,
    });
    const matFatCap = new THREE.MeshStandardMaterial({
      color: 0xdfb982,
      roughness: 0.42,
      metalness: 0.04,
    });
    const matSteakInterior = new THREE.MeshStandardMaterial({
      map: interiorTex,
      color: 0xffffff,
      roughness: 0.24,
      metalness: 0.04,
    });
    const matButter = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.34, metalness: 0.0 });
    const matHerb = new THREE.MeshStandardMaterial({ color: 0x4d6b3c, roughness: 0.72, metalness: 0.0 });
    const matTomato = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.22, metalness: 0.05 });
    const matBrass = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.8 });
    const matJus = new THREE.MeshStandardMaterial({ color: 0x3b1308, roughness: 0.12, metalness: 0.12 });
    const matSteel = new THREE.MeshStandardMaterial({ color: 0xe4e4e7, roughness: 0.2, metalness: 0.86 });
    const matHandle = new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.68, metalness: 0.08 });
    const matSalt = new THREE.MeshStandardMaterial({ color: 0xfafaf9, roughness: 0.4, metalness: 0.05 });
    const matSteam = new THREE.MeshBasicMaterial({
      map: steamTex,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const geometries: THREE.BufferGeometry[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometries.push(geo);
      return geo;
    };

    // 1. Expansive Edge-to-Edge Dining Table & Warm Architectural Bistro Backdrop (Zero Empty Space)
    const tableMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(30, 0.4, 24)), matTableWood);
    tableMesh.position.set(0, -0.2, 0);
    tableMesh.receiveShadow = true;
    scene.add(tableMesh);

    const backWall = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(32, 16)), matWallPlaster);
    backWall.position.set(0, 4.2, -6.2);
    scene.add(backWall);

    // Architectural Vertical Timber Slats across rear dining wall
    const slatGeo = trackGeo(new THREE.BoxGeometry(0.24, 9.5, 0.18));
    for (let i = -9; i <= 9; i++) {
      const slat = new THREE.Mesh(slatGeo, matTimberSlat);
      slat.position.set(i * 0.72, 3.8, -5.85);
      scene.add(slat);
    }

    // Warm glowing bistro pendant lamps visible in upper left & right dining depth
    const cordGeo = trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 3.2, 8));
    const shadeGeo = trackGeo(new THREE.ConeGeometry(0.36, 0.3, 24, 1, true));
    const bulbGeo = trackGeo(new THREE.SphereGeometry(0.15, 16, 16));
    const lampPositions = [
      { x: -2.45, y: 2.08, z: -3.6 },
      { x: 2.45, y: 2.08, z: -3.6 },
    ];
    lampPositions.forEach((lp) => {
      const cord = new THREE.Mesh(cordGeo, matHandle);
      cord.position.set(lp.x, lp.y + 1.65, lp.z);
      scene.add(cord);

      const shade = new THREE.Mesh(shadeGeo, matHandle);
      shade.position.set(lp.x, lp.y + 0.06, lp.z);
      scene.add(shade);

      const bulb = new THREE.Mesh(bulbGeo, matPendantGlow);
      bulb.position.set(lp.x, lp.y - 0.06, lp.z);
      scene.add(bulb);
    });

    // 2. Hero Carving Stage Group
    const steakStageGroup = new THREE.Group();
    scene.add(steakStageGroup);

    // Thick Sculpted Dark Walnut & Cast-Iron Carving Board
    const boardHeight = 0.22;
    const boardShape = createRoundedBoardShape(3.95, 2.35, 0.22);
    const boardGeo = trackGeo(
      new THREE.ExtrudeGeometry(boardShape, {
        depth: boardHeight,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 3,
      }),
    );
    const boardMesh = new THREE.Mesh(boardGeo, matTableWood);
    boardMesh.rotation.x = -Math.PI / 2;
    boardMesh.position.y = 0.02;
    boardMesh.castShadow = true;
    boardMesh.receiveShadow = true;
    steakStageGroup.add(boardMesh);

    // Dark Cast-Iron Sizzle Insert Plate inside the carving board
    const sizzleShape = createRoundedBoardShape(3.38, 1.88, 0.14);
    const sizzlePlateGeo = trackGeo(
      new THREE.ExtrudeGeometry(sizzleShape, {
        depth: 0.05,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 2,
      }),
    );
    const sizzlePlate = new THREE.Mesh(sizzlePlateGeo, matBoardSlate);
    sizzlePlate.rotation.x = -Math.PI / 2;
    sizzlePlate.position.y = 0.24;
    sizzlePlate.receiveShadow = true;
    steakStageGroup.add(sizzlePlate);

    const steakBaseY = 0.295;
    const steakThickness = 0.24;

    // 3. Two Matching Steak Halves (Left <= 0, Right >= 0) with Juicy Medium-Rare Interior Cross-Sections
    const leftSteakGroup = new THREE.Group();
    const rightSteakGroup = new THREE.Group();
    steakStageGroup.add(leftSteakGroup);
    steakStageGroup.add(rightSteakGroup);

    const buildSteakHalf = (side: 'left' | 'right', targetGroup: THREE.Group) => {
      const shape = createSteakHalfShape(side);
      const geo = trackGeo(
        new THREE.ExtrudeGeometry(shape, {
          depth: steakThickness,
          bevelEnabled: true,
          bevelThickness: 0.068,
          bevelSize: 0.056,
          bevelSegments: 6,
          curveSegments: 48,
        }),
      );
      // Group 0 = top/bottom sear with grill marks, Group 1 = pebbled vertical Maillard bark crust
      const crustMesh = new THREE.Mesh(geo, [matSteakTop, matSteakSide]);
      crustMesh.rotation.x = -Math.PI / 2;
      crustMesh.position.y = steakBaseY + 0.065;
      crustMesh.castShadow = true;
      crustMesh.receiveShadow = true;
      targetGroup.add(crustMesh);

      // Juicy medium-rare cross-section face right on x = 0 seam
      const innerFaceGeo = trackGeo(new THREE.BoxGeometry(0.018, steakThickness + 0.095, 1.02));
      const innerFace = new THREE.Mesh(innerFaceGeo, matSteakInterior);
      innerFace.position.set(side === 'left' ? -0.008 : 0.008, steakBaseY + steakThickness * 0.5 + 0.065, -0.08);
      targetGroup.add(innerFace);
    };

    buildSteakHalf('left', leftSteakGroup);
    buildSteakHalf('right', rightSteakGroup);

    // Sculpted Golden Seared Ribeye Fat Cap Collar hugging the upper-right lobe rim
    const fatCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.28, steakBaseY + 0.22, -0.62),
      new THREE.Vector3(0.76, steakBaseY + 0.22, -0.62),
      new THREE.Vector3(1.16, steakBaseY + 0.21, -0.38),
      new THREE.Vector3(1.26, steakBaseY + 0.2, 0.04),
    ]);
    const fatCapGeo = trackGeo(new THREE.TubeGeometry(fatCurve, 22, 0.075, 12, false));
    const fatCapMesh = new THREE.Mesh(fatCapGeo, matFatCap);
    fatCapMesh.scale.set(1.0, 0.72, 1.0);
    fatCapMesh.castShadow = true;
    rightSteakGroup.add(fatCapMesh);

    // Golden Melting Herb Butter Pat (beveled cushion sphere) & Rosemary Sprig perched atop Left Half
    const steakTopSurfaceY = steakBaseY + steakThickness + 0.133;
    const butterPat = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.21, 24, 16)), matButter);
    butterPat.scale.set(1.0, 0.28, 1.0);
    butterPat.position.set(-0.56, steakTopSurfaceY + 0.018, 0.04);
    butterPat.rotation.z = 0.03;
    butterPat.castShadow = true;
    leftSteakGroup.add(butterPat);

    const meltedButterPool = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.36, 0.012, 24)), matButter);
    meltedButterPool.position.set(-0.56, steakTopSurfaceY + 0.002, 0.04);
    leftSteakGroup.add(meltedButterPool);

    const sprigGroup = new THREE.Group();
    const stem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.012, 0.016, 0.56, 8)), matHerb);
    stem.rotation.z = Math.PI / 2;
    stem.rotation.y = 0.3;
    sprigGroup.add(stem);
    const needleGeo = trackGeo(new THREE.ConeGeometry(0.016, 0.085, 6));
    for (let i = -3; i <= 3; i++) {
      const nL = new THREE.Mesh(needleGeo, matHerb);
      nL.position.set(i * 0.07, 0.01, 0.03);
      nL.rotation.set(0.6, 0.2, 0.4);
      sprigGroup.add(nL);

      const nR = new THREE.Mesh(needleGeo, matHerb);
      nR.position.set(i * 0.07, 0.01, -0.03);
      nR.rotation.set(-0.6, -0.2, 0.4);
      sprigGroup.add(nR);
    }
    sprigGroup.position.set(-0.58, steakTopSurfaceY + 0.065, -0.15);
    leftSteakGroup.add(sprigGroup);

    // 4. Tabletop Culinary Garnishes (Brass Jus Ramekin, Roasted Tomatoes, Carving Fork, Organic Sea Salt)
    const ramekinPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.28, 0.0),
      new THREE.Vector2(0.34, 0.22),
      new THREE.Vector2(0.3, 0.22),
      new THREE.Vector2(0.25, 0.04),
      new THREE.Vector2(0.0, 0.04),
    ];
    const ramekinMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(ramekinPoints, 28)), matBrass);
    ramekinMesh.position.set(1.42, 0.28, -0.62);
    ramekinMesh.castShadow = true;
    steakStageGroup.add(ramekinMesh);

    const jusFill = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.29, 0.25, 0.05, 24)), matJus);
    jusFill.position.set(1.42, 0.43, -0.62);
    steakStageGroup.add(jusFill);

    // Three Roasted Cherry Tomatoes on the Upper-Left Board Corner
    const tomatoGeo = trackGeo(new THREE.SphereGeometry(0.14, 18, 16));
    const tomatoOffsets = [
      [-1.38, 0.4, -0.58],
      [-1.16, 0.39, -0.7],
      [-1.46, 0.39, -0.34],
    ];
    tomatoOffsets.forEach(([tx, ty, tz]) => {
      const t = new THREE.Mesh(tomatoGeo, matTomato);
      t.scale.y = 0.86;
      t.position.set(tx, ty, tz);
      t.castShadow = true;
      steakStageGroup.add(t);
    });

    // Organic Sea Salt Crystal Scatter on Right Corner of Board
    const saltGeo = trackGeo(new THREE.OctahedronGeometry(0.02, 0));
    for (let i = 0; i < 11; i++) {
      const salt = new THREE.Mesh(saltGeo, matSalt);
      const sx = 1.18 + Math.sin(i * 2.4) * 0.22;
      const sz = 0.5 + Math.cos(i * 1.9) * 0.18;
      const sScale = 0.65 + (i % 3) * 0.28;
      salt.scale.setScalar(sScale);
      salt.position.set(sx, 0.302, sz);
      salt.rotation.set(i * 0.7, i * 1.1, 0.3);
      steakStageGroup.add(salt);
    }

    // Sleek Two-Prong Carving Fork resting cleanly to the left of the steak
    const forkGroup = new THREE.Group();
    const forkHandle = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.04, 0.05, 0.72, 14)), matHandle);
    forkHandle.rotation.x = Math.PI / 2;
    forkHandle.position.set(0, 0.04, 0.78);
    forkGroup.add(forkHandle);

    const forkFerrule = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 14)), matOrangeAccent);
    forkFerrule.rotation.x = Math.PI / 2;
    forkFerrule.position.set(0, 0.04, 0.4);
    forkGroup.add(forkFerrule);

    const forkNeck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.018, 0.024, 0.46, 12)), matSteel);
    forkNeck.rotation.x = Math.PI / 2;
    forkNeck.position.set(0, 0.04, 0.14);
    forkGroup.add(forkNeck);

    const prongGeo = trackGeo(new THREE.CylinderGeometry(0.008, 0.012, 0.34, 8));
    [-0.045, 0.045].forEach((px) => {
      const prong = new THREE.Mesh(prongGeo, matSteel);
      prong.rotation.x = Math.PI / 2;
      prong.position.set(px, 0.04, -0.22);
      forkGroup.add(prong);
    });
    forkGroup.position.set(-1.42, 0.295, 0.35);
    forkGroup.rotation.y = 0.28;
    steakStageGroup.add(forkGroup);

    // 5. Sleek Steak Knife poised along the center cut line (x = 0)
    const knifeGroup = new THREE.Group();
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0.015);
    bladeShape.lineTo(1.56, 0.0);
    bladeShape.lineTo(1.6, 0.22);
    bladeShape.lineTo(0.24, 0.13);
    bladeShape.closePath();

    const bladeGeo = trackGeo(
      new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.018,
        bevelEnabled: true,
        bevelThickness: 0.004,
        bevelSize: 0.004,
        bevelSegments: 2,
      }),
    );
    bladeGeo.translate(0, 0, -0.009);
    const bladeMesh = new THREE.Mesh(bladeGeo, matSteel);
    bladeMesh.rotation.y = -Math.PI / 2;
    bladeMesh.castShadow = true;
    knifeGroup.add(bladeMesh);

    const handleAccent = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.052, 0.052, 0.1, 16)), matOrangeAccent);
    handleAccent.rotation.x = Math.PI / 2;
    handleAccent.position.set(0, 0.12, 1.64);
    knifeGroup.add(handleAccent);

    const handleMesh = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.048, 0.06, 0.88, 16)), matHandle);
    handleMesh.rotation.x = Math.PI / 2;
    handleMesh.position.set(0, 0.12, 2.11);
    handleMesh.castShadow = true;
    knifeGroup.add(handleMesh);

    const knifeIdlePos = new THREE.Vector3(0, 1.38, -0.45);
    knifeGroup.position.copy(knifeIdlePos);
    knifeGroup.rotation.set(0.24, 0.08, 0);
    steakStageGroup.add(knifeGroup);

    // 6. Soft Feathered Hot-Steak Steam Wisps & Sizzle Sparks
    const steamGeo = trackGeo(new THREE.PlaneGeometry(0.75, 0.75));
    const steams: { mesh: THREE.Mesh; speed: number; phase: number; baseX: number; baseZ: number }[] = [];
    for (let i = 0; i < 10; i++) {
      const sm = new THREE.Mesh(steamGeo, matSteam);
      const bx = Math.sin(i * 1.7) * 0.78;
      const bz = Math.cos(i * 2.1) * 0.35;
      sm.position.set(bx, 0.9 + (i % 5) * 0.42, bz);
      steakStageGroup.add(sm);
      steams.push({ mesh: sm, speed: 0.25 + (i % 4) * 0.07, phase: i * 0.9, baseX: bx, baseZ: bz });
    }

    const sizzleSparkGeo = trackGeo(new THREE.DodecahedronGeometry(0.022, 0));
    const sizzles: { mesh: THREE.Mesh; vx: number; vy: number; vz: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const sp = new THREE.Mesh(sizzleSparkGeo, matButter);
      sp.visible = false;
      sp.position.set(0, steakBaseY + 0.15, 0);
      steakStageGroup.add(sp);
      sizzles.push({
        mesh: sp,
        vx: Math.sin(i * 2.1) * 0.85,
        vy: 0.45 + Math.abs(Math.cos(i * 1.8)) * 0.85,
        vz: Math.cos(i * 1.6) * 0.65,
      });
    }

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const hoverTarget = { x: 0, y: 0 };

    let phase: 'idle' | 'cut' | 'open' | 'done' = 'idle';
    let phaseStartTime = performance.now();
    let frameId = 0;
    let lastTime = performance.now();
    const cutStartCam = new THREE.Vector3(0, camCfg.camY, camCfg.camZ);
    const openStartCam = new THREE.Vector3(0, camCfg.camY, camCfg.camZ);

    const startCutAndOpen = () => {
      if (phase !== 'idle') return;
      phase = 'cut';
      phaseStartTime = performance.now();
      cutStartCam.copy(camera.position);
      setStagePhase('cut');
      playCutAudio();
    };
    triggerCutRef.current = startCutAndOpen;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      hoverTarget.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      hoverTarget.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    };

    const onCanvasClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(steakStageGroup, true);
      if (hits.length > 0 || phase === 'idle') {
        startCutAndOpen();
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('click', onCanvasClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const nextAspect = w / Math.max(1, h);
      camCfg = getResponsiveCameraConfig(nextAspect);
      camera.aspect = nextAspect;
      camera.fov = camCfg.fov;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 4);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, phase === 'idle' ? 40 : 14);
        }
      };
      frameId = window.setTimeout(poll, 4);
    }

    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const t = now * 0.001;

      // Gentle steam motion across all active intro stages
      steams.forEach((s, idx) => {
        const cycle = (t * s.speed + s.phase) % 2.4;
        const progress = cycle / 2.4;
        s.mesh.position.set(
          s.baseX + Math.sin(t * 1.4 + idx) * 0.14,
          0.78 + progress * 1.95,
          s.baseZ + Math.cos(t * 1.1 + idx) * 0.08,
        );
        const scale = 0.8 + progress * 1.4;
        s.mesh.scale.set(scale, scale * 0.7, scale);
      });

      if (phase === 'idle') {
        const targetYaw = Math.sin(t * 0.35) * 0.12 + hoverTarget.x * 0.16;
        steakStageGroup.rotation.y = THREE.MathUtils.damp(steakStageGroup.rotation.y, targetYaw, 3.5, dt);

        knifeGroup.position.y = knifeIdlePos.y + Math.sin(t * 2.0) * 0.04;

        camera.position.x = THREE.MathUtils.damp(camera.position.x, hoverTarget.x * 0.28, 3.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, camCfg.camY + hoverTarget.y * 0.14, 3.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, camCfg.camZ, 3.5, dt);
        camera.lookAt(0, camCfg.lookY, 0);
      } else if (phase === 'cut') {
        const phaseElapsed = (now - phaseStartTime) / 1000;
        const p = getTimelineProgress(phaseElapsed, 0.72);
        const eased = easeInOutCubic(p);

        steakStageGroup.rotation.y = THREE.MathUtils.damp(steakStageGroup.rotation.y, 0, 8, dt);

        // Knife cuts straight down through center seam to stop cleanly on sizzle plate surface (y = steakBaseY + 0.03)
        const cutDownP = Math.min(1, p / 0.8);
        const cutEased = easeInOutCubic(cutDownP);
        knifeGroup.position.set(
          0,
          THREE.MathUtils.lerp(knifeIdlePos.y, steakBaseY + 0.03, cutEased),
          THREE.MathUtils.lerp(knifeIdlePos.z, -0.58, cutEased),
        );
        knifeGroup.rotation.set(THREE.MathUtils.lerp(0.24, 0.02, cutEased), THREE.MathUtils.lerp(0.08, 0.0, cutEased), 0);

        if (p > 0.5) {
          const sp = (p - 0.5) / 0.5;
          sizzles.forEach((c) => {
            c.mesh.visible = true;
            c.mesh.position.set(
              c.vx * sp * 0.55,
              steakBaseY + 0.14 + c.vy * sp * (1 - sp * 0.65),
              0.2 + c.vz * sp * 0.45,
            );
          });
        }

        const endCutY = Math.max(1.85, camCfg.camY * 0.8);
        const endCutZ = Math.max(3.6, camCfg.camZ * 0.66);
        camera.position.set(
          THREE.MathUtils.lerp(cutStartCam.x, 0, eased),
          THREE.MathUtils.lerp(cutStartCam.y, endCutY, eased),
          THREE.MathUtils.lerp(cutStartCam.z, endCutZ, eased),
        );
        camera.lookAt(0, THREE.MathUtils.lerp(camCfg.lookY, 0.52, eased), 0);

        if (p >= 1) {
          phase = 'open';
          phaseStartTime = now;
          openStartCam.copy(camera.position);
          setStagePhase('open');
        }
      } else if (phase === 'open') {
        const phaseElapsed = (now - phaseStartTime) / 1000;
        const p = getTimelineProgress(phaseElapsed, 1.55);
        const eased = easeInOutCubic(p);

        // Knife lifts gracefully away out of view
        const knifeLiftP = easeInOutCubic(Math.min(1, p * 2.1));
        knifeGroup.position.set(
          THREE.MathUtils.lerp(0, 2.2, knifeLiftP),
          THREE.MathUtils.lerp(steakBaseY + 0.03, 2.6, knifeLiftP),
          THREE.MathUtils.lerp(-0.58, 0.35, knifeLiftP),
        );
        knifeGroup.rotation.set(THREE.MathUtils.lerp(0.02, -0.3, knifeLiftP), 0.35 * knifeLiftP, 0);

        // Both steak halves part smoothly outward & pivot open to reveal the juicy medium-rare cut faces clearly
        const splitP = easeInOutCubic(Math.min(1, p * 1.7));
        leftSteakGroup.position.set(THREE.MathUtils.lerp(0, -0.68, splitP), 0, THREE.MathUtils.lerp(0, 0.16, splitP));
        leftSteakGroup.rotation.y = THREE.MathUtils.lerp(0, 0.38, splitP);

        rightSteakGroup.position.set(THREE.MathUtils.lerp(0, 0.68, splitP), 0, THREE.MathUtils.lerp(0, 0.16, splitP));
        rightSteakGroup.rotation.y = THREE.MathUtils.lerp(0, -0.38, splitP);

        // Warm ember glow inside the parted cut
        warmFill.position.set(0, 1.15, 0.95);
        warmFill.intensity = 1.5 + eased * 2.2;

        // Smooth camera glide straight into the parted medium-rare steak heart (staying clear of mesh clipping)
        const diveP = easeInOutCubic(Math.max(0, Math.min(1, (p - 0.42) / 0.58)));
        camera.position.set(
          THREE.MathUtils.lerp(openStartCam.x, 0, diveP),
          THREE.MathUtils.lerp(openStartCam.y, 0.88, diveP),
          THREE.MathUtils.lerp(openStartCam.z, 1.25, diveP),
        );
        camera.fov = THREE.MathUtils.lerp(camCfg.fov, 56, diveP);
        camera.updateProjectionMatrix();
        camera.lookAt(0, 0.52, -0.2);

        const fade = p > 0.74 ? Math.min(1, (p - 0.74) / 0.24) : 0;
        setDiveFadeOpacity(fade);

        if (p >= 1 || eased >= 1) {
          phase = 'done';
          onEnterRef.current();
          return;
        }
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onCanvasClick);
      geometries.forEach((g) => g.dispose());
      woodTex.dispose();
      searTex.dispose();
      sideCrustTex.dispose();
      steamTex.dispose();
      interiorTex.dispose();
      matTableWood.dispose();
      matBoardSlate.dispose();
      matWallPlaster.dispose();
      matTimberSlat.dispose();
      matOrangeAccent.dispose();
      matPendantGlow.dispose();
      matSteakTop.dispose();
      matSteakSide.dispose();
      matFatCap.dispose();
      matSteakInterior.dispose();
      matButter.dispose();
      matHerb.dispose();
      matTomato.dispose();
      matBrass.dispose();
      matJus.dispose();
      matSteel.dispose();
      matHandle.dispose();
      matSalt.dispose();
      matSteam.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      data-testid="intro-stage-3d"
      className="relative h-dvh min-h-[580px] w-full overflow-hidden bg-[#110B08] text-white"
    >
      {/* Dedicated isolated WebGL canvas container */}
      <div
        ref={mountRef}
        data-testid="intro-canvas-mount"
        className="absolute inset-0 h-full w-full cursor-pointer"
      />

      {/* Fallback surface if WebGL is disabled */}
      {webglUnavailable && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#110B08] px-4">
          <div className="border-2 border-[#EA580C] bg-[#141418] p-8 sm:p-10 text-center brutal-shadow-orange">
            <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              {CLIENT_CONFIG.brandName}
            </p>
            <p className="mt-2 font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#F97316]">
              {CLIENT_CONFIG.cityFocus} · Signature Grill & Cafe
            </p>
          </div>
        </div>
      )}

      {/* Top Overlay Header inside Intro */}
      <div className="pointer-events-none relative z-10 flex items-center justify-between gap-2 px-3.5 py-3.5 sm:px-8 sm:py-5">
        <div className="pointer-events-auto border-2 border-zinc-700 bg-[#141418] px-3 py-1.5 sm:px-3.5 sm:py-2">
          <RexMediaLogo variant="light" compact />
        </div>
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() =>
              setSoundOn((prev) => {
                const next = !prev;
                if (next) playTone('toggle');
                return next;
              })
            }
            aria-label={soundOn ? 'Mute grill audio' : 'Enable grill audio'}
            className="inline-flex min-h-[44px] items-center gap-1.5 sm:gap-2 border-2 border-zinc-700 bg-[#141418] px-2.5 sm:px-3.5 py-2 font-mono-tabular text-[11px] sm:text-xs uppercase tracking-wider text-zinc-200 transition-colors hover:border-[#EA580C] hover:text-white whitespace-nowrap shrink-0"
          >
            {soundOn ? <Volume2 className="h-4 w-4 text-[#F97316]" /> : <VolumeX className="h-4 w-4 text-zinc-400" />}
            <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Sound Off'}</span>
            <span className="sm:hidden">{soundOn ? 'On' : 'Audio'}</span>
          </button>
          <button
            type="button"
            onClick={onEnterProposal}
            className="inline-flex min-h-[44px] items-center gap-1.5 sm:gap-2 border-2 border-zinc-600 bg-[#141418] px-3 sm:px-4 py-2 font-mono-tabular text-[11px] sm:text-xs uppercase tracking-wider text-white transition-colors hover:border-white whitespace-nowrap shrink-0"
          >
            <span>Skip Intro</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Dock CTA */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-6 z-10 flex flex-col items-center px-3.5 sm:px-5 text-center transition-opacity duration-300 ${
          stagePhase !== 'idle' ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="pointer-events-auto w-full max-w-2xl border-2 border-[#EA580C] bg-[#141418]/95 px-4 py-4 sm:px-8 sm:py-5 brutal-shadow-orange flex flex-col items-center gap-2">
          <p className="font-mono-tabular text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#F97316]">
            {AGENCY_CONFIG.name} · {CLIENT_CONFIG.cityFocus}
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold uppercase leading-[0.95] text-white balance-headline">
            {CLIENT_CONFIG.brandName} · Crafted Fresh for Karachi
          </h1>
          <p className="max-w-lg text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Tap the steak or cut into it to open {CLIENT_CONFIG.brandName} 8 chapter launch and commercial growth blueprint.
          </p>
          <div className="mt-1 flex w-full sm:w-auto items-center justify-center">
            <button
              type="button"
              onClick={() => triggerCutRef.current()}
              disabled={stagePhase !== 'idle'}
              className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border-2 border-white bg-[#EA580C] px-6 py-2 font-display text-base sm:text-lg font-bold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 whitespace-nowrap shrink-0"
            >
              <span>
                {stagePhase === 'cut'
                  ? 'Cutting Steak...'
                  : stagePhase === 'open'
                    ? 'Opening Proposal...'
                    : 'Cut & Enter'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Smooth warm dissolve as camera glides into the parted steak cut */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-white transition-opacity duration-150"
        style={{ opacity: diveFadeOpacity }}
      />
    </section>
  );
}
