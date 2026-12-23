import * as THREE from '../vendor/three.module.min.js';
import { buildPataliputraWorld } from './world/pataliputraBuilder.js';
import { buildGuptaWorld } from './world/guptaBuilder.js';
import { createCharacterMesh } from './entities/characterFactory.js';
import { CombatSystem } from './entities/combatSystem.js';
import { NpcManager } from './entities/npcManager.js';
import { QuestSystem } from './systems/questSystem.js';
import { UIManager } from './ui/uiManager.js';
import { playSlashSound, playRelicChime, playGuptaTempleBell, spawnGuptaParticles } from './systems/fxAudio.js';

const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xc9b492);
scene.fog = new THREE.FogExp2(0xd5bd97, 0.0052);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 260);

// Warm Indian Golden-Hour Lighting
const hemiLight = new THREE.HemisphereLight(0xfff4d9, 0x705638, 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xffe1a8, 1.35);
sunLight.position.set(55, 85, 45);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 220;
sunLight.shadow.camera.left = -95;
sunLight.shadow.camera.right = 95;
sunLight.shadow.camera.top = 95;
sunLight.shadow.camera.bottom = -95;
scene.add(sunLight);

// Build Worlds, Systems, UI
const mauryaWorld = buildPataliputraWorld(scene);
const guptaWorld = buildGuptaWorld(scene);
let world = mauryaWorld;
const ui = new UIManager();

const playerState = {
  name: 'Aryaman',
  gender: 'male',
  x: 0,
  z: 82,
  yaw: Math.PI,
  hp: 100,
  maxHp: 100,
  speed: 11.5,
  walkPhase: 0,
  char: null,
  started: false
};

const questSystem = new QuestSystem(
  (msg) => ui.showToast(msg),
  () => {
    if (playerState.started) ui.updateHud(playerState, questSystem);
  },
  () => world.openRoyalCourt(),
  (item) => {
     playRelicChime(); 
    if (playerState.started) ui.openItemShowcase(item);
  }
);

const combatSystem = new CombatSystem(
  scene,
  (msg) => ui.showToast(msg),
  () => {
    world.openCityGate();
    questSystem.unlockCityQuests();
  },
  () => {
    questSystem.addItem('spy_dispatch');
    ui.showToast('The Market Spy dropped an Encrypted Dispatch! Return to Kautilya.');
  }
);

const npcManager = new NpcManager(scene);

function spawnPlayerModel(gender) {
  if (playerState.char) scene.remove(playerState.char.root);
  playerState.char = createCharacterMesh(
    gender === 'female'
      ? {
          skinColor: 0xc98956,
          tunicColor: 0xf4e3c8,
          drapeColor: 0xb0302a,
          weapon: 'spear',
          hat: 'braid',
          gender: 'female',
          tilak: true,
          jewelry: true
        }
      : {
          skinColor: 0xc2824e,
          tunicColor: 0xe8d5b3,
          drapeColor: 0xd9822b,
          weapon: 'sword',
          hat: 'turban',
          gender: 'male',
          tilak: true,
          jewelry: true
        }
  );
  playerState.char.root.position.set(playerState.x, 0, playerState.z);
  playerState.char.root.rotation.y = Math.PI; // Facing North toward Pataliputra gate
  scene.add(playerState.char.root);
}
spawnPlayerModel('male');

// Camera Orbit State (0 = looking North toward -Z)
let camYaw = 0;
let camPitch = 0.42;
const camDist = 9.2;

