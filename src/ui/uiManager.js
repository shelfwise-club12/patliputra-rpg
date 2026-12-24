import { CHEF_INGREDIENTS, SCHOLAR_QUESTIONS, ZONES, GUPTA_ZONES } from '../data/gameData.js';

export class UIManager {
  constructor() {
    this.el = {
      hudTop: document.getElementById('hud-top'),
      minimapPanel: document.getElementById('minimap-panel'),
      crosshair: document.getElementById('crosshair'),
      controlsBar: document.getElementById('controls-bar'),
      interactPrompt: document.getElementById('interact-prompt'),
      interactLabel: document.getElementById('interact-label'),
      toastContainer: document.getElementById('toast-container'),

      hudPlayerName: document.getElementById('hud-player-name'),
      hudPlayerTitle: document.getElementById('hud-player-title'),
      hudHpFill: document.getElementById('hud-hp-fill'),
      hudHpText: document.getElementById('hud-hp-text'),
      hudZoneName: document.getElementById('hud-zone-name'),
      hudActiveObjective: document.getElementById('hud-active-objective'),
      questCountBadge: document.getElementById('quest-count-badge'),
      invCountBadge: document.getElementById('inv-count-badge'),

      compassCanvas: document.getElementById('compass-canvas'),
      minimapCanvas: document.getElementById('minimap-canvas'),

      charSelectModal: document.getElementById('character-select-modal'),
      nameInput: document.getElementById('player-name-input'),
      selectMale: document.getElementById('select-male'),
      selectFemale: document.getElementById('select-female'),
      startGameBtn: document.getElementById('start-game-btn'),

      dialogueModal: document.getElementById('dialogue-modal'),
      dialogueSpeaker: document.getElementById('dialogue-speaker'),
      dialogueRole: document.getElementById('dialogue-role'),
      dialogueBody: document.getElementById('dialogue-body'),
      dialogueChoices: document.getElementById('dialogue-choices'),
      dialogueCloseBtn: document.getElementById('dialogue-close-btn'),

      questModal: document.getElementById('quest-modal'),
      questList: document.getElementById('quest-list'),
      questCloseBtn: document.getElementById('quest-close-btn'),

      inventoryModal: document.getElementById('inventory-modal'),
      inventoryGrid: document.getElementById('inventory-grid'),
      inventoryDetail: document.getElementById('inventory-detail'),
      inventoryCloseBtn: document.getElementById('inventory-close-btn'),

      itemShowcaseModal: document.getElementById('item-showcase-modal'),
      showcaseTitle: document.getElementById('showcase-title'),
      showcaseArtwork: document.getElementById('showcase-artwork'),
      showcaseMeta: document.getElementById('showcase-meta'),
      showcaseDesc: document.getElementById('showcase-desc'),
      showcaseLore: document.getElementById('showcase-lore'),
      showcaseCloseBtn: document.getElementById('showcase-close-btn'),
      showcaseOpenInvBtn: document.getElementById('showcase-open-inv-btn'),
      showcaseContinueBtn: document.getElementById('showcase-continue-btn'),

      chefModal: document.getElementById('chef-modal'),
      chefTray: document.getElementById('chef-tray'),
      binRegional: document.getElementById('bin-regional'),
      binImported: document.getElementById('bin-imported'),
      binRegionalItems: document.getElementById('bin-regional-items'),
      binImportedItems: document.getElementById('bin-imported-items'),
      chefProgress: document.getElementById('chef-progress'),
      chefFeedback: document.getElementById('chef-feedback'),
      chefResetBtn: document.getElementById('chef-reset-btn'),
      chefSubmitBtn: document.getElementById('chef-submit-btn'),
      chefCloseBtn: document.getElementById('chef-close-btn'),

      scholarModal: document.getElementById('scholar-modal'),
      quizProgress: document.getElementById('quiz-progress'),
      quizScore: document.getElementById('quiz-score'),
      quizQuestionBox: document.getElementById('quiz-question-box'),
      quizOptions: document.getElementById('quiz-options'),
      quizFeedback: document.getElementById('quiz-feedback'),
      quizNextBtn: document.getElementById('quiz-next-btn'),
      scholarCloseBtn: document.getElementById('scholar-close-btn'),

      finaleModal: document.getElementById('finale-modal'),
      finaleTitle: document.getElementById('finale-title'),
      finaleSummary: document.getElementById('finale-summary'),
      finaleStats: document.getElementById('finale-stats'),
      finaleContinueBtn: document.getElementById('finale-continue-btn'),
      finaleRestartBtn: document.getElementById('finale-restart-btn'),

      codexModal: document.getElementById('codex-modal'),
      codexBody: document.getElementById('codex-body'),
      codexCloseBtn: document.getElementById('codex-close-btn'),

      chapterTransitionModal: document.getElementById('chapter-transition-modal'),
      chapterTransitionText: document.getElementById('chapter-transition-text'),
      transitionCodexBtn: document.getElementById('transition-codex-btn'),
      transitionEnterBtn: document.getElementById('transition-enter-btn')
    };

    this.selectedGender = 'male';
    this.questSystem = null;
    this.playerState = null;
    this.selectedInventoryId = 'envoy_seal';

    // Chef state
    this.chefPlacements = {}; // id -> 'regional' | 'imported' | null
    this.selectedIngredientId = null;

    // Scholar state
    this.quizIdx = 0;
    this.quizCorrect = 0;
    this.quizAnswered = false;
    this.quizFailedState = false;
  }

