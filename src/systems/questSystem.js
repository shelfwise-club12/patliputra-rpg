import { ITEMS, QUEST_DEFINITIONS, GUPTA_QUEST_DEFINITIONS } from '../data/gameData.js';

export class QuestSystem {
  constructor(onToast, onStateChanged, onUnlockRoyalCourt, onItemCollected = null) {
    this.onToast = onToast;
    this.onStateChanged = onStateChanged;
    this.onUnlockRoyalCourt = onUnlockRoyalCourt;
    this.onItemCollected = onItemCollected;

    this.chapter = 'maurya';
    this.eraCodex = null;

    this.inventory = [ITEMS.envoy_seal];
    this.localsSpoken = new Set();
    this.spyClues = new Set();
    this.monumentsInspected = new Set();
    this.royalCourtUnlocked = false;
    this.choicesSummary = [];
    this.chefScore = null;
    this.scholarScore = null;

    this.quests = QUEST_DEFINITIONS.map((q) => ({
      ...q,
      status: q.id === 'border_gate' ? 'active' : 'locked', // 'locked' | 'active' | 'completed'
      steps: q.steps.map((s) => ({ ...s, done: false }))
    }));
  }

  unlockCityQuests() {
    this.completeStep('border_gate', 'defeat_bandits');
    ['voices_locals', 'megasthenes_indika', 'chanakya_spy', 'royal_chef', 'royal_scholar'].forEach((qid) => {
      const q = this.getQuest(qid);
      if (q && q.status === 'locked') q.status = 'active';
    });
    this.onToast('City Gate Opened! Welcome to Pataliputra.');
    this.onStateChanged();
  }

  getQuest(id) {
    return this.quests.find((q) => q.id === id);
  }

  hasItem(itemId) {
    return this.inventory.some((i) => i.id === itemId);
  }

  addItem(itemId) {
    if (this.hasItem(itemId)) return false;
    const item = ITEMS[itemId];
    if (!item) return false;
    this.inventory.push(item);
    this.onToast(`Collected: ${item.name}`);

    if (itemId === 'merchant_seal') this.completeStep('voices_locals', 'collect_seal');
    if (itemId === 'ganga_scroll') this.completeStep('voices_locals', 'collect_scroll');
    if (itemId === 'copper_edict') this.completeStep('voices_locals', 'collect_edict');
    if (itemId === 'spy_dispatch') this.completeStep('chanakya_spy', 'neutralize_spy');
    if (itemId === 'aryabhata_astrolabe') this.completeStep('gupta_astronomy', 'collect_armillary');
    if (itemId === 'kalidasa_kavya') this.completeStep('gupta_poetry', 'collect_kavya');
    if (itemId === 'gupta_dinara') this.completeStep('gupta_golden_treasures', 'collect_dinara');

    if (this.onItemCollected) this.onItemCollected(item);
    this.onStateChanged();
    return true;
  }

  saveEraCodex(playerName, playerGender) {
    this.eraCodex = {
      playerName,
      playerGender,
      savedAt: new Date().toLocaleTimeString(),
      scholarScore: this.scholarScore || 'Passed',
      chefScore: this.chefScore || '10/10',
      monumentsCount: this.monumentsInspected.size,
      mauryanArtifacts: this.inventory.map((item) => ({ ...item })),
      choices: [...this.choicesSummary],
      mauryanQuestsCompleted: this.quests.filter((q) => q.status === 'completed').length
    };
    try {
      localStorage.setItem('pataliputra_era_codex', JSON.stringify({
        playerName: this.eraCodex.playerName,
        playerGender: this.eraCodex.playerGender,
        scholarScore: this.eraCodex.scholarScore,
        chefScore: this.eraCodex.chefScore,
        artifactIds: this.eraCodex.mauryanArtifacts.map((a) => a.id),
        choices: this.eraCodex.choices
      }));
    } catch {
      // Ignore storage errors in restricted environments
    }
    return this.eraCodex;
  }

  transitionToGupta(playerName, playerGender) {
    this.saveEraCodex(playerName, playerGender);
    this.chapter = 'gupta';
    const guptaQuests = GUPTA_QUEST_DEFINITIONS.map((q) => ({
      ...q,
      status: 'active',
      steps: q.steps.map((s) => ({ ...s, done: false }))
    }));
    this.quests.push(...guptaQuests);
    this.onStateChanged();
  }

  recordLocalSpoken(localId, clueTag = null) {
    this.localsSpoken.add(localId);
    if (clueTag) this.spyClues.add(clueTag);

    if (this.localsSpoken.size >= 3) {
      this.completeStep('voices_locals', 'talk_locals');
    }
    if (this.spyClues.size >= 2) {
      this.completeStep('chanakya_spy', 'gather_clues');
    }
    this.onStateChanged();
  }

  recordMonumentInspected(monumentId) {
    this.monumentsInspected.add(monumentId);
    if (monumentId === 'monument_pillar') this.completeStep('megasthenes_indika', 'inspect_pillar');
    if (monumentId === 'monument_stupa') this.completeStep('megasthenes_indika', 'inspect_stupa');
    if (monumentId === 'monument_watchtower') this.completeStep('megasthenes_indika', 'inspect_tower');
    this.onStateChanged();
  }

