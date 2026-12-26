import * as THREE from 'three';

export interface TerracottaTextures {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface SteelTextures {
  colorMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  undersideMap: THREE.CanvasTexture;
  dispose: () => void;
}

/** Deterministic pseudo-random generator for reproducible clay grain */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Procedural terracotta clay maps + embossed MOTALE branding on the front (+Z) face.
 * Note on LatheGeometry UVs when phiStart = Math.PI:
 * u = 0.5 corresponds directly to the +Z front center, left-to-right.
 */
export function createTerracottaTextures(
  quality: 'high' | 'low' = 'high'
): TerracottaTextures {
  const size = quality === 'high' ? 2048 : 512;
  const rng = mulberry32(20260412);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const colorCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d')!;

  // Base terracotta fill (#A65337)
  colorCtx.fillStyle = '#A65337';
  colorCtx.fillRect(0, 0, size, size);

  bumpCtx.fillStyle = '#808080';
  bumpCtx.fillRect(0, 0, size, size);

  // Matte clay base roughness (~0.85 -> rgb 216)
  roughCtx.fillStyle = 'rgb(216, 216, 216)';
  roughCtx.fillRect(0, 0, size, size);

  // Subtle vertical clay kiln firing gradient (warmer shoulder, richer iron tone near base)
  const vGrad = colorCtx.createLinearGradient(0, 0, 0, size);
  vGrad.addColorStop(0, 'rgba(186, 102, 69, 0.24)');
  vGrad.addColorStop(0.42, 'rgba(166, 83, 55, 0.06)');
  vGrad.addColorStop(0.84, 'rgba(132, 62, 39, 0.18)');
  vGrad.addColorStop(1, 'rgba(108, 49, 31, 0.26)');
  colorCtx.fillStyle = vGrad;
  colorCtx.fillRect(0, 0, size, size);

  // Subtle horizontal potter's wheel micro-striations
  const lineCount = quality === 'high' ? 320 : 120;
  for (let i = 0; i < lineCount; i++) {
    const y = rng() * size;
    const h = (0.6 + rng() * 2.0) * (size / 1024);
    const bright = rng() > 0.5;
    const alpha = 0.024 + rng() * 0.038;
    colorCtx.fillStyle = bright
      ? `rgba(222, 138, 102, ${alpha})`
      : `rgba(94, 40, 23, ${alpha})`;
    colorCtx.fillRect(0, y, size, h);

    const bVal = bright ? 140 : 116;
    bumpCtx.fillStyle = `rgba(${bVal}, ${bVal}, ${bVal}, ${alpha * 3.4})`;
    bumpCtx.fillRect(0, y, size, h);
  }

  // Organic mineral clay grain & earthen speckles
  const speckCount = quality === 'high' ? 48000 : 8500;
  for (let i = 0; i < speckCount; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = (0.4 + rng() * 1.45) * (size / 1024);
    const roll = rng();

    if (roll < 0.42) {
      // Warm lighter clay pore
      colorCtx.fillStyle = `rgba(202, 118, 86, ${0.06 + rng() * 0.09})`;
      bumpCtx.fillStyle = `rgba(168, 168, 168, ${0.15 + rng() * 0.14})`;
      roughCtx.fillStyle = 'rgba(228, 228, 228, 0.2)';
    } else if (roll < 0.86) {
      // Deeper iron-rich terracotta grain
      colorCtx.fillStyle = `rgba(110, 48, 28, ${0.07 + rng() * 0.1})`;
      bumpCtx.fillStyle = `rgba(88, 88, 88, ${0.16 + rng() * 0.15})`;
      roughCtx.fillStyle = 'rgba(236, 236, 236, 0.22)';
    } else if (roll < 0.96) {
      // Subtle warm sandstone mineral fleck
      colorCtx.fillStyle = `rgba(216, 196, 165, ${0.08 + rng() * 0.11})`;
      bumpCtx.fillStyle = 'rgba(184, 184, 184, 0.22)';
      roughCtx.fillStyle = 'rgba(188, 188, 188, 0.2)';
    } else {
      // Dark roasted earth mineral pinpoint
      colorCtx.fillStyle = `rgba(48, 37, 31, ${0.12 + rng() * 0.14})`;
      bumpCtx.fillStyle = 'rgba(70, 70, 70, 0.25)';
      roughCtx.fillStyle = 'rgba(244, 244, 244, 0.24)';
    }

    colorCtx.beginPath();
    colorCtx.arc(x, y, r, 0, Math.PI * 2);
    colorCtx.fill();

    bumpCtx.beginPath();
    bumpCtx.arc(x, y, r, 0, Math.PI * 2);
    bumpCtx.fill();

    roughCtx.beginPath();
    roughCtx.arc(x, y, r, 0, Math.PI * 2);
    roughCtx.fill();
  }

  // Embossed MOTALE branding on front face (u = 0.5, lower-mid belly)
  const brandX = size * 0.5;
  const brandY = size * 0.662;
  const fontSize = Math.round(size * 0.036);
  const letterText = 'M O T A L E';

  // Crisp recessed edge + raised clay emboss on bumpMap
  bumpCtx.save();
  bumpCtx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  bumpCtx.textAlign = 'center';
  bumpCtx.textBaseline = 'middle';
  bumpCtx.strokeStyle = 'rgba(46, 46, 46, 0.8)';
  bumpCtx.lineWidth = Math.max(2, size * 0.0038);
  bumpCtx.strokeText(letterText, brandX, brandY);
  bumpCtx.fillStyle = 'rgb(244, 244, 244)';
  bumpCtx.fillText(letterText, brandX, brandY);
  bumpCtx.fillRect(
    brandX - size * 0.026,
    brandY - fontSize * 0.92,
    size * 0.052,
    Math.max(1.5, size * 0.0022)
  );
  bumpCtx.restore();

  // Subtle tonal warmth & drop shadow on colorMap so emboss stays legible under grazing light
  colorCtx.save();
  colorCtx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  colorCtx.textAlign = 'center';
  colorCtx.textBaseline = 'middle';
  colorCtx.fillStyle = 'rgba(62, 24, 13, 0.42)';
  colorCtx.fillText(letterText, brandX, brandY + size * 0.0017);
  colorCtx.fillStyle = 'rgba(212, 128, 94, 0.72)';
  colorCtx.fillText(letterText, brandX, brandY);
  colorCtx.fillStyle = 'rgba(216, 196, 165, 0.46)';
  colorCtx.fillRect(
    brandX - size * 0.026,
    brandY - fontSize * 0.92,
    size * 0.052,
    Math.max(1.5, size * 0.002)
  );
  colorCtx.restore();

  // Slightly smoother specular polish on raised embossed letters
  roughCtx.save();
  roughCtx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  roughCtx.textAlign = 'center';
  roughCtx.textBaseline = 'middle';
  roughCtx.fillStyle = 'rgb(148, 148, 148)';
  roughCtx.fillText(letterText, brandX, brandY);
  roughCtx.restore();

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.ClampToEdgeWrapping;
  colorMap.anisotropy = quality === 'high' ? 12 : 2;
  colorMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.anisotropy = quality === 'high' ? 12 : 2;
  bumpMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  roughnessMap.needsUpdate = true;

  return {
    colorMap,
    bumpMap,
    roughnessMap,
    dispose: () => {
      colorMap.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Procedural brushed stainless steel maps + radial laser-etched underside base stamp.
 */
export function createBrushedSteelMaps(
  quality: 'high' | 'low' = 'high'
): SteelTextures {
  const size = quality === 'high' ? 1024 : 256;
  const rng = mulberry32(90210);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const colorCtx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext('2d')!;

  colorCtx.fillStyle = '#D4D6D3';
  colorCtx.fillRect(0, 0, size, size);

  roughCtx.fillStyle = 'rgb(68, 68, 68)';
  roughCtx.fillRect(0, 0, size, size);

  bumpCtx.fillStyle = '#808080';
  bumpCtx.fillRect(0, 0, size, size);

  const streakCount = quality === 'high' ? 1400 : 400;
  for (let i = 0; i < streakCount; i++) {
    const y = rng() * size;
    const h = (0.55 + rng() * 1.1) * (size / 512);
    const light = rng() > 0.48;
    const alpha = 0.04 + rng() * 0.09;

    colorCtx.fillStyle = light
      ? `rgba(246, 247, 244, ${alpha})`
      : `rgba(136, 140, 144, ${alpha})`;
    colorCtx.fillRect(0, y, size, h);

    const rVal = light ? 48 : 96;
    roughCtx.fillStyle = `rgba(${rVal}, ${rVal}, ${rVal}, ${alpha * 2.2})`;
    roughCtx.fillRect(0, y, size, h);

    const bVal = light ? 142 : 114;
    bumpCtx.fillStyle = `rgba(${bVal}, ${bVal}, ${bVal}, ${alpha * 2.5})`;
    bumpCtx.fillRect(0, y, size, h);
  }

  // Radial brushed underside disc with subtle engraved mark
  const uSize = quality === 'high' ? 1024 : 512;
  const undersideCanvas = document.createElement('canvas');
  undersideCanvas.width = uSize;
  undersideCanvas.height = uSize;
  const uCtx = undersideCanvas.getContext('2d')!;
  const cx = uSize / 2;
  const cy = uSize / 2;

  const radGrad = uCtx.createRadialGradient(cx, cy, uSize * 0.04, cx, cy, uSize * 0.5);
  radGrad.addColorStop(0, '#DCDEDB');
  radGrad.addColorStop(0.55, '#C7CAC7');
  radGrad.addColorStop(0.92, '#AEB2B0');
  radGrad.addColorStop(1, '#969A98');
  uCtx.fillStyle = radGrad;
  uCtx.fillRect(0, 0, uSize, uSize);

  // Concentric lathe brushing lines
  for (let r = 8; r < uSize * 0.48; r += uSize / 190) {
    uCtx.beginPath();
    uCtx.arc(cx, cy, r, 0, Math.PI * 2);
    uCtx.strokeStyle =
      rng() > 0.5 ? 'rgba(255,255,255,0.09)' : 'rgba(70,74,78,0.08)';
    uCtx.lineWidth = Math.max(1, uSize / 600);
    uCtx.stroke();
  }

  // Subtle laser-etched underside mark
  uCtx.save();
  uCtx.strokeStyle = 'rgba(48, 37, 31, 0.34)';
  uCtx.lineWidth = Math.max(1.5, uSize * 0.003);
  uCtx.beginPath();
  uCtx.arc(cx, cy, uSize * 0.36, 0, Math.PI * 2);
  uCtx.stroke();

  uCtx.fillStyle = 'rgba(48, 37, 31, 0.48)';
  uCtx.textAlign = 'center';
  uCtx.textBaseline = 'middle';
  uCtx.font = `600 ${Math.round(uSize * 0.068)}px Georgia, "Times New Roman", serif`;
  uCtx.fillText('M O T A L E', cx, cy - uSize * 0.045);

  uCtx.font = `500 ${Math.round(uSize * 0.032)}px sans-serif`;
  uCtx.fillStyle = 'rgba(48, 37, 31, 0.38)';
  uCtx.fillText('SCULPTURAL FORM · 1 LITRE', cx, cy + uSize * 0.055);
  uCtx.restore();

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.anisotropy = quality === 'high' ? 8 : 2;
  colorMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.needsUpdate = true;

  const undersideMap = new THREE.CanvasTexture(undersideCanvas);
  undersideMap.colorSpace = THREE.SRGBColorSpace;
  undersideMap.anisotropy = quality === 'high' ? 8 : 2;
  undersideMap.needsUpdate = true;

  return {
    colorMap,
    roughnessMap,
    bumpMap,
    undersideMap,
    dispose: () => {
      colorMap.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
      undersideMap.dispose();
    },
  };
}