  init({ onStartGame, questSystem, playerState }) {
    this.questSystem = questSystem;
    this.playerState = playerState;

    this.el.selectMale.addEventListener('click', () => {
      this.selectedGender = 'male';
      this.el.selectMale.classList.add('selected');
      this.el.selectFemale.classList.remove('selected');
      if (this.el.nameInput.value.trim() === 'Indrani') {
        this.el.nameInput.value = 'Aryaman';
      }
    });

    this.el.selectFemale.addEventListener('click', () => {
      this.selectedGender = 'female';
      this.el.selectFemale.classList.add('selected');
      this.el.selectMale.classList.remove('selected');
      if (this.el.nameInput.value.trim() === 'Aryaman') {
        this.el.nameInput.value = 'Indrani';
      }
    });

    this.el.startGameBtn.addEventListener('click', () => {
      const name = this.el.nameInput.value.trim() || (this.selectedGender === 'female' ? 'Indrani' : 'Aryaman');
      this.el.charSelectModal.classList.add('hidden');
      this.showHud();
      onStartGame(name, this.selectedGender);
    });

    document.getElementById('btn-quest-log').addEventListener('click', () => this.toggleQuestLog());
    document.getElementById('btn-inventory').addEventListener('click', () => this.toggleInventory());
    document.getElementById('btn-codex').addEventListener('click', () => this.toggleCodex());
    document.getElementById('btn-controls-help').addEventListener('click', () => {
      this.showToast('WASD: Move | Mouse/Drag/Arrows: Orbit | Left-Click: Attack | E: Interact | J: Quests | I: Inventory | C: Codex');
    });

    this.el.dialogueCloseBtn.addEventListener('click', () => this.closeDialogue());
    this.el.questCloseBtn.addEventListener('click', () => this.el.questModal.classList.add('hidden'));
    this.el.inventoryCloseBtn.addEventListener('click', () => this.el.inventoryModal.classList.add('hidden'));
    this.el.showcaseCloseBtn.addEventListener('click', () => this.el.itemShowcaseModal.classList.add('hidden'));
    this.el.showcaseContinueBtn.addEventListener('click', () => this.el.itemShowcaseModal.classList.add('hidden'));
    this.el.showcaseOpenInvBtn.addEventListener('click', () => {
      this.el.itemShowcaseModal.classList.add('hidden');
      this.toggleInventory();
    });
    this.el.chefCloseBtn.addEventListener('click', () => this.el.chefModal.classList.add('hidden'));
    this.el.scholarCloseBtn.addEventListener('click', () => this.el.scholarModal.classList.add('hidden'));
    this.el.codexCloseBtn.addEventListener('click', () => this.el.codexModal.classList.add('hidden'));
    this.el.transitionEnterBtn.addEventListener('click', () => this.el.chapterTransitionModal.classList.add('hidden'));
    this.el.transitionCodexBtn.addEventListener('click', () => {
      this.el.chapterTransitionModal.classList.add('hidden');
      this.openCodexModal();
    });

    this.el.finaleContinueBtn.addEventListener('click', () => this.el.finaleModal.classList.add('hidden'));
    this.el.finaleRestartBtn.addEventListener('click', () => window.location.reload());
     document.getElementById('finale-share-btn')?.addEventListener('click', () => {
      const p = this.playerState;
      const qs = this.questSystem;
      const completedCount = qs.quests.filter((q) => q.status === 'completed').length;
      const rank = p.gender === 'female' ? 'First Warrior-Envoy' : 'Grand Envoy';
      const shareText =
        `☸ PATALIPUTRA: CHRONICLES OF THE MAURYA EMPIRE ☸\n` +
        `👑 Envoy: ${p.name} (${rank})\n` +
        `📜 Quests: ${completedCount}/${qs.quests.length} | 🏛️ Scholar Quiz: ${qs.scholarScore || 'Passed'} | 🍲 Banquet: ${qs.chefScore || '10/10'}\n` +
        `🏺 Relics Collected: ${qs.inventory.length}\n` +
        `Play the 3D History RPG: https://github.io`;

      navigator.clipboard.writeText(shareText).then(() => {
        this.showToast('Scorecard copied! Paste it on WhatsApp to challenge friends.');
      }).catch(() => {
        this.showToast('Could not copy automatically—select and copy your stats above.');
      });
    });


    this.setupChefDragAndDrop();
    this.el.quizNextBtn.addEventListener('click', () => this.advanceQuiz());
  }

  showHud() {
    this.el.hudTop.classList.remove('hidden');
    this.el.minimapPanel.classList.remove('hidden');
    this.el.crosshair.classList.remove('hidden');
    this.el.controlsBar.classList.remove('hidden');
  }

