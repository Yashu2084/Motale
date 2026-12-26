import * as THREE from 'three';

export interface TerracottaTextures {
  bodyColorMap: THREE.CanvasTexture;
  bodyBumpMap: THREE.CanvasTexture;
  bodyRoughnessMap: THREE.CanvasTexture;
  capColorMap: THREE.CanvasTexture;
  capBumpMap: THREE.CanvasTexture;
  capRoughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface SteelTextures {
  colorMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  undersideMap: THREE.CanvasTexture;
  dispose: () => void;
}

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
 * Draws the signature MOTALE triple-arch emblem onto a 2D canvas context.
 */
function drawTripleArchEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  bottomY: number,
  outerRadius: number,
  legHeight: number,
  strokeWidth: number
) {
  ctx.save();
  ctx.lineWidth = strokeWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const scales = [1.0, 0.68, 0.36];
  for (const s of scales) {
    const r = outerRadius * s;
    const h = legHeight * (0.65 + 0.35 * s);
    ctx.beginPath();
    ctx.moveTo(cx - r, bottomY);
    ctx.lineTo(cx - r, bottomY - h);
    ctx.arc(cx, bottomY - h, r, Math.PI, 0, false);
    ctx.lineTo(cx + r, bottomY);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Generates fine matte mineral-pebbled terracotta textures matching the
 * MOTALE Terracotta Bottle Showcase reference image:
 * - Rich terracotta-orange (#BD5C31) with fine sand-cast tactile micro-relief
 * - Sweeping organic contour groove shading
 * - Signature triple-arch emblem + spaced MOTALE wordmark on upper chest
 * - Separate tileable cap/handle grain maps without logo
 */
export function createTerracottaTextures(
  quality: 'high' | 'low' = 'high'
): TerracottaTextures {
  const size = quality === 'high' ? 2048 : 512;
  const rng = mulberry32(20261226);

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

  // Rich deep terracotta-orange core tone (calibrated for ACESFilmic studio lights to match reference)
  colorCtx.fillStyle = '#9F4420';
  colorCtx.fillRect(0, 0, size, size);

  bumpCtx.fillStyle = '#808080';
  bumpCtx.fillRect(0, 0, size, size);

  // Matte tactile roughness (~0.85 -> rgb 217)
  roughCtx.fillStyle = 'rgb(217, 217, 217)';
  roughCtx.fillRect(0, 0, size, size);

  // Subtle vertical warmth modulation
  const vGrad = colorCtx.createLinearGradient(0, 0, 0, size);
  vGrad.addColorStop(0, 'rgba(178, 82, 40, 0.14)');
  vGrad.addColorStop(0.5, 'rgba(159, 68, 32, 0.04)');
  vGrad.addColorStop(1, 'rgba(116, 45, 19, 0.18)');
  colorCtx.fillStyle = vGrad;
  colorCtx.fillRect(0, 0, size, size);

  // Dense, uniform sand-cast mineral micro-pebbling (reference bottle texture)
  const grainCount = quality === 'high' ? 140000 : 18000;
  for (let i = 0; i < grainCount; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = (0.35 + rng() * 0.95) * (size / 1024);
    const roll = rng();

    if (roll < 0.48) {
      colorCtx.fillStyle = `rgba(188, 92, 50, ${0.07 + rng() * 0.08})`;
      bumpCtx.fillStyle = `rgba(168, 168, 168, ${0.18 + rng() * 0.16})`;
      roughCtx.fillStyle = 'rgba(222, 222, 222, 0.22)';
    } else if (roll < 0.94) {
      colorCtx.fillStyle = `rgba(112, 42, 18, ${0.07 + rng() * 0.09})`;
      bumpCtx.fillStyle = `rgba(88, 88, 88, ${0.18 + rng() * 0.16})`;
      roughCtx.fillStyle = 'rgba(232, 232, 232, 0.24)';
    } else {
      colorCtx.fillStyle = `rgba(205, 118, 72, ${0.05 + rng() * 0.06})`;
      bumpCtx.fillStyle = 'rgba(190, 190, 190, 0.2)';
      roughCtx.fillStyle = 'rgba(196, 196, 196, 0.2)';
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

  // Clone clean pebbled texture for cap & sculpted loop handle BEFORE drawing body grooves/logo
  const capSize = quality === 'high' ? 512 : 256;
  const capColorCanvas = document.createElement('canvas');
  capColorCanvas.width = capSize;
  capColorCanvas.height = capSize;
  capColorCanvas.getContext('2d')!.drawImage(colorCanvas, 0, 0, capSize, capSize);

  const capBumpCanvas = document.createElement('canvas');
  capBumpCanvas.width = capSize;
  capBumpCanvas.height = capSize;
  capBumpCanvas.getContext('2d')!.drawImage(bumpCanvas, 0, 0, capSize, capSize);

  const capRoughCanvas = document.createElement('canvas');
  capRoughCanvas.width = capSize;
  capRoughCanvas.height = capSize;
  capRoughCanvas.getContext('2d')!.drawImage(roughCanvas, 0, 0, capSize, capSize);

  // Flowing sculptural contour grooves on front/side body (matching reference showcase curves)
  // Remember: u = 0.5 is +Z front, canvasY = (1 - v) * size
  const drawSculptGroove = (
    pts: Array<[number, number]>,
    widthPx: number
  ) => {
    const toPx = ([u, v]: [number, number]): [number, number] => [
      u * size,
      (1 - v) * size,
    ];
    const [p0, p1, p2, p3] = pts.map(toPx);

    // Subtle dark recessed crevice in colorMap
    colorCtx.save();
    colorCtx.beginPath();
    colorCtx.moveTo(p0[0], p0[1]);
    colorCtx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
    colorCtx.strokeStyle = 'rgba(105, 40, 18, 0.24)';
    colorCtx.lineWidth = widthPx;
    colorCtx.lineCap = 'round';
    colorCtx.stroke();

    // Soft bright lip highlight beside groove
    colorCtx.beginPath();
    colorCtx.moveTo(p0[0] + widthPx * 0.45, p0[1] - widthPx * 0.3);
    colorCtx.bezierCurveTo(
      p1[0] + widthPx * 0.45,
      p1[1] - widthPx * 0.3,
      p2[0] + widthPx * 0.45,
      p2[1] - widthPx * 0.3,
      p3[0] + widthPx * 0.45,
      p3[1] - widthPx * 0.3
    );
    colorCtx.strokeStyle = 'rgba(224, 134, 88, 0.16)';
    colorCtx.lineWidth = widthPx * 0.7;
    colorCtx.stroke();
    colorCtx.restore();

    // Crisp recessed groove in bumpMap
    bumpCtx.save();
    bumpCtx.beginPath();
    bumpCtx.moveTo(p0[0], p0[1]);
    bumpCtx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
    bumpCtx.strokeStyle = 'rgba(42, 42, 42, 0.75)';
    bumpCtx.lineWidth = widthPx * 1.15;
    bumpCtx.lineCap = 'round';
    bumpCtx.stroke();
    bumpCtx.restore();
  };

  // Curve 1: Sweeping diagonal flow from left shoulder across waist to lower-right
  drawSculptGroove(
    [
      [0.37, 0.62],
      [0.425, 0.46],
      [0.48, 0.24],
      [0.54, 0.03],
    ],
    size * 0.0024
  );

  // Curve 2: Flowing secondary arc rising from lower-mid across right waist/shoulder
  drawSculptGroove(
    [
      [0.46, 0.04],
      [0.475, 0.22],
      [0.54, 0.36],
      [0.64, 0.42],
    ],
    size * 0.0022
  );

  // Signature MOTALE triple-arch emblem + wordmark on upper chest (u = 0.5, v ≈ 0.68 -> canvasY ≈ 0.32)
  const brandX = size * 0.5;
  const emblemBottomY = size * 0.304;
  const wordmarkY = size * 0.334;
  const fontSize = Math.round(size * 0.0265);
  const letterText = 'M O T A L E';

  // Debossed crisp dark earth-brown ink + recessed bump relief
  colorCtx.save();
  colorCtx.strokeStyle = '#22150E';
  drawTripleArchEmblem(
    colorCtx,
    brandX,
    emblemBottomY,
    size * 0.0205,
    size * 0.0145,
    Math.max(2.0, size * 0.0021)
  );
  colorCtx.font = `600 ${fontSize}px "DM Sans", "Helvetica Neue", Arial, sans-serif`;
  colorCtx.textAlign = 'center';
  colorCtx.textBaseline = 'middle';
  colorCtx.fillStyle = '#22150E';
  colorCtx.fillText(letterText, brandX, wordmarkY);
  colorCtx.restore();

  // Subtle deboss in bumpMap
  bumpCtx.save();
  bumpCtx.strokeStyle = 'rgb(64, 64, 64)';
  drawTripleArchEmblem(
    bumpCtx,
    brandX,
    emblemBottomY,
    size * 0.0205,
    size * 0.0145,
    Math.max(2.2, size * 0.0022)
  );
  bumpCtx.font = `600 ${fontSize}px "DM Sans", "Helvetica Neue", Arial, sans-serif`;
  bumpCtx.textAlign = 'center';
  bumpCtx.textBaseline = 'middle';
  bumpCtx.fillStyle = 'rgb(68, 68, 68)';
  bumpCtx.fillText(letterText, brandX, wordmarkY);
  bumpCtx.restore();

  const bodyColorMap = new THREE.CanvasTexture(colorCanvas);
  bodyColorMap.colorSpace = THREE.SRGBColorSpace;
  bodyColorMap.wrapS = THREE.RepeatWrapping;
  bodyColorMap.wrapT = THREE.ClampToEdgeWrapping;
  bodyColorMap.anisotropy = quality === 'high' ? 12 : 2;
  bodyColorMap.needsUpdate = true;

  const bodyBumpMap = new THREE.CanvasTexture(bumpCanvas);
  bodyBumpMap.wrapS = THREE.RepeatWrapping;
  bodyBumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bodyBumpMap.anisotropy = quality === 'high' ? 12 : 2;
  bodyBumpMap.needsUpdate = true;

  const bodyRoughnessMap = new THREE.CanvasTexture(roughCanvas);
  bodyRoughnessMap.wrapS = THREE.RepeatWrapping;
  bodyRoughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  bodyRoughnessMap.needsUpdate = true;

  const makeTileTex = (canvas: HTMLCanvasElement, isColor = false) => {
    const t = new THREE.CanvasTexture(canvas);
    if (isColor) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
    t.anisotropy = quality === 'high' ? 8 : 2;
    t.needsUpdate = true;
    return t;
  };

  const capColorMap = makeTileTex(capColorCanvas, true);
  const capBumpMap = makeTileTex(capBumpCanvas);
  const capRoughnessMap = makeTileTex(capRoughCanvas);

  return {
    bodyColorMap,
    bodyBumpMap,
    bodyRoughnessMap,
    capColorMap,
    capBumpMap,
    capRoughnessMap,
    dispose: () => {
      bodyColorMap.dispose();
      bodyBumpMap.dispose();
      bodyRoughnessMap.dispose();
      capColorMap.dispose();
      capBumpMap.dispose();
      capRoughnessMap.dispose();
    },
  };
}

/**
 * Procedural brushed stainless steel maps + underside triple-arch MOTALE emblem.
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

  colorCtx.fillStyle = '#D5D7D4';
  colorCtx.fillRect(0, 0, size, size);

  roughCtx.fillStyle = 'rgb(64, 64, 64)';
  roughCtx.fillRect(0, 0, size, size);

  bumpCtx.fillStyle = '#808080';
  bumpCtx.fillRect(0, 0, size, size);

  const streakCount = quality === 'high' ? 1600 : 420;
  for (let i = 0; i < streakCount; i++) {
    const y = rng() * size;
    const h = (0.5 + rng() * 1.0) * (size / 512);
    const light = rng() > 0.48;
    const alpha = 0.04 + rng() * 0.09;

    colorCtx.fillStyle = light
      ? `rgba(248, 249, 246, ${alpha})`
      : `rgba(130, 134, 138, ${alpha})`;
    colorCtx.fillRect(0, y, size, h);

    const rVal = light ? 44 : 92;
    roughCtx.fillStyle = `rgba(${rVal}, ${rVal}, ${rVal}, ${alpha * 2.2})`;
    roughCtx.fillRect(0, y, size, h);

    const bVal = light ? 142 : 114;
    bumpCtx.fillStyle = `rgba(${bVal}, ${bVal}, ${bVal}, ${alpha * 2.4})`;
    bumpCtx.fillRect(0, y, size, h);
  }

  // Radial brushed underside disc with laser-etched triple-arch MOTALE emblem (reference inset)
  const uSize = quality === 'high' ? 1024 : 512;
  const undersideCanvas = document.createElement('canvas');
  undersideCanvas.width = uSize;
  undersideCanvas.height = uSize;
  const uCtx = undersideCanvas.getContext('2d')!;
  const cx = uSize / 2;
  const cy = uSize / 2;

  const radGrad = uCtx.createRadialGradient(
    cx,
    cy,
    uSize * 0.04,
    cx,
    cy,
    uSize * 0.5
  );
  radGrad.addColorStop(0, '#DCDEDB');
  radGrad.addColorStop(0.62, '#C7CAC6');
  radGrad.addColorStop(0.92, '#AEB2AF');
  radGrad.addColorStop(1, '#989C9A');
  uCtx.fillStyle = radGrad;
  uCtx.fillRect(0, 0, uSize, uSize);

  for (let r = 8; r < uSize * 0.48; r += uSize / 210) {
    uCtx.beginPath();
    uCtx.arc(cx, cy, r, 0, Math.PI * 2);
    uCtx.strokeStyle =
      rng() > 0.5 ? 'rgba(255,255,255,0.1)' : 'rgba(65,68,72,0.08)';
    uCtx.lineWidth = Math.max(1, uSize / 640);
    uCtx.stroke();
  }

  // Centered laser-etched triple-arch MOTALE emblem
  uCtx.strokeStyle = 'rgba(42, 34, 30, 0.55)';
  drawTripleArchEmblem(
    uCtx,
    cx,
    cy + uSize * 0.11,
    uSize * 0.125,
    uSize * 0.085,
    uSize * 0.015
  );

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
