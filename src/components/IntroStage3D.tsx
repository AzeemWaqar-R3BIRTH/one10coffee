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
    return { fov: 50, camZ: 10.2, camY: 3.1, lookY: -0.2 };
  }
  if (aspect < 1.1) {
    return { fov: 44, camZ: 8.4, camY: 2.85, lookY: 0.05 };
  }
  return { fov: 42, camZ: 7.4, camY: 2.75, lookY: 0.28 };
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function createLatteArtTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Rich deep espresso & golden hazelnut crema gradient
    const baseGrad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
    baseGrad.addColorStop(0, '#C27438');
    baseGrad.addColorStop(0.56, '#8B451B');
    baseGrad.addColorStop(0.88, '#471E09');
    baseGrad.addColorStop(1, '#240E04');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle concentric crema swirl rings
    ctx.strokeStyle = 'rgba(255, 240, 220, 0.16)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(128, 128, 92, 0.3, Math.PI * 1.7);
    ctx.stroke();

    // Tulip / rosetta steamed milk petals
    ctx.fillStyle = '#FFF7ED';
    const drawHeartLeaf = (cx: number, cy: number, rx: number, ry: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      ctx.moveTo(0, ry * 0.85);
      ctx.bezierCurveTo(-rx * 1.15, ry * 0.1, -rx * 0.95, -ry * 0.9, 0, -ry * 0.35);
      ctx.bezierCurveTo(rx * 0.95, -ry * 0.9, rx * 1.15, ry * 0.1, 0, ry * 0.85);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    drawHeartLeaf(128, 164, 52, 34);
    drawHeartLeaf(128, 128, 42, 28);
    drawHeartLeaf(128, 96, 30, 22);
    drawHeartLeaf(128, 70, 18, 16);

    ctx.strokeStyle = '#FFF7ED';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(128, 56);
    ctx.lineTo(128, 198);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function IntroStage3D({ onEnterProposal }: IntroStage3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const triggerBrewRef = useRef<() => void>(() => {});
  const onEnterRef = useRef(onEnterProposal);
  onEnterRef.current = onEnterProposal;

  const [soundOn, setSoundOn] = useState(false);
  const soundOnRef = useRef(false);
  soundOnRef.current = soundOn;

  const [stagePhase, setStagePhase] = useState<'idle' | 'brew' | 'dive'>('idle');
  const [diveFadeOpacity, setDiveFadeOpacity] = useState(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const playTone = (mode: 'toggle' | 'brew') => {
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
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
        return;
      }

      // Warm espresso extraction hum & gentle crema shimmer
      const lowOsc = ctx.createOscillator();
      const lowGain = ctx.createGain();
      lowOsc.type = 'sine';
      lowOsc.frequency.setValueAtTime(110, now);
      lowOsc.frequency.exponentialRampToValueAtTime(165, now + 0.9);
      lowGain.gain.setValueAtTime(0.01, now);
      lowGain.gain.linearRampToValueAtTime(0.14, now + 0.25);
      lowGain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
      lowOsc.connect(lowGain);
      lowGain.connect(ctx.destination);
      lowOsc.start(now);
      lowOsc.stop(now + 1.1);

      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(440, now + 0.15);
      chime.frequency.exponentialRampToValueAtTime(660, now + 0.95);
      chimeGain.gain.setValueAtTime(0.001, now + 0.15);
      chimeGain.gain.linearRampToValueAtTime(0.08, now + 0.45);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);
      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chime.start(now + 0.15);
      chime.stop(now + 1.2);
    } catch {
      // Ignore blocked audio context
    }
  };

  const playBrewAudio = () => {
    if (!soundOnRef.current) return;
    playTone('brew');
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
    scene.background = new THREE.Color(0x09090b);

    let camCfg = getResponsiveCameraConfig(width / Math.max(1, height));
    const camera = new THREE.PerspectiveCamera(camCfg.fov, width / Math.max(1, height), 0.1, 100);
    camera.position.set(0, camCfg.camY, camCfg.camZ);
    camera.lookAt(0, camCfg.lookY, 0);

    // Lightweight, fast, zero-stall 3-point cafe studio lighting
    const hemi = new THREE.HemisphereLight(0xffedd5, 0x18181b, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.2);
    keyLight.position.set(4.2, 6.8, 4.5);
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

    const rimLight = new THREE.DirectionalLight(0xf97316, 1.35);
    rimLight.position.set(-4.0, 3.0, -3.5);
    scene.add(rimLight);

    const aromaLight = new THREE.PointLight(0xf59e0b, 1.6, 7.5, 1.6);
    aromaLight.position.set(0, 1.9, 0.4);
    scene.add(aromaLight);

    const latteArtTex = createLatteArtTexture();
    latteArtTex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    // Cohesive One 10 Cafe palette materials
    const matPlinth = new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.72, metalness: 0.16 });
    const matPorcelain = new THREE.MeshStandardMaterial({ color: 0xfafaf9, roughness: 0.2, metalness: 0.04 });
    const matOrangeGlaze = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.22, metalness: 0.1 });
    const matBean = new THREE.MeshStandardMaterial({ color: 0x2c160c, roughness: 0.45, metalness: 0.05 });
    const matEspressoStream = new THREE.MeshStandardMaterial({
      color: 0x5c280e,
      emissive: 0x9a3412,
      emissiveIntensity: 0.45,
      roughness: 0.12,
      metalness: 0.05,
      transparent: true,
      opacity: 0,
    });
    const matCrema = new THREE.MeshStandardMaterial({
      map: latteArtTex,
      roughness: 0.24,
      metalness: 0.02,
      emissive: 0x451a03,
      emissiveIntensity: 0.2,
    });
    const matCremaRipple = new THREE.MeshBasicMaterial({
      color: 0xfff7ed,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const matSteam = new THREE.MeshBasicMaterial({
      color: 0xfff7ed,
      transparent: true,
      opacity: 0.09,
      depthWrite: false,
    });

    const geometries: THREE.BufferGeometry[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometries.push(geo);
      return geo;
    };

    // Espresso bar slate plinth + burnt orange brass trim inlay
    const plinth = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(3.1, 3.4, 0.36, 48)), matPlinth);
    plinth.position.set(0, -0.18, 0);
    plinth.receiveShadow = true;
    scene.add(plinth);

    const plinthTrim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.04, 0.03, 12, 64)), matOrangeGlaze);
    plinthTrim.rotation.x = Math.PI / 2;
    plinthTrim.position.set(0, 0.005, 0);
    scene.add(plinthTrim);

    // Composite Specialty Coffee Group (pivoted cleanly at y = 0)
    const coffeeGroup = new THREE.Group();
    scene.add(coffeeGroup);

    // 1. Signature Burnt-Orange Ceramic Saucer
    const saucerPoints = [
      new THREE.Vector2(0.0, 0.055),
      new THREE.Vector2(0.72, 0.055),
      new THREE.Vector2(0.84, 0.075),
      new THREE.Vector2(1.42, 0.195),
      new THREE.Vector2(1.56, 0.245),
      new THREE.Vector2(1.59, 0.215),
      new THREE.Vector2(1.42, 0.145),
      new THREE.Vector2(0.82, 0.032),
      new THREE.Vector2(0.0, 0.032),
    ];
    const saucerMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(saucerPoints, 48)), matOrangeGlaze);
    saucerMesh.castShadow = true;
    saucerMesh.receiveShadow = true;
    coffeeGroup.add(saucerMesh);

    // 2. Crisp White Porcelain Latte / Espresso Cup
    const cupPoints = [
      new THREE.Vector2(0.0, 0.068),
      new THREE.Vector2(0.52, 0.068),
      new THREE.Vector2(0.56, 0.148),
      new THREE.Vector2(0.76, 0.56),
      new THREE.Vector2(0.95, 1.08),
      new THREE.Vector2(0.99, 1.28),
      new THREE.Vector2(0.94, 1.31),
      new THREE.Vector2(0.89, 1.27),
      new THREE.Vector2(0.85, 1.06),
      new THREE.Vector2(0.58, 0.24),
      new THREE.Vector2(0.0, 0.22),
    ];
    const cupMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(cupPoints, 48)), matPorcelain);
    cupMesh.castShadow = true;
    coffeeGroup.add(cupMesh);

    // 3. Signature Brand Accent Ring near top rim
    const cupBand = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.955, 0.025, 12, 48)), matOrangeGlaze);
    cupBand.rotation.x = Math.PI / 2;
    cupBand.position.y = 1.15;
    coffeeGroup.add(cupBand);

    // 4. Curved Porcelain Handle
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.88, 1.04, 0),
      new THREE.Vector3(1.32, 0.98, 0),
      new THREE.Vector3(1.36, 0.68, 0),
      new THREE.Vector3(1.06, 0.44, 0),
      new THREE.Vector3(0.68, 0.38, 0),
    ]);
    const handleMesh = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(handleCurve, 28, 0.085, 14, false)), matPorcelain);
    handleMesh.castShadow = true;
    coffeeGroup.add(handleMesh);

    // 5. Rising Espresso & Latte Art Surface inside Cup
    const cremaBaseY = 0.88;
    const cremaFullY = 1.18;
    const cremaDisc = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.87, 48)), matCrema);
    cremaDisc.rotation.x = -Math.PI / 2;
    cremaDisc.rotation.z = -0.35;
    cremaDisc.position.y = cremaBaseY;
    cremaDisc.scale.setScalar(0.88);
    coffeeGroup.add(cremaDisc);

    // Brewing ripple ring inside the cup
    const rippleRing = new THREE.Mesh(trackGeo(new THREE.RingGeometry(0.16, 0.24, 36)), matCremaRipple);
    rippleRing.rotation.x = -Math.PI / 2;
    rippleRing.position.y = cremaBaseY + 0.01;
    coffeeGroup.add(rippleRing);

    // 6. Smooth Espresso Pour Stream (active only during brewing phase)
    const brewStream = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.036, 0.058, 1.85, 18)), matEspressoStream);
    brewStream.position.set(0, 1.98, 0);
    brewStream.scale.set(1, 0.01, 1);
    brewStream.visible = false;
    scene.add(brewStream);

    // 7. Roasted Coffee Beans placed cleanly around the saucer & plinth
    const beanBaseGeo = trackGeo(new THREE.SphereGeometry(0.11, 14, 10));
    beanBaseGeo.scale(1.25, 0.68, 0.85);
    const beanPlacements: { x: number; y: number; z: number; ry: number; rx: number }[] = [
      { x: -1.12, y: 0.19, z: 0.62, ry: 0.4, rx: 0.18 },
      { x: -0.96, y: 0.18, z: 0.84, ry: 1.2, rx: -0.14 },
      { x: 0.72, y: 0.19, z: 1.02, ry: -0.6, rx: 0.15 },
      { x: 1.08, y: 0.2, z: -0.74, ry: 0.9, rx: -0.12 },
      { x: -1.78, y: 0.06, z: 1.18, ry: 0.25, rx: 0 },
      { x: -1.52, y: 0.06, z: 1.42, ry: 1.65, rx: 0 },
      { x: 1.62, y: 0.06, z: 1.22, ry: -0.8, rx: 0 },
      { x: 1.88, y: 0.06, z: 0.98, ry: 0.55, rx: 0 },
    ];
    beanPlacements.forEach((bp) => {
      const bean = new THREE.Mesh(beanBaseGeo, matBean);
      bean.position.set(bp.x, bp.y, bp.z);
      bean.rotation.set(bp.rx, bp.ry, 0);
      bean.castShadow = true;
      coffeeGroup.add(bean);
    });

    // 8. Soft Rising Steam Wisps (pre-allocated pool)
    const steamGeo = trackGeo(new THREE.SphereGeometry(0.15, 12, 10));
    const steamMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const puff = new THREE.Mesh(steamGeo, matSteam);
      puff.position.set(Math.sin(i * 1.4) * 0.2, 1.32 + i * 0.18, Math.cos(i * 1.1) * 0.16);
      coffeeGroup.add(puff);
      steamMeshes.push(puff);
    }

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const hoverTarget = { x: 0, y: 0 };

    let phase: 'idle' | 'brew' | 'dive' | 'done' = 'idle';
    let phaseStartTime = performance.now();
    let frameId = 0;
    let lastTime = performance.now();
    let idleSpin = -0.32;
    const brewStartCam = new THREE.Vector3(0, camCfg.camY, camCfg.camZ);
    const diveStartCam = new THREE.Vector3(0, camCfg.camY, camCfg.camZ);
    const lookTarget = new THREE.Vector3(0, camCfg.lookY, 0);

    const startBrewAndDive = () => {
      if (phase !== 'idle') return;
      phase = 'brew';
      phaseStartTime = performance.now();
      brewStartCam.copy(camera.position);
      brewStream.visible = true;
      setStagePhase('brew');
      playBrewAudio();
    };
    triggerBrewRef.current = startBrewAndDive;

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
      const hits = raycaster.intersectObject(coffeeGroup, true);
      if (hits.length > 0 || phase === 'idle') {
        startBrewAndDive();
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

      if (phase === 'idle') {
        const t = now * 0.001;
        idleSpin += dt * 0.16;
        coffeeGroup.rotation.y = THREE.MathUtils.damp(coffeeGroup.rotation.y, idleSpin + hoverTarget.x * 0.25, 3.5, dt);

        // Smooth rising steam wisps
        for (let i = 0; i < steamMeshes.length; i++) {
          const cycle = (t * 0.38 + i / steamMeshes.length) % 1;
          const s = steamMeshes[i];
          s.position.y = 1.24 + cycle * 1.05;
          s.position.x = Math.sin(t * 1.2 + i) * 0.14 * (0.4 + cycle);
          s.position.z = Math.cos(t * 1.0 + i) * 0.11 * (0.4 + cycle);
          s.scale.setScalar(0.5 + Math.sin(cycle * Math.PI) * 0.85);
        }

        camera.position.x = THREE.MathUtils.damp(camera.position.x, hoverTarget.x * 0.36, 3.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, camCfg.camY + hoverTarget.y * 0.18, 3.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, camCfg.camZ, 3.5, dt);
        camera.lookAt(0, camCfg.lookY, 0);
      } else if (phase === 'brew') {
        const phaseElapsed = (now - phaseStartTime) / 1000;
        const p = getTimelineProgress(phaseElapsed, 1.05);
        const eased = easeInOutCubic(p);

        // Pour espresso stream smoothly down into center of cup
        const pourIntensity = Math.sin(Math.PI * p);
        matEspressoStream.opacity = pourIntensity * 0.92;
        brewStream.scale.set(0.85 + 0.2 * pourIntensity, Math.max(0.05, pourIntensity), 0.85 + 0.2 * pourIntensity);
        brewStream.position.y = 1.98 - (1 - pourIntensity) * 0.15;

        // Fade steam out cleanly before camera enters cup airspace
        matSteam.opacity = Math.max(0, 0.09 * (1 - p * 1.4));

        // Espresso level & crema rise smoothly while gently swirling
        const curSurfaceY = THREE.MathUtils.lerp(cremaBaseY, cremaFullY, eased);
        cremaDisc.position.y = curSurfaceY;
        cremaDisc.scale.setScalar(THREE.MathUtils.lerp(0.88, 1.01, eased));
        cremaDisc.rotation.z += dt * (1.2 + 2.0 * pourIntensity);
        aromaLight.intensity = 1.6 + 1.8 * pourIntensity;

        // Concentric crema ripple expands softly across surface
        const rippleCycle = (p * 2.2) % 1;
        rippleRing.position.y = curSurfaceY + 0.008;
        rippleRing.scale.setScalar(1 + rippleCycle * 2.8);
        matCremaRipple.opacity = (1 - rippleCycle) * 0.45 * pourIntensity;

        // Seamless glide from exact idle camera pose toward upper rim
        const endBrewY = camCfg.camY + 0.45;
        const endBrewZ = Math.max(3.6, camCfg.camZ * 0.56);
        camera.position.set(
          THREE.MathUtils.lerp(brewStartCam.x, 0, eased),
          THREE.MathUtils.lerp(brewStartCam.y, endBrewY, eased),
          THREE.MathUtils.lerp(brewStartCam.z, endBrewZ, eased),
        );
        lookTarget.set(0, THREE.MathUtils.lerp(camCfg.lookY, 0.95, eased), 0);
        camera.lookAt(lookTarget);

        if (p >= 1) {
          phase = 'dive';
          phaseStartTime = now;
          diveStartCam.copy(camera.position);
          brewStream.visible = false;
          matCremaRipple.opacity = 0;
          matSteam.opacity = 0;
          steamMeshes.forEach((s) => {
            s.visible = false;
          });
          setStagePhase('dive');
        }
      } else if (phase === 'dive') {
        const phaseElapsed = (now - phaseStartTime) / 1000;
        const p = getTimelineProgress(phaseElapsed, 0.92);
        const eased = easeInOutCubic(p);

        // Smooth overhead arc above cup rim, then plunge directly inside the coffee crema
        if (p < 0.42) {
          const arcP = easeInOutCubic(p / 0.42);
          camera.position.set(
            THREE.MathUtils.lerp(diveStartCam.x, 0, arcP),
            THREE.MathUtils.lerp(diveStartCam.y, 2.85, arcP),
            THREE.MathUtils.lerp(diveStartCam.z, 0.52, arcP),
          );
          camera.lookAt(0, THREE.MathUtils.lerp(0.95, 1.08, arcP), 0);
        } else {
          const plungeP = easeInOutCubic((p - 0.42) / 0.58);
          camera.position.set(
            0,
            THREE.MathUtils.lerp(2.85, 1.12, plungeP),
            THREE.MathUtils.lerp(0.52, 0.02, plungeP),
          );
          camera.fov = THREE.MathUtils.lerp(camCfg.fov, 76, plungeP);
          camera.updateProjectionMatrix();
          camera.lookAt(0, 0.4, 0);
        }

        cremaDisc.rotation.z += dt * 1.8;

        // Smooth dissolve into the proposal right as camera enters the coffee surface
        const fade = p > 0.62 ? Math.min(1, (p - 0.62) / 0.34) : 0;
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
      latteArtTex.dispose();
      matPlinth.dispose();
      matPorcelain.dispose();
      matOrangeGlaze.dispose();
      matBean.dispose();
      matEspressoStream.dispose();
      matCrema.dispose();
      matCremaRipple.dispose();
      matSteam.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      data-testid="intro-stage-3d"
      className="relative h-dvh min-h-[580px] w-full overflow-hidden bg-[#09090B] text-white"
    >
      {/* Dedicated isolated WebGL canvas container */}
      <div
        ref={mountRef}
        data-testid="intro-canvas-mount"
        className="absolute inset-0 h-full w-full cursor-pointer"
      />

      {/* Fallback surface if WebGL is disabled */}
      {webglUnavailable && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#09090B] px-4">
          <div className="border-2 border-[#EA580C] bg-[#141418] p-8 sm:p-10 text-center brutal-shadow-orange">
            <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              {CLIENT_CONFIG.brandName}
            </p>
            <p className="mt-2 font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#F97316]">
              {CLIENT_CONFIG.cityFocus} · Specialty Coffee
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
            aria-label={soundOn ? 'Mute espresso audio' : 'Enable espresso audio'}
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
            {CLIENT_CONFIG.brandName} · Freshly Brewed for Karachi
          </h1>
          <p className="max-w-lg text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Tap the cup or brew to dive straight into {CLIENT_CONFIG.brandName} 8 chapter launch and commercial growth blueprint.
          </p>
          <div className="mt-1 flex w-full sm:w-auto items-center justify-center">
            <button
              type="button"
              onClick={() => triggerBrewRef.current()}
              disabled={stagePhase !== 'idle'}
              className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border-2 border-white bg-[#EA580C] px-6 py-2 font-display text-base sm:text-lg font-bold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 whitespace-nowrap shrink-0"
            >
              <span>
                {stagePhase === 'brew'
                  ? 'Brewing Espresso...'
                  : stagePhase === 'dive'
                    ? 'Entering Proposal...'
                    : 'Brew & Enter'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Smooth warm espresso-to-white crossfade as camera enters the cup */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-white transition-opacity duration-150"
        style={{ opacity: diveFadeOpacity }}
      />
    </section>
  );
}