  isAnyModalOpen() {
    return (
      !this.el.charSelectModal.classList.contains('hidden') ||
      !this.el.dialogueModal.classList.contains('hidden') ||
      !this.el.questModal.classList.contains('hidden') ||
      !this.el.inventoryModal.classList.contains('hidden') ||
      !this.el.itemShowcaseModal.classList.contains('hidden') ||
      !this.el.chefModal.classList.contains('hidden') ||
      !this.el.scholarModal.classList.contains('hidden') ||
      !this.el.finaleModal.classList.contains('hidden') ||
      !this.el.codexModal.classList.contains('hidden') ||
      !this.el.chapterTransitionModal.classList.contains('hidden')
    );
  }

  closeAllPanels() {
    this.el.dialogueModal.classList.add('hidden');
    this.el.questModal.classList.add('hidden');
    this.el.inventoryModal.classList.add('hidden');
    this.el.itemShowcaseModal.classList.add('hidden');
    this.el.chefModal.classList.add('hidden');
    this.el.scholarModal.classList.add('hidden');
    this.el.codexModal.classList.add('hidden');
    this.el.chapterTransitionModal.classList.add('hidden');
  }

  showToast(message) {
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = message;
    this.el.toastContainer.appendChild(div);
    setTimeout(() => {
      div.remove();
    }, 4200);
  }