  completeStep(questId, stepId) {
    const q = this.getQuest(questId);
    if (!q) return;
    if (q.status === 'locked') q.status = 'active';
    const step = q.steps.find((s) => s.id === stepId);
    if (step && !step.done) {
      step.done = true;
    }

    if (q.steps.every((s) => s.done) && q.status !== 'completed') {
      q.status = 'completed';
      this.onToast(`Quest Completed: ${q.title}`);
      this.checkRoyalCourtUnlock();
    }
    this.onStateChanged();
  }

  recordChoice(text) {
    if (!this.choicesSummary.includes(text)) {
      this.choicesSummary.push(text);
    }
  }

  checkRoyalCourtUnlock() {
    if (this.royalCourtUnlocked) return;
    const required = ['voices_locals', 'megasthenes_indika', 'chanakya_spy', 'royal_chef', 'royal_scholar'];
    const allDone = required.every((id) => this.getQuest(id)?.status === 'completed');
    if (allDone) {
      this.royalCourtUnlocked = true;
      const finaleQ = this.getQuest('royal_court_finale');
      if (finaleQ) finaleQ.status = 'active';
      this.onToast('All city quests complete! The Royal Court doors are now unlocked!');
      this.onUnlockRoyalCourt();
    }
  }

  getActiveQuestMarker() {
    const active = this.quests.find((q) => q.status === 'active');
    if (!active) return null;

    if (active.id === 'voices_locals') {
      if (!this.hasItem('merchant_seal')) return { x: -18, z: -66, label: 'Dock Crate (Seal)' };
      if (!this.hasItem('ganga_scroll')) return { x: 6, z: -58, label: 'Ganga Scroll' };
      if (!this.hasItem('copper_edict')) return { x: -28, z: 26, label: 'Townhouse Edict' };
    }
    if (active.id === 'megasthenes_indika') {
      const q = active;
      if (!q.steps[0].done) return { x: 16, z: -56, label: 'Megasthenes' };
      if (!q.steps[1].done) return { x: 0, z: 4, label: 'Ashoka Pillar' };
      if (!q.steps[2].done) return { x: -42, z: -22, label: 'Great Stupa' };
      if (!q.steps[3].done) return { x: 10, z: 47, label: 'Watchtower' };
      return { x: 16, z: -56, label: 'Report to Megasthenes' };
    }
    if (active.id === 'chanakya_spy') {
      if (!active.steps[0].done) return { x: 40, z: 10, label: 'Kautilya (Chanakya)' };
      if (!active.steps[1].done) return { x: 18, z: 28, label: 'Question Locals' };
      if (!active.steps[2].done) return { x: 33, z: 29, label: 'Market Spy' };
      return { x: 40, z: 10, label: 'Return to Kautilya' };
    }
    return { x: active.marker.x, z: active.marker.z, label: active.title };
  }

getAllActiveMarkers() {
    return this.quests
      .filter((q) => q.status === 'active')
      .map((q) => {
        if (q.id === 'chanakya_spy' && q.steps[1].done && !q.steps[2].done) {
          return { x: 33, z: 29, label: 'Market Spy' };
        }
        return { x: q.marker.x, z: q.marker.z, label: q.title };
      });
  }

  exportState() {
    return {
      chapter: this.chapter,
      eraCodex: this.eraCodex,
      inventoryIds: this.inventory.map((i) => i.id),
      localsSpoken: Array.from(this.localsSpoken),
      spyClues: Array.from(this.spyClues),
      monumentsInspected: Array.from(this.monumentsInspected),
      royalCourtUnlocked: this.royalCourtUnlocked,
      choicesSummary: [...this.choicesSummary],
      chefScore: this.chefScore,
      scholarScore: this.scholarScore,
      quests: this.quests.map((q) => ({
        id: q.id,
        status: q.status,
        steps: q.steps.map((s) => ({ id: s.id, done: s.done }))
      }))
    };
  }

  importState(data) {
    if (!data) return;
    this.chapter = data.chapter || 'maurya';
    this.eraCodex = data.eraCodex || null;
    this.inventory = (data.inventoryIds || ['envoy_seal'])
      .map((id) => ITEMS[id])
      .filter(Boolean);
    this.localsSpoken = new Set(data.localsSpoken || []);
    this.spyClues = new Set(data.spyClues || []);
    this.monumentsInspected = new Set(data.monumentsInspected || []);
    this.royalCourtUnlocked = Boolean(data.royalCourtUnlocked);
    this.choicesSummary = data.choicesSummary || [];
    this.chefScore = data.chefScore || null;
    this.scholarScore = data.scholarScore || null;

    if (this.chapter === 'gupta' && !this.quests.some((q) => q.id === 'gupta_astronomy')) {
      const guptaQuests = GUPTA_QUEST_DEFINITIONS.map((q) => ({
        ...q,
        status: 'active',
        steps: q.steps.map((s) => ({ ...s, done: false }))
      }));
      this.quests.push(...guptaQuests);
    }

    (data.quests || []).forEach((savedQ) => {
      const target = this.getQuest(savedQ.id);
      if (!target) return;
      target.status = savedQ.status;
      savedQ.steps.forEach((savedS) => {
        const step = target.steps.find((s) => s.id === savedS.id);
        if (step) step.done = savedS.done;
      });
    });

    this.onStateChanged();
  }
}
