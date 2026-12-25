import * as THREE from '../vendor/three.module.min.js';
import { buildPataliputraWorld } from './world/pataliputraBuilder.js';
import { buildGuptaWorld } from './world/guptaBuilder.js';
import { createCharacterMesh } from './entities/characterFactory.js';
import { CombatSystem } from './entities/combatSystem.js';
import { NpcManager } from './entities/npcManager.js';
import { QuestSystem } from './systems/questSystem.js';
import { UIManager } from './ui/uiManager.js';
import { playSlashSound, playRelicChime, playGuptaTempleBell, spawnGuptaParticles, updateSpatialMarketAudio } from './systems/fxAudio.js';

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
  playerState.char.root.rotation.y = Math.PI;
  scene.add(playerState.char.root);
}
spawnPlayerModel('male');

let camYaw = 0;
let camPitch = 0.42;
const camDist = 9.2;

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

function findNearestInteractable() {
  let best = null;
  let bestDist = Infinity;

  for (const npc of npcManager.npcs) {
    if (npc.id === 'emperor' && !questSystem.royalCourtUnlocked) continue;
    const d = Math.hypot(npc.x - playerState.x, npc.z - playerState.z);
    if (d < 3.6 && d < bestDist) {
      bestDist = d;
      best = { kind: 'npc', id: npc.id, label: `Talk to ${npc.name}` };
    }
  }

  const spy = combatSystem.getSpy();
  if (spy && spy.alive && !spy.hostile) {
    const d = Math.hypot(spy.x - playerState.x, spy.z - playerState.z);
    if (d < 3.6 && d < bestDist) {
      bestDist = d;
      best = { kind: 'npc', id: 'market_spy', label: 'Confront Hooded Stranger' };
    }
  }

  for (const obj of world.interactables) {
    if (obj.collected) continue;
    const d = Math.hypot(obj.x - playerState.x, obj.z - playerState.z);
    if (d < obj.radius && d < bestDist) {
      bestDist = d;
      best = { kind: 'world', obj, label: obj.label };
    }
  }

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

  combatSystem.enemies.forEach((e) => {
    e.alive = false;
    e.char.root.visible = false;
  });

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

// Save & Continue Progress System
const SAVE_KEY = 'pataliputra_full_save_v1';

function saveGameProgress(silent = false) {
  try {
    const payload = {
      savedAt: Date.now(),
      player: {
        name: playerState.name,
        gender: playerState.gender,
        x: playerState.x,
        z: playerState.z,
        yaw: playerState.yaw,
        hp: playerState.hp
      },
      gateOpen: mauryaWorld.isCityGateOpen(),
      courtOpen: mauryaWorld.isRoyalCourtOpen(),
      portalActive: mauryaWorld.isPortalActive(),
      questData: questSystem.exportState()
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    if (!silent) ui.showToast('💾 Progress Saved!');
  } catch {
    if (!silent) ui.showToast('Unable to save in private browsing mode.');
  }
}

function loadGameProgress() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return false;
  try {
    const data = JSON.parse(raw);
    questSystem.importState(data.questData);

    playerState.name = data.player.name || 'Aryaman';
    playerState.gender = data.player.gender || 'male';
    playerState.x = data.player.x ?? 0;
    playerState.z = data.player.z ?? 82;
    playerState.yaw = data.player.yaw ?? Math.PI;
    playerState.hp = data.player.hp ?? 100;
    playerState.started = true;

    spawnPlayerModel(playerState.gender);
    playerState.char.root.rotation.y = playerState.yaw;

    if (data.gateOpen) {
      mauryaWorld.openCityGate();
      combatSystem.enemies.forEach((e) => {
        if (e.id !== 'market_spy') {
          e.alive = false;
          e.char.root.visible = false;
        }
      });
    }
    if (questSystem.hasItem('spy_dispatch')) {
      const spy = combatSystem.getSpy();
      if (spy) {
        spy.alive = false;
        spy.char.root.visible = false;
      }
    }
    if (data.courtOpen) mauryaWorld.openRoyalCourt();
    if (data.portalActive) mauryaWorld.activateTimePortal();

    world.interactables.forEach((obj) => {
      if (obj.type === 'collectible' && questSystem.hasItem(obj.itemId)) {
        obj.collected = true;
        if (obj.mesh) obj.mesh.visible = false;
      }
      if (obj.type === 'monument' && questSystem.monumentsInspected.has(obj.id)) {
        obj.inspected = true;
      }
    });

    if (questSystem.chapter === 'gupta') {
      portalTriggered = true;
      mauryaWorld.setVisible(false);
      guptaWorld.setVisible(true);
      world = guptaWorld;
      window.__PATALIPUTRA__.world = guptaWorld;
      npcManager.switchToGuptaChapter();
      scene.background = new THREE.Color(0x9bd2f2);
      scene.fog = new THREE.FogExp2(0xd9ecf5, 0.0026);
    }

    document.getElementById('character-select-modal').classList.add('hidden');
    ui.showHud();
    ui.updateHud(playerState, questSystem);
    ui.showToast('Welcome back, ' + playerState.name + '!');
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
}

document.getElementById('btn-save-game')?.addEventListener('click', () => saveGameProgress(false));
const continueBtn = document.getElementById('continue-game-btn');
if (continueBtn && localStorage.getItem(SAVE_KEY)) {
  continueBtn.classList.remove('hidden');
  continueBtn.addEventListener('click', loadGameProgress);
}

// Mobile Touch Joystick & Action Controls
const joyInput = { x: 0, y: 0 };
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
if (isTouchDevice) {
  document.getElementById('mobile-controls')?.classList.remove('hidden');
}

const joyZone = document.getElementById('joy-zone');
const joyKnob = document.getElementById('joy-knob');
let joyTouchId = null;

if (joyZone && joyKnob) {
  const updateJoy = (clientX, clientY) => {
    const rect = joyZone.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = 38;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joyKnob.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
    joyInput.x = dx / maxR;
    joyInput.y = dy / maxR;
  };

  joyZone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const t = e.changedTouches[0];
    joyTouchId = t.identifier;
    updateJoy(t.clientX, t.clientY);
  }, { passive: false });

  joyZone.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) updateJoy(t.clientX, t.clientY);
    }
  }, { passive: false });

  const resetJoy = () => {
    joyTouchId = null;
    joyInput.x = 0;
    joyInput.y = 0;
joyKnob.style.transform = 'translate(0px, 0px)';
  };
  joyZone.addEventListener('touchend', resetJoy);
  joyZone.addEventListener('touchcancel', resetJoy);
}