  updateHud(player, questSystem) {
    this.el.hudPlayerName.textContent = player.name;
    this.el.hudPlayerTitle.textContent = player.gender === 'female' ? 'Mauryan Warrior' : 'Mauryan Envoy';
    const pct = Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100));
    this.el.hudHpFill.style.width = `${pct}%`;
    this.el.hudHpText.textContent = `${player.hp} / ${player.maxHp} HP`;

    const zoneList = questSystem.chapter === 'gupta' ? GUPTA_ZONES : ZONES;
    const zone = zoneList.find((z) => z.check(player.x, player.z));
    this.el.hudZoneName.textContent = zone ? zone.name : 'Pataliputra';

    const activeQ = questSystem.quests.find((q) => q.status === 'active');
    if (activeQ) {
      const nextStep = activeQ.steps.find((s) => !s.done);
      this.el.hudActiveObjective.textContent = nextStep ? `${activeQ.title}: ${nextStep.text}` : activeQ.title;
    } else {
      this.el.hudActiveObjective.textContent = 'All Imperial Quests Completed! Explore Pataliputra freely.';
    }

    const activeCount = questSystem.quests.filter((q) => q.status === 'active').length;
    this.el.questCountBadge.textContent = String(activeCount);
    this.el.invCountBadge.textContent = String(questSystem.inventory.length);
  }

  setInteractPrompt(label) {
    if (!label) {
      this.el.interactPrompt.classList.add('hidden');
    } else {
      this.el.interactLabel.textContent = label;
      this.el.interactPrompt.classList.remove('hidden');
    }
  }

  // Compass & Minimap Rendering
  renderCompassAndMinimap(player, cameraYaw, questSystem, enemies) {
    // 1. Top Compass Ribbon
    const cCanvas = this.el.compassCanvas;
    const cctx = cCanvas.getContext('2d');
    const cw = cCanvas.width;
    const ch = cCanvas.height;
    cctx.clearRect(0, 0, cw, ch);

    // Camera looks toward (-sin(cameraYaw), -cos(cameraYaw)).
    // Heading angle in radians where 0 = North (-Z), +PI/2 = East (+X), PI = South (+Z), -PI/2 = West (-X)
    const lookX = -Math.sin(cameraYaw);
    const lookZ = -Math.cos(cameraYaw);
    const heading = Math.atan2(lookX, -lookZ); // 0 = North, +PI/2 = East

    const pxPerRad = cw / (Math.PI * 1.1);
    const cardinals = [
      { label: 'N', ang: 0 },
      { label: 'NE', ang: Math.PI * 0.25 },
      { label: 'E', ang: Math.PI * 0.5 },
      { label: 'SE', ang: Math.PI * 0.75 },
      { label: 'S', ang: Math.PI },
      { label: 'SW', ang: -Math.PI * 0.75 },
      { label: 'W', ang: -Math.PI * 0.5 },
      { label: 'NW', ang: -Math.PI * 0.25 }
    ];

    const wrapAngle = (a) => {
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return a;
    };

    cctx.font = 'bold 12px Segoe UI';
    cctx.textAlign = 'center';
    cctx.textBaseline = 'middle';

    for (const c of cardinals) {
      const diff = wrapAngle(c.ang - heading);
      const sx = cw / 2 + diff * pxPerRad;
      if (sx >= 10 && sx <= cw - 10) {
        cctx.fillStyle = c.label === 'N' ? '#e0b354' : '#c2b093';
        cctx.fillText(c.label, sx, ch / 2);
      }
    }

    // Active Quest Marker on Compass
    const marker = questSystem.getActiveQuestMarker();
    if (marker) {
      const dx = marker.x - player.x;
      const dz = marker.z - player.z;
      const targetAng = Math.atan2(dx, -dz);
      const diff = wrapAngle(targetAng - heading);
      const mx = Math.max(14, Math.min(cw - 14, cw / 2 + diff * pxPerRad));
      cctx.fillStyle = '#ffd166';
      cctx.beginPath();
      cctx.moveTo(mx, 4);
      cctx.lineTo(mx - 5, 11);
      cctx.lineTo(mx + 5, 11);
      cctx.closePath();
      cctx.fill();
    }

    // Center tick
    cctx.strokeStyle = 'rgba(255,255,255,0.45)';
    cctx.beginPath();
    cctx.moveTo(cw / 2, 0);
    cctx.lineTo(cw / 2, 6);
    cctx.stroke();

    // 2. Corner Minimap
    const mCanvas = this.el.minimapCanvas;
    const mctx = mCanvas.getContext('2d');
    const mw = mCanvas.width;
    const mh = mCanvas.height;
    mctx.clearRect(0, 0, mw, mh);

    if (questSystem.chapter === 'gupta') {
      const toMapG = (wx, wz) => ({
        x: ((wx + 50) / 100) * mw,
        y: ((wz + 50) / 100) * mh
      });
      mctx.fillStyle = '#365c32';
      mctx.fillRect(0, 0, mw, mh);
      const tTL = toMapG(-9, -36);
      const tBR = toMapG(9, -20);
      mctx.fillStyle = '#d4a13e';
      mctx.fillRect(tTL.x, tTL.y, tBR.x - tTL.x, tBR.y - tTL.y);
      const oTL = toMapG(-33, -21);
      const oBR = toMapG(-19, -7);
      mctx.fillStyle = '#a84f32';
      mctx.fillRect(oTL.x, oTL.y, oBR.x - oTL.x, oBR.y - oTL.y);
      const pTL = toMapG(19, -21);
      const pBR = toMapG(33, -7);
      mctx.fillStyle = '#e8dcc5';
      mctx.fillRect(pTL.x, pTL.y, pBR.x - pTL.x, pBR.y - pTL.y);

      const markers = questSystem.getAllActiveMarkers();
      mctx.fillStyle = '#f2c94c';
      for (const mk of markers) {
        const p = toMapG(mk.x, mk.z);
        mctx.beginPath();
        mctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        mctx.fill();
      }
      const pp = toMapG(player.x, player.z);
      mctx.fillStyle = '#5ce1e6';
      mctx.beginPath();
      mctx.arc(pp.x, pp.y, 4.2, 0, Math.PI * 2);
      mctx.fill();
      mctx.strokeStyle = '#ffffff';
      mctx.lineWidth = 1.5;
      mctx.beginPath();
      mctx.moveTo(pp.x, pp.y);
      mctx.lineTo(pp.x + lookX * 9, pp.y + lookZ * 9);
      mctx.stroke();
      return;
    }

    // World bounds mapped: X [-70..70] (140), Z [-85..95] (180)
    const toMap = (wx, wz) => ({
      x: ((wx + 70) / 140) * mw,
      y: ((wz + 85) / 180) * mh
    });

    // Background dust
    mctx.fillStyle = '#3b2e22';
    mctx.fillRect(0, 0, mw, mh);

    // Ganga river (z < -62)
    const riverBottom = toMap(0, -62).y;
    mctx.fillStyle = '#1f6e8c';
    mctx.fillRect(0, 0, mw, riverBottom);

    // City paving interior
    const cityTL = toMap(-63, -55);
    const cityBR = toMap(63, 50);
    mctx.fillStyle = '#5a4836';
    mctx.fillRect(cityTL.x, cityTL.y, cityBR.x - cityTL.x, cityBR.y - cityTL.y);

    // Royal Court hall
    const rcTL = toMap(-14, -47);
    const rcBR = toMap(14, -21);
    mctx.fillStyle = questSystem.royalCourtUnlocked ? '#8f6b29' : '#573c28';
    mctx.fillRect(rcTL.x, rcTL.y, rcBR.x - rcTL.x, rcBR.y - rcTL.y);

    // Palisade outline
    mctx.strokeStyle = '#c48d46';
    mctx.lineWidth = 2;
    mctx.strokeRect(cityTL.x, cityTL.y, cityBR.x - cityTL.x, cityBR.y - cityTL.y);

    // Active quest markers
    const markers = questSystem.getAllActiveMarkers();
    mctx.fillStyle = '#f2c94c';
    for (const mk of markers) {
      const p = toMap(mk.x, mk.z);
      mctx.beginPath();
      mctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      mctx.fill();
    }

    // Living hostile enemies
    mctx.fillStyle = '#eb5757';
    for (const e of enemies) {
      if (!e.alive || !e.hostile) continue;
      const p = toMap(e.x, e.z);
      mctx.beginPath();
      mctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      mctx.fill();
    }

    // Player dot + look direction
    const pp = toMap(player.x, player.z);
    mctx.fillStyle = '#5ce1e6';
    mctx.beginPath();
    mctx.arc(pp.x, pp.y, 4.2, 0, Math.PI * 2);
    mctx.fill();
    mctx.strokeStyle = '#ffffff';
    mctx.lineWidth = 1.5;
    mctx.beginPath();
    mctx.moveTo(pp.x, pp.y);
    mctx.lineTo(pp.x + lookX * 9, pp.y + lookZ * 9);
    mctx.stroke();
  }

  // Dialogue Box
  openDialogue(node) {
    if (!node) {
      this.closeDialogue();
      return;
    }
    if (document.pointerLockElement) document.exitPointerLock();
    this.el.dialogueModal.classList.remove('hidden');
    const glossary = {
      'Namaste': 'Greetings — I bow to the divine in you',
      'Prakrit': 'Ancient vernacular language used in Ashoka’s edicts',
      'Bharatavarsha': 'Ancient classical name for the Indian subcontinent',
      'Dhamma': 'Prakrit for Dharma — righteous duty, compassion & non-violence',
      'Chairete': 'Ancient Greek greeting meaning "Rejoice / Greetings!"',
      'Arthashastra': 'Kautilya’s ancient Sanskrit treatise on statecraft & economics',
      'Indika': 'Megasthenes’ famous Greek chronicle of Mauryan India',
      'Shunya': 'Sanskrit for Zero — formalized as a place-value digit by Aryabhata',
      'Meghaduta': 'Kalidasa’s famous Sanskrit lyric poem "The Cloud Messenger"'
    };

    let escaped = node.text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    Object.entries(glossary).forEach(([term, meaning]) => {
      const regex = new RegExp(`\\b(${term})\\b`, 'g');
      escaped = escaped.replace(
        regex,
        `<span class="bilingual-term" tabindex="0" data-meaning="${meaning}">$1</span>`
      );
    });
    this.el.dialogueBody.innerHTML = escaped;

    (node.choices || []).forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = `${idx + 1}. ${ch.label}`;
      btn.addEventListener('click', () => {
        if (ch.next) {
          const nextNode = ch.next();
          if (nextNode) this.openDialogue(nextNode);
          else this.closeDialogue();
        } else {
          this.closeDialogue();
        }
      });
      this.el.dialogueChoices.appendChild(btn);
    });
  }

  closeDialogue() {
    this.el.dialogueModal.classList.add('hidden');
  }

  // Quest Log (J)
  toggleQuestLog() {
    const isHidden = this.el.questModal.classList.contains('hidden');
    this.closeAllPanels();
    if (isHidden) {
      if (document.pointerLockElement) document.exitPointerLock();
      this.renderQuestLog();
      this.el.questModal.classList.remove('hidden');
    }
  }

  renderQuestLog() {
    this.el.questList.innerHTML = '';
    const visible = this.questSystem.quests.filter((q) => q.status !== 'locked');
    visible.forEach((q) => {
      const card = document.createElement('div');
      card.className = `quest-item ${q.status === 'completed' ? 'completed' : ''}`;
      const stepsHtml = q.steps
        .map((s) => `<li class="${s.done ? 'step-done' : ''}">${s.done ? '✓' : '○'} ${s.text}</li>`)
        .join('');
      card.innerHTML = `
        <div class="quest-title-row">
          <span class="quest-title">${q.title}</span>
          <span class="quest-status ${q.status === 'completed' ? 'done' : 'active'}">
            ${q.status === 'completed' ? 'Completed' : 'Active'}
          </span>
        </div>
        <div class="quest-desc">${q.description}</div>
        <ul class="quest-steps">${stepsHtml}</ul>
      `;
      this.el.questList.appendChild(card);
    });
  }

  // Inventory (I)
  toggleInventory() {
    const isHidden = this.el.inventoryModal.classList.contains('hidden');
    this.closeAllPanels();
    if (isHidden) {
      if (document.pointerLockElement) document.exitPointerLock();
      this.renderInventory();
      this.el.inventoryModal.classList.remove('hidden');
    }
  }

  openItemShowcase(item) {
    if (!item) return;
    this.closeAllPanels();
    if (document.pointerLockElement) document.exitPointerLock();
    this.selectedInventoryId = item.id;
    this.el.showcaseTitle.textContent = `${item.icon} ${item.name}`;
    this.el.showcaseArtwork.innerHTML = item.artwork || '';
    this.el.showcaseMeta.innerHTML = `
      <span class="meta-pill">${item.category || 'Artifact'}</span>
      <span class="meta-pill">Material: ${item.material || 'Ancient Craft'}</span>
      <span class="meta-pill">Found: ${item.origin || 'Pataliputra'}</span>
    `;
    this.el.showcaseDesc.textContent = item.description;
    this.el.showcaseLore.textContent = item.loreDetails || '';
    this.el.itemShowcaseModal.classList.remove('hidden');
  }

  renderInventory() {
    this.el.inventoryGrid.innerHTML = '';
    const items = this.questSystem.inventory;
    if (!items.some((i) => i.id === this.selectedInventoryId)) {
      this.selectedInventoryId = items[items.length - 1]?.id || null;
    }

    items.forEach((item) => {
      const slot = document.createElement('div');
      slot.className = `inv-slot ${item.id === this.selectedInventoryId ? 'active-slot' : ''}`;
      slot.innerHTML = `
        <div class="inv-art-thumb">${item.artwork || `<div class="inv-icon">${item.icon}</div>`}</div>
        <div class="inv-cat-tag">${item.category || 'Relic'}</div>
        <div class="inv-name">${item.icon} ${item.name}</div>
        <div class="inv-desc">${item.description}</div>
      `;
      slot.addEventListener('click', () => {
        this.selectedInventoryId = item.id;
        this.renderInventory();
      });
      this.el.inventoryGrid.appendChild(slot);
    });

    const activeItem = items.find((i) => i.id === this.selectedInventoryId) || items[0];
    if (activeItem) {
      this.el.inventoryDetail.innerHTML = `
        <div class="detail-art-frame">${activeItem.artwork || ''}</div>
        <div class="detail-title">${activeItem.icon} ${activeItem.name}</div>
        <div class="detail-meta-row">
          <span class="meta-pill">${activeItem.category || 'Relic'}</span>
          <span class="meta-pill">${activeItem.material || 'Mauryan Craft'}</span>
          <span class="meta-pill">${activeItem.origin || 'Pataliputra'}</span>
        </div>
        <div class="detail-desc">${activeItem.description}</div>
        <div class="detail-lore">${activeItem.loreDetails || ''}</div>
      `;
    } else {
      this.el.inventoryDetail.innerHTML = '<div class="detail-desc">No items collected yet.</div>';
    }
  }

  // Royal Chef Sorting Mini-Game
  setupChefDragAndDrop() {
    const bins = [this.el.binRegional, this.el.binImported];
    bins.forEach((bin) => {
      bin.addEventListener('dragover', (e) => {
        e.preventDefault();
        bin.classList.add('drag-over');
      });
      bin.addEventListener('dragleave', () => bin.classList.remove('drag-over'));
      bin.addEventListener('drop', (e) => {
        e.preventDefault();
        bin.classList.remove('drag-over');
        const id = e.dataTransfer.getData('text/plain') || this.selectedIngredientId;
        if (id) {
          this.placeIngredient(id, bin.dataset.category);
        }
      });
      bin.addEventListener('click', () => {
        if (this.selectedIngredientId) {
          this.placeIngredient(this.selectedIngredientId, bin.dataset.category);
        }
      });
    });

    this.el.chefResetBtn.addEventListener('click', () => {
      this.chefPlacements = {};
      this.selectedIngredientId = null;
      this.el.chefFeedback.textContent = 'Baskets cleared. Drag or click ingredients to sort.';
      this.renderChefGame();
    });

    this.el.chefSubmitBtn.addEventListener('click', () => this.submitChefSorting());
  }

  openChefGame() {
    this.closeAllPanels();
    if (document.pointerLockElement) document.exitPointerLock();
    this.chefPlacements = {};
    this.selectedIngredientId = null;
    this.el.chefFeedback.textContent = 'Drag or click an ingredient, then click a basket.';
    this.renderChefGame();
    this.el.chefModal.classList.remove('hidden');
  }

  placeIngredient(id, category) {
    this.chefPlacements[id] = category;
    this.selectedIngredientId = null;
    const item = CHEF_INGREDIENTS.find((i) => i.id === id);
    this.el.chefFeedback.textContent = `Placed ${item.name} into ${category === 'regional' ? 'Regional (Native Indian)' : 'International / Imported'}.`;
    this.renderChefGame();
  }

  renderChefGame(showValidation = false) {
    this.el.chefTray.innerHTML = '';
    this.el.binRegionalItems.innerHTML = '';
    this.el.binImportedItems.innerHTML = '';

    let placedCount = 0;
    CHEF_INGREDIENTS.forEach((item) => {
      const cat = this.chefPlacements[item.id];
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'ingredient-chip';
      chip.draggable = true;
      chip.dataset.id = item.id;
      chip.textContent = `${item.icon} ${item.name}`;

      if (this.selectedIngredientId === item.id) {
        chip.classList.add('selected-chip');
      }

      if (showValidation && cat) {
        chip.classList.add(cat === item.category ? 'correct-chip' : 'wrong-chip');
      }

      chip.addEventListener('dragstart', (e) => {
        this.selectedIngredientId = item.id;
        e.dataTransfer.setData('text/plain', item.id);
      });

      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cat) {
          // Clicking a placed chip returns it to the tray
          delete this.chefPlacements[item.id];
          this.selectedIngredientId = null;
          this.renderChefGame();
        } else {
          this.selectedIngredientId = this.selectedIngredientId === item.id ? null : item.id;
          this.renderChefGame();
        }
      });

      if (!cat) {
        this.el.chefTray.appendChild(chip);
      } else if (cat === 'regional') {
        placedCount++;
        this.el.binRegionalItems.appendChild(chip);
      } else {
        placedCount++;
        this.el.binImportedItems.appendChild(chip);
      }
    });

    this.el.chefProgress.textContent = `Sorted: ${placedCount} / ${CHEF_INGREDIENTS.length}`;
  }

  submitChefSorting() {
    const placedCount = Object.keys(this.chefPlacements).length;
    if (placedCount < CHEF_INGREDIENTS.length) {
      this.el.chefFeedback.textContent = `Please sort all ${CHEF_INGREDIENTS.length} ingredients first (${placedCount}/${CHEF_INGREDIENTS.length} sorted).`;
      this.renderChefGame(false);
      return;
    }

    let correct = 0;
    CHEF_INGREDIENTS.forEach((item) => {
      if (this.chefPlacements[item.id] === item.category) correct++;
    });

    this.renderChefGame(true);

    if (correct === CHEF_INGREDIENTS.length) {
      this.questSystem.chefScore = `${correct}/${CHEF_INGREDIENTS.length}`;
      this.questSystem.recordChoice('Perfectly organized the Royal Banquet pantry');
      this.questSystem.completeStep('royal_chef', 'sort_banquet');
      this.el.chefFeedback.textContent = 'Magnificent! All 10 ingredients sorted accurately! Quest Completed!';
      setTimeout(() => {
        this.el.chefModal.classList.add('hidden');
      }, 900);
    } else {
      this.el.chefFeedback.textContent = `${correct}/${CHEF_INGREDIENTS.length} correct. Click any red item to return it to the tray and re-sort!`;
    }
  }

  // Royal Scholar Quiz Mini-Game
  openScholarQuiz() {
    this.closeAllPanels();
    if (document.pointerLockElement) document.exitPointerLock();
    this.quizIdx = 0;
    this.quizCorrect = 0;
    this.quizAnswered = false;
    this.quizFailedState = false;
    this.el.scholarModal.classList.remove('hidden');
    this.renderQuizQuestion();
  }

  renderQuizQuestion() {
    const q = SCHOLAR_QUESTIONS[this.quizIdx];
    this.quizAnswered = false;
    this.el.quizProgress.textContent = `Question ${this.quizIdx + 1} / ${SCHOLAR_QUESTIONS.length}`;
    this.el.quizScore.textContent = `Score: ${this.quizCorrect}`;
    this.el.quizQuestionBox.textContent = q.question;
    this.el.quizFeedback.classList.add('hidden');
    this.el.quizNextBtn.classList.add('hidden');
    this.el.quizOptions.innerHTML = '';

    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = `${String.fromCharCode(65 + idx)}. ${optText}`;
      btn.addEventListener('click', () => this.handleQuizAnswer(idx));
      this.el.quizOptions.appendChild(btn);
    });
  }

  handleQuizAnswer(selectedIdx) {
    if (this.quizAnswered) return;
    this.quizAnswered = true;
    const q = SCHOLAR_QUESTIONS[this.quizIdx];
    const buttons = Array.from(this.el.quizOptions.querySelectorAll('button'));

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) btn.classList.add('opt-correct');
      else if (idx === selectedIdx) btn.classList.add('opt-wrong');
    });

    if (selectedIdx === q.correctIndex) {
      this.quizCorrect++;
      this.el.quizFeedback.textContent = `Correct! ${q.explanation}`;
    } else {
      this.el.quizFeedback.textContent = `Not quite. ${q.explanation}`;
    }

    this.el.quizScore.textContent = `Score: ${this.quizCorrect}`;
    this.el.quizFeedback.classList.remove('hidden');
    this.el.quizNextBtn.textContent =
      this.quizIdx === SCHOLAR_QUESTIONS.length - 1 ? 'Complete Examination' : 'Next Question';
    this.el.quizNextBtn.classList.remove('hidden');
  }

  advanceQuiz() {
    if (this.quizFailedState) {
      this.openScholarQuiz();
      return;
    }
    if (this.quizIdx < SCHOLAR_QUESTIONS.length - 1) {
      this.quizIdx++;
      this.renderQuizQuestion();
      return;
    }

    // End of quiz
    if (this.quizCorrect >= 3) {
      this.questSystem.scholarScore = `${this.quizCorrect}/${SCHOLAR_QUESTIONS.length}`;
      this.questSystem.recordChoice(`Passed the Royal Scholar's examination (${this.quizCorrect}/${SCHOLAR_QUESTIONS.length})`);
      this.questSystem.completeStep('royal_scholar', 'pass_quiz');
      this.showToast(`Royal Scholar Quiz Passed (${this.quizCorrect}/${SCHOLAR_QUESTIONS.length})!`);
      this.el.scholarModal.classList.add('hidden');
    } else {
      this.quizFailedState = true;
      this.el.quizQuestionBox.textContent = `You scored ${this.quizCorrect}/${SCHOLAR_QUESTIONS.length}. At least 3 correct answers are needed to pass.`;
      this.el.quizOptions.innerHTML = '';
      this.el.quizFeedback.textContent = 'Speak with Pataliputra’s townsfolk for clues, or click below to try again!';
      this.el.quizFeedback.classList.remove('hidden');
      this.el.quizNextBtn.textContent = 'Retry Quiz';
    }
  }

  // Finale Royal Court Modal
  openFinaleModal() {
    this.closeAllPanels();
    if (document.pointerLockElement) document.exitPointerLock();
    const p = this.playerState;
    const qs = this.questSystem;

    this.el.finaleTitle.textContent = `Hail, ${p.name}, Champion of Pataliputra!`;
    const choicesHtml = qs.choicesSummary.length
      ? qs.choicesSummary.map((c) => `• ${c}`).join(' ')
      : 'Served the Mauryan Empire with honor across every district.';

    this.el.finaleSummary.textContent =
      `Standing beneath the polished sandstone columns of the Kumrahar Audience Hall, the Mauryan Emperor honors you as ${p.gender === 'female' ? 'First Warrior-Envoy' : 'Grand Envoy'} of Pataliputra. ${choicesHtml}`;

    const completedCount = qs.quests.filter((q) => q.status === 'completed').length;
    this.el.finaleStats.innerHTML = `
      <div class="stat-box"><div class="stat-label">Envoy Identity</div><div class="stat-val">${p.name} (${p.gender === 'female' ? 'Female Warrior' : 'Male Envoy'})</div></div>
      <div class="stat-box"><div class="stat-label">Quests Completed</div><div class="stat-val">${completedCount} / ${qs.quests.length}</div></div>
      <div class="stat-box"><div class="stat-label">Royal Chef Banquet</div><div class="stat-val">${qs.chefScore || '10/10'}</div></div>
      <div class="stat-box"><div class="stat-label">Royal Scholar Quiz</div><div class="stat-val">${qs.scholarScore || 'Passed'}</div></div>
      <div class="stat-box"><div class="stat-label">Relics Collected</div><div class="stat-val">${qs.inventory.length} Artifacts</div></div>
      <div class="stat-box"><div class="stat-label">Monuments Surveyed</div><div class="stat-val">${qs.monumentsInspected.size} / 3 Landmarks</div></div>
    `;

    this.el.finaleModal.classList.remove('hidden');
  }

  toggleCodex() {
    const isHidden = this.el.codexModal.classList.contains('hidden');
    this.closeAllPanels();
    if (isHidden) {
      this.openCodexModal();
    }
  }

  openCodexModal() {
    this.closeAllPanels();
    if (document.pointerLockElement) document.exitPointerLock();
    const codex = this.questSystem.eraCodex;
    if (!codex) {
      this.el.codexBody.innerHTML = `
        <div class="quest-item">
          <div class="quest-title">Mauryan Era Codex (In Progress)</div>
          <div class="quest-desc">Complete all Mauryan quests and present your artifacts to Emperor Ashoka in the Royal Court to seal your Era Codex and awaken the Dharma Chakra Time Portal.</div>
          <div class="detail-meta-row">
            <span class="meta-pill">Artifacts: ${this.questSystem.inventory.length}</span>
            <span class="meta-pill">Scholar Quiz: ${this.questSystem.scholarScore || 'Pending'}</span>
            <span class="meta-pill">Royal Banquet: ${this.questSystem.chefScore || 'Pending'}</span>
          </div>
        </div>
      `;
    } else {
      const artsHtml = codex.mauryanArtifacts
        .map((a) => `
          <div class="inv-slot">
            <div class="inv-art-thumb">${a.artwork || ''}</div>
            <div class="inv-name">${a.icon} ${a.name}</div>
            <div class="inv-desc">${a.origin || 'Maurya Empire'}</div>
          </div>
        `)
        .join('');
      this.el.codexBody.innerHTML = `
        <div class="quest-item completed">
          <div class="quest-title-row">
            <span class="quest-title">Chapter 1 Sealed: Maurya Era Codex</span>
            <span class="quest-status done">Preserved</span>
          </div>
          <div class="quest-desc">Carried through Emperor Ashoka’s Dharma Chakra Time Portal by ${codex.playerName} (${codex.playerGender === 'female' ? 'Warrior' : 'Envoy'}).</div>
          <div class="detail-meta-row">
            <span class="meta-pill">Scholar Quiz: ${codex.scholarScore}</span>
            <span class="meta-pill">Royal Banquet: ${codex.chefScore}</span>
            <span class="meta-pill">Mauryan Quests: ${codex.mauryanQuestsCompleted}</span>
            <span class="meta-pill">Saved: ${codex.savedAt}</span>
          </div>
        </div>
        <div class="inventory-grid" style="margin-top: 10px;">${artsHtml}</div>
      `;
    }
    this.el.codexModal.classList.remove('hidden');
  }

  openChapterTransitionModal() {
    this.closeAllPanels();
    if (document.pointerLockElement) document.exitPointerLock();
    const codex = this.questSystem.eraCodex;
    this.el.chapterTransitionText.textContent =
      `Your Mauryan Era Codex—preserving ${codex?.mauryanArtifacts?.length || 0} artifacts and your Royal Scholar quiz score (${codex?.scholarScore || 'Passed'})—has been sealed! You emerge centuries later into sunlit Kusumapura during the Gupta Empire’s Golden Age, where Aryabhata, Kalidasa, and Emperor Chandragupta II await.`;
    this.el.chapterTransitionModal.classList.remove('hidden');
  }
}