// Input Tracking
const keys = new Set();
let isDragging = false;
let dragMoved = 0;
let lastMouseX = 0;
let lastMouseY = 0;

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  const code = e.code;
  keys.add(code);

  if (!playerState.started) return;

  if (code === 'KeyJ') {
    e.preventDefault();
    ui.toggleQuestLog();
    return;
  }
  if (code === 'KeyI') {
    e.preventDefault();
    ui.toggleInventory();
    return;
  }
  if (code === 'KeyC') {
    e.preventDefault();
    ui.toggleCodex();
    return;
  }
  if (code === 'Escape') {
    ui.closeAllPanels();
    return;
  }
  if (code === 'KeyE' && !ui.isAnyModalOpen()) {
    handleInteract();
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

canvas.addEventListener('mousedown', (e) => {
  if (!playerState.started || ui.isAnyModalOpen()) return;
  isDragging = true;
  dragMoved = 0;
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
});

window.addEventListener('mousemove', (e) => {
  if (!playerState.started || ui.isAnyModalOpen()) return;
  if (document.pointerLockElement === canvas) {
    camYaw -= e.movementX * 0.0038;
    camPitch = Math.max(0.15, Math.min(1.12, camPitch + e.movementY * 0.0032));
  } else if (isDragging) {
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    dragMoved += Math.abs(dx) + Math.abs(dy);
    camYaw -= dx * 0.0055;
    camPitch = Math.max(0.15, Math.min(1.12, camPitch + dy * 0.0045));
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  }
});

window.addEventListener('mouseup', (e) => {
  if (!playerState.started || ui.isAnyModalOpen()) {
    isDragging = false;
    return;
  }
  if (isDragging && e.button === 0 && dragMoved < 8) {
    playSlashSound();
    combatSystem.triggerPlayerAttack(playerState);
  }
  isDragging = false;
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

// Collision Helper
function collidesAt(nx, nz, radius = 0.55) {
  for (const c of world.colliders) {
    if (!c.active) continue;
    if (nx + radius > c.minX && nx - radius < c.maxX && nz + radius > c.minZ && nz - radius < c.maxZ) {
      return true;
    }
  }
  return false;
}

function tryMovePlayer(dx, dz) {
  const nextX = playerState.x + dx;
  if (!collidesAt(nextX, playerState.z)) {
    playerState.x = nextX;
  }
  const nextZ = playerState.z + dz;
  if (!collidesAt(playerState.x, nextZ)) {
    playerState.z = nextZ;
  }
}

// Nearest Interactable Lookup
function findNearestInteractable() {
  let best = null;
  let bestDist = Infinity;

  // Check NPCs
  for (const npc of npcManager.npcs) {
    if (npc.id === 'emperor' && !questSystem.royalCourtUnlocked) continue;
    const d = Math.hypot(npc.x - playerState.x, npc.z - playerState.z);
    if (d < 3.6 && d < bestDist) {
      bestDist = d;
      best = { kind: 'npc', id: npc.id, label: `Talk to ${npc.name}` };
    }
  }

  // Check Market Spy if alive & still disguised
  const spy = combatSystem.getSpy();
  if (spy && spy.alive && !spy.hostile) {
    const d = Math.hypot(spy.x - playerState.x, spy.z - playerState.z);
    if (d < 3.6 && d < bestDist) {
      bestDist = d;
      best = { kind: 'npc', id: 'market_spy', label: 'Confront Hooded Stranger' };
    }
  }

  // Check World Interactables (Monuments, Collectibles, Houses)
  for (const obj of world.interactables) {
    if (obj.collected) continue;
    const d = Math.hypot(obj.x - playerState.x, obj.z - playerState.z);
    if (d < obj.radius && d < bestDist) {
      bestDist = d;
      best = { kind: 'world', obj, label: obj.label };
    }
  }

  // Locked City Gate / Royal Court hint (Mauryan Chapter)
  if (questSystem.chapter === 'maurya') {
    if (mauryaWorld.isPortalActive()) {
      const pPos = mauryaWorld.getPortalPos();
      if (Math.hypot(playerState.x - pPos.x, playerState.z - pPos.z) < 4.2) {
        return { kind: 'time_portal', label: 'Enter Dharma Chakra Time Portal (Chapter 2: Gupta Empire)' };
      }
    }
    if (!mauryaWorld.isCityGateOpen() && Math.hypot(playerState.x, playerState.z - 50) < 5.5) {
      return { kind: 'gate_locked', label: 'City Gate Locked (Defeat 3 Border Bandits)' };
    }
    if (!mauryaWorld.isRoyalCourtOpen() && Math.hypot(playerState.x, playerState.z + 21) < 5.0) {
      return { kind: 'court_locked', label: 'Royal Court Doors Locked (Complete All City Quests)' };
    }
  }

  return best;
}

let portalTriggered = false;
function enterGuptaChapter() {
  if (portalTriggered) return;
  portalTriggered = true;
  questSystem.transitionToGupta(playerState.name, playerState.gender);
  mauryaWorld.setVisible(false);
  guptaWorld.setVisible(true);
  world = guptaWorld;
  window.__PATALIPUTRA__.world = guptaWorld;

  // Hide Mauryan enemies cleanly in peaceful Golden Age
  combatSystem.enemies.forEach((e) => {
    e.alive = false;
    e.char.root.visible = false;
  });

  // Bright Sunlit Gupta Atmosphere
  scene.background = new THREE.Color(0x9bd2f2);
  scene.fog = new THREE.FogExp2(0xd9ecf5, 0.0026);
  hemiLight.intensity = 1.05;
  sunLight.color.setHex(0xfff1c9);
  sunLight.intensity = 1.55;
   playGuptaTempleBell();
  window.__updateGuptaFX = spawnGuptaParticles(scene);

  playerState.x = 0;
  playerState.z = 28;
  playerState.yaw = Math.PI;
  playerState.hp = playerState.maxHp;
  camYaw = 0;

  npcManager.switchToGuptaChapter();
  ui.updateHud(playerState, questSystem);
  ui.openChapterTransitionModal();
}

function handleInteract() {
  const target = findNearestInteractable();
  if (!target) return;

  if (target.kind === 'time_portal') {
    enterGuptaChapter();
    return;
  }
  if (target.kind === 'gate_locked') {
    ui.showToast('Defeat all 3 border bandits outside the wall to open Pataliputra’s City Gate!');
    return;
  }
  if (target.kind === 'court_locked') {
    ui.showToast('Complete all 5 Pataliputra quests (J) to unlock the Royal Court!');
    return;
  }
  if (target.kind === 'npc') {
    const node = npcManager.buildDialogue(target.id, {
      playerName: playerState.name,
      playerGender: playerState.gender,
      questSystem,
      combatSystem,
      world,
      ui
    });
    ui.openDialogue(node);
    return;
  }
  if (target.kind === 'world') {
    const obj = target.obj;
    if (obj.type === 'collectible') {
      obj.collected = true;
      obj.mesh.visible = false;
      questSystem.addItem(obj.itemId);
    } else if (obj.type === 'monument') {
      obj.inspected = true;
      questSystem.recordMonumentInspected(obj.id);
      ui.showToast(`Inspected ${obj.name}: ${obj.note}`);
    } else if (obj.type === 'lore_object') {
      ui.showToast(obj.message);
    }
  }
}

function triggerOpeningDialogue() {
  ui.openDialogue({
    speaker: `${playerState.name} (${playerState.gender === 'female' ? 'Mauryan Warrior' : 'Mauryan Envoy'})`,
    role: 'Outside Pataliputra’s Southern Palisade',
    text: `"I am ${playerState.name}, envoy of the Mauryan frontier. At last, the wooden palisades and watchtowers of Pataliputra rise before me—yet border bandits block the dusty road ahead!"`,
    choices: [
      {
        label: 'Draw your weapon and clear the 3 border bandits! (Combat Tutorial)',
        next: () => ({
          speaker: 'Combat & Exploration Tutorial',
          role: 'Border Road Briefing',
          text: '• Move: W A S D\n• Orbit Camera: Drag Mouse or Arrow Keys\n• Sword / Spear Attack: Left-Click on the arena\n• Interact with NPCs & Relics: E\n• Quest Log: J   |   Inventory: I\n\nDefeat the 3 border bandits ahead to open the City Gate into Pataliputra!',
          choices: [{ label: 'Ready for Battle!', close: true }]
        })
      }
    ]
  });
}

ui.init({
  questSystem,
  playerState,
  onStartGame(name, gender) {
    playerState.name = name;
    playerState.gender = gender;
    playerState.started = true;
    spawnPlayerModel(gender);
    ui.updateHud(playerState, questSystem);
    triggerOpeningDialogue();
  }
});

// Expose clean debug/test hook on window for inspection if needed (read-only/helper)
window.__PATALIPUTRA__ = {
  playerState,
  questSystem,
  combatSystem,
  npcManager,
  mauryaWorld,
  guptaWorld,
  world,
  enterGuptaChapter,
  ui
};

// Main Game Loop
const footRay = new THREE.Raycaster();
const downVec = new THREE.Vector3(0, -1, 0);
const rayOrigin = new THREE.Vector3();
function getPlatformHeight(x, z, currentY) {
  if (questSystem.chapter === 'maurya') {
    // 1. Kumrahar Royal Court Hall (x: -14..14, z: -21..-47)
    if (Math.abs(x) <= 14 && z <= -20.8 && z >= -47) {
      // Throne dais (x: -1.8..1.8, z: -42.2..-44.8)
      if (Math.abs(x) <= 1.9 && z <= -42.1 && z >= -44.9) return 1.3;
      // Crimson royal carpet
      if (Math.abs(x) <= 2.1 && z <= -23 && z >= -43) return 0.68;
      // Main mosaic hall floor
      return 0.6;
    }
    // Royal Court Front Entry Stairs
    if (Math.abs(x) <= 3.6 && z <= -19.1 && z > -20.8) {
      return z <= -20.1 ? 0.45 : 0.25;
    }

    // 2. Ganga Wooden Piers (x = -18 and x = 16, z: -58.6..-70.2)
    if ((Math.abs(x + 18) <= 2.7 || Math.abs(x - 16) <= 2.7) && z <= -58.5 && z >= -70.2) {
      return 0.56;
    }

    // 3. Ganga Stone Ghats (3 stepped tiers along the river)
    if (Math.abs(x) <= 62 && z <= -54.4 && z >= -62.4) {
      if (z >= -57.5) return 0.50; // Top ghat step
      if (z >= -60.1) return 0.25; // Second ghat step (no longer sinks!)
      return 0.04;                 // Water's edge step
    }

    // 4. Walk-In Timber Townhouses (exact plinth height = 0.22, never floats!)
    const townhouses = [
      [-28, 26],
      [-44, 28],
      [-44, 14]
    ];
    for (const [hx, hz] of townhouses) {
      if (Math.abs(x - hx) <= 4.9 && Math.abs(z - hz) <= 4.9) {
        return 0.22;
      }
    }

    // 5. Inner Garrison (42, 10) & Palace Kitchen Courtyard (40, -18)
    if (Math.abs(x - 42) <= 6.0 && Math.abs(z - 10) <= 5.0) return 0.25;
    if (Math.abs(x - 40) <= 6.0 && Math.abs(z + 18) <= 5.0) return 0.25;

    // 6. Avenue Stone Roads (0.04 height)
    if (Math.abs(x) <= 3.4 && z >= -22 && z <= 50) return 0.04;
    if (Math.abs(z - 4) <= 2.7 && Math.abs(x) <= 48) return 0.04;
    if (Math.abs(z + 53) <= 2.5 && Math.abs(x) <= 44) return 0.04;
  }

  // Gupta Chapter Platforms
  if (questSystem.chapter === 'gupta') {
    if (Math.abs(x) <= 14 && z <= -18 && z >= -44) return 0.6;
    if (Math.hypot(x - 24, z + 10) <= 9) return 0.45;
    if (Math.hypot(x + 24, z + 10) <= 9) return 0.45;
  }

  // Flat city paving & outer ground (Kavi, Royal Scholar, Nanda outside townhouses)
  return 0.01;
}
let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const elapsed = now / 1000;

  world.update(dt, elapsed);
  npcManager.update(dt, elapsed, questSystem, playerState);
  
for (const npc of npcManager.npcs) {
    if (npc.char && npc.char.root) {
      if (npc._floorChapter !== questSystem.chapter) {
        npc._baseY = getPlatformHeight(npc.x, npc.z, 0);
        npc._floorChapter = questSystem.chapter;
      }
      npc.char.root.position.y = npc._baseY;
    }
  }
  if (playerState.started && !ui.isAnyModalOpen()) {
    // Auto-trigger Dharma Chakra Time Portal when walking into its center
    if (questSystem.chapter === 'maurya' && mauryaWorld.isPortalActive()) {
      const pPos = mauryaWorld.getPortalPos();
      if (Math.hypot(playerState.x - pPos.x, playerState.z - pPos.z) < 2.2) {
        enterGuptaChapter();
      }
    }
    // Arrow keys fallback orbit
    if (keys.has('ArrowLeft')) camYaw += dt * 2.1;
    if (keys.has('ArrowRight')) camYaw -= dt * 2.1;
    if (keys.has('ArrowUp')) camPitch = Math.max(0.18, camPitch - dt * 1.2);
    if (keys.has('ArrowDown')) camPitch = Math.min(1.1, camPitch + dt * 1.2);

    // WASD Movement relative to camera yaw
    let forward = 0;
    let strafe = 0;
    if (keys.has('KeyW')) forward += 1;
    if (keys.has('KeyS')) forward -= 1;
    if (keys.has('KeyA')) strafe -= 1;
    if (keys.has('KeyD')) strafe += 1;

    const moving = forward !== 0 || strafe !== 0;
    if (moving) {
      const fwdX = -Math.sin(camYaw);
      const fwdZ = -Math.cos(camYaw);
      const rightX = Math.cos(camYaw);
      const rightZ = -Math.sin(camYaw);

      let mx = fwdX * forward + rightX * strafe;
      let mz = fwdZ * forward + rightZ * strafe;
      const len = Math.hypot(mx, mz) || 1;
      mx /= len;
      mz /= len;

      tryMovePlayer(mx * playerState.speed * dt, mz * playerState.speed * dt);
      playerState.yaw = Math.atan2(mx, mz);
      playerState.char.root.rotation.y = playerState.yaw;
      playerState.walkPhase += dt * 11;
    }

if (window.__updateGuptaFX) window.__updateGuptaFX(elapsed);
  
 const targetFloorY = getPlatformHeight(playerState.x, playerState.z, playerState.char.root.position.y);
     const floorY = playerState.char.root.position.y + (targetFloorY - playerState.char.root.position.y) * 0.4;
    
    playerState.char.root.position.set(playerState.x, floorY, playerState.z);
    playerState.char.animateWalk(playerState.walkPhase, moving);

    combatSystem.update(dt, playerState, camera, true);

    const interactTarget = findNearestInteractable();
    ui.setInteractPrompt(interactTarget ? interactTarget.label : null);
    ui.updateHud(playerState, questSystem);
    ui.renderCompassAndMinimap(playerState, camYaw, questSystem, combatSystem.enemies);
  } else {
    ui.setInteractPrompt(null);
  }

const inDialogue = ui.isAnyModalOpen() && playerState.started;
  const activeDist = inDialogue ? 5.2 : camDist;
  const targetY = playerState.char.root.position.y + (inDialogue ? 1.35 : 1.5);
  const horizDist = activeDist * Math.cos(camPitch);
  const vertDist = activeDist * Math.sin(camPitch);
  camera.position.set(
    playerState.x + Math.sin(camYaw) * horizDist,
    targetY + vertDist,
    playerState.z + Math.cos(camYaw) * horizDist
  );
  camera.lookAt(playerState.x, targetY, playerState.z);
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);
