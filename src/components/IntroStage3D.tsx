import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Volume2, VolumeX, ArrowRight, SkipForward } from 'lucide-react';
import { AGENCY_CONFIG, CLIENT_CONFIG } from '../data/proposalData';
import { getTimelineProgress } from '../utils/growthMap';
import { RexMediaLogo } from './RexMediaLogo';

interface IntroStage3DProps {
  onEnterProposal: () => void;
}

function getResponsiveCameraConfig(aspect: number) {
  if (aspect < 0.72) {
    return { fov: 48, camZ: 7.45, camY: 3.9, lookY: 0.06 };
  }
  if (aspect < 1.1) {
    return { fov: 42, camZ: 5.5, camY: 3.15, lookY: 0.14 };
  }
  return { fov: 37, camZ: 4.95, camY: 2.95, lookY: 0.18 };
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function createWoodCounterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#26170F';
    ctx.fillRect(0, 0, 512, 512);

    // Rich dark walnut plank banding
    for (let y = 0; y < 512; y += 4) {
      const plankBand = Math.floor(y / 128);
      const tone = Math.sin(y * 0.09 + plankBand * 1.4) * 7 + (plankBand % 2 === 0 ? 3 : -3);
      const r = Math.max(18, Math.min(68, 44 + tone));
      const g = Math.max(10, Math.min(44, 26 + tone * 0.65));
      const b = Math.max(6, Math.min(30, 16 + tone * 0.45));
      ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
      ctx.fillRect(0, y, 512, 4);
    }

    // Fine wood grain fibers
    for (let i = 0; i < 950; i++) {
      const x = Math.abs((Math.sin(i * 14.37) * 43758.5453) % 1) * 512;
      const y = Math.abs((Math.sin(i * 63.91) * 24634.6345) % 1) * 512;
      const len = 36 + (i % 78);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(14, 7, 4, 0.42)' : 'rgba(116, 72, 42, 0.22)';
      ctx.fillRect(x, y, len, 1.4);
    }

    // Subtle plank joints
    ctx.fillStyle = 'rgba(10, 5, 3, 0.55)';
    for (let p = 128; p < 512; p += 128) {
      ctx.fillRect(0, p, 512, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 7);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(6, 3, 2, 0.72)');
    grad.addColorStop(0.55, 'rgba(8, 4, 2, 0.36)');
    grad.addColorStop(1, 'rgba(8, 4, 2, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createEspressoCremaTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.495;

    // Freshly pulled double-shot espresso with toasted caramel-mahogany crema
    const cremaGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, radius);
    cremaGrad.addColorStop(0, '#A3511B');
    cremaGrad.addColorStop(0.48, '#7A350E');
    cremaGrad.addColorStop(0.82, '#4A1D06');
    cremaGrad.addColorStop(1, '#240C02');
    ctx.fillStyle = cremaGrad;
    ctx.fillRect(0, 0, size, size);

    // Subtle organic espresso tiger-mottling & micro-bubbles (no pre-made latte art)
    for (let i = 0; i < 2400; i++) {
      const angle = Math.abs((Math.sin(i * 19.31) * 38192.17) % 1) * Math.PI * 2;
      const dist = Math.sqrt(Math.abs((Math.sin(i * 41.73) * 19283.41) % 1)) * (radius * 0.95);
      const bx = cx + Math.cos(angle) * dist;
      const by = cy + Math.sin(angle) * dist;
      const br = 1.0 + (i % 4) * 0.85;
      ctx.fillStyle =
        i % 9 === 0
          ? 'rgba(228, 158, 84, 0.22)'
          : i % 3 === 0
            ? 'rgba(38, 14, 3, 0.34)'
            : 'rgba(164, 88, 32, 0.16)';
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gentle golden espresso pull sheen in center
    const centerPull = ctx.createRadialGradient(cx, cy, 10, cx, cy, radius * 0.42);
    centerPull.addColorStop(0, 'rgba(218, 138, 66, 0.18)');
    centerPull.addColorStop(1, 'rgba(122, 53, 14, 0)');
    ctx.fillStyle = centerPull;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.42, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRosettaLayers(): { artTex: THREE.CanvasTexture; orderTex: THREE.CanvasTexture } {
  const artSize = 1024;
  const artCanvas = document.createElement('canvas');
  artCanvas.width = artSize;
  artCanvas.height = artSize;
  const artCtx = artCanvas.getContext('2d');

  const ordSize = 512;
  const ordCanvas = document.createElement('canvas');
  ordCanvas.width = ordSize;
  ordCanvas.height = ordSize;
  const ordCtx = ordCanvas.getContext('2d');

  const cutCanvas = document.createElement('canvas');
  cutCanvas.width = ordSize;
  cutCanvas.height = ordSize;
  const cutCtx = cutCanvas.getContext('2d');

  if (artCtx && ordCtx && cutCtx) {
    const cx = artSize / 2;
    const cy = artSize / 2;
    const ocx = ordSize / 2;
    const ocy = ordSize / 2;

    // Default: outside art has R=255 (never revealed when uPourProgress <= 1.0)
    ordCtx.fillStyle = 'rgb(255, 0, 255)';
    ordCtx.fillRect(0, 0, ordSize, ordSize);

    cutCtx.fillStyle = 'rgb(0, 0, 255)';
    cutCtx.fillRect(0, 0, ordSize, ordSize);

    // 1. Soft golden-cream milk incorporation halo around the pour zone (t: 0.06 -> 0.24)
    const haloGrad = artCtx.createRadialGradient(cx, cy + 28, 30, cx, cy + 12, 330);
    haloGrad.addColorStop(0, 'rgba(255, 232, 198, 0.45)');
    haloGrad.addColorStop(0.55, 'rgba(218, 146, 78, 0.24)');
    haloGrad.addColorStop(1, 'rgba(130, 62, 20, 0)');
    artCtx.fillStyle = haloGrad;
    artCtx.beginPath();
    artCtx.arc(cx, cy + 12, 330, 0, Math.PI * 2);
    artCtx.fill();

    const ordHalo = ordCtx.createRadialGradient(ocx, ocy + 14, 15, ocx, ocy + 6, 168);
    ordHalo.addColorStop(0, 'rgb(16, 0, 255)');
    ordHalo.addColorStop(1, 'rgb(64, 0, 255)');
    ordCtx.fillStyle = ordHalo;
    ordCtx.beginPath();
    ordCtx.arc(ocx, ocy + 6, 168, 0, Math.PI * 2);
    ordCtx.fill();

    // Helper for Rosetta symmetrical leaf pairs (drawn both to artCtx and timed in ordCtx)
    const drawLeafPair = (
      baseY: number,
      spanX: number,
      leafHeight: number,
      tipLift: number,
      thickness: number,
      tint: string,
      tStart: number,
      tEnd: number,
    ) => {
      for (const dir of [-1, 1]) {
        artCtx.save();
        artCtx.beginPath();
        artCtx.moveTo(cx, baseY + thickness * 0.38);
        artCtx.bezierCurveTo(
          cx + dir * spanX * 0.38,
          baseY + leafHeight * 0.42,
          cx + dir * spanX * 0.92,
          baseY + tipLift + thickness * 0.32,
          cx + dir * spanX,
          baseY + tipLift,
        );
        artCtx.bezierCurveTo(
          cx + dir * spanX * 0.85,
          baseY + tipLift - thickness * 0.75,
          cx + dir * spanX * 0.34,
          baseY - thickness * 0.55,
          cx,
          baseY - thickness * 0.25,
        );
        artCtx.closePath();
        artCtx.shadowColor = 'rgba(56, 20, 6, 0.55)';
        artCtx.shadowBlur = 14;
        artCtx.fillStyle = tint;
        artCtx.fill();
        artCtx.restore();

        const obY = baseY * 0.5;
        const oSpan = spanX * 0.5;
        const oLh = leafHeight * 0.5;
        const oLift = tipLift * 0.5;
        const oThick = thickness * 0.5;

        ordCtx.save();
        ordCtx.beginPath();
        ordCtx.moveTo(ocx, obY + oThick * 0.38);
        ordCtx.bezierCurveTo(
          ocx + dir * oSpan * 0.38,
          obY + oLh * 0.42,
          ocx + dir * oSpan * 0.92,
          obY + oLift + oThick * 0.32,
          ocx + dir * oSpan,
          obY + oLift,
        );
        ordCtx.bezierCurveTo(
          ocx + dir * oSpan * 0.85,
          obY + oLift - oThick * 0.75,
          ocx + dir * oSpan * 0.34,
          obY - oThick * 0.55,
          ocx,
          obY - oThick * 0.25,
        );
        ordCtx.closePath();

        const leafGrad = ordCtx.createLinearGradient(ocx, obY, ocx + dir * oSpan, obY + oLift);
        leafGrad.addColorStop(0, `rgb(${Math.round(tStart * 255)}, 0, 255)`);
        leafGrad.addColorStop(1, `rgb(${Math.round(tEnd * 255)}, 0, 255)`);
        ordCtx.fillStyle = leafGrad;
        ordCtx.strokeStyle = leafGrad;
        ordCtx.lineWidth = 7;
        ordCtx.stroke();
        ordCtx.fill();
        ordCtx.restore();
      }
    };

    // 2. Wrapping Base Tulip Cup (t: 0.16 -> 0.36)
    artCtx.save();
    artCtx.beginPath();
    artCtx.moveTo(cx, cy + 288);
    artCtx.bezierCurveTo(cx - 295, cy + 240, cx - 340, cy - 20, cx - 220, cy - 175);
    artCtx.bezierCurveTo(cx - 195, cy - 205, cx - 165, cy - 170, cx - 185, cy - 115);
    artCtx.bezierCurveTo(cx - 245, cy + 25, cx - 175, cy + 205, cx, cy + 235);
    artCtx.bezierCurveTo(cx + 175, cy + 205, cx + 245, cy + 25, cx + 185, cy - 115);
    artCtx.bezierCurveTo(cx + 165, cy - 170, cx + 195, cy - 205, cx + 220, cy - 175);
    artCtx.bezierCurveTo(cx + 340, cy - 20, cx + 295, cy + 240, cx, cy + 288);
    artCtx.closePath();
    artCtx.shadowColor = 'rgba(52, 18, 5, 0.6)';
    artCtx.shadowBlur = 16;
    artCtx.fillStyle = '#F8EFE0';
    artCtx.fill();
    artCtx.restore();

    ordCtx.save();
    ordCtx.beginPath();
    ordCtx.moveTo(ocx, ocy + 144);
    ordCtx.bezierCurveTo(ocx - 147.5, ocy + 120, ocx - 170, ocy - 10, ocx - 110, ocy - 87.5);
    ordCtx.bezierCurveTo(ocx - 97.5, ocy - 102.5, ocx - 82.5, ocy - 85, ocx - 92.5, ocy - 57.5);
    ordCtx.bezierCurveTo(ocx - 122.5, ocy + 12.5, ocx - 87.5, ocy + 102.5, ocx, ocy + 117.5);
    ordCtx.bezierCurveTo(ocx + 87.5, ocy + 102.5, ocx + 122.5, ocy + 12.5, ocx + 92.5, ocy - 57.5);
    ordCtx.bezierCurveTo(ocx + 82.5, ocy - 85, ocx + 97.5, ocy - 102.5, ocx + 110, ocy - 87.5);
    ordCtx.bezierCurveTo(ocx + 170, ocy - 10, ocx + 147.5, ocy + 120, ocx, ocy + 144);
    ordCtx.closePath();
    const wrapGrad = ordCtx.createRadialGradient(ocx, ocy + 112, 12, ocx, ocy + 20, 170);
    wrapGrad.addColorStop(0, 'rgb(40, 0, 255)');
    wrapGrad.addColorStop(1, 'rgb(96, 0, 255)');
    ordCtx.fillStyle = wrapGrad;
    ordCtx.strokeStyle = wrapGrad;
    ordCtx.lineWidth = 8;
    ordCtx.stroke();
    ordCtx.fill();
    ordCtx.restore();

    // 3. Stacked Symmetrical Rosetta Petals forming bottom-to-top as the pitcher wiggles (t: 0.34 -> 0.78)
    drawLeafPair(cy + 168, 210, 48, -32, 64, '#FAF1E2', 0.34, 0.44);
    drawLeafPair(cy + 110, 224, 44, -36, 62, '#FFFBF2', 0.41, 0.51);
    drawLeafPair(cy + 54, 210, 40, -36, 58, '#F9EEDF', 0.48, 0.58);
    drawLeafPair(cy - 2, 186, 36, -34, 54, '#FFFBF1', 0.55, 0.65);
    drawLeafPair(cy - 54, 152, 32, -30, 48, '#F6EAD7', 0.62, 0.72);
    drawLeafPair(cy - 104, 112, 26, -24, 40, '#FFFDF8', 0.69, 0.79);

    // 4. Crowning Velvety Tulip Heart at Center-Top (t: 0.76 -> 0.88)
    artCtx.save();
    artCtx.beginPath();
    artCtx.moveTo(cx, cy - 105);
    artCtx.bezierCurveTo(cx - 115, cy - 145, cx - 120, cy - 270, cx - 42, cy - 275);
    artCtx.bezierCurveTo(cx - 12, cy - 276, cx - 2, cy - 245, cx, cy - 228);
    artCtx.bezierCurveTo(cx + 2, cy - 245, cx + 12, cy - 276, cx + 42, cy - 275);
    artCtx.bezierCurveTo(cx + 120, cy - 270, cx + 115, cy - 145, cx, cy - 105);
    artCtx.closePath();
    artCtx.shadowColor = 'rgba(56, 20, 6, 0.55)';
    artCtx.shadowBlur = 14;
    artCtx.fillStyle = '#FFFDF8';
    artCtx.fill();
    artCtx.restore();

    ordCtx.save();
    ordCtx.beginPath();
    ordCtx.moveTo(ocx, ocy - 52.5);
    ordCtx.bezierCurveTo(ocx - 57.5, ocy - 72.5, ocx - 60, ocy - 135, ocx - 21, ocy - 137.5);
    ordCtx.bezierCurveTo(ocx - 6, ocy - 138, ocx - 1, ocy - 122.5, ocx, ocy - 114);
    ordCtx.bezierCurveTo(ocx + 1, ocy - 122.5, ocx + 6, ocy - 138, ocx + 21, ocy - 137.5);
    ordCtx.bezierCurveTo(ocx + 60, ocy - 135, ocx + 57.5, ocy - 72.5, ocx, ocy - 52.5);
    ordCtx.closePath();
    const heartGrad = ordCtx.createRadialGradient(ocx, ocy - 86, 6, ocx, ocy - 98, 66);
    heartGrad.addColorStop(0, 'rgb(194, 0, 255)');
    heartGrad.addColorStop(1, 'rgb(222, 0, 255)');
    ordCtx.fillStyle = heartGrad;
    ordCtx.strokeStyle = heartGrad;
    ordCtx.lineWidth = 6;
    ordCtx.stroke();
    ordCtx.fill();
    ordCtx.restore();

    // 5. Final Barista Draw-Through Cut Stem (encoded in G & B channels of ordCanvas: top -> bottom t: 0.88 -> 0.98)
    const cutGrad = cutCtx.createLinearGradient(ocx, ocy - 126, ocx, ocy + 140);
    cutGrad.addColorStop(0, 'rgb(0, 255, 224)');
    cutGrad.addColorStop(1, 'rgb(0, 255, 249)');
    cutCtx.strokeStyle = cutGrad;
    cutCtx.lineWidth = 5.5;
    cutCtx.lineCap = 'round';
    cutCtx.beginPath();
    cutCtx.moveTo(ocx, ocy - 124);
    cutCtx.lineTo(ocx, ocy + 138);
    cutCtx.stroke();

    // Merge G (cut mask) and B (cut timing) into ordCanvas while keeping R (petal reveal) untouched
    const ordImg = ordCtx.getImageData(0, 0, ordSize, ordSize);
    const cutImg = cutCtx.getImageData(0, 0, ordSize, ordSize);
    for (let i = 0; i < ordImg.data.length; i += 4) {
      ordImg.data[i + 1] = cutImg.data[i + 1];
      ordImg.data[i + 2] = cutImg.data[i + 2];
    }
    ordCtx.putImageData(ordImg, 0, 0);
  }

  const artTex = new THREE.CanvasTexture(artCanvas);
  artTex.colorSpace = THREE.SRGBColorSpace;

  const orderTex = new THREE.CanvasTexture(ordCanvas);
  orderTex.generateMipmaps = false;
  orderTex.minFilter = THREE.LinearFilter;
  orderTex.magFilter = THREE.LinearFilter;

  return { artTex, orderTex };
}

function createSteamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(255, 247, 236, 0.45)');
    grad.addColorStop(0.45, 'rgba(255, 241, 224, 0.16)');
    grad.addColorStop(1, 'rgba(255, 241, 224, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function IntroStage3D({ onEnterProposal }: IntroStage3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const triggerPourRef = useRef<() => void>(() => {});
  const onEnterRef = useRef(onEnterProposal);
  onEnterRef.current = onEnterProposal;

  const [soundOn, setSoundOn] = useState(false);
  const soundOnRef = useRef(false);
  soundOnRef.current = soundOn;

  const [stagePhase, setStagePhase] = useState<'idle' | 'pour' | 'open'>('idle');
  const [diveFadeOpacity, setDiveFadeOpacity] = useState(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const playTone = (mode: 'toggle' | 'pour') => {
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
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.07, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
        return;
      }

      // Warm silky steamed milk pour resonance + gentle arrival harmonic
      const pourOsc = ctx.createOscillator();
      const pourGain = ctx.createGain();
      pourOsc.type = 'sine';
      pourOsc.frequency.setValueAtTime(220, now);
      pourOsc.frequency.exponentialRampToValueAtTime(330, now + 0.72);
      pourGain.gain.setValueAtTime(0.008, now);
      pourGain.gain.linearRampToValueAtTime(0.09, now + 0.18);
      pourGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
      pourOsc.connect(pourGain);
      pourGain.connect(ctx.destination);
      pourOsc.start(now);
      pourOsc.stop(now + 0.88);

      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(523.25, now + 0.42);
      chime.frequency.exponentialRampToValueAtTime(783.99, now + 1.15);
      chimeGain.gain.setValueAtTime(0.001, now + 0.42);
      chimeGain.gain.linearRampToValueAtTime(0.07, now + 0.62);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chime.start(now + 0.42);
      chime.stop(now + 1.4);
    } catch {
      // Ignore blocked audio context
    }
  };

  const playPourAudio = () => {
    if (!soundOnRef.current) return;
    playTone('pour');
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
    scene.fog = new THREE.FogExp2(0x110b08, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    let camCfg = getResponsiveCameraConfig(width / Math.max(1, height));
    const camera = new THREE.PerspectiveCamera(camCfg.fov, width / Math.max(1, height), 0.1, 80);
    camera.position.set(0, camCfg.camY, camCfg.camZ);
    camera.lookAt(0, camCfg.lookY, 0);

    // Three-point warm espresso bar lighting + glowing cafe pendant ambiance
    const hemi = new THREE.HemisphereLight(0xffedd5, 0x1c1410, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.25);
    keyLight.position.set(4.2, 6.8, 4.4);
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

    const rimLight = new THREE.DirectionalLight(0xf97316, 1.45);
    rimLight.position.set(-4.6, 3.8, -3.2);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xf59e0b, 1.25, 9.5, 1.4);
    warmFill.position.set(0, 2.2, 1.8);
    scene.add(warmFill);

    const backAmbientLeft = new THREE.PointLight(0xea580c, 3.2, 12, 1.5);
    backAmbientLeft.position.set(-3.4, 2.9, -4.1);
    scene.add(backAmbientLeft);

    const backAmbientRight = new THREE.PointLight(0xf59e0b, 3.0, 12, 1.5);
    backAmbientRight.position.set(3.4, 2.9, -4.1);
    scene.add(backAmbientRight);

    const woodTex = createWoodCounterTexture();
    const espressoCremaTex = createEspressoCremaTexture();
    const { artTex: rosettaArtTex, orderTex: rosettaOrderTex } = createRosettaLayers();
    const steamTex = createSteamTexture();
    const contactShadowTex = createContactShadowTexture();
    const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    woodTex.anisotropy = maxAniso;
    espressoCremaTex.anisotropy = maxAniso;
    rosettaArtTex.anisotropy = maxAniso;

    // Materials (rich calibrated PBR roughness/metalness contrast)
    const matTableWood = new THREE.MeshStandardMaterial({
      map: woodTex,
      color: 0xffffff,
      roughness: 0.62,
      metalness: 0.04,
    });
    const matContactShadow = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    const matCoasterSlate = new THREE.MeshStandardMaterial({
      color: 0x16161a,
      roughness: 0.78,
      metalness: 0.05,
    });
    const matWallPlaster = new THREE.MeshStandardMaterial({ color: 0x1d1410, roughness: 0.9, metalness: 0.0 });
    const matTimberSlat = new THREE.MeshStandardMaterial({ color: 0x2e1d14, roughness: 0.68, metalness: 0.04 });
    const matMatteCeramic = new THREE.MeshStandardMaterial({
      color: 0x18181c,
      roughness: 0.36,
      metalness: 0.08,
    });
    const matInnerPorcelain = new THREE.MeshStandardMaterial({
      color: 0xf7f2ea,
      roughness: 0.14,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const matOrangeGlaze = new THREE.MeshStandardMaterial({
      color: 0xea580c,
      roughness: 0.2,
      metalness: 0.16,
    });
    const matPendantGlow = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf97316,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const matSteel = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      roughness: 0.18,
      metalness: 0.92,
    });
    const matBrass = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.26,
      metalness: 0.85,
    });
    const matBean = new THREE.MeshStandardMaterial({
      color: 0x2c160b,
      roughness: 0.48,
      metalness: 0.04,
    });
    const matSteam = new THREE.MeshBasicMaterial({
      map: steamTex,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const matMilkStream = new THREE.MeshPhysicalMaterial({
      color: 0xfffaf0,
      emissive: 0xfef3c7,
      emissiveIntensity: 0.24,
      roughness: 0.16,
      metalness: 0.0,
      clearcoat: 0.35,
      clearcoatRoughness: 0.18,
      transparent: true,
      opacity: 0.96,
    });

    // Dynamic Espresso -> Progressive Rosetta Latte Art PBR Shader
    const latteShaderUniforms = {
      uTime: { value: 0 },
      uPourProgress: { value: 0 },
      uRippleAmp: { value: 0 },
      uImpactPos: { value: new THREE.Vector2(0.5, 0.44) },
      uImpactStrength: { value: 0 },
      uRosettaArtMap: { value: rosettaArtTex },
      uRosettaOrderMap: { value: rosettaOrderTex },
    };

    const matLatteLiquid = new THREE.MeshPhysicalMaterial({
      map: espressoCremaTex,
      color: 0xffffff,
      roughness: 0.34,
      metalness: 0.0,
      clearcoat: 0.16,
      clearcoatRoughness: 0.3,
      envMapIntensity: 0.38,
    });

    matLatteLiquid.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = latteShaderUniforms.uTime;
      shader.uniforms.uPourProgress = latteShaderUniforms.uPourProgress;
      shader.uniforms.uRippleAmp = latteShaderUniforms.uRippleAmp;
      shader.uniforms.uImpactPos = latteShaderUniforms.uImpactPos;
      shader.uniforms.uImpactStrength = latteShaderUniforms.uImpactStrength;
      shader.uniforms.uRosettaArtMap = latteShaderUniforms.uRosettaArtMap;
      shader.uniforms.uRosettaOrderMap = latteShaderUniforms.uRosettaOrderMap;

      shader.vertexShader =
        'uniform float uTime;\nuniform float uRippleAmp;\nvarying vec2 vLattePos;\nvarying vec2 vLatteUv;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
          #include <begin_vertex>
          vLattePos = position.xy;
          vLatteUv = uv;
          float radialDist = length(position.xy);
          float gentleWave = sin(radialDist * 18.0 - uTime * 5.6) * 0.012 * uRippleAmp * smoothstep(1.07, 0.08, radialDist);
          float idleBreath = sin(radialDist * 6.0 - uTime * 1.4) * 0.002;
          transformed.z += gentleWave + idleBreath;
          `,
        );

      shader.fragmentShader =
        `
        uniform float uTime;
        uniform float uPourProgress;
        uniform float uRippleAmp;
        uniform vec2 uImpactPos;
        uniform float uImpactStrength;
        uniform sampler2D uRosettaArtMap;
        uniform sampler2D uRosettaOrderMap;
        varying vec2 vLattePos;
        varying vec2 vLatteUv;
        ` +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
          #include <color_fragment>
          vec4 foamTex = texture2D(uRosettaArtMap, vLatteUv);
          vec3 ordTex = texture2D(uRosettaOrderMap, vLatteUv).rgb;
          float foamReveal = smoothstep(ordTex.r - 0.055, ordTex.r + 0.025, uPourProgress) * step(0.004, foamTex.a);
          vec3 surfaceCol = mix(diffuseColor.rgb, foamTex.rgb, foamTex.a * foamReveal);

          float cutReveal = smoothstep(ordTex.b - 0.03, ordTex.b + 0.015, uPourProgress) * ordTex.g;
          vec3 cutCrema = vec3(0.41, 0.16, 0.05);
          surfaceCol = mix(surfaceCol, cutCrema, cutReveal * 0.92);

          float dImp = length(vLatteUv - uImpactPos);
          float splash = smoothstep(0.11, 0.014, dImp) * uImpactStrength;
          surfaceCol = mix(surfaceCol, vec3(1.0, 0.98, 0.93), splash * 0.72);

          float rDist = length(vLattePos);
          float ring = sin(rDist * 22.0 - uTime * 6.0) * 0.042 * uRippleAmp * smoothstep(1.06, 0.12, rDist);
          diffuseColor.rgb = surfaceCol + vec3(ring);
          `,
        );
    };

    const geometries: THREE.BufferGeometry[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometries.push(geo);
      return geo;
    };

    // 1. Edge-to-Edge Specialty Cafe Espresso Bar & Slatted Backdrop (Zero Empty Space)
    const tableMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(30, 0.4, 24)), matTableWood);
    tableMesh.position.set(0, -0.2, 0);
    tableMesh.receiveShadow = true;
    scene.add(tableMesh);

    const backWall = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(32, 16)), matWallPlaster);
    backWall.position.set(0, 4.2, -6.0);
    scene.add(backWall);

    const slatGeo = trackGeo(new THREE.BoxGeometry(0.24, 9.5, 0.18));
    for (let i = -9; i <= 9; i++) {
      const slat = new THREE.Mesh(slatGeo, matTimberSlat);
      slat.position.set(i * 0.72, 3.8, -5.7);
      scene.add(slat);
    }

    // Glowing cafe pendant fixtures in upper left & right depth
    const cordGeo = trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 3.2, 8));
    const shadeGeo = trackGeo(new THREE.ConeGeometry(0.36, 0.3, 24, 1, true));
    const bulbGeo = trackGeo(new THREE.SphereGeometry(0.15, 16, 16));
    const lampPositions = [
      { x: -2.4, y: 2.3, z: -3.5 },
      { x: 2.4, y: 2.3, z: -3.5 },
    ];
    lampPositions.forEach((lp) => {
      const cord = new THREE.Mesh(cordGeo, matMatteCeramic);
      cord.position.set(lp.x, lp.y + 1.65, lp.z);
      scene.add(cord);

      const shade = new THREE.Mesh(shadeGeo, matMatteCeramic);
      shade.position.set(lp.x, lp.y + 0.06, lp.z);
      scene.add(shade);

      const bulb = new THREE.Mesh(bulbGeo, matPendantGlow);
      bulb.position.set(lp.x, lp.y - 0.06, lp.z);
      scene.add(bulb);
    });

    // 2. Hero Cafe Stage Group
    const cafeStageGroup = new THREE.Group();
    scene.add(cafeStageGroup);

    // Contact Shadow Disc under Saucer (grounds saucer flush on walnut counter)
    const saucerShadow = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.9, 3.9)), matContactShadow);
    saucerShadow.rotation.x = -Math.PI / 2;
    saucerShadow.position.y = 0.008;
    cafeStageGroup.add(saucerShadow);

    // Artisanal Ceramic Saucer (LatheGeometry with recessed cup well)
    const saucerPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.95, 0.0),
      new THREE.Vector2(1.42, 0.06),
      new THREE.Vector2(1.62, 0.17),
      new THREE.Vector2(1.59, 0.2),
      new THREE.Vector2(1.36, 0.12),
      new THREE.Vector2(0.84, 0.075),
      new THREE.Vector2(0.7, 0.055),
      new THREE.Vector2(0.0, 0.055),
    ];
    const saucerMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(saucerPoints, 56)), matMatteCeramic);
    saucerMesh.position.y = 0.01;
    saucerMesh.castShadow = true;
    saucerMesh.receiveShadow = true;
    cafeStageGroup.add(saucerMesh);

    // Signature One 10 Orange Glaze Trim Ring proud around Saucer Outer Lip (zero clipping)
    const saucerTrim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.625, 0.016, 12, 72)), matOrangeGlaze);
    saucerTrim.rotation.x = Math.PI / 2;
    saucerTrim.position.y = 0.195;
    cafeStageGroup.add(saucerTrim);

    // Wide-Mouth Artisan Latte Bowl Cup (LatheGeometry)
    const cupGroup = new THREE.Group();
    cupGroup.position.y = 0.065;
    cafeStageGroup.add(cupGroup);

    const cupOuterPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.6, 0.0),
      new THREE.Vector2(0.72, 0.14),
      new THREE.Vector2(0.96, 0.44),
      new THREE.Vector2(1.13, 0.78),
      new THREE.Vector2(1.16, 0.96),
      new THREE.Vector2(1.12, 0.99),
      new THREE.Vector2(1.08, 0.97),
      new THREE.Vector2(1.072, 0.85),
    ];
    const cupOuterMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(cupOuterPoints, 56)), matMatteCeramic);
    cupOuterMesh.castShadow = true;
    cupOuterMesh.receiveShadow = true;
    cupGroup.add(cupOuterMesh);

    // Warm Cream Porcelain Interior Lining (clean circular bore hugs the rising liquid cleanly)
    const cupInnerPoints = [
      new THREE.Vector2(1.088, 0.975),
      new THREE.Vector2(1.076, 0.91),
      new THREE.Vector2(1.064, 0.83),
      new THREE.Vector2(0.96, 0.54),
      new THREE.Vector2(0.0, 0.5),
    ];
    const cupInnerMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(cupInnerPoints, 56)), matInnerPorcelain);
    cupGroup.add(cupInnerMesh);

    // Signature Orange Base Foot Accent on Cup
    const cupFootTrim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.62, 0.018, 12, 48)), matOrangeGlaze);
    cupFootTrim.rotation.x = Math.PI / 2;
    cupFootTrim.position.y = 0.03;
    cupGroup.add(cupFootTrim);

    // Curved Ceramic Ear Handle on Right Side of Cup
    const cupHandleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.13, 0.81, 0),
      new THREE.Vector3(1.44, 0.82, 0),
      new THREE.Vector3(1.46, 0.46, 0),
      new THREE.Vector3(1.16, 0.28, 0),
      new THREE.Vector3(0.84, 0.25, 0),
    ]);
    const cupHandleMesh = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(cupHandleCurve, 28, 0.072, 16, false)), matMatteCeramic);
    cupHandleMesh.castShadow = true;
    cupGroup.add(cupHandleMesh);

    // Espresso -> Progressive Latte Art Liquid Surface Disc (20 radial rings, seamless wall fit)
    const latteBaseRadius = 1.071;
    const latteGeo = trackGeo(new THREE.RingGeometry(0.0001, latteBaseRadius, 72, 20));
    const latteMesh = new THREE.Mesh(latteGeo, matLatteLiquid);
    latteMesh.rotation.x = -Math.PI / 2;
    latteMesh.position.y = 0.858;
    latteMesh.receiveShadow = true;
    cupGroup.add(latteMesh);

    // Brushed Brass Tasting Spoon resting neatly beside the saucer rim (clear of bottom dock)
    const spoonGroup = new THREE.Group();
    const spoonStem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.016, 0.022, 1.08, 12)), matBrass);
    spoonStem.rotation.z = Math.PI / 2;
    spoonStem.position.set(0.35, 0.022, 0);
    spoonGroup.add(spoonStem);
    const spoonBowl = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.115, 18, 12)), matBrass);
    spoonBowl.scale.set(1.38, 0.28, 0.92);
    spoonBowl.position.set(-0.22, 0.022, 0);
    spoonGroup.add(spoonBowl);
    spoonGroup.position.set(1.86, 0.022, 0.42);
    spoonGroup.rotation.set(0.0, -0.78, 0);
    cafeStageGroup.add(spoonGroup);

    // Roasted Specialty Coffee Beans scattered artistically beside the saucer
    const beanGeo = trackGeo(new THREE.SphereGeometry(0.068, 16, 12));
    const beanPositions = [
      [-1.72, 0.045, 0.72, 0.4],
      [-1.88, 0.045, 0.54, 1.2],
      [-1.62, 0.045, 0.96, -0.6],
      [-1.94, 0.045, 0.88, 0.9],
      [1.64, 0.045, 0.76, 0.7],
      [1.82, 0.045, 0.92, -0.4],
    ];
    beanPositions.forEach(([bx, by, bz, rotY]) => {
      const bean = new THREE.Mesh(beanGeo, matBean);
      bean.scale.set(1.35, 0.72, 0.95);
      bean.position.set(bx, by, bz);
      bean.rotation.set(0.1, rotY, 0);
      bean.castShadow = true;
      cafeStageGroup.add(bean);
    });

    // 3. Barista Coaster + Grounded Stainless Steel Frothing Pitcher + Pouring Milk Stream
    const pitcherCoasterPos = new THREE.Vector3(1.94, 0.02, -0.82);
    const coasterShadow = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.45, 1.45)), matContactShadow);
    coasterShadow.rotation.x = -Math.PI / 2;
    coasterShadow.position.set(pitcherCoasterPos.x, 0.008, pitcherCoasterPos.z);
    cafeStageGroup.add(coasterShadow);

    const pitcherCoaster = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.56, 0.58, 0.032, 36)),
      matCoasterSlate,
    );
    pitcherCoaster.position.set(pitcherCoasterPos.x, 0.016, pitcherCoasterPos.z);
    pitcherCoaster.receiveShadow = true;
    cafeStageGroup.add(pitcherCoaster);

    const pitcherGroup = new THREE.Group();
    const pitcherPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.46, 0.18),
      new THREE.Vector2(0.42, 0.65),
      new THREE.Vector2(0.36, 0.98),
      new THREE.Vector2(0.41, 1.08),
      new THREE.Vector2(0.38, 1.1),
      new THREE.Vector2(0.34, 0.96),
      new THREE.Vector2(0.0, 0.12),
    ];
    const pitcherBody = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(pitcherPoints, 40)), matSteel);
    pitcherBody.castShadow = true;
    pitcherGroup.add(pitcherBody);

    // Pinched Pour Spout Lip extending to the left (-X)
    const spoutGeo = trackGeo(new THREE.ConeGeometry(0.12, 0.28, 16, 1, true));
    const spoutMesh = new THREE.Mesh(spoutGeo, matSteel);
    spoutMesh.rotation.z = Math.PI * 0.62;
    spoutMesh.position.set(-0.39, 1.05, 0);
    pitcherGroup.add(spoutMesh);

    const spoutTipAnchor = new THREE.Object3D();
    spoutTipAnchor.position.set(-0.5, 1.07, 0);
    pitcherGroup.add(spoutTipAnchor);

    // Pitcher Handle on right side (+X)
    const pitcherHandleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.36, 0.96, 0),
      new THREE.Vector3(0.68, 0.94, 0),
      new THREE.Vector3(0.7, 0.52, 0),
      new THREE.Vector3(0.44, 0.24, 0),
    ]);
    const pitcherHandle = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(pitcherHandleCurve, 24, 0.042, 12, false)),
      matSteel,
    );
    pitcherGroup.add(pitcherHandle);

    // Signature Orange Grip Collar on Pitcher Handle
    const pitcherCollar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.26, 14)), matOrangeGlaze);
    pitcherCollar.position.set(0.68, 0.72, 0);
    pitcherGroup.add(pitcherCollar);

    const pitcherIdlePos = new THREE.Vector3(pitcherCoasterPos.x, 0.032, pitcherCoasterPos.z);
    const pitcherIdleRot = new THREE.Euler(0.0, -0.32, 0.0);
    pitcherGroup.position.copy(pitcherIdlePos);
    pitcherGroup.rotation.copy(pitcherIdleRot);
    cafeStageGroup.add(pitcherGroup);

    // Curved Steamed Milk Pour Stream anchored at spout tip (local 0,0,0 -> cup center)
    const streamPivot = new THREE.Group();
    const streamCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.0, 0.0),
      new THREE.Vector3(-0.11, -0.26, 0.01),
      new THREE.Vector3(-0.18, -0.62, 0.02),
      new THREE.Vector3(-0.22, -1.0, 0.02),
    ]);
    const streamMesh = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(streamCurve, 28, 0.044, 14, false)),
      matMilkStream,
    );
    streamPivot.add(streamMesh);
    streamPivot.visible = false;
    cafeStageGroup.add(streamPivot);

    // 4. Rising Feathered Steam Wisps above the Cup
    const steamGeo = trackGeo(new THREE.PlaneGeometry(0.68, 0.68));
    const steams: { mesh: THREE.Mesh; speed: number; phase: number; baseX: number; baseZ: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const sm = new THREE.Mesh(steamGeo, matSteam);
      const bx = Math.sin(i * 1.9) * 0.48;
      const bz = Math.cos(i * 2.3) * 0.42;
      sm.position.set(bx, 1.15 + (i % 4) * 0.36, bz);
      cafeStageGroup.add(sm);
      steams.push({ mesh: sm, speed: 0.24 + (i % 3) * 0.07, phase: i * 0.85, baseX: bx, baseZ: bz });
    }

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const hoverTarget = { x: 0, y: 0 };

    let phase: 'idle' | 'pour' | 'open' | 'done' = 'idle';
    let phaseStartTime = performance.now();
    let frameId = 0;
    let lastTime = performance.now();
    const pourStartCam = new THREE.Vector3(0, camCfg.camY, camCfg.camZ);
    const openStartCam = new THREE.Vector3(0, camCfg.camY, camCfg.camZ);
    const spoutWorldScratch = new THREE.Vector3();

    const startPourAndEnter = () => {
      if (phase !== 'idle') return;
      phase = 'pour';
      phaseStartTime = performance.now();
      pourStartCam.copy(camera.position);
      setStagePhase('pour');
      playPourAudio();
    };
    triggerPourRef.current = startPourAndEnter;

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
      const hits = raycaster.intersectObject(cafeStageGroup, true);
      if (hits.length > 0 || phase === 'idle') {
        startPourAndEnter();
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

      latteShaderUniforms.uTime.value = t;

      // Gentle curling coffee steam wisps
      steams.forEach((s, idx) => {
        const cycle = (t * s.speed + s.phase) % 2.4;
        const progress = cycle / 2.4;
        s.mesh.position.set(
          s.baseX + Math.sin(t * 1.3 + idx) * 0.12,
          1.08 + progress * 1.65,
          s.baseZ + Math.cos(t * 1.0 + idx) * 0.08,
        );
        const scale = 0.72 + progress * 1.35;
        s.mesh.scale.set(scale, scale * 0.72, scale);
      });

      if (phase === 'idle') {
        const targetYaw = Math.sin(t * 0.28) * 0.07 + hoverTarget.x * 0.14;
        cafeStageGroup.rotation.y = THREE.MathUtils.damp(cafeStageGroup.rotation.y, targetYaw, 3.6, dt);

        pitcherGroup.position.copy(pitcherIdlePos);
        pitcherGroup.rotation.copy(pitcherIdleRot);

        camera.position.x = THREE.MathUtils.damp(camera.position.x, hoverTarget.x * 0.24, 3.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, camCfg.camY + hoverTarget.y * 0.14, 3.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, camCfg.camZ, 3.5, dt);
        camera.lookAt(0, camCfg.lookY, 0);
      } else if (phase === 'pour') {
        const phaseElapsed = (now - phaseStartTime) / 1000;
        const p = getTimelineProgress(phaseElapsed, 2.75);
        const eased = easeInOutCubic(p);

        cafeStageGroup.rotation.y = THREE.MathUtils.damp(cafeStageGroup.rotation.y, 0, 8.0, dt);

        // Barista choreography:
        // 0.00..0.16: Lift pitcher from coaster into pour position above front-center of espresso
        // 0.16..0.86: Pour & wiggle back toward the top heart as base tulip + leaves draw sequentially
        // 0.86..0.98: Lift slightly & pull straight forward toward viewer to slice the crema stem
        const liftP = easeInOutCubic(Math.min(1, p / 0.18));
        const pourTilt = easeInOutCubic(Math.max(0, Math.min(1, (p - 0.1) / 0.16)));
        const artP = Math.max(0, Math.min(1, (p - 0.16) / 0.7));
        const cutP = Math.max(0, Math.min(1, (p - 0.86) / 0.12));

        const activeWiggle = artP > 0 && cutP === 0 ? Math.sin(artP * Math.PI * 10.0) : 0;
        const pourProgress = cutP > 0 ? 0.88 + cutP * 0.12 : artP * 0.88;

        // Track barista spout path: back up slowly during Rosetta leaves, then pull forward on cut
        const targetZ =
          cutP > 0
            ? THREE.MathUtils.lerp(-0.24, 0.24, easeInOutCubic(cutP))
            : THREE.MathUtils.lerp(0.16, -0.24, easeInOutCubic(artP));
        const targetY = 1.44 + Math.sin(liftP * Math.PI) * 0.34 + cutP * 0.14;
        const targetX = 1.32 + activeWiggle * 0.045;

        pitcherGroup.position.set(
          THREE.MathUtils.lerp(pitcherIdlePos.x, targetX, liftP),
          THREE.MathUtils.lerp(pitcherIdlePos.y, targetY, liftP),
          THREE.MathUtils.lerp(pitcherIdlePos.z, targetZ, liftP),
        );
        pitcherGroup.rotation.set(
          THREE.MathUtils.lerp(pitcherIdleRot.x, 0.04, liftP),
          THREE.MathUtils.lerp(pitcherIdleRot.y, -0.06, liftP),
          THREE.MathUtils.lerp(pitcherIdleRot.z, cutP > 0 ? 0.74 : 0.85, pourTilt) + activeWiggle * 0.055,
        );

        // Lock steamed milk ribbon directly onto the pitcher spout tip and pour into active surface point
        const showStream = p > 0.14 && p < 0.97;
        streamPivot.visible = showStream;
        const streamProgress = Math.max(0, Math.min(1, (p - 0.14) / 0.83));
        const liquidY = THREE.MathUtils.lerp(0.858, 0.892, easeInOutCubic(Math.max(0, (p - 0.14) / 0.84)));
        const liquidWorldY = cupGroup.position.y + liquidY;

        if (showStream) {
          cafeStageGroup.updateMatrixWorld(true);
          spoutTipAnchor.getWorldPosition(spoutWorldScratch);
          cafeStageGroup.worldToLocal(spoutWorldScratch);
          streamPivot.position.copy(spoutWorldScratch);

          const dropLen = Math.max(0.22, spoutWorldScratch.y - liquidWorldY);
          const reachFactor = Math.min(1, streamProgress * 5.2);
          const thickness = cutP > 0 ? (1 - cutP * 0.55) * 0.72 : 0.78 + Math.sin(artP * Math.PI) * 0.25;
          streamPivot.scale.set(thickness, dropLen * reachFactor, thickness);

          // Map exact stream impact point onto the latte UV coordinates for live foam splash
          const impactX = spoutWorldScratch.x - 0.22 * dropLen;
          const impactZ = spoutWorldScratch.z + 0.02 * dropLen;
          latteShaderUniforms.uImpactPos.value.set(
            0.5 + impactX / (2 * latteBaseRadius),
            0.5 - impactZ / (2 * latteBaseRadius),
          );
          latteShaderUniforms.uImpactStrength.value =
            Math.min(1, streamProgress * 4.5) * (1 - Math.max(0, (streamProgress - 0.88) / 0.12));
        } else {
          latteShaderUniforms.uImpactStrength.value = 0;
        }

        // Progressive Rosetta art emergence + rising liquid hugging the flared cup wall
        latteShaderUniforms.uPourProgress.value = pourProgress;
        latteShaderUniforms.uRippleAmp.value = showStream ? 0.85 + Math.abs(activeWiggle) * 0.35 : 0.25;
        const riseProgress = Math.max(0, Math.min(1, (p - 0.14) / 0.84));
        latteMesh.position.y = liquidY;
        const radialScale = 1 + riseProgress * 0.0055;
        latteMesh.scale.set(radialScale, radialScale, 1);

        const pourCamY = Math.max(2.38, camCfg.camY * 0.84);
        const pourCamZ = Math.max(3.15, camCfg.camZ * 0.64);
        camera.position.set(
          THREE.MathUtils.lerp(pourStartCam.x, 0, eased),
          THREE.MathUtils.lerp(pourStartCam.y, pourCamY, eased),
          THREE.MathUtils.lerp(pourStartCam.z, pourCamZ, eased),
        );
        camera.lookAt(0, THREE.MathUtils.lerp(camCfg.lookY, 0.9, eased), 0);

        if (p >= 1) {
          phase = 'open';
          phaseStartTime = now;
          openStartCam.copy(camera.position);
          streamPivot.visible = false;
          latteShaderUniforms.uImpactStrength.value = 0;
          latteShaderUniforms.uPourProgress.value = 1;
          setStagePhase('open');
        }
      } else if (phase === 'open') {
        const phaseElapsed = (now - phaseStartTime) / 1000;
        const p = getTimelineProgress(phaseElapsed, 1.2);
        const eased = easeInOutCubic(p);

        // Pitcher gracefully sweeps clear to the right while camera dives into the Rosetta heart
        const retractP = easeInOutCubic(Math.min(1, p * 1.8));
        pitcherGroup.position.set(
          THREE.MathUtils.lerp(1.32, 2.85, retractP),
          THREE.MathUtils.lerp(1.58, 1.98, retractP),
          THREE.MathUtils.lerp(0.24, -0.75, retractP),
        );
        pitcherGroup.rotation.z = THREE.MathUtils.lerp(0.74, -0.08, retractP);

        latteShaderUniforms.uPourProgress.value = 1;
        latteShaderUniforms.uImpactStrength.value = 0;
        latteShaderUniforms.uRippleAmp.value = Math.max(0, (1 - p * 1.8) * 0.3);

        warmFill.position.set(0, 1.65, 0.6);
        warmFill.intensity = 1.4 + eased * 2.2;

        // Smooth overhead dive straight into the creamy Rosetta center
        const diveP = easeInOutCubic(p);
        camera.position.set(
          THREE.MathUtils.lerp(openStartCam.x, 0, diveP),
          THREE.MathUtils.lerp(openStartCam.y, 1.24, diveP),
          THREE.MathUtils.lerp(openStartCam.z, 0.34, diveP),
        );
        camera.fov = THREE.MathUtils.lerp(camCfg.fov, 54, diveP);
        camera.updateProjectionMatrix();
        camera.lookAt(0, 0.88, -0.02);

        const fade = p > 0.68 ? Math.min(1, (p - 0.68) / 0.28) : 0;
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
      espressoCremaTex.dispose();
      rosettaArtTex.dispose();
      rosettaOrderTex.dispose();
      steamTex.dispose();
      contactShadowTex.dispose();
      envTarget.dispose();
      matTableWood.dispose();
      matContactShadow.dispose();
      matCoasterSlate.dispose();
      matWallPlaster.dispose();
      matTimberSlat.dispose();
      matMatteCeramic.dispose();
      matInnerPorcelain.dispose();
      matOrangeGlaze.dispose();
      matPendantGlow.dispose();
      matSteel.dispose();
      matBrass.dispose();
      matBean.dispose();
      matSteam.dispose();
      matMilkStream.dispose();
      matLatteLiquid.dispose();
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
              {CLIENT_CONFIG.cityFocus} · Specialty Coffee & Hospitality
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
            aria-label={soundOn ? 'Mute cafe audio' : 'Enable cafe audio'}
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
            {CLIENT_CONFIG.brandName} · Poured Fresh for Karachi
          </h1>
          <p className="max-w-lg text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Tap the latte cup or pour into it to open {CLIENT_CONFIG.brandName} 8 chapter launch and commercial growth blueprint.
          </p>
          <div className="mt-1 flex w-full sm:w-auto items-center justify-center">
            <button
              type="button"
              onClick={() => triggerPourRef.current()}
              disabled={stagePhase !== 'idle'}
              className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border-2 border-white bg-[#EA580C] px-6 py-2 font-display text-base sm:text-lg font-bold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 whitespace-nowrap shrink-0"
            >
              <span>
                {stagePhase === 'pour'
                  ? 'Pouring Latte Art...'
                  : stagePhase === 'open'
                    ? 'Entering Proposal...'
                    : 'Pour & Enter'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Smooth warm dissolve as camera glides into the latte art heart */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-white transition-opacity duration-150"
        style={{ opacity: diveFadeOpacity }}
      />
    </section>
  );
}