let orbitTouchId = null;
let lastTouchX = 0;
let lastTouchY = 0;
canvas.addEventListener('touchstart', (e) => {
  if (!playerState.started || ui.isAnyModalOpen()) return;
  const t = e.changedTouches[0];
  orbitTouchId = t.identifier;
  lastTouchX = t.clientX;
  lastTouchY = t.clientY;
}, { passive: true });

canvas.addEventListener('touchmove', (e) => {
  if (!playerState.started || ui.isAnyModalOpen()) return;
  for (const t of e.changedTouches) {
    if (t.identifier === orbitTouchId) {
      camYaw -= (t.clientX - lastTouchX) * 0.0065;
      camPitch = Math.max(0.15, Math.min(1.12, camPitch + (t.clientY - lastTouchY) * 0.005));
      lastTouchX = t.clientX;
      lastTouchY = t.clientY;
    }
  }
}, { passive: true });

document.getElementById('mob-attack-btn')?.addEventListener('click', () => {
  if (!playerState.started || ui.isAnyModalOpen()) return;
  playSlashSound();
  combatSystem.triggerPlayerAttack(playerState);
});

document.getElementById('mob-interact-btn')?.addEventListener('click', () => {
  if (!playerState.started || ui.isAnyModalOpen()) return;
  handleInteract();
});

window.__PATALIPUTRA__ = {
  playerState,
  questSystem,
  combatSystem,
  npcManager,
  mauryaWorld,
  guptaWorld,
enterGuptaChapter,
ui
};
function getPlatformHeight(x, z, currentY) {
if (questSystem.chapter === 'maurya') {
if (Math.abs(x) <= 14 && z <= -20.8 && z >= -47) {
if (Math.abs(x) <= 1.9 && z <= -42.1 && z >= -44.9) return 1.3;
if (Math.abs(x) <= 2.1 && z <= -23 && z >= -43) return 0.68;
return 0.6;
}
if (Math.abs(x) <= 3.6 && z <= -19.1 && z > -20.8) {
return z <= -20.1 ? 0.45 : 0.25;
}
if ((Math.abs(x + 18) <= 2.7 || Math.abs(x - 16) <= 2.7) && z <= -58.5 && z >= -70.2) {
return 0.56;
}
if (Math.abs(x) <= 62 && z <= -54.4 && z >= -62.4) {
if (z >= -57.5) return 0.50;
if (z >= -60.1) return 0.25;
return 0.04;
}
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
if (Math.abs(x - 42) <= 6.0 && Math.abs(z - 10) <= 5.0) return 0.25;
if (Math.abs(x - 40) <= 6.0 && Math.abs(z + 18) <= 5.0) return 0.25;
if (Math.abs(x) <= 3.4 && z >= -22 && z <= 50) return 0.04;
if (Math.abs(z - 4) <= 2.7 && Math.abs(x) <= 48) return 0.04;
if (Math.abs(z + 53) <= 2.5 && Math.abs(x) <= 44) return 0.04;
}
if (questSystem.chapter === 'gupta') {
if (Math.abs(x) <= 14 && z <= -18 && z >= -44) return 0.6;
if (Math.hypot(x - 24, z + 10) <= 9) return 0.45;
if (Math.hypot(x + 24, z + 10) <= 9) return 0.45;
}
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
if (questSystem.chapter === 'maurya' && mauryaWorld.isPortalActive()) {
const pPos = mauryaWorld.getPortalPos();
if (Math.hypot(playerState.x - pPos.x, playerState.z - pPos.z) < 2.2) {
enterGuptaChapter();
}
}
if (keys.has('ArrowLeft')) camYaw += dt * 2.1;
if (keys.has('ArrowRight')) camYaw -= dt * 2.1;
if (keys.has('ArrowUp')) camPitch = Math.max(0.18, camPitch - dt * 1.2);
if (keys.has('ArrowDown')) camPitch = Math.min(1.1, camPitch + dt * 1.2);
let forward = -joyInput.y;
let strafe = joyInput.x;
if (keys.has('KeyW')) forward += 1;
if (keys.has('KeyS')) forward -= 1;
if (keys.has('KeyA')) strafe -= 1;
if (keys.has('KeyD')) strafe += 1;
const moving = Math.hypot(forward, strafe) > 0.08;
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
updateSpatialMarketAudio(playerState.x, playerState.z, questSystem.chapter === 'maurya');
const interactTarget = findNearestInteractable();
ui.setInteractPrompt(interactTarget ? interactTarget.label : null);
ui.updateHud(playerState, questSystem);
ui.renderCompassAndMinimap(playerState, camYaw, questSystem, combatSystem.enemies);
} else {
ui.setInteractPrompt(null);
updateSpatialMarketAudio(0, 0, false);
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
