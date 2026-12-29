import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export interface PBRSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/** 1. Warm Terracotta / Coral-Sandstone Exterior Brick PBR */
export function createBrickPBR(repeatX = 4, repeatY = 2.6): PBRSet {
  const w = 512;
  const h = 512;
  const [cMap, mCtx] = makeCanvas(w, h);
  const [cBump, bCtx] = makeCanvas(w, h);
  const [cRough, rCtx] = makeCanvas(w, h);

  // Mortar base
  mCtx.fillStyle = '#EAE0D2';
  mCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#383838';
  bCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#E8E8E8';
  rCtx.fillRect(0, 0, w, h);

  const brickColors = ['#D97A64', '#CE6B55', '#E08E72', '#C96857', '#D6846C', '#E49C7E'];
  const rows = 8;
  const cols = 4;
  const bw = w / cols;
  const bh = h / rows;
  const gap = 5;

  let seed = 17;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let row = 0; row < rows; row++) {
    const offset = row % 2 === 0 ? 0 : bw / 2;
    for (let col = -1; col <= cols; col++) {
      const x = col * bw + offset + gap / 2;
      const y = row * bh + gap / 2;
      const rw = bw - gap;
      const rh = bh - gap;

      mCtx.fillStyle = brickColors[Math.floor(rand() * brickColors.length)];
      mCtx.fillRect(x, y, rw, rh);

      // Subtle brick micro-grain
      for (let i = 0; i < 42; i++) {
        mCtx.fillStyle = rand() > 0.5 ? 'rgba(255,245,230,0.08)' : 'rgba(90,35,20,0.1)';
        mCtx.fillRect(x + rand() * rw, y + rand() * rh, 6 + rand() * 14, 2 + rand() * 5);
      }

      const bumpVal = Math.floor(185 + rand() * 55);
      bCtx.fillStyle = `rgb(${bumpVal},${bumpVal},${bumpVal})`;
      bCtx.fillRect(x, y, rw, rh);

      const roughVal = Math.floor(175 + rand() * 55);
      rCtx.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
      rCtx.fillRect(x, y, rw, rh);
    }
  }

  return {
    map: finalizeTexture(cMap, repeatX, repeatY, true),
    bumpMap: finalizeTexture(cBump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(cRough, repeatX, repeatY, false),
  };
}

/** 2. Warm Honey-Oak Plank Floor PBR (with polished wet-varnish roughness streaks) */
export function createWoodFloorPBR(repeatX = 4, repeatY = 12): PBRSet {
  const w = 512;
  const h = 512;
  const [cMap, mCtx] = makeCanvas(w, h);
  const [cBump, bCtx] = makeCanvas(w, h);
  const [cRough, rCtx] = makeCanvas(w, h);

  const plankTones = ['#CFA175', '#C69668', '#D7AE84', '#B9885B', '#CE9D70'];
  const planks = 6;
  const pw = w / planks;

  let seed = 91;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < planks; i++) {
    const x = i * pw;
    mCtx.fillStyle = plankTones[i % plankTones.length];
    mCtx.fillRect(x, 0, pw, h);

    bCtx.fillStyle = '#C8C8C8';
    bCtx.fillRect(x, 0, pw, h);

    // Polished varnish sheen (lower roughness = shinier wet reflection!)
    const baseRough = Math.floor(58 + rand() * 48);
    rCtx.fillStyle = `rgb(${baseRough},${baseRough},${baseRough})`;
    rCtx.fillRect(x, 0, pw, h);

    // Wood grain lines
    for (let g = 0; g < 36; g++) {
      const gx = x + rand() * pw;
      mCtx.strokeStyle = rand() > 0.45 ? 'rgba(110,64,28,0.14)' : 'rgba(255,232,200,0.12)';
      mCtx.lineWidth = 1 + rand() * 1.8;
      mCtx.beginPath();
      mCtx.moveTo(gx, 0);
      mCtx.bezierCurveTo(gx + (rand() - 0.5) * 14, h * 0.35, gx + (rand() - 0.5) * 14, h * 0.7, gx, h);
      mCtx.stroke();

      bCtx.strokeStyle = 'rgba(80,80,80,0.22)';
      bCtx.lineWidth = 1;
      bCtx.beginPath();
      bCtx.moveTo(gx, 0);
      bCtx.lineTo(gx, h);
      bCtx.stroke();
    }

    // Plank seam
    mCtx.fillStyle = '#734B2B';
    mCtx.fillRect(x, 0, 3, h);
    bCtx.fillStyle = '#202020';
    bCtx.fillRect(x, 0, 3, h);
    rCtx.fillStyle = '#DCDCDC';
    rCtx.fillRect(x, 0, 3, h);

    // Cross joint
    const jy = Math.floor(rand() * (h - 80)) + 40;
    mCtx.fillStyle = '#734B2B';
    mCtx.fillRect(x, jy, pw, 2.5);
    bCtx.fillStyle = '#202020';
    bCtx.fillRect(x, jy, pw, 2.5);
  }

  return {
    map: finalizeTexture(cMap, repeatX, repeatY, true),
    bumpMap: finalizeTexture(cBump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(cRough, repeatX, repeatY, false),
  };
}

