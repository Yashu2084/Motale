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
 * Note on LatheGeometry UVs when mesh is rotated Math.PI around Y:
 * u = 0.5 corresponds directly to the +Z front center, left-to-right.
 */
export function createTerracottaTextures(
  quality: 'high' | 'low' = 'high'
): TerracottaTextures {
  const size = quality === 'high' ? 1024 : 512;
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

  // Base terracotta fill (#A65337 = rgb(166, 83, 55))
  colorCtx.fillStyle = '#A65337';
  colorCtx.fillRect(0, 0, size, size);

  bumpCtx.fillStyle = '#808080';
  bumpCtx.fillRect(0, 0, size, size);

  // Matte clay base roughness (~0.84 -> rgb 214)
  roughCtx.fillStyle = 'rgb(214, 214, 214)';
  roughCtx.fillRect(0, 0, size, size);

  // Subtle vertical clay firing gradient (slightly warmer / richer near waist & base)
  const vGrad = colorCtx.createLinearGradient(0, 0, 0, size);
  vGrad.addColorStop(0, 'rgba(182, 98, 66, 0.22)');
  vGrad.addColorStop(0.45, 'rgba(166, 83, 55, 0.05)');
  vGrad.addColorStop(0.85, 'rgba(130, 60, 38, 0.18)');
  vGrad.addColorStop(1, 'rgba(110, 50, 32, 0.25)');
  colorCtx.fillStyle = vGrad;
  colorCtx.fillRect(0, 0, size, size);

  // Subtle horizontal potter's wheel micro-striations
  const lineCount = quality === 'high' ? 220 : 120;
  for (let i = 0; i < lineCount; i++) {
    const y = rng() * size;
    const h = (0.5 + rng() * 1.8) * (size / 1024);
    const bright = rng() > 0.5;
    const alpha = 0.025 + rng() * 0.04;
    colorCtx.fillStyle = bright
      ? `rgba(218, 134, 98, ${alpha})`
      : `rgba(98, 42, 24, ${alpha})`;
    colorCtx.fillRect(0, y, size, h);

    const bVal = bright ? 138 : 118;
    bumpCtx.fillStyle = `rgba(${bVal}, ${bVal}, ${bVal}, ${alpha * 3.5})`;
    bumpCtx.fillRect(0, y, size, h);
  }

  // Organic mineral clay grain & earthen speckles
  const speckCount = quality === 'high' ? 24000 : 8000;
  for (let i = 0; i < speckCount; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = (0.4 + rng() * 1.45) * (size / 1024);
    const roll = rng();

    if (roll < 0.42) {
      // Warm lighter clay pore
      colorCtx.fillStyle = `rgba(198, 114, 82, ${0.06 + rng() * 0.09})`;
      bumpCtx.fillStyle = `rgba(165, 165, 165, ${0.14 + rng() * 0.14})`;
      roughCtx.fillStyle = `rgba(228, 228, 228, 0.2)`;
    } else if (roll < 0.86) {
      // Deeper iron-rich terracotta grain
      colorCtx.fillStyle = `rgba(112, 49, 29, ${0.07 + rng() * 0.1})`;
      bumpCtx.fillStyle = `rgba(92, 92, 92, ${0.16 + rng() * 0.15})`;
      roughCtx.fillStyle = `rgba(235, 235, 235, 0.22)`;
    } else if (roll < 0.96) {
      // Subtle warm sandstone mineral fleck
      colorCtx.fillStyle = `rgba(216, 196, 165, ${0.08 + rng() * 0.12})`;
      bumpCtx.fillStyle = `rgba(182, 182, 182, 0.22)`;
      roughCtx.fillStyle = `rgba(190, 190, 190, 0.2)`;
    } else {
      // Dark roasted earth fleck
      colorCtx.fillStyle = `rgba(48, 37, 31, ${0.12 + rng() * 0.14})`;
      bumpCtx.fillStyle = `rgba(74, 74, 74, 0.25)`;
      roughCtx.fillStyle = `rgba(242, 242, 242, 0.25)`;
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

  // Embossed MOTALE branding on front face (u = 0.5, lower-mid belly v ≈ 0.34 -> canvas y ≈ 0.66 * size)
  const brandX = size * 0.5;
  const brandY = size * 0.665;
  const fontSize = Math.round(size * 0.036);
  const letterText = 'M O T A L E';

  // Subtle recessed shadow + raised clay emboss on bumpMap
  bumpCtx.save();
  bumpCtx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  bumpCtx.textAlign = 'center';
  bumpCtx.textBaseline = 'middle';
  // Recessed halo for crisp edge
  bumpCtx.strokeStyle = 'rgba(55, 55, 55, 0.75)';
  bumpCtx.lineWidth = Math.max(2, size * 0.004);
  bumpCtx.strokeText(letterText, brandX, brandY);
  // Raised relief letterform
  bumpCtx.fillStyle = 'rgb(238, 238, 238)';
  bumpCtx.fillText(letterText, brandX, brandY);
  // Minimal terracotta hairline emblem above wordmark
  bumpCtx.fillRect(brandX - size * 0.025, brandY - fontSize * 0.9, size * 0.05, Math.max(1.5, size * 0.0022));
  bumpCtx.restore();

  // Subtle tonal warmth & shadow on colorMap so emboss stays legible at all angles
  colorCtx.save();
  colorCtx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  colorCtx.textAlign = 'center';
  colorCtx.textBaseline = 'middle';
  colorCtx.fillStyle = 'rgba(72, 30, 17, 0.35)';
  colorCtx.fillText(letterText, brandX, brandY + size * 0.0016);
  colorCtx.fillStyle = 'rgba(202, 118, 86, 0.65)';
  colorCtx.fillText(letterText, brandX, brandY);
  colorCtx.fillStyle = 'rgba(216, 196, 165, 0.38)';
  colorCtx.fillRect(brandX - size * 0.025, brandY - fontSize * 0.9, size * 0.05, Math.max(1.5, size * 0.002));
  colorCtx.restore();

  // Slightly smoother specular polish on raised embossed letters
  roughCtx.save();
  roughCtx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  roughCtx.textAlign = 'center';
  roughCtx.textBaseline = 'middle';
  roughCtx.fillStyle = 'rgb(155, 155, 155)';
  roughCtx.fillText(letterText, brandX, brandY);
  roughCtx.restore();

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.ClampToEdgeWrapping;
  colorMap.anisotropy = quality === 'high' ? 8 : 2;
  colorMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.anisotropy = quality === 'high' ? 8 : 2;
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
 * Procedural brushed stainless steel maps for bottom base & metallic sealing ring.
 */
export function createBrushedSteelMaps(
  quality: 'high' | 'low' = 'high'
): SteelTextures {
  const size = quality === 'high' ? 512 : 256;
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

  colorCtx.fillStyle = '#D2D4D1';
  colorCtx.fillRect(0, 0, size, size);

  roughCtx.fillStyle = 'rgb(72, 72, 72)';
  roughCtx.fillRect(0, 0, size, size);

  bumpCtx.fillStyle = '#808080';
  bumpCtx.fillRect(0, 0, size, size);

  const streakCount = quality === 'high' ? 900 : 400;
  for (let i = 0; i < streakCount; i++) {
    const y = rng() * size;
    const h = 0.6 + rng() * 1.1;
    const light = rng() > 0.48;
    const alpha = 0.04 + rng() * 0.09;

    colorCtx.fillStyle = light
      ? `rgba(244, 245, 242, ${alpha})`
      : `rgba(142, 146, 148, ${alpha})`;
    colorCtx.fillRect(0, y, size, h);

    const rVal = light ? 52 : 98;
    roughCtx.fillStyle = `rgba(${rVal}, ${rVal}, ${rVal}, ${alpha * 2.2})`;
    roughCtx.fillRect(0, y, size, h);

    const bVal = light ? 142 : 114;
    bumpCtx.fillStyle = `rgba(${bVal}, ${bVal}, ${bVal}, ${alpha * 2.5})`;
    bumpCtx.fillRect(0, y, size, h);
  }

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

  return {
    colorMap,
    roughnessMap,
    bumpMap,
    dispose: () => {
      colorMap.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
    },
  };
}
