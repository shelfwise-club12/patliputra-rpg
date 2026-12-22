import * as THREE from '../../vendor/three.module.min.js';
import { createWorldMaterials } from './materials.js';
import { GUPTA_COLLECTIBLES } from '../data/gameData.js';

export function buildGuptaWorld(scene) {
  const rootGroup = new THREE.Group();
  rootGroup.visible = false;
  scene.add(rootGroup);

  const mats = createWorldMaterials();
  const colliders = [];
  const animatedObjects = [];
  const interactables = [];

  function addBox(w, h, d, x, y, z, mat, collide = false) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    rootGroup.add(mesh);
    if (collide) {
      colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, active: true });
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

  // Sunlit Daylight Sky Dome (Golden Age Bright Blue & Warm Sun)
  const skyGeo = new THREE.SphereGeometry(205, 24, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x3b86d1) },
      midColor: { value: new THREE.Color(0x9bd2f2) },
      bottomColor: { value: new THREE.Color(0xfce7b6) }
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
        vec3 col = mix(bottomColor, midColor, smoothstep(-0.05, 0.25, h));
        col = mix(col, topColor, smoothstep(0.22, 0.78, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  rootGroup.add(new THREE.Mesh(skyGeo, skyMat));

  const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(8, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff5c0 }));
  sunDisc.position.set(80, 95, -110);
  rootGroup.add(sunDisc);

  // Lush Gupta Gardens & Marble/Sandstone Plazas
  const lawn = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), mats.emeraldLawn);
  lawn.rotation.x = -Math.PI / 2;
  lawn.position.set(0, -0.02, 0);
  lawn.receiveShadow = true;
  rootGroup.add(lawn);

  // Central Sunlit Marble & Sandstone Plaza + Cross Avenues
  addBox(12, 0.05, 76, 0, 0.02, 2, mats.palaceMosaic, false);
  addBox(74, 0.05, 9, 0, 0.02, -14, mats.avenueStone, false);
  addBox(74, 0.05, 8, 0, 0.02, 16, mats.avenueStone, false);

  // World perimeter bounds
  colliders.push({ minX: -48, maxX: -46, minZ: -48, maxZ: 48, active: true });
  colliders.push({ minX: 46, maxX: 48, minZ: -48, maxZ: 48, active: true });
  colliders.push({ minX: -48, maxX: 48, minZ: -48, maxZ: -46, active: true });
  colliders.push({ minX: -48, maxX: 48, minZ: 42, maxZ: 44, active: true });

  // Perimeter Carved Sandstone Garden Wall
  addBox(92, 3.2, 1.4, 0, 1.6, -45, mats.carvedSandstone, true);
  addBox(92, 3.2, 1.4, 0, 1.6, 41, mats.carvedSandstone, true);
  addBox(1.4, 3.2, 86, -45, 1.6, -2, mats.carvedSandstone, true);
  addBox(1.4, 3.2, 86, 45, 1.6, -2, mats.carvedSandstone, true);

  // 1. Grand Gupta Shikhara Temple at (0, -28)
  addBox(18, 0.8, 16, 0, 0.4, -28, mats.carvedSandstone, false);
  addBox(8, 0.4, 2.5, 0, 0.2, -19, mats.carvedSandstone, false);
  // Mandapa pillared front porch
  for (const px of [-5.5, -2.5, 2.5, 5.5]) {
    addCylinder(0.4, 0.46, 5.0, px, 3.2, -21.5, mats.marbleCream, 12, true);
  }
  addBox(14, 0.7, 6.5, 0, 5.9, -23, mats.carvedSandstone, false);
  // Main Sanctum & Towering Curved Shikhara Spire
  addBox(11, 6.2, 10, 0, 3.8, -30, mats.carvedSandstone, true);
  addBox(8.6, 3.2, 8.0, 0, 8.4, -30, mats.carvedSandstone, false);
  addBox(6.4, 3.0, 6.0, 0, 11.4, -30, mats.carvedSandstone, false);
  addBox(4.2, 2.4, 4.0, 0, 14.0, -30, mats.carvedSandstone, false);
  addCylinder(1.8, 1.8, 0.8, 0, 15.6, -30, mats.gold, 16); // Amalaka
  const kalasha = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.8, 12), mats.gold);
  kalasha.position.set(0, 16.9, -30);
  rootGroup.add(kalasha);

  // 2. Aryabhata's Celestial Observatory at (-26, -14)
  addBox(14, 0.5, 14, -26, 0.25, -14, mats.nalandaBrick, false);
  // Giant Rotating Brass Armillary Sphere Monument
  const armillaryBase = addCylinder(1.4, 1.8, 1.2, -28, 1.1, -18, mats.carvedSandstone, 12, true);
  const armGroup = new THREE.Group();
  armGroup.position.set(-28, 3.4, -18);
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.1, 10, 28), mats.gold);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.08, 10, 28), mats.gold);
  ringB.rotation.x = Math.PI / 3;
  const ringC = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), mats.gold);
  armGroup.add(ringA, ringB, ringC);
  rootGroup.add(armGroup);
  animatedObjects.push((t) => {
    armGroup.rotation.y = t * 0.55;
    ringB.rotation.z = t * 0.4;
  });
  // Stone Sundial Gnomon
  addBox(3.2, 0.4, 3.2, -22, 0.7, -18, mats.marbleCream, true);
  const gnomon = new THREE.Mesh(new THREE.ConeGeometry(0.6, 2.2, 4), mats.carvedSandstone);
  gnomon.position.set(-22, 1.9, -18);
  rootGroup.add(gnomon);

  // 3. Kalidasa's Poetic Pavilion & Lotus Fountain at (26, -14)
  addCylinder(6.8, 7.2, 0.5, 26, 0.25, -14, mats.marbleCream, 8, false);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    addCylinder(0.28, 0.34, 4.4, 26 + Math.cos(a) * 5.2, 2.7, -14 + Math.sin(a) * 5.2, mats.marbleCream, 10, true);
  }
  const pavDome = new THREE.Mesh(new THREE.SphereGeometry(5.6, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), mats.terracotta);
  pavDome.position.set(26, 4.9, -14);
  rootGroup.add(pavDome);
  addCylinder(0.15, 0.2, 1.4, 26, 10.6, -14, mats.gold, 8);

  // Central Sunlit Lotus Fountain at (0, 2)
  addCylinder(4.0, 4.3, 0.6, 0, 0.3, 2, mats.marbleCream, 16, true);
  const fPool = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 0.1, 20), mats.pondWater);
  fPool.position.set(0, 0.55, 2);
  rootGroup.add(fPool);
  addCylinder(0.5, 0.7, 1.6, 0, 1.1, 2, mats.gold, 12);

  // 4. Two Walk-In Sunlit Gupta Houses (Western Villa & Eastern Poet's Residence)
  function buildWalkInGuptaHouse(hx, hz, wallMat, rugMat, doorSide = 'east') {
    addBox(10, 0.24, 10, hx, 0.12, hz, mats.palaceMosaic, false);
    // North & South walls
    addBox(10, 4.6, 0.6, hx, 2.3, hz - 4.7, wallMat, true);
    addBox(10, 4.6, 0.6, hx, 2.3, hz + 4.7, wallMat, true);
    if (doorSide === 'east') {
      addBox(0.6, 4.6, 10, hx - 4.7, 2.3, hz, wallMat, true);
      addBox(0.6, 4.6, 3.1, hx + 4.7, 2.3, hz - 3.45, wallMat, true);
      addBox(0.6, 4.6, 3.1, hx + 4.7, 2.3, hz + 3.45, wallMat, true);
      addBox(0.7, 1.3, 3.8, hx + 4.7, 3.95, hz, mats.gold, false);
    } else {
      addBox(0.6, 4.6, 10, hx + 4.7, 2.3, hz, wallMat, true);
      addBox(0.6, 4.6, 3.1, hx - 4.7, 2.3, hz - 3.45, wallMat, true);
      addBox(0.6, 4.6, 3.1, hx - 4.7, 2.3, hz + 3.45, wallMat, true);
      addBox(0.7, 1.3, 3.8, hx - 4.7, 3.95, hz, mats.gold, false);
    }
    addBox(10.8, 0.45, 10.8, hx, 4.8, hz, mats.carvedSandstone, false);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(7.5, 2.6, 4), mats.terracotta);
    roof.position.set(hx, 6.3, hz);
    roof.rotation.y = Math.PI / 4;
    rootGroup.add(roof);
    addBox(4.4, 0.08, 3.4, hx, 0.25, hz, rugMat, false);
    addBox(1.6, 0.7, 1.2, hx, 0.55, hz - 2.4, mats.darkTimber, true);
  }
  buildWalkInGuptaHouse(-24, 16, mats.carvedSandstone, mats.saffronCloth, 'east');
  buildWalkInGuptaHouse(24, 16, mats.nalandaBrick, mats.indigoCloth, 'west');

  // Flowering Golden-Age Trees
  function addGardenTree(tx, tz) {
    addCylinder(0.28, 0.42, 3.2, tx, 1.6, tz, mats.darkTimber, 8, true);
    const foliage = new THREE.Mesh(
      new THREE.DodecahedronGeometry(2.0, 1),
      new THREE.MeshStandardMaterial({ color: 0x4b9445, roughness: 0.85 })
    );
    foliage.position.set(tx, 4.0, tz);
    const blossoms = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 6), mats.marigold);
    blossoms.position.set(tx + 0.8, 4.4, tz + 0.6);
    rootGroup.add(foliage, blossoms);
  }
  [[-12, 26], [12, 26], [-12, -2], [12, -2], [-34, 4], [34, 4], [-36, -32], [36, -32]].forEach(([x, z]) => addGardenTree(x, z));

  // Gupta Collectibles
  GUPTA_COLLECTIBLES.forEach((c) => {
    const orbGroup = new THREE.Group();
    orbGroup.position.set(c.x, 1.05, c.z);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.68, 12), mats.marbleCream);
    pedestal.position.y = -0.62;
    const relicMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xc28412, emissiveIntensity: 0.85, roughness: 0.2 })
    );
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.74, 20),
      new THREE.MeshBasicMaterial({ color: 0xfff0a3, side: THREE.DoubleSide })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -0.46;
    orbGroup.add(pedestal, relicMesh, halo);
    rootGroup.add(orbGroup);
    animatedObjects.push((t) => {
      relicMesh.rotation.y = t * 1.9;
      relicMesh.position.y = 0.12 + Math.sin(t * 2.5) * 0.14;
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
    setVisible(v) {
      rootGroup.visible = v;
    },
    update(dt, elapsed) {
      for (const fn of animatedObjects) fn(elapsed);
    }
  };
}