/** 3. Soft Matte Warm Ivory Plaster Wall PBR */
export function createPlasterPBR(repeatX = 3, repeatY = 2): PBRSet {
  const w = 256;
  const h = 256;
  const [cMap, mCtx] = makeCanvas(w, h);
  const [cBump, bCtx] = makeCanvas(w, h);
  const [cRough, rCtx] = makeCanvas(w, h);

  mCtx.fillStyle = '#FAF5EE';
  mCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#999999';
  bCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#DCDCDC';
  rCtx.fillRect(0, 0, w, h);

  let seed = 43;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 650; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rad = 2 + rand() * 14;
    mCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(220,205,185,0.12)';
    mCtx.beginPath();
    mCtx.arc(x, y, rad, 0, Math.PI * 2);
    mCtx.fill();

    const bv = Math.floor(125 + (rand() - 0.5) * 45);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 3, 3);
  }

  return {
    map: finalizeTexture(cMap, repeatX, repeatY, true),
    bumpMap: finalizeTexture(cBump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(cRough, repeatX, repeatY, false),
  };
}

/** 4. Wet Cobblestone Courtyard PBR (reflective rain puddles!) */
export function createWetStonePBR(repeatX = 5, repeatY = 5): PBRSet {
  const w = 512;
  const h = 512;
  const [cMap, mCtx] = makeCanvas(w, h);
  const [cBump, bCtx] = makeCanvas(w, h);
  const [cRough, rCtx] = makeCanvas(w, h);

  mCtx.fillStyle = '#8C929C';
  mCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#303030';
  bCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#B8B8B8';
  rCtx.fillRect(0, 0, w, h);

  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const rows = 6;
  const cols = 6;
  const sw = w / cols;
  const sh = h / rows;

  for (let r = 0; r < rows; r++) {
    const ox = r % 2 === 0 ? 0 : sw / 2;
    for (let c = -1; c <= cols; c++) {
      const x = c * sw + ox + 4;
      const y = r * sh + 4;
      const rw = sw - 8;
      const rh = sh - 8;
      const shade = Math.floor(175 + rand() * 38);
      mCtx.fillStyle = `rgb(${shade},${shade - 2},${shade + 4})`;
      mCtx.beginPath();
      mCtx.roundRect(x, y, rw, rh, 8);
      mCtx.fill();

      bCtx.fillStyle = '#CCCCCC';
      bCtx.beginPath();
      bCtx.roundRect(x, y, rw, rh, 8);
      bCtx.fill();
    }
  }

  // Glossy wet puddle zones (very dark roughness = mirror-like reflection!)
  for (let p = 0; p < 5; p++) {
    const px = 60 + rand() * (w - 120);
    const py = 60 + rand() * (h - 120);
    const rad = 55 + rand() * 75;
    const rg = rCtx.createRadialGradient(px, py, 8, px, py, rad);
    rg.addColorStop(0, 'rgba(18,18,18,0.95)');
    rg.addColorStop(0.65, 'rgba(35,35,35,0.65)');
    rg.addColorStop(1, 'rgba(180,180,180,0)');
    rCtx.fillStyle = rg;
    rCtx.beginPath();
    rCtx.arc(px, py, rad, 0, Math.PI * 2);
    rCtx.fill();
  }

  return {
    map: finalizeTexture(cMap, repeatX, repeatY, true),
    bumpMap: finalizeTexture(cBump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(cRough, repeatX, repeatY, false),
  };
}

/** 5. Colorful Stickered Wooden Door PBR (like the video, rendered in vibrant full color!) */
export function createDoorTexture(
  baseColor: string,
  stickers: { text: string; bg: string; fg: string; x: number; y: number; r?: number; rot?: number }[],
): THREE.CanvasTexture {
  const w = 512;
  const h = 1024;
  const [c, ctx] = makeCanvas(w, h);

  // Rich wood door base
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, w, h);

  // Vertical wood grain
  for (let i = 0; i < 80; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(0,0,0,0.06)' : 'rgba(255,240,210,0.08)';
    ctx.lineWidth = 2 + (i % 4);
    ctx.beginPath();
    ctx.moveTo(i * 6.5, 0);
    ctx.lineTo(i * 6.5 + ((i % 3) - 1) * 8, h);
    ctx.stroke();
  }

  // Recessed classic architectural panels
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 8;
  ctx.strokeRect(48, 60, w - 96, 390);
  ctx.strokeRect(48, 520, w - 96, 420);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 3;
  ctx.strokeRect(58, 70, w - 116, 370);
  ctx.strokeRect(58, 530, w - 116, 400);

  // Colorful playful stickers (exact reference video charm, full vivid color!)
  for (const s of stickers) {
    ctx.save();
    ctx.translate(s.x * w, s.y * h);
    ctx.rotate(((s.rot ?? 0) * Math.PI) / 180);
    const radius = s.r ?? 46;
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = s.bg;
    ctx.beginPath();
    ctx.roundRect(-radius, -radius * 0.72, radius * 2, radius * 1.44, 16);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    ctx.fillStyle = s.fg;
    ctx.font = `bold ${Math.floor(radius * 0.42)}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(s.text, 0, 2);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 6. Crisp Sign / Overhead Door Plaque Texture */
export function createSignTexture(title: string, accent: string, subtitle?: string): THREE.CanvasTexture {
  const w = 512;
  const h = 160;
  const [c, ctx] = makeCanvas(w, h);

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(8, 8, w - 16, h - 16, 26);
  ctx.fill();

  ctx.lineWidth = 10;
  ctx.strokeStyle = accent;
  ctx.stroke();

  ctx.fillStyle = '#141110';
  ctx.font = 'bold 54px "Space Grotesk", Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, w / 2, subtitle ? h * 0.42 : h * 0.52);

  if (subtitle) {
    ctx.fillStyle = accent;
    ctx.font = 'bold 22px "JetBrains Mono", monospace';
    ctx.fillText(subtitle, w / 2, h * 0.76);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 7. Crisp Floating Volumetric God-Ray Texture */
export function createVolumetricBeamTexture(hexColor = '#FFF1C2'): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(128, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, `${hexColor}AA`);
  g.addColorStop(0.45, `${hexColor}44`);
  g.addColorStop(1, `${hexColor}00`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 256);

  // Soft horizontal feathering
  const m = ctx.createLinearGradient(0, 0, 128, 0);
  m.addColorStop(0, 'rgba(0,0,0,1)');
  m.addColorStop(0.25, 'rgba(0,0,0,0)');
  m.addColorStop(0.75, 'rgba(0,0,0,0)');
  m.addColorStop(1, 'rgba(0,0,0,1)');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = m;
  ctx.fillRect(0, 0, 128, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 8. Soft Bokeh Glow Sprite for Particle System */
export function createParticleTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(64, 64);
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(255,244,210,0.65)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** 9. Water Ripple Bump Map */
export function createWaterBumpTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const [c, ctx] = makeCanvas(w, h);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, w, h);
  let seed = 313;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 180; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rw = 24 + rand() * 52;
    const rh = 4 + rand() * 8;
    const shade = Math.floor(110 + rand() * 120);
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.35)`;
    ctx.beginPath();
    ctx.ellipse(x, y, rw, rh, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeTexture(c, 8, 8, false);
}

/** 10. Crisp High-DPI Showcase Card Texture (for 3D Project / Achievement / Signpost meshes) */
export function createCardFaceTexture(
  title: string,
  subtitle: string,
  badge: string,
  topColor: string,
  bottomColor: string,
): THREE.CanvasTexture {
  const w = 512;
  const h = 340;
  const [c, ctx] = makeCanvas(w, h);

  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, topColor);
  g.addColorStop(1, bottomColor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.roundRect(42, 42, 180, 42, 21);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(badge.toUpperCase(), 62, 63);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 48px "Space Grotesk", Inter, sans-serif';
  ctx.fillText(title, 42, 175, w - 84);

  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '500 24px Inter, sans-serif';
  ctx.fillText(subtitle, 42, 232, w - 84);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText('CLICK TO INSPECT →', 42, 290);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 11. Floating 3D Nameplate Text ("BIDHAN") */
export function createHeroWordTexture(name: string, subtitle: string): THREE.CanvasTexture {
  const w = 1024;
  const h = 280;
  const [c, ctx] = makeCanvas(w, h);
  ctx.clearRect(0, 0, w, h);

  ctx.shadowColor = 'rgba(37,99,235,0.35)';
  ctx.shadowBlur = 24;
  ctx.font = 'bold 165px "Space Grotesk", Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const g = ctx.createLinearGradient(180, 40, 840, 200);
  g.addColorStop(0, '#1D4ED8');
  g.addColorStop(0.42, '#7C3AED');
  g.addColorStop(0.75, '#EC4899');
  g.addColorStop(1, '#F59E0B');
  ctx.fillStyle = g;
  ctx.fillText(name, w / 2, 125);

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.strokeText(name, w / 2, 125);

  ctx.fillStyle = '#1E293B';
  ctx.font = '600 30px "JetBrains Mono", monospace';
  ctx.fillText(subtitle.toUpperCase(), w / 2, 228);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
