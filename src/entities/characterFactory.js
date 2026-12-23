import * as THREE from '../../vendor/three.module.min.js';

export function createNameplateSprite(title, subtitle = '', accent = '#f3d27a') {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 84;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(18, 13, 9, 0.82)';
  ctx.beginPath();
  ctx.roundRect(10, 10, 300, 64, 14);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = 'bold 22px Segoe UI, sans-serif';
  ctx.fillText(title, 160, subtitle ? 38 : 50, 280);

  if (subtitle) {
    ctx.fillStyle = '#d8c7ab';
    ctx.font = '15px Segoe UI, sans-serif';
    ctx.fillText(subtitle, 160, 61, 280);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.5, 0.66, 1);
  return sprite;
}

export function createCharacterMesh(options = {}) {
  const {
    skinColor = 0xc68652,
    tunicColor = 0xe8d7b9,
    drapeColor = 0xd9822b,
    hairColor = 0x1c140e,
    weapon = 'none', // 'sword' | 'spear' | 'dagger' | 'staff' | 'none'
    hat = 'none', // 'turban' | 'laurel' | 'crown' | 'hood' | 'chef' | 'shikha' | 'braid' | 'none'
    gender = 'male',
    beard = false,
    tilak = false,
    jewelry = false,
    mask = false,
    scale = 1
  } = options;

  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
  const tunicMat = new THREE.MeshStandardMaterial({ color: tunicColor, roughness: 0.85 });
  const drapeMat = new THREE.MeshStandardMaterial({ color: drapeColor, roughness: 0.78 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.9 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xd0d5dd, metalness: 0.75, roughness: 0.25 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b84c, metalness: 0.75, roughness: 0.28 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c381c, roughness: 0.85 });
  const sandalMat = new THREE.MeshStandardMaterial({ color: 0x4b2b16, roughness: 0.9 });

  // Legs + Sandals
  const legGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.74, 10);
  const leftLeg = new THREE.Mesh(legGeo, skinMat);
  leftLeg.position.set(-0.15, 0.42, 0);
  leftLeg.castShadow = true;
  const rightLeg = new THREE.Mesh(legGeo, skinMat);
  rightLeg.position.set(0.15, 0.42, 0);
  rightLeg.castShadow = true;

  const shoeGeo = new THREE.BoxGeometry(0.16, 0.08, 0.26);
  const lShoe = new THREE.Mesh(shoeGeo, sandalMat);
  lShoe.position.set(0, -0.37, 0.04);
  leftLeg.add(lShoe);
  const rShoe = new THREE.Mesh(shoeGeo, sandalMat);
  rShoe.position.set(0, -0.37, 0.04);
  rightLeg.add(rShoe);

  // Pleated Dhoti / Antariya wrap around hips & upper legs
  const dhoti = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, gender === 'female' ? 0.34 : 0.29, 0.56, 12),
    tunicMat
  );
  dhoti.position.set(0, 0.74, 0);
  dhoti.castShadow = true;
   const centerPleat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.54, 0.08), drapeMat);
  centerPleat.position.set(0, 0.72, 0.25);
  root.add(centerPleat);

  if (jewelry) {
    [leftLeg, rightLeg].forEach((leg) => {
      const anklet = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.016, 6, 12), goldMat);
      anklet.rotation.x = Math.PI / 2;
      anklet.position.set(0, -0.31, 0);
      leg.add(anklet);
    });
  }
  root.add(leftLeg, rightLeg, dhoti);

  // Upper Body Torso (sculpted)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 1.22, 0);
  const chestW = gender === 'female' ? 0.25 : 0.31;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(chestW, 0.23, 0.64, 12), tunicMat);
  torso.scale.set(1.12, 1, 0.75);
  torso.castShadow = true;
  torsoGroup.add(torso);

  // Waistband (Kayabandh) with golden buckle
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.11, 12), drapeMat);
  belt.scale.set(1.1, 1, 0.8);
  belt.position.set(0, -0.26, 0);
  torsoGroup.add(belt);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.05), goldMat);
  buckle.position.set(0, -0.26, 0.2);
  torsoGroup.add(buckle);

  // Diagonal Angavastram / Uttariya shawl drape across torso
  const sash = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.37), drapeMat);
  sash.position.set(0.02, 0.06, 0);
  sash.rotation.z = 0.55;
  torsoGroup.add(sash);
  const shoulderFold = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.42, 0.38), drapeMat);
  shoulderFold.position.set(-0.22, 0.06, 0);
  torsoGroup.add(shoulderFold);

  if (jewelry) {
    // Upper Collar Choker (Kantha)
    const choker = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.024, 8, 16), goldMat);
    choker.rotation.x = Math.PI / 2.2;
    choker.position.set(0, 0.31, 0.04);
    // Long Royal Pearl/Gold Garland (Hara)
    const hara = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 8, 18), goldMat);
    hara.rotation.x = Math.PI / 2.6;
    hara.position.set(0, 0.21, 0.06);
    torsoGroup.add(choker, hara);
  }
  if (hat === 'shikha' || hat === 'laurel') {
    const threadMat = new THREE.MeshStandardMaterial({ color: 0xfaf6eb, roughness: 0.6 });
    const sacredThread = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.012, 6, 20), threadMat);
    sacredThread.rotation.set(0.3, 0.4, 0.65);
    sacredThread.position.set(0, 0.04, 0.01);
    torsoGroup.add(sacredThread);
  }
  root.add(torsoGroup);

  // Neck & Detailed Head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.18, 10), skinMat);
  neck.position.set(0, 1.59, 0);
  root.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.84, 0);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), skinMat);
  head.scale.set(0.96, 1.05, 0.98);
  head.castShadow = true;
  headGroup.add(head);

  // Eyes & Brows
 const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf7f5ef });
  const irisMat = new THREE.MeshBasicMaterial({ color: 0x2b180c });
  const lidMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
  [-0.082, 0.082].forEach((ex) => {
    const ew = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), eyeWhiteMat);
    ew.scale.set(1.15, 0.68, 0.45);
    ew.position.set(ex, 0.028, 0.212);
    const ep = new THREE.Mesh(new THREE.SphereGeometry(0.019, 8, 6), irisMat);
    ep.position.set(ex, 0.028, 0.224);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.016, 0.028), lidMat);
    lid.position.set(ex, 0.044, 0.218);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.016, 0.02), hairMat);
    brow.position.set(ex, 0.072, 0.222);
    headGroup.add(ew, ep, lid, brow);
  });

  // Nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.08, 5), skinMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -0.01, 0.24);
  headGroup.add(nose);
   [-0.23, 0.23].forEach((earX) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), skinMat);
    ear.scale.set(0.55, 1.15, 0.85);
    ear.position.set(earX, 0, -0.01);
    headGroup.add(ear);
    if (jewelry) {
      const earring = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.01, 6, 12), goldMat);
      earring.rotation.y = Math.PI / 2;
      earring.position.set(earX * 1.03, -0.055, -0.01);
      headGroup.add(earring);
    }
  });

  // Mouth / Mask / Beard
  if (mask) {
    const faceWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.22, 0.16, 12), drapeMat);
    faceWrap.position.set(0, -0.08, 0.02);
    headGroup.add(faceWrap);
  } else {
    const mouth = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.018, 0.02),
      new THREE.MeshBasicMaterial({ color: 0x7a382c })
    );
    mouth.position.set(0, -0.09, 0.225);
    headGroup.add(mouth);
  }

  if (beard) {
    const beardMesh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), hairMat);
    beardMesh.position.set(0, -0.03, 0.03);
    headGroup.add(beardMesh);
  }

  if (tilak) {
    const tilakMark = new THREE.Mesh(
      new THREE.BoxGeometry(0.026, 0.065, 0.02),
      new THREE.MeshBasicMaterial({ color: gender === 'female' ? 0xd93829 : 0xe89c2a })
    );
    tilakMark.position.set(0, 0.11, 0.228);
    headGroup.add(tilakMark);
  }

  // Hair cap
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
  hair.position.set(0, 0.03, -0.02);
  headGroup.add(hair);

  // Distinct Headgear / Hairstyles
  if (hat === 'turban') {
    const turban = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.09, 8, 18), drapeMat);
    turban.rotation.x = Math.PI / 2;
    turban.position.set(0, 0.18, 0);
    const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), goldMat);
    jewel.position.set(0, 0.22, 0.23);
    headGroup.add(turban, jewel);
  } else if (hat === 'laurel') {
    const laurel = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 6, 18), goldMat);
    laurel.rotation.x = Math.PI / 2;
    laurel.position.set(0, 0.14, 0);
    headGroup.add(laurel);
  } else if (hat === 'crown') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.21, 0.22, 12), goldMat);
    base.position.set(0, 0.24, 0);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 8), goldMat);
    spire.position.set(0, 0.44, 0);
    headGroup.add(base, spire);
  } else if (hat === 'hood') {
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.48, 10), drapeMat);
    hood.position.set(0, 0.22, -0.03);
    headGroup.add(hood);
  } else if (hat === 'chef') {
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.22, 0.34, 12),
      new THREE.MeshStandardMaterial({ color: 0xfcfaf4 })
    );
    cap.position.set(0, 0.26, 0);
    headGroup.add(cap);
  } else if (hat === 'shikha') {
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 8), hairMat);
    tuft.position.set(0, 0.27, -0.08);
    tuft.rotation.x = -0.35;
    headGroup.add(tuft);
  } else if (hat === 'braid') {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), hairMat);
    bun.position.set(0, 0.08, -0.25);
    const pin = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 12), goldMat);
    pin.position.set(0, 0.08, -0.24);
    headGroup.add(bun, pin);
  }
  root.add(headGroup);

  // Articulated Arms with Gold Armlets
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.37, 1.48, 0);
  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.6, 8), skinMat);
  leftArm.position.set(0, -0.28, 0);
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);
  if (jewelry) {
    const armlet = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.018, 6, 12), goldMat);
    armlet.rotation.x = Math.PI / 2;
    armlet.position.set(0, -0.14, 0);
    leftArmPivot.add(armlet);
  }
  root.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.37, 1.48, 0);
  const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.6, 8), skinMat);
  rightArm.position.set(0, -0.28, 0);
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);
  [leftArmPivot, rightArmPivot].forEach((pivot) => {
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), skinMat);
    hand.scale.set(0.9, 1.15, 0.85);
    hand.position.set(0, -0.58, 0.02);
    pivot.add(hand);
    if (jewelry) {
      const bangle = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.014, 6, 12), goldMat);
      bangle.rotation.x = Math.PI / 2;
      bangle.position.set(0, -0.49, 0);
      pivot.add(bangle);
    }
  });
  if (jewelry) {
    const armletR = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.018, 6, 12), goldMat);
    armletR.rotation.x = Math.PI / 2;
    armletR.position.set(0, -0.14, 0);
    rightArmPivot.add(armletR);
  }

  // Weapons
  if (weapon === 'sword') {
    const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.26), goldMat);
    hilt.position.set(0, -0.56, 0.12);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.08, 1.15), metalMat);
    blade.position.set(0, -0.56, 0.75);
    rightArmPivot.add(hilt, blade);
  } else if (weapon === 'spear') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.2, 8), woodMat);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.set(0, -0.54, 0.55);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.36, 6), goldMat);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(0, -0.54, 1.75);
    rightArmPivot.add(shaft, tip);
  } else if (weapon === 'dagger') {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.58), metalMat);
    blade.position.set(0, -0.54, 0.36);
    rightArmPivot.add(blade);
  } else if (weapon === 'staff') {
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.95, 8), woodMat);
    staff.position.set(0, -0.05, 0.16);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), goldMat);
    finial.position.set(0, 0.94, 0.16);
    rightArmPivot.add(staff, finial);
  }
  root.add(rightArmPivot);

  return {
    root,
    headGroup,
    torsoGroup,
    leftLeg,
    rightLeg,
    leftArmPivot,
    rightArmPivot,
  animateWalk(phase, moving) {
      if (moving) {
        const swing = Math.sin(phase);
        const bounce = Math.abs(Math.cos(phase));
        leftLeg.rotation.x = swing * 0.62;
        rightLeg.rotation.x = -swing * 0.62;
        leftArmPivot.rotation.x = -swing * 0.52;
        leftArmPivot.rotation.z = -0.08;
        // Subtle torso bounce & shoulder twist while running
        torsoGroup.position.y = 1.22 + bounce * 0.045;
        torsoGroup.rotation.y = -swing * 0.09;
        headGroup.position.y = 1.84 + bounce * 0.045;
        headGroup.rotation.y = swing * 0.05;
      } else {
        leftLeg.rotation.x *= 0.82;
        rightLeg.rotation.x *= 0.82;
        leftArmPivot.rotation.x *= 0.82;
        torsoGroup.rotation.y *= 0.82;
        // Natural breathing & subtle head look when standing still
        const t = performance.now() * 0.0022;
        const breath = Math.sin(t);
        torsoGroup.position.y = 1.22 + breath * 0.016;
        headGroup.position.y = 1.84 + breath * 0.016;
        headGroup.rotation.y = Math.sin(t * 0.45) * 0.12;
      }
    },
    animateIdle(elapsed, seed = 0, talking = false) {
      const breath = Math.sin(elapsed * 2.1 + seed);
      torsoGroup.position.y = 1.22 + breath * 0.018;
      torsoGroup.scale.set(1 + breath * 0.018, 1, 1 + breath * 0.018);
      if (talking) {
        // Expressive hand gestures & head nods when speaking in dialogue
        headGroup.rotation.x = Math.sin(elapsed * 5.2 + seed) * 0.08;
        headGroup.rotation.y = Math.sin(elapsed * 2.4 + seed) * 0.14;
        rightArmPivot.rotation.x = -0.45 + Math.sin(elapsed * 4.5 + seed) * 0.25;
        leftArmPivot.rotation.x = -0.3 + Math.cos(elapsed * 3.8 + seed) * 0.2;
      } else {
        headGroup.rotation.y = Math.sin(elapsed * 0.9 + seed) * 0.16;
        headGroup.rotation.x = Math.sin(elapsed * 1.3 + seed) * 0.04;
        rightArmPivot.rotation.x *= 0.85;
        leftArmPivot.rotation.x *= 0.85;
        leftArmPivot.rotation.z = -0.06 + Math.sin(elapsed * 1.6 + seed) * 0.03;
        rightArmPivot.rotation.z = 0.06 - Math.sin(elapsed * 1.6 + seed) * 0.03;
      }
    }
    };
    }
