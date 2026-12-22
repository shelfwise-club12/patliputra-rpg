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
    const necklace = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.032, 8, 16), goldMat);
    necklace.rotation.x = Math.PI / 2.3;
    necklace.position.set(0, 0.27, 0.04);
    torsoGroup.add(necklace);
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
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x1a120b });
  [-0.085, 0.085].forEach((ex) => {
    const ew = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), eyeWhiteMat);
    ew.scale.set(1.1, 0.75, 0.5);
    ew.position.set(ex, 0.03, 0.21);
    const ep = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), pupilMat);
    ep.position.set(ex, 0.03, 0.225);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.018, 0.02), hairMat);
    brow.position.set(ex, 0.075, 0.22);
    headGroup.add(ew, ep, brow);
  });

  // Nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.08, 5), skinMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -0.01, 0.24);
  headGroup.add(nose);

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
        leftLeg.rotation.x = Math.sin(phase) * 0.55;
        rightLeg.rotation.x = -Math.sin(phase) * 0.55;
        leftArmPivot.rotation.x = -Math.sin(phase) * 0.45;
      } else {
        leftLeg.rotation.x *= 0.8;
        rightLeg.rotation.x *= 0.8;
        leftArmPivot.rotation.x *= 0.8;
      }
    },
    animateIdle(elapsed, seed = 0) {
      torsoGroup.position.y = 1.22 + Math.sin(elapsed * 2.1 + seed) * 0.018;
      headGroup.rotation.y = Math.sin(elapsed * 0.9 + seed) * 0.14;
    }
  };
}
