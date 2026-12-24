import * as THREE from '../../vendor/three.module.min.js';

let audioCtx = null;
function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

// 1. Procedural Sound Effects (Sword Slash, Relic Chime, Temple Bell)
export function playSlashSound() {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(320, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(75, ctx.currentTime + 0.16);
  gain.gain.setValueAtTime(0.18, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime + 0.16);
}

export function playRelicChime() {
  const ctx = getCtx();
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
    gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.35);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(ctx.currentTime + idx * 0.08);
    osc.stop(ctx.currentTime + idx * 0.08 + 0.35);
  });
}

export function playGuptaTempleBell() {
  const ctx = getCtx();
  [293.66, 587.33, 880].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.12 / (i + 1), ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 1.8);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 1.8);
  });
}

// 2. Gupta Golden Age Floating Sun-Motes & Petal Visual FX
export function spawnGuptaParticles(scene) {
  const count = 260;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 110;
    pos[i * 3 + 1] = 0.6 + Math.random() * 9;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 110;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xfbbf24, size: 0.28, transparent: true, opacity: 0.85
  });
  const particles = new THREE.Points(geo, mat);
  particles.name = 'guptaGoldenParticles';
  scene.add(particles);

  return function updateParticles(time) {
    const arr = particles.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += Math.sin(time * 1.5 + i) * 0.004;
      arr[i * 3] += Math.cos(time * 0.8 + i) * 0.003;
    }
    particles.geometry.attributes.position.needsUpdate = true;
  };
}
let marketGain = null;
let marketStarted = false;

export function updateSpatialMarketAudio(playerX, playerZ, isActive) {
  if (!isActive) {
    if (marketGain && audioCtx) marketGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.2);
    return;
  }

  // Distance to Bustling Market Square center (25, 28)
  const dist = Math.hypot(playerX - 25, playerZ - 28);
  const maxRange = 36;
  const targetVol = dist < maxRange ? Math.pow(1 - dist / maxRange, 1.6) * 0.06 : 0;

  if (!marketStarted && targetVol > 0.002) {
    const ctx = getCtx();
    marketStarted = true;
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 2.5;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 420;
    filter.Q.value = 1.4;

    marketGain = ctx.createGain();
    marketGain.gain.value = 0;

    noise.connect(filter);
    filter.connect(marketGain);
    marketGain.connect(ctx.destination);
    noise.start();
  }

  if (marketGain && audioCtx) {
    marketGain.gain.setTargetAtTime(targetVol, audioCtx.currentTime, 0.15);
  }
}
