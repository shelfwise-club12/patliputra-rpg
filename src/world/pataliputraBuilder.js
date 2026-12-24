import * as THREE from '../../vendor/three.module.min.js';
import { createWorldMaterials } from './materials.js';
import { MONUMENTS, COLLECTIBLES } from '../data/gameData.js';

export function buildPataliputraWorld(scene) {
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const mats = createWorldMaterials();
  const colliders = [];
  const animatedObjects = [];
  const interactables = [];

  function addBox(w, h, d, x, y, z, mat, collide = false, tag = null) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    rootGroup.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        active: true,
        tag
      });
    }
    return mesh;
  }

  function addCylinder(rt, rb, h, x, y, z, mat, segs = 12, collide = false) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    rootGroup.add(mesh);
    if (collide) {
      const r = Math.max(rt, rb);
      colliders.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r, active: true });
    }
    return mesh;
  }

  function addTorchBrazier(tx, ty, tz, addLight = true) {
    addCylinder(0.24, 0.34, 1.35, tx, ty + 0.68, tz, mats.carvedSandstone, 10, false);
    addCylinder(0.38, 0.22, 0.28, tx, ty + 1.45, tz, mats.gold, 10, false);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.52, 8), mats.flame);
    flame.position.set(tx, ty + 1.82, tz);
    rootGroup.add(flame);
    let light = null;
    if (addLight) {
      light = new THREE.PointLight(0xffa43b, 1.5, 16);
      light.position.set(tx, ty + 2.1, tz);
      rootGroup.add(light);
    }
    const phase = tx * 0.7 + tz * 0.3;
    animatedObjects.push((t) => {
      const flick = 1 + Math.sin(t * 9 + phase) * 0.16;
      flame.scale.set(1, flick, 1);
      if (light) light.intensity = 1.35 + Math.sin(t * 8 + phase) * 0.28;
    });
  }

  // 0. Golden-Hour Sky Dome, Sun & Atmospheric Dust Motes
  const skyGeo = new THREE.SphereGeometry(205, 24, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x284b7a) },
      midColor: { value: new THREE.Color(0xd99259) },
      bottomColor: { value: new THREE.Color(0xf4cfa0) }
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col = mix(bottomColor, midColor, smoothstep(-0.05, 0.22, h));
        col = mix(col, topColor, smoothstep(0.18, 0.72, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  rootGroup.add(new THREE.Mesh(skyGeo, skyMat));

  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(9, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xffe49e })
  );
  sunDisc.position.set(-95, 58, -135);
  rootGroup.add(sunDisc);

  const moteCount = 260;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 130;
    motePositions[i * 3 + 1] = 0.8 + Math.random() * 9;
    motePositions[i * 3 + 2] = -68 + Math.random() * 155;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: 0xffe19c, size: 0.24, transparent: true, opacity: 0.65 }));
  rootGroup.add(motes);
  animatedObjects.push((t) => {
    motes.position.y = Math.sin(t * 0.6) * 0.25;
  });

  // 1. Ground & Paved Royal Avenues
  const outerGround = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), mats.groundDust);
  outerGround.rotation.x = -Math.PI / 2;
  outerGround.position.set(0, -0.02, 10);
  outerGround.receiveShadow = true;
  rootGroup.add(outerGround);

  const roadMat = new THREE.MeshStandardMaterial({ color: 0x8b6c46, roughness: 0.96 });
  const borderRoad = new THREE.Mesh(new THREE.PlaneGeometry(11, 50), roadMat);
  borderRoad.rotation.x = -Math.PI / 2;
  borderRoad.position.set(0, 0.01, 74);
  borderRoad.receiveShadow = true;
  rootGroup.add(borderRoad);

  const cityFloor = new THREE.Mesh(new THREE.PlaneGeometry(126, 108), mats.cityPaving);
  cityFloor.rotation.x = -Math.PI / 2;
  cityFloor.position.set(0, 0.01, -4);
  cityFloor.receiveShadow = true;
  rootGroup.add(cityFloor);

  addBox(6.8, 0.04, 72, 0, 0.02, 14, mats.avenueStone, false);
  addBox(96, 0.04, 5.4, 0, 0.02, 4, mats.avenueStone, false);
  addBox(88, 0.04, 5.0, 0, 0.02, -53, mats.avenueStone, false);

  colliders.push({ minX: -66, maxX: -64.5, minZ: -65, maxZ: 96, active: true });
  colliders.push({ minX: 64.5, maxX: 66, minZ: -65, maxZ: 96, active: true });
  colliders.push({ minX: -66, maxX: 66, minZ: 94, maxZ: 96, active: true });

  // 2. Wooden Palisade Walls & Detailed Watchtowers
  addBox(58, 5.5, 2.2, -33.5, 2.75, 50, mats.timber, true);
  addBox(58, 5.5, 2.2, 33.5, 2.75, 50, mats.timber, true);
  for (let x = -62; x <= 62; x += 2.5) {
    if (Math.abs(x) < 4.5) continue;
    addCylinder(0.22, 0.3, 6.6, x, 3.3, 50, mats.darkTimber, 6);
  }
  addBox(2.2, 5.5, 110, -63, 2.75, -5, mats.timber, true);
  addBox(2.2, 5.5, 110, 63, 2.75, -5, mats.timber, true);

  addBox(12, 1.8, 2.6, 0, 6.2, 50, mats.darkTimber, false);
  for (let gx = -4.2; gx <= 4.2; gx += 1.2) {
    const gBall = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), mats.marigold);
    gBall.position.set(gx, 5.2 - Math.cos(gx * 0.35) * 0.35, 51.35);
    rootGroup.add(gBall);
  }
  addTorchBrazier(-5.6, 0, 52.8, true);
  addTorchBrazier(5.6, 0, 52.8, true);

  function buildWatchtower(tx, tz) {
    addBox(4.8, 9, 4.8, tx, 4.5, tz, mats.timber, true);
    // Projecting timber balcony gallery & corner brackets
    addBox(6.2, 0.5, 6.2, tx, 8.9, tz, mats.darkTimber, false);
    addBox(6.4, 0.9, 0.3, tx, 9.5, tz + 2.95, mats.timber, false);
    addBox(6.4, 0.9, 0.3, tx, 9.5, tz - 2.95, mats.timber, false);
    // Hanging brass shields on outer balcony
    for (const sx of [-1.4, 1.4]) {
      const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.12, 12), mats.gold);
      shield.rotation.x = Math.PI / 2;
      shield.position.set(tx + sx, 9.5, tz + 3.15);
      rootGroup.add(shield);
    }
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.7, 4), mats.terracotta);
    roof.position.set(tx, 11.2, tz);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    rootGroup.add(roof);
    addCylinder(0.06, 0.06, 2.2, tx, 13.0, tz, mats.gold, 6);
    addBox(1.3, 0.75, 0.08, tx + 0.7, 13.5, tz, mats.saffronCloth, false);
  }
  buildWatchtower(-8.5, 49.5);
  buildWatchtower(8.5, 49.5);
  buildWatchtower(-62, 50);
  buildWatchtower(62, 50);
  buildWatchtower(-62, -55);
  buildWatchtower(62, -55);

  const gateLeftPivot = new THREE.Group();
  gateLeftPivot.position.set(-4.4, 0, 50);
  const gateLeftLeaf = new THREE.Mesh(new THREE.BoxGeometry(4.3, 5.2, 0.6), mats.darkTimber);
  gateLeftLeaf.position.set(2.15, 2.6, 0);
  gateLeftLeaf.castShadow = true;
  gateLeftPivot.add(gateLeftLeaf);
  rootGroup.add(gateLeftPivot);

  const gateRightPivot = new THREE.Group();
  gateRightPivot.position.set(4.4, 0, 50);
  const gateRightLeaf = new THREE.Mesh(new THREE.BoxGeometry(4.3, 5.2, 0.6), mats.darkTimber);
  gateRightLeaf.position.set(-2.15, 2.6, 0);
  gateRightLeaf.castShadow = true;
  gateRightPivot.add(gateRightLeaf);
  rootGroup.add(gateRightPivot);

  const cityGateCollider = { minX: -4.6, maxX: 4.6, minZ: 49, maxZ: 51, active: true, tag: 'city_gate' };
  colliders.push(cityGateCollider);

  let cityGateOpen = false;
  let cityGateAngle = 0;

 function addTree(tx, tz, style = 'banyan') {
    addCylinder(0.32, 0.5, 3.4, tx, 1.7, tz, mats.darkTimber, 8, true);
    const leafMat = new THREE.MeshStandardMaterial({ color: style === 'palm' ? 0x4b7d39 : 0x3b6e38, roughness: 0.88 });
    const canopyGroup = new THREE.Group();
    canopyGroup.position.set(tx, 3.5, tz);
    rootGroup.add(canopyGroup);

    if (style === 'palm') {
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const frond = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 2.4), leafMat);
        frond.position.set(Math.cos(ang) * 1.1, 0.1, Math.sin(ang) * 1.1);
        frond.rotation.y = -ang;
        frond.rotation.x = 0.28;
        canopyGroup.add(frond);
      }
    } else {
      const crown1 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1, 1), leafMat);
      crown1.position.set(0, 0.7, 0);
      crown1.castShadow = true;
      const crown2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 1), leafMat);
      crown2.position.set(0.9, 0.2, -0.5);
      canopyGroup.add(crown1, crown2);
    }

    const phase = tx * 0.4 + tz * 0.25;
    animatedObjects.push((t) => {
      canopyGroup.rotation.z = Math.sin(t * 1.6 + phase) * 0.045;
      canopyGroup.rotation.x = Math.cos(t * 1.3 + phase) * 0.03;
    });
  }
    } else {
      const crown1 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1, 1), leafMat);
      crown1.position.set(tx, 4.2, tz);
      crown1.castShadow = true;
      const crown2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 1), leafMat);
      crown2.position.set(tx + 0.9, 3.7, tz - 0.5);
      rootGroup.add(crown1, crown2);
    }
  }
  [[-16, 66, 'banyan'], [16, 70, 'palm'], [-20, 82, 'banyan'], [19, 84, 'banyan'], [-14, 56, 'palm'], [15, 56, 'palm'], [-52, 2, 'banyan'], [48, -35, 'palm'], [-32, -52, 'palm'], [32, -52, 'palm']].forEach(
    ([x, z, st]) => addTree(x, z, st)
  );

  // 3. Ganga River, Stone Ghats, Walkable Piers & Trade Boats
  addBox(124, 0.55, 3.2, 0, 0.22, -56.0, mats.ghatStone, false);
  addBox(124, 0.4, 2.8, 0, 0.05, -58.8, mats.ghatStone, false);
  addBox(124, 0.3, 2.4, 0, -0.12, -61.2, mats.ghatStone, false);

  for (const gx of [-32, -23, -12, -4, 4, 11, 21, 32]) {
    addCylinder(0.28, 0.34, 1.5, gx, 0.9, -56.2, mats.carvedSandstone, 10, true);
    const diya = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mats.flame);
    diya.position.set(gx, 1.78, -56.2);
    rootGroup.add(diya);
  }
  addTorchBrazier(-15, 0.2, -56.5, true);
  addTorchBrazier(13, 0.2, -56.5, true);

  addBox(6.4, 0.25, 4.4, 25, 0.12, -54, mats.carvedSandstone, false);
  [[-2.7, -1.8], [2.7, -1.8], [-2.7, 1.8], [2.7, 1.8]].forEach(([px, pz]) => {
    addCylinder(0.14, 0.16, 3.2, 25 + px, 1.7, -54 + pz, mats.darkTimber, 8);
  });
  addBox(7.0, 0.35, 5.0, 25, 3.4, -54, mats.terracotta, false);
  addBox(2.2, 0.85, 1.1, 25, 0.65, -54, mats.timber, true);
  addCylinder(0.45, 0.45, 1.0, -24, 0.65, -55.5, mats.timber, 10, true);
  addCylinder(0.45, 0.45, 1.0, -25.1, 0.65, -55.8, mats.timber, 10, true);
  addBox(1.1, 0.6, 0.8, 21, 0.45, -56.5, mats.saffronCloth, true);

  const river = new THREE.Mesh(new THREE.PlaneGeometry(180, 52), mats.water);
  river.rotation.x = -Math.PI / 2;
  river.position.set(0, -0.22, -88);
  river.receiveShadow = true;
  rootGroup.add(river);

  for (let i = 0; i < 10; i++) {
    const fx = -40 + i * 9;
    const fz = -64 - (i % 3) * 3.2;
    const diya = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mats.flame);
    diya.position.set(fx, -0.1, fz);
    rootGroup.add(diya);
    animatedObjects.push((t) => {
      diya.position.x = fx + Math.sin(t * 0.4 + i) * 1.4;
      diya.position.y = -0.12 + Math.sin(t * 2.2 + i) * 0.04;
    });
  }

  colliders.push({ minX: -65, maxX: -20.9, minZ: -66, maxZ: -61.8, active: true });
  colliders.push({ minX: -15.1, maxX: 13.1, minZ: -66, maxZ: -61.8, active: true });
  colliders.push({ minX: 18.9, maxX: 65, minZ: -66, maxZ: -61.8, active: true });

  function buildPier(px) {
    addBox(5.4, 0.35, 11.6, px, 0.38, -64.4, mats.timber, false);
    for (let z = -60; z >= -70; z -= 3.2) {
      addCylinder(0.22, 0.22, 1.9, px - 2.3, -0.05, z, mats.darkTimber, 8);
      addCylinder(0.22, 0.22, 1.9, px + 2.3, -0.05, z, mats.darkTimber, 8);
      addCylinder(0.18, 0.2, 0.7, px - 2.3, 0.85, z, mats.darkTimber, 8);
      addCylinder(0.18, 0.2, 0.7, px + 2.3, 0.85, z, mats.darkTimber, 8);
    }
    colliders.push({ minX: px - 3.1, maxX: px - 2.65, minZ: -70.5, maxZ: -61.8, active: true });
    colliders.push({ minX: px + 2.65, maxX: px + 3.1, minZ: -70.5, maxZ: -61.8, active: true });
    colliders.push({ minX: px - 3.1, maxX: px + 3.1, minZ: -71.2, maxZ: -70.1, active: true });
  }
  buildPier(-18);
  buildPier(16);

  function buildTradeBoat(bx, bz, phase, yaw = 0) {
    const boat = new THREE.Group();
    boat.position.set(bx, -0.05, bz);
    boat.rotation.y = yaw;
    const hull = new THREE.Mesh(new THREE.BoxGeometry(7.4, 1.0, 2.9), mats.darkTimber);
    hull.castShadow = true;
    boat.add(hull);
    const prow = new THREE.Mesh(new THREE.ConeGeometry(1.45, 2.2, 4), mats.timber);
    prow.rotation.z = -Math.PI / 2;
    prow.rotation.x = Math.PI / 4;
    prow.position.set(4.5, 0.35, 0);
    boat.add(prow);
    const stern = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.8, 4), mats.timber);
    stern.rotation.z = Math.PI / 2;
    stern.rotation.x = Math.PI / 4;
    stern.position.set(-4.3, 0.25, 0);
    boat.add(stern);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.35, 2.1), mats.saffronCloth);
    cabin.position.set(-1.3, 1.05, 0);
    boat.add(cabin);
    const crate1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.8, 0.9), mats.timber);
    crate1.position.set(1.6, 0.85, -0.5);
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.8, 10), mats.terracotta);
    jar.position.set(1.8, 0.85, 0.65);
    boat.add(crate1, jar);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 5.2, 8), mats.timber);
    mast.position.set(0.6, 2.6, 0);
    boat.add(mast);
    const sail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.0, 2.6), mats.stripedSail);
    sail.position.set(0.68, 3.0, 0);
    boat.add(sail);
    for (const ox of [-0.8, 0.4, 1.6]) {
      const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.4, 6), mats.timber);
      oar.rotation.x = 1.05;
      oar.position.set(ox, 0.1, 1.9);
      boat.add(oar);
    }
    rootGroup.add(boat);
    animatedObjects.push((t) => {
      boat.position.y = -0.05 + Math.sin(t * 1.3 + phase) * 0.12;
      boat.rotation.z = Math.sin(t * 1.05 + phase) * 0.03;
    });
  }
  buildTradeBoat(-24.8, -68.5, 0, 0.08);
  buildTradeBoat(9.5, -69.5, 1.5, -0.05);
  buildTradeBoat(22.8, -68.2, 2.9, 0.06);
  buildTradeBoat(-4, -81, 4.1, 0.02);

  addBox(1.1, 0.95, 1.1, -19.6, 0.95, -64.5, mats.timber, false);
  addBox(1.0, 0.85, 1.0, -16.4, 0.9, -68.2, mats.darkTimber, false);

  // 4. Bustling Market Square
  function buildMarketStall(sx, sz, canopyMat, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(sx, 0, sz);
    g.rotation.y = rotY;
    const postGeo = new THREE.CylinderGeometry(0.1, 0.1, 3.0, 6);
    [[-1.8, -1.2], [1.8, -1.2], [-1.8, 1.2], [1.8, 1.2]].forEach(([px, pz]) => {
      const p = new THREE.Mesh(postGeo, mats.darkTimber);
      p.position.set(px, 1.5, pz);
      g.add(p);
    });
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.2, 3.1), canopyMat);
    canopy.position.set(0, 3.05, 0);
    canopy.rotation.x = 0.12;
    canopy.castShadow = true;
    g.add(canopy);
    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.9, 1.1), mats.timber);
    counter.position.set(0, 0.45, 0.5);
    counter.castShadow = true;
    g.add(counter);

    const spiceMats = [mats.spiceGold, mats.spiceRed, mats.spiceDark];
    for (let i = -1; i <= 1; i++) {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.22, 0.24, 10), mats.terracotta);
      bowl.position.set(i * 1.05, 1.0, 0.5);
      const mound = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.26, 10), spiceMats[i + 1]);
      mound.position.set(i * 1.05, 1.2, 0.5);
      g.add(bowl, mound);
    }
    for (let mx = -1.5; mx <= 1.5; mx += 0.75) {
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), mats.marigold);
      bead.position.set(mx, 2.75, 1.45);
      g.add(bead);
    }
    rootGroup.add(g);
    colliders.push({ minX: sx - 2.0, maxX: sx + 2.0, minZ: sz - 1.4, maxZ: sz + 1.4, active: true });
  }
  buildMarketStall(18, 34, mats.saffronCloth);
  buildMarketStall(26, 34, mats.crimsonCloth);
  buildMarketStall(35, 34, mats.indigoCloth);
  buildMarketStall(18, 22, mats.crimsonCloth, Math.PI);
  buildMarketStall(28, 22, mats.saffronCloth, Math.PI);

  // 5. ALL 3 Famous Timber-and-Brick Townhouses are now WALK-IN INTERIORS with collectibles inside!
  function buildWalkInTownhouse(hx, hz, rugMat = mats.crimsonCloth) {
    // Raised plinth & interior mosaic/sandstone floor
    addBox(9.8, 0.22, 9.8, hx, 0.11, hz, mats.carvedSandstone, false);
    // Back (West), North, South walls with textured brick & jaali windows
    addBox(0.6, 4.4, 9.6, hx - 4.5, 2.2, hz, mats.brickPlaster, true);
    addBox(9.6, 4.4, 0.6, hx, 2.2, hz - 4.5, mats.brickPlaster, true);
    addBox(9.6, 4.4, 0.6, hx, 2.2, hz + 4.5, mats.brickPlaster, true);
    // East front wall split wide open around doorway (z - 1.8 .. z + 1.8)
    addBox(0.6, 4.4, 3.0, hx + 4.5, 2.2, hz - 3.3, mats.brickPlaster, true);
    addBox(0.6, 4.4, 3.0, hx + 4.5, 2.2, hz + 3.3, mats.brickPlaster, true);
    // Carved timber doorframe & projecting porch eaves
    addBox(0.7, 1.4, 3.6, hx + 4.5, 3.7, hz, mats.darkTimber, false);
    addCylinder(0.16, 0.18, 3.4, hx + 5.2, 1.7, hz - 1.7, mats.darkTimber, 8);
    addCylinder(0.16, 0.18, 3.4, hx + 5.2, 1.7, hz + 1.7, mats.darkTimber, 8);
    addBox(1.8, 0.25, 4.4, hx + 5.3, 3.45, hz, mats.terracotta, false);

    // Second-story timber balcony, upper story & ribbed terracotta roof
    addBox(10.6, 0.42, 10.6, hx, 4.6, hz, mats.timber, false);
    addBox(8.6, 2.4, 8.6, hx, 5.9, hz, mats.brickPlaster, false);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(7.8, 2.7, 4), mats.terracotta);
    roof.position.set(hx, 8.45, hz);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    rootGroup.add(roof);
    addCylinder(0.12, 0.18, 0.7, hx, 9.95, hz, mats.gold, 8);

    // Rich Interior Props: woven rug, low display table (offset to west side), ceramic jar, glowing lamp
    addBox(4.4, 0.08, 3.4, hx - 0.3, 0.24, hz, rugMat, false);
    addBox(1.6, 0.72, 1.4, hx - 2.4, 0.56, hz - 1.8, mats.darkTimber, true);
    const interiorPot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.55, 10), mats.terracotta);
    interiorPot.position.set(hx - 2.4, 1.2, hz - 1.8);
    rootGroup.add(interiorPot);
    const lampLight = new THREE.PointLight(0xffb454, 1.6, 11);
    lampLight.position.set(hx - 1.8, 1.8, hz + 1.2);
    rootGroup.add(lampLight);
  }
  buildWalkInTownhouse(-28, 26, mats.crimsonCloth);
  buildWalkInTownhouse(-44, 28, mats.indigoCloth);
  buildWalkInTownhouse(-44, 14, mats.saffronCloth);

  // 6. Monuments: Detailed Ashoka Lion Pillar, Great Brick Stupa & Sacred Lotus Pond
  function buildAshokaPillar(px, pz, scale = 1) {
    // Stepped carved sandstone pedestal + corner vedika posts
    addBox(4.2 * scale, 0.45 * scale, 4.2 * scale, px, 0.22 * scale, pz, mats.carvedSandstone, true);
    addBox(3.4 * scale, 0.5 * scale, 3.4 * scale, px, 0.68 * scale, pz, mats.carvedSandstone, true);
    for (const [cx, cz] of [[-1.9, -1.9], [1.9, -1.9], [-1.9, 1.9], [1.9, 1.9]]) {
      addBox(0.25 * scale, 1.1 * scale, 0.25 * scale, px + cx * scale, 0.9 * scale, pz + cz * scale, mats.carvedSandstone, false);
    }
    addCylinder(0.46 * scale, 0.58 * scale, 7.5 * scale, px, 4.4 * scale, pz, mats.polishedSandstone, 18, true);
    // Fluted lotus bell capital
    addCylinder(0.84 * scale, 0.48 * scale, 0.95 * scale, px, 8.5 * scale, pz, mats.carvedSandstone, 16);
    addCylinder(0.95 * scale, 0.95 * scale, 0.34 * scale, px, 9.1 * scale, pz, mats.gold, 16);
    // Dharma Wheel medallions on abacus
    const lionGroup = new THREE.Group();
    lionGroup.position.set(px, 9.7 * scale, pz);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const lionBody = new THREE.Mesh(new THREE.BoxGeometry(0.55 * scale, 0.85 * scale, 0.55 * scale), mats.polishedSandstone);
      lionBody.position.set(Math.cos(ang) * 0.32 * scale, 0, Math.sin(ang) * 0.32 * scale);
      lionBody.rotation.y = ang;
      lionGroup.add(lionBody);
      const lionHead = new THREE.Mesh(new THREE.SphereGeometry(0.32 * scale, 10, 8), mats.gold);
      lionHead.position.set(Math.cos(ang) * 0.45 * scale, 0.55 * scale, Math.sin(ang) * 0.45 * scale);
      lionGroup.add(lionHead);
    }
    // Surmounting Dharma Chakra on top
    const topWheel = new THREE.Mesh(new THREE.TorusGeometry(0.42 * scale, 0.06 * scale, 8, 16), mats.gold);
    topWheel.position.set(0, 1.05 * scale, 0);
    lionGroup.add(topWheel);
    rootGroup.add(lionGroup);
  }
  buildAshokaPillar(0, 4, 1.05);
  addTorchBrazier(-3.6, 0, 7.5, false);
  addTorchBrazier(3.6, 0, 7.5, false);

  function buildLotusPond(lx, lz) {
    addCylinder(4.6, 4.8, 0.55, lx, 0.25, lz, mats.carvedSandstone, 12, true);
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.1, 0.1, 20), mats.pondWater);
    pool.position.set(lx, 0.48, lz);
    rootGroup.add(pool);
    for (let i = 0; i < 6; i++) {
      const ang = i * 1.05;
      const r = 1.2 + (i % 3) * 0.85;
      const px = lx + Math.cos(ang) * r;
      const pz = lz + Math.sin(ang) * r;
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.04, 10), mats.lotusLeaf);
      pad.position.set(px, 0.54, pz);
      rootGroup.add(pad);
      if (i % 2 === 0) {
        const flower = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.3, 7), mats.lotusPink);
        flower.rotation.x = Math.PI;
        flower.position.set(px, 0.65, pz);
        rootGroup.add(flower);
      }
    }
  }
  buildLotusPond(-19, -20);

  function buildStupa(sx, sz) {
    addCylinder(7.8, 8.4, 1.4, sx, 0.7, sz, mats.carvedSandstone, 24, true);
    // Stone Vedika railing pillars around Stupa drum
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2;
      if (Math.abs(ang) < 0.28 || Math.abs(ang - Math.PI * 2) < 0.28) continue; // leave east torana gap
      addBox(0.28, 1.5, 0.28, sx + Math.cos(ang) * 8.1, 1.9, sz + Math.sin(ang) * 8.1, mats.carvedSandstone, false);
    }
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(6.2, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      mats.stupaWhite
    );
    dome.position.set(sx, 1.4, sz);
    dome.castShadow = true;
    dome.receiveShadow = true;
    rootGroup.add(dome);
    addBox(2.2, 1.2, 2.2, sx, 7.8, sz, mats.carvedSandstone, false);
    addCylinder(0.15, 0.15, 2.5, sx, 9.2, sz, mats.gold, 8);
    addCylinder(1.25, 1.25, 0.18, sx, 9.8, sz, mats.gold, 16);
    addCylinder(0.85, 0.85, 0.15, sx, 10.2, sz, mats.gold, 16);
    // Carved multi-lintel Torana gateway on East side
    addBox(0.55, 4.9, 0.55, sx + 9.0, 2.45, sz - 1.9, mats.carvedSandstone, true);
    addBox(0.55, 4.9, 0.55, sx + 9.0, 2.45, sz + 1.9, mats.carvedSandstone, true);
    addBox(0.65, 0.45, 5.2, sx + 9.0, 4.0, sz, mats.carvedSandstone, false);
    addBox(0.65, 0.45, 5.6, sx + 9.0, 4.8, sz, mats.gold, false);
  }
  buildStupa(-42, -22);

  addBox(1.8, 2.4, 0.5, -36, 1.2, -13, mats.carvedSandstone, true);
  addBox(1.8, 2.4, 0.5, -32, 1.2, -14, mats.carvedSandstone, true);

  // 7. Inner Garrison at (40, 10)
  addBox(12, 0.25, 10, 42, 0.12, 10, mats.carvedSandstone, false);
  addBox(0.8, 3.6, 10, 48, 1.8, 10, mats.timber, true);
  addBox(2.4, 0.9, 1.6, 43, 0.65, 10, mats.polishedSandstone, true);
  addTorchBrazier(36.5, 0, 5.5, false);
  addTorchBrazier(36.5, 0, 14.5, false);

  // 8. Palace Kitchen Courtyard at (38, -18)
  addBox(12, 0.25, 10, 40, 0.12, -18, mats.carvedSandstone, false);
  addCylinder(1.1, 1.3, 1.4, 44, 0.7, -21, mats.terracotta, 12, true);
  addCylinder(1.1, 1.3, 1.4, 44, 0.7, -15, mats.terracotta, 12, true);
  addBox(3.4, 0.95, 1.4, 40, 0.5, -21.5, mats.timber, true);
  const hearthGlow = new THREE.PointLight(0xff6b2b, 1.8, 10);
  hearthGlow.position.set(44, 1.7, -18);
  rootGroup.add(hearthGlow);

  // 9. The Royal Court (Kumrahar-inspired Grand Pillared Audience Hall)
  addBox(28, 0.6, 26, 0, 0.3, -34, mats.palaceMosaic, false);
  // Front entry stairs
  addBox(7.2, 0.25, 1.4, 0, 0.12, -19.8, mats.carvedSandstone, false);
  addBox(7.2, 0.45, 0.8, 0, 0.22, -20.5, mats.carvedSandstone, false);

  addBox(10.5, 6.2, 1.2, -8.75, 3.1, -21, mats.carvedSandstone, true);
  addBox(10.5, 6.2, 1.2, 8.75, 3.1, -21, mats.carvedSandstone, true);
  addBox(8.0, 2.2, 1.4, 0, 6.2, -21, mats.gold, false);
  addBox(1.2, 6.2, 26, -14, 3.1, -34, mats.carvedSandstone, true);
  addBox(1.2, 6.2, 26, 14, 3.1, -34, mats.carvedSandstone, true);
  addBox(28, 6.2, 1.2, 0, 3.1, -47, mats.carvedSandstone, true);
  addBox(30, 0.8, 28, 0, 6.8, -34, mats.timber, false);
  addTorchBrazier(-4.8, 0, -19.5, true);
  addTorchBrazier(4.8, 0, -19.5, true);

  for (let row = -25; row >= -43; row -= 6) {
    for (const colX of [-10, -5, 5, 10]) {
      addCylinder(0.44, 0.5, 6.2, colX, 3.5, row, mats.polishedSandstone, 14, true);
      addCylinder(0.68, 0.46, 0.45, colX, 6.3, row, mats.gold, 12);
    }
  }
  addBox(4.2, 0.08, 20, 0, 0.64, -33, mats.crimsonCloth, false);
  addBox(3.6, 0.7, 2.6, 0, 0.95, -43.5, mats.gold, true);
  addBox(2.4, 2.2, 0.5, 0, 2.2, -44.5, mats.gold, false);
  const courtLight = new THREE.PointLight(0xffd27d, 2.4, 30);
  courtLight.position.set(0, 5.4, -36);
  rootGroup.add(courtLight);

  const courtLeftPivot = new THREE.Group();
  courtLeftPivot.position.set(-3.4, 0.6, -21);
  const courtLeftDoor = new THREE.Mesh(new THREE.BoxGeometry(3.35, 4.8, 0.5), mats.gold);
  courtLeftDoor.position.set(1.68, 2.4, 0);
  courtLeftPivot.add(courtLeftDoor);
  rootGroup.add(courtLeftPivot);

  const courtRightPivot = new THREE.Group();
  courtRightPivot.position.set(3.4, 0.6, -21);
  const courtRightDoor = new THREE.Mesh(new THREE.BoxGeometry(3.35, 4.8, 0.5), mats.gold);
  courtRightDoor.position.set(-1.68, 2.4, 0);
  courtRightPivot.add(courtRightDoor);
  rootGroup.add(courtRightPivot);

  const royalCourtCollider = { minX: -3.6, maxX: 3.6, minZ: -21.8, maxZ: -20.2, active: true, tag: 'royal_court_door' };
  colliders.push(royalCourtCollider);

  let royalCourtOpen = false;
  let royalCourtAngle = 0;

  // 10. Dharma Chakra Time Portal in the Center of the Kumrahar Pillared Hall (0, 2.6, -32)
  const portalPos = { x: 0, z: -32 };
  const portalGroup = new THREE.Group();
  portalGroup.position.set(portalPos.x, 2.65, portalPos.z);
  portalGroup.visible = false;

  const portalDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.85, 32),
    new THREE.MeshBasicMaterial({ color: 0xffd86b, transparent: true, opacity: 0.58, side: THREE.DoubleSide })
  );
  portalGroup.add(portalDisc);

  const chakraOuter = new THREE.Group();
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.14, 12, 32), mats.gold);
  chakraOuter.add(outerRing);
  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.0, 6), mats.gold);
    spoke.rotation.z = (i * Math.PI) / 4;
    chakraOuter.add(spoke);
  }
  portalGroup.add(chakraOuter);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.25, 0.08, 10, 28),
    new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
  );
  portalGroup.add(innerRing);

  const portalFloorRing = new THREE.Mesh(
    new THREE.RingGeometry(1.9, 2.4, 32),
    new THREE.MeshBasicMaterial({ color: 0xffd166, side: THREE.DoubleSide })
  );
  portalFloorRing.rotation.x = -Math.PI / 2;
  portalFloorRing.position.set(0, -1.98, 0);
  portalGroup.add(portalFloorRing);

  const portalLight = new THREE.PointLight(0xffd266, 0, 18);
  portalGroup.add(portalLight);
  rootGroup.add(portalGroup);

  let portalActive = false;

  // 11. Interactable Monuments & Collectible Relics
  MONUMENTS.forEach((m) => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.35, 24),
      new THREE.MeshBasicMaterial({ color: 0xe0b354, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(m.x, 0.06, m.z + (m.id === 'monument_stupa' ? 8.5 : 2.8));
    rootGroup.add(ring);
    interactables.push({
      id: m.id,
      type: 'monument',
      label: `Inspect ${m.name}`,
      name: m.name,
      note: m.note,
      x: ring.position.x,
      z: ring.position.z,
      radius: 3.4,
      mesh: ring,
      inspected: false
    });
  });

  COLLECTIBLES.forEach((c) => {
    const orbGroup = new THREE.Group();
    const yBase = c.id === 'merchant_seal' ? 1.55 : 1.0;
    orbGroup.position.set(c.x, yBase, c.z);

    if (c.id === 'merchant_seal') {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 1.15), mats.timber);
      crate.position.y = -0.65;
      crate.castShadow = true;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.16, 1.2), mats.gold);
      trim.position.y = -0.3;
      orbGroup.add(crate, trim);
    } else if (c.id === 'ganga_scroll' || c.id === 'nbp_amphora' || c.id === 'ivory_yakshi') {
      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.65, 10), mats.carvedSandstone);
      pedestal.position.y = -0.58;
      orbGroup.add(pedestal);
    }

    const relicMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.4, 0),
      new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xaa6c11, emissiveIntensity: 0.75, roughness: 0.25 })
    );
    orbGroup.add(relicMesh);
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.72, 20),
      new THREE.MeshBasicMaterial({ color: 0xffe08a, side: THREE.DoubleSide })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -yBase + 0.56;
    orbGroup.add(halo);
    rootGroup.add(orbGroup);
    animatedObjects.push((t) => {
      relicMesh.rotation.y = t * 1.8;
      relicMesh.position.y = 0.1 + Math.sin(t * 2.5) * 0.14;
    });
    interactables.push({
      id: c.id,
      type: 'collectible',
      itemId: c.itemId,
      label: `Collect ${c.label}`,
      x: c.x,
      z: c.z,
      radius: 3.4,
      mesh: orbGroup,
      collected: false
    });
  });

  return {
    rootGroup,
    colliders,
    interactables,
    openCityGate() {
      cityGateOpen = true;
      cityGateCollider.active = false;
    },
    openRoyalCourt() {
      royalCourtOpen = true;
      royalCourtCollider.active = false;
    },
    activateTimePortal() {
      portalActive = true;
      portalGroup.visible = true;
      portalLight.intensity = 3.2;
    },
    isPortalActive: () => portalActive,
    getPortalPos: () => portalPos,
    isCityGateOpen: () => cityGateOpen,
    isRoyalCourtOpen: () => royalCourtOpen,
    setVisible(v) {
      rootGroup.visible = v;
    },
    update(dt, elapsed) {
      mats.waterTex.offset.x = (elapsed * 0.045) % 1;
      mats.waterTex.offset.y = Math.sin(elapsed * 0.5) * 0.03;
      mats.waterTex.offset.x = (elapsed * 0.045) % 1;
      mats.waterTex.offset.y = Math.sin(elapsed * 0.5) * 0.03;
      river.position.y = -0.22 + Math.sin(elapsed * 1.4) * 0.035;

      if (cityGateOpen && cityGateAngle < Math.PI * 0.48) {
        cityGateAngle = Math.min(Math.PI * 0.48, cityGateAngle + dt * 1.4);
        gateLeftPivot.rotation.y = -cityGateAngle;
        gateRightPivot.rotation.y = cityGateAngle;
      }

      if (royalCourtOpen && royalCourtAngle < Math.PI * 0.48) {
        royalCourtAngle = Math.min(Math.PI * 0.48, royalCourtAngle + dt * 1.4);
        courtLeftPivot.rotation.y = -royalCourtAngle;
        courtRightPivot.rotation.y = royalCourtAngle;
      }

      if (portalActive) {
        chakraOuter.rotation.z = elapsed * 0.85;
        innerRing.rotation.z = -elapsed * 1.4;
        portalDisc.scale.setScalar(1 + Math.sin(elapsed * 3.2) * 0.06);
        portalLight.intensity = 2.8 + Math.sin(elapsed * 4) * 0.6;
      }

      for (const fn of animatedObjects) fn(elapsed);
    }
  };
}
