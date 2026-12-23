import * as THREE from '../../vendor/three.module.min.js';

function makeCanvasTexture(width, height, drawFn, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWorldMaterials() {
  const dustGroundTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9f825b';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) {
      const x = (i * 73) % w;
      const y = (i * 137) % h;
      ctx.fillStyle = i % 3 === 0 ? '#8c6f4a' : (i % 3 === 1 ? '#b6976c' : '#7a6040');
      ctx.fillRect(x, y, 3, 3);
    }
  }, 16, 16);

  const stonePavingTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b99f7d';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#7e694f';
    ctx.lineWidth = 3;
    for (let y = 0; y < h; y += 32) {
      const offset = (y / 32) % 2 === 0 ? 0 : 16;
      for (let x = -16; x < w; x += 32) {
        ctx.fillStyle = ((x + y) % 64 === 0) ? '#c9b08e' : '#b29775';
        ctx.fillRect(x + offset + 2, y + 2, 28, 28);
        ctx.strokeRect(x + offset, y, 32, 32);
      }
    }
  }, 14, 14);

  const timberTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#6c4427';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#4c2d17';
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 8; y < h; y += 20) {
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.fillRect(0, y, w, 2);
    }
  }, 4, 2);

  // Ornate brick & carved timber facade with jaali lattice windows
  const brickPlasterTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e2d2b5';
    ctx.fillRect(0, 0, w, h);
    // Lower brick plinth courses
    ctx.fillStyle = '#b9744d';
    for (let y = 176; y < h; y += 18) {
      const off = (y / 18) % 2 === 0 ? 0 : 16;
      for (let x = -16; x < w; x += 32) {
        ctx.fillRect(x + off + 2, y + 2, 28, 14);
      }
    }
    // Painted Mauryan frieze band
    ctx.fillStyle = '#9e3b28';
    ctx.fillRect(0, 26, w, 14);
    ctx.fillStyle = '#dfb14b';
    for (let x = 16; x < w; x += 32) {
      ctx.beginPath();
      ctx.arc(x, 33, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    // Carved wooden Jaali lattice window panel
    ctx.fillStyle = '#4e2d17';
    ctx.fillRect(88, 74, 80, 66);
    ctx.fillStyle = '#24140a';
    for (let wy = 82; wy < 132; wy += 14) {
      for (let wx = 96; wx < 162; wx += 14) {
        ctx.fillRect(wx, wy, 9, 9);
      }
    }
    ctx.strokeStyle = '#5a361d';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  }, 2, 1);

  // Ribbed terracotta barrel roof tiles
  const terracottaTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ab4e30';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      ctx.fillStyle = x % 32 === 0 ? '#913c21' : '#ba5b3c';
      ctx.fillRect(x, 0, 12, h);
    }
    ctx.strokeStyle = '#6f2c17';
    ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 18) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }, 4, 3);

  // Carved Sandstone with lotus medallions & horizontal stone courses
  const carvedSandstoneTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#deb980';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(122, 84, 40, 0.35)';
    ctx.lineWidth = 3;
    for (let y = 0; y < h; y += 42) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    // Lotus rosette frieze
    for (let x = 32; x < w; x += 64) {
      for (let y = 21; y < h; y += 84) {
        ctx.strokeStyle = 'rgba(130, 82, 34, 0.45)';
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }, 2, 2);

  // Stupa lime-plaster ashlar masonry
  const stupaMasonryTex = makeCanvasTexture(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f2e8d4';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(166, 144, 112, 0.45)';
    ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 16) {
      const off = (y / 16) % 2 === 0 ? 0 : 16;
      for (let x = -16; x < w; x += 32) {
        ctx.strokeRect(x + off, y, 32, 16);
      }
    }
  }, 6, 3);

  // Palace Mosaic Floor
  const palaceMosaicTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#dec08c';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#9b6e36';
    ctx.lineWidth = 3;
    for (let y = 0; y < h; y += 64) {
      for (let x = 0; x < w; x += 64) {
        ctx.strokeRect(x + 2, y + 2, 60, 60);
        ctx.fillStyle = '#c89b54';
        ctx.beginPath();
        ctx.moveTo(x + 32, y + 10);
        ctx.lineTo(x + 54, y + 32);
        ctx.lineTo(x + 32, y + 54);
        ctx.lineTo(x + 10, y + 32);
        ctx.closePath();
        ctx.fill();
      }
    }
  }, 4, 4);

  const waterTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1c637f');
    grad.addColorStop(0.5, '#257d9e');
    grad.addColorStop(1, '#1a5c76');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(205, 240, 252, 0.36)';
    ctx.lineWidth = 3;
    for (let y = 12; y < h; y += 22) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 16) {
        const wy = y + Math.sin((x / w) * Math.PI * 4) * 4;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  }, 8, 3);

  const sandstoneTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#dcb87f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(145, 102, 54, 0.16)';
    for (let i = 0; i < 320; i++) {
      ctx.fillRect((i * 41) % w, (i * 89) % h, 4, 2);
    }
  }, 2, 2);

  const stripedSailTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f5ead2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b9442c';
    ctx.fillRect(0, 26, w, 18);
    ctx.fillStyle = '#df942e';
    ctx.fillRect(0, 82, w, 18);
  }, 1, 1);

  const guptaLawnTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#608c47';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#547d3c' : '#6fa052';
      ctx.fillRect((i * 61) % w, (i * 113) % h, 3, 3);
    }
  }, 16, 16);

  const nalandaBrickTex = makeCanvasTexture(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#b65438';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#7e331e';
    ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 16) {
      const off = (y / 16) % 2 === 0 ? 0 : 16;
      for (let x = -16; x < w; x += 32) {
        ctx.fillStyle = ((x + y) % 48 === 0) ? '#c46245' : '#ad4d32';
        ctx.fillRect(x + off + 1, y + 1, 30, 14);
        ctx.strokeRect(x + off, y, 32, 16);
      }
    }
  }, 3, 2);
 return {
    groundDust: new THREE.MeshStandardMaterial({ map: dustGroundTex, bumpMap: dustGroundTex, bumpScale: 0.04, roughness: 0.95 }),
    cityPaving: new THREE.MeshStandardMaterial({ map: stonePavingTex, bumpMap: stonePavingTex, bumpScale: 0.05, roughness: 0.85 }),
    avenueStone: new THREE.MeshStandardMaterial({ map: sandstoneTex, bumpMap: sandstoneTex, bumpScale: 0.03, color: 0xcbb28b, roughness: 0.72 }),
    timber: new THREE.MeshStandardMaterial({ map: timberTex, bumpMap: timberTex, bumpScale: 0.06, roughness: 0.85 }),
    darkTimber: new THREE.MeshStandardMaterial({ map: timberTex, bumpMap: timberTex, bumpScale: 0.05, color: 0x6b4226, roughness: 0.85 }),
    brickPlaster: new THREE.MeshStandardMaterial({ map: brickPlasterTex, bumpMap: brickPlasterTex, bumpScale: 0.07, roughness: 0.78 }),
    terracotta: new THREE.MeshStandardMaterial({ map: terracottaTex, bumpMap: terracottaTex, bumpScale: 0.08, roughness: 0.72 }),
    sandstone: new THREE.MeshStandardMaterial({ map: sandstoneTex, bumpMap: sandstoneTex, bumpScale: 0.03, roughness: 0.48 }),
    carvedSandstone: new THREE.MeshStandardMaterial({ map: carvedSandstoneTex, bumpMap: carvedSandstoneTex, bumpScale: 0.07, roughness: 0.44 }),
    polishedSandstone: new THREE.MeshStandardMaterial({ map: sandstoneTex, bumpMap: sandstoneTex, bumpScale: 0.015, roughness: 0.22, metalness: 0.12 }),
    palaceMosaic: new THREE.MeshStandardMaterial({ map: palaceMosaicTex, bumpMap: palaceMosaicTex, bumpScale: 0.03, roughness: 0.32, metalness: 0.08 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xe8ba4e, roughness: 0.24, metalness: 0.82 }),
    waterTex,
    water: new THREE.MeshStandardMaterial({
      map: waterTex,
      bumpMap: waterTex,
      bumpScale: 0.06,
      color: 0x3ea8cc,
      roughness: 0.14,
      metalness: 0.25,
      transparent: true,
      opacity: 0.92
    }),
    pondWater: new THREE.MeshStandardMaterial({
      map: waterTex,
      bumpMap: waterTex,
      bumpScale: 0.03,
      color: 0x2d879e,
      roughness: 0.14,
      metalness: 0.22,
      transparent: true,
      opacity: 0.88
    }),
    ghatStone: new THREE.MeshStandardMaterial({ map: stonePavingTex, bumpMap: stonePavingTex, bumpScale: 0.05, color: 0xb3a086, roughness: 0.8 }),
    stupaWhite: new THREE.MeshStandardMaterial({ map: stupaMasonryTex, bumpMap: stupaMasonryTex, bumpScale: 0.04, roughness: 0.7 }),
    crimsonCloth: new THREE.MeshStandardMaterial({ color: 0xa83329, roughness: 0.88, side: THREE.DoubleSide }),
    saffronCloth: new THREE.MeshStandardMaterial({ color: 0xdc8429, roughness: 0.88, side: THREE.DoubleSide }),
    indigoCloth: new THREE.MeshStandardMaterial({ color: 0x2c4b7d, roughness: 0.88, side: THREE.DoubleSide }),
    stripedSail: new THREE.MeshStandardMaterial({ map: stripedSailTex, roughness: 0.85, side: THREE.DoubleSide }),
    marigold: new THREE.MeshStandardMaterial({ color: 0xffa61a, emissive: 0x6b3200, emissiveIntensity: 0.28, roughness: 0.65 }),
    flame: new THREE.MeshBasicMaterial({ color: 0xffcf56 }),
    lotusPink: new THREE.MeshStandardMaterial({ color: 0xf48fb1, emissive: 0x451226, emissiveIntensity: 0.25, roughness: 0.45 }),
    lotusLeaf: new THREE.MeshStandardMaterial({ color: 0x3b7a42, roughness: 0.78 }),
    rope: new THREE.MeshStandardMaterial({ color: 0x9b7a4c, roughness: 0.95 }),
    spiceGold: new THREE.MeshStandardMaterial({ color: 0xe6a119, roughness: 0.95 }),
    spiceRed: new THREE.MeshStandardMaterial({ color: 0xb8291e, roughness: 0.95 }),
    spiceDark: new THREE.MeshStandardMaterial({ color: 0x2c2420, roughness: 0.95 }),
    emeraldLawn: new THREE.MeshStandardMaterial({ map: guptaLawnTex, bumpMap: guptaLawnTex, bumpScale: 0.03, roughness: 0.92 }),
    nalandaBrick: new THREE.MeshStandardMaterial({ map: nalandaBrickTex, bumpMap: nalandaBrickTex, bumpScale: 0.06, roughness: 0.78 }),
    marbleCream: new THREE.MeshStandardMaterial({ color: 0xf5ebd7, roughness: 0.3, metalness: 0.06 })
  };
}
