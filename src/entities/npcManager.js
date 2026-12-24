import * as THREE from '../../vendor/three.module.min.js';
import { createCharacterMesh, createNameplateSprite } from './characterFactory.js';

export class NpcManager {
  constructor(scene) {
    this.scene = scene;
    this.mauryanGroup = new THREE.Group();
    this.guptaGroup = new THREE.Group();
    this.guptaGroup.visible = false;
    this.scene.add(this.mauryanGroup, this.guptaGroup);

    this.chapter = 'maurya';
    this.npcs = [];
    this.mauryanNpcs = [];
    this.guptaNpcs = [];
    this.ambientPeople = [];
    this.spawnAllNpcs();
    this.spawnAmbientCrowd();
    this.spawnGuptaNpcs();
  }

  spawnAllNpcs() {
    const specs = [
      // 5 Town Locals
      {
        id: 'vasu',
        name: 'Vasu the Spice Merchant',
        role: 'Market Guild Trader',
        x: 18,
        z: 28,
        rotY: -0.4,
        style: { tunicColor: 0xead6b3, drapeColor: 0xd9822b, hat: 'turban', beard: true, tilak: true, jewelry: true }
      },
      {
        id: 'devika',
        name: 'Devika the Weaver',
        role: 'Timber Townhouse Artisan',
        x: -18,
        z: 26,
        rotY: 1.5,
        style: { tunicColor: 0xe8c7cf, drapeColor: 0x9c2e38, hat: 'braid', gender: 'female', tilak: true, jewelry: true }
      },
      {
        id: 'sena',
        name: 'Sena the Dockworker',
        role: 'Ganga Riverfront Porter',
        x: -18,
        z: -56,
        rotY: 0.2,
        style: { skinColor: 0xb17142, tunicColor: 0xc2aa82, drapeColor: 0x3b6998, hat: 'turban', beard: true }
      },
      {
        id: 'nanda',
        name: 'Nanda the Potter',
        role: 'Bazaar Craftsman',
        x: -12,
        z: 12,
        rotY: 0.7,
        style: { tunicColor: 0xd9c29c, drapeColor: 0x7d4c2a, hat: 'none', beard: true, tilak: true }
      },
      {
        id: 'kavi',
        name: 'Kavi the Chronicler',
        role: 'Elder of the Courtyard',
        x: -24,
        z: -6,
        rotY: 0.9,
        style: { tunicColor: 0xf0ead8, drapeColor: 0xb57c2e, hairColor: 0xd8d3c8, hat: 'none', beard: true, tilak: true }
      },
      // Key Quest NPCs
      {
        id: 'megasthenes',
        name: 'Megasthenes',
        role: 'Greek Ambassador',
        x: 16,
        z: -56,
        rotY: -0.3,
        style: { skinColor: 0xe3b898, tunicColor: 0xf2efe9, drapeColor: 0x2c4b7d, hat: 'laurel', weapon: 'staff', beard: true, jewelry: true }
      },
      {
        id: 'chanakya',
        name: 'Kautilya (Chanakya)',
        role: 'Royal Strategist',
        x: 40,
        z: 10,
        rotY: -1.4,
        style: { tunicColor: 0xf4ead5, drapeColor: 0xc46d22, hat: 'shikha', weapon: 'staff', tilak: true }
      },
      {
        id: 'royal_chef',
        name: 'Acharya Suda',
        role: 'Royal Chef',
        x: 38,
        z: -18,
        rotY: -1.2,
        style: { tunicColor: 0xfaf6ee, drapeColor: 0xb8342e, hat: 'chef', beard: true, tilak: true }
      },
      {
        id: 'royal_scholar',
        name: 'Pandit Vishnugupta',
        role: 'Royal Scholar',
        x: -34,
        z: -10,
        rotY: 1.1,
        style: { tunicColor: 0xf7ecd7, drapeColor: 0xdfb14b, hat: 'turban', weapon: 'staff', beard: true, tilak: true, jewelry: true }
      },
      {
        id: 'emperor',
        name: 'Emperor Ashoka',
        role: 'Sovereign of Maurya & Dharma',
        x: 0,
        z: -41.5,
        rotY: 0,
        style: { tunicColor: 0xfbf0d9, drapeColor: 0x9c2020, hat: 'crown', weapon: 'staff', scale: 1.12, tilak: true, jewelry: true }
      }
    ];

    specs.forEach((s) => {
      const char = createCharacterMesh(s.style);
      char.root.position.set(s.x, s.id === 'emperor' ? 0.6 : 0, s.z);
      char.root.rotation.y = s.rotY;
      this.mauryanGroup.add(char.root);

      const nameplate = createNameplateSprite(s.name, s.role);
      nameplate.position.set(0, 2.55, 0);
      char.root.add(nameplate);

      const marker = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshBasicMaterial({ color: 0xf2c94c })
      );
      marker.position.set(0, 3.05, 0);
      char.root.add(marker);

      const npcObj = { ...s, char, nameplate, marker };
      this.mauryanNpcs.push(npcObj);
      this.npcs.push(npcObj);
    });
  }

  spawnGuptaNpcs() {
    const guptaSpecs = [
      {
        id: 'aryabhata',
        name: 'Aryabhata',
        role: 'Astronomer & Mathematician',
        x: -24,
        z: -12,
        rotY: 0.6,
        style: { tunicColor: 0xf4ead5, drapeColor: 0x2c4b7d, hat: 'shikha', weapon: 'staff', tilak: true, jewelry: true }
      },
      {
        id: 'kalidasa',
        name: 'Kalidasa',
        role: 'Poet Laureate of the Golden Age',
        x: 24,
        z: -12,
        rotY: -0.6,
        style: { tunicColor: 0xf8e7eb, drapeColor: 0xa83329, hat: 'turban', beard: true, tilak: true, jewelry: true }
      },
      {
        id: 'vikramaditya',
        name: 'Emperor Chandragupta II',
        role: 'Vikramaditya of the Gupta Empire',
        x: 0,
        z: -18,
        rotY: 0,
        style: { tunicColor: 0xfef4dc, drapeColor: 0xd9822b, hat: 'crown', weapon: 'staff', scale: 1.12, tilak: true, jewelry: true }
      },
      {
        id: 'vardhana',
        name: 'Vardhana the Scholar',
        role: 'Western Villa Resident',
        x: -17,
        z: 14,
        rotY: 1.4,
        style: { tunicColor: 0xead6b3, drapeColor: 0x4b7d6e, hat: 'turban', beard: true }
      },
      {
        id: 'madhavi',
        name: 'Madhavi the Patron',
        role: 'Eastern Residence Host',
        x: 17,
        z: 14,
        rotY: -1.4,
        style: { tunicColor: 0xf2d9de, drapeColor: 0xb8342e, hat: 'braid', gender: 'female', tilak: true, jewelry: true }
      }
    ];

    guptaSpecs.forEach((s) => {
      const char = createCharacterMesh(s.style);
      char.root.position.set(s.x, 0, s.z);
      char.root.rotation.y = s.rotY;
      this.guptaGroup.add(char.root);

      const nameplate = createNameplateSprite(s.name, s.role, '#8fd3f4');
      nameplate.position.set(0, 2.55, 0);
      char.root.add(nameplate);

      const marker = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshBasicMaterial({ color: 0xffe066 })
      );
      marker.position.set(0, 3.05, 0);
      char.root.add(marker);

      this.guptaNpcs.push({ ...s, char, nameplate, marker });
    });
  }

  switchToGuptaChapter() {
    this.chapter = 'gupta';
    this.mauryanGroup.visible = false;
    this.guptaGroup.visible = true;
    this.npcs = this.guptaNpcs;
  }

spawnAmbientCrowd() {
    const walkers = [
      { ax: -6, az: 38, bx: -6, bz: 12, speed: 1.7, greet: 'Pranam!', style: { tunicColor: 0xe6d3b3, drapeColor: 0x4b7d6e, hat: 'turban' } },
      { ax: 6, az: 16, bx: 6, bz: 42, speed: 1.6, greet: 'Swagatam!', style: { tunicColor: 0xf0d8c8, drapeColor: 0xc24949, hat: 'braid', gender: 'female', tilak: true } },
      { ax: 22, az: 28, bx: 38, bz: 28, speed: 1.5, greet: 'Karshapana!', style: { tunicColor: 0xdcc7a4, drapeColor: 0xd9822b, hat: 'none', beard: true } },
      { ax: -26, az: -52, bx: 28, bz: -52, speed: 1.8, greet: 'Jai Ganga!', style: { tunicColor: 0xc7b18b, drapeColor: 0x2c4b7d, hat: 'turban' } },
      { ax: -32, az: 4, bx: 32, bz: 4, speed: 2.1, greet: 'Dhamma!', style: { tunicColor: 0xe8d5b3, drapeColor: 0xa83329, hat: 'turban', weapon: 'spear', jewelry: true } },
      { ax: -4, az: 45, bx: 4, bz: 45, speed: 1.4, greet: 'Gate Secure!', style: { tunicColor: 0xe8d5b3, drapeColor: 0xa83329, hat: 'turban', weapon: 'spear' } },
      { ax: 15, az: 38, bx: 36, bz: 38, speed: 1.5, greet: 'Saffron & Pepper!', style: { tunicColor: 0xf4e3c8, drapeColor: 0xb8342e, hat: 'braid', gender: 'female', jewelry: true } },
      { ax: -36, az: -12, bx: -22, bz: -12, speed: 1.3, greet: 'Namo Buddhaya', style: { tunicColor: 0xe07a22, drapeColor: 0xc45d16, hat: 'none' } },
      { ax: -34, az: 32, bx: -20, bz: 18, speed: 1.6, greet: 'Kushalam?', style: { tunicColor: 0xead6b3, drapeColor: 0x3b6998, hat: 'turban', beard: true } },
      { ax: 10, az: -48, bx: 34, bz: -48, speed: 1.7, greet: 'Tamralipti Cargo!', style: { skinColor: 0xb17142, tunicColor: 0xc2aa82, drapeColor: 0x7d4c2a, hat: 'turban' } },
      { ax: -10, az: -15, bx: 10, bz: -15, speed: 1.5, greet: 'Pataligram!', style: { tunicColor: 0xf2d9de, drapeColor: 0x9c2e38, hat: 'braid', gender: 'female', tilak: true } },
      { ax: 32, az: -8, bx: 32, bz: 16, speed: 1.8, greet: 'Rajadharma!', style: { tunicColor: 0xe8d5b3, drapeColor: 0xd9822b, hat: 'turban', weapon: 'spear' } },
      { ax: -48, az: 22, bx: -36, bz: 22, speed: 1.4, greet: 'Suprabhatam!', style: { tunicColor: 0xd9c29c, drapeColor: 0x4b7d6e, hat: 'none', beard: true } },
      { ax: 14, az: 25, bx: 34, bz: 25, speed: 1.6, greet: 'Fresh Mangoes!', style: { tunicColor: 0xf7ecd7, drapeColor: 0xdfb14b, hat: 'turban' } }
    ];

    walkers.forEach((w, idx) => {
      const char = createCharacterMesh(w.style);
      char.root.position.set(w.ax, 0, w.az);
      this.mauryanGroup.add(char.root);

      const bubble = createNameplateSprite(w.greet, 'Citizen', '#ffe082');
      bubble.position.set(0, 2.45, 0);
      bubble.scale.set(2.1, 0.55, 1);
      char.root.add(bubble);

      this.ambientPeople.push({
        ...w,
        t: (idx * 0.17) % 1,
        dir: 1,
        walkPhase: idx,
        char,
        bubble
      });
    });
  }

update(dt, elapsed, questSystem, playerPos = null) {
    for (const npc of this.npcs) {
      npc.marker.rotation.y = elapsed * 2;
      npc.marker.position.y = 3.05 + Math.sin(elapsed * 3 + npc.x) * 0.1;

      let talking = false;
      let targetYaw = npc.rotY;

      if (playerPos) {
        const dist = Math.hypot(npc.x - playerPos.x, npc.z - playerPos.z);
        npc.nameplate.visible = dist < 24;

        // Smoothly turn to face the player when nearby, and gesture when in conversation range
        if (dist < 5.5) {
          targetYaw = Math.atan2(playerPos.x - npc.x, playerPos.z - npc.z);
          if (dist < 3.6) talking = true;
        }
      }

      // Smooth shortest-angle rotation interpolation
      let diff = targetYaw - npc.char.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      npc.char.root.rotation.y += diff * Math.min(1, dt * 6);

      npc.char.animateIdle(elapsed, npc.x * 0.3, talking);

      if (this.chapter === 'maurya') {
        if (npc.id === 'royal_chef') {
          npc.marker.visible = questSystem.getQuest('royal_chef')?.status !== 'completed';
        } else if (npc.id === 'royal_scholar') {
          npc.marker.visible = questSystem.getQuest('royal_scholar')?.status !== 'completed';
        } else if (npc.id === 'megasthenes') {
          npc.marker.visible = questSystem.getQuest('megasthenes_indika')?.status !== 'completed';
        } else if (npc.id === 'chanakya') {
          npc.marker.visible = questSystem.getQuest('chanakya_spy')?.status !== 'completed';
        } else if (npc.id === 'emperor') {
          npc.marker.visible = questSystem.royalCourtUnlocked;
        } else {
          npc.marker.visible = !questSystem.localsSpoken.has(npc.id);
        }
      }
    }

    if (this.chapter === 'gupta') return;
    for (const w of this.ambientPeople) {
      const segLen = Math.hypot(w.bx - w.ax, w.bz - w.az) || 1;
      w.t += (w.speed / segLen) * dt * w.dir;
      if (w.t >= 1) {
        w.t = 1;
        w.dir = -1;
      } else if (w.t <= 0) {
        w.t = 0;
        w.dir = 1;
      }
      const nx = w.ax + (w.bx - w.ax) * w.t;
      const nz = w.az + (w.bz - w.az) * w.t;
      const dx = (w.bx - w.ax) * w.dir;
      const dz = (w.bz - w.az) * w.dir;
      w.char.root.position.set(nx, 0, nz);
      w.char.root.rotation.y = Math.atan2(dx, dz);
      w.walkPhase += dt * 8;
      w.char.animateWalk(w.walkPhase, true);
        if (w.bubble && playerPos) {
        w.bubble.visible = Math.hypot(nx - playerPos.x, nz - playerPos.z) < 8.5;
      }
    }
  }

  buildDialogue(npcId, context) {
    const { playerName, playerGender, questSystem, combatSystem, ui } = context;

    if (npcId === 'vasu') {
      questSystem.recordLocalSpoken('vasu', 'vasu_clue');
      return {
        speaker: 'Vasu the Spice Merchant',
        role: 'Market Guild Trader',
        text: `Namaste, ${playerName}! Black pepper from Kerala and saffron from Kashmir draw merchants from across the world. Yet I'm troubled: my Ancient Merchant Seal went missing in a dockside cargo crate on the western Ganga pier—and a hooded stranger near the eastern spice stall has been asking guards about supply routes.`,
        choices: [
          {
            label: 'Tell me more about the hooded stranger.',
            next: () => ({
              speaker: 'Vasu the Spice Merchant',
              role: 'Market Guild Trader',
              text: 'He wears dark indigo robes with a hood and loiters just east of the colorful market stalls. He spoke Prakrit with a northern border accent!',
              choices: [{ label: 'I will keep watch. Thank you, Vasu.', close: true }]
            })
          },
          {
            label: 'What goods are imported vs. native here?',
            next: () => ({
              speaker: 'Vasu the Spice Merchant',
              role: 'Market Guild Trader',
              text: 'Mango, black pepper, sesame, turmeric, and rice grow right here in Bharatavarsha. Olive oil from Greece, figs from Persia, and grapes or pomegranates from Bactria arrive by caravan and river!',
              choices: [{ label: 'Useful knowledge for the Royal Kitchen!', close: true }]
            })
          },
          { label: 'I will look into your missing seal at the docks.', close: true }
        ]
      };
    }

    if (npcId === 'devika') {
      questSystem.recordLocalSpoken('devika', 'devika_clue');
      return {
        speaker: 'Devika the Weaver',
        role: 'Timber Townhouse Artisan',
        text: `Welcome to our timber-and-brick quarter, ${playerName}. Feel free to step inside my family townhouse right behind me—an old Copper Edict Tablet rests on the table within. Also, beware the eastern market: a hooded spy was sketching our palisade watchtowers!`,
        choices: [
          {
            label: 'What is inscribed on the edict tablets?',
            next: () => ({
              speaker: 'Devika the Weaver',
              role: 'Timber Townhouse Artisan',
              text: 'They proclaim Dhamma—righteousness, compassion, and care for citizens and travelers alike across the Mauryan Empire.',
              choices: [{ label: 'I shall remember that.', close: true }]
            })
          },
          { label: 'Thank you, Devika. I will inspect the townhouse.', close: true }
        ]
      };
    }

    if (npcId === 'sena') {
      questSystem.recordLocalSpoken('sena', null);
      return {
        speaker: 'Sena the Dockworker',
        role: 'Ganga Riverfront Porter',
        text: `Look out over the mighty Ganga, Envoy ${playerName}! Boats from Tamralipti and Taxila unload grain, copper, and Hellenistic amphorae right at these stone ghats. Walk right out onto the western wooden pier to check the brass-banded cargo crate, and inspect the scroll on the stone pedestal!`,
        choices: [
          {
            label: 'How do goods travel so far?',
            next: () => ({
              speaker: 'Sena the Dockworker',
              role: 'Ganga Riverfront Porter',
              text: 'The Ganga links Pataliputra all the way to the eastern sea, while the Royal Highway connects us westward to Taxila and Persia.',
              choices: [{ label: 'An extraordinary network.', close: true }]
            })
          },
          { label: 'I will check the pier crates now.', close: true }
        ]
      };
    }

    if (npcId === 'nanda') {
      questSystem.recordLocalSpoken('nanda', 'nanda_clue');
      return {
        speaker: 'Nanda the Potter',
        role: 'Bazaar Craftsman',
        text: `Greetings, traveler! My kiln turns out Northern Black Polished Ware worthy of the palace. Have you seen the wooden palisade walls and watchtowers? Elders say Pataliputra boasts 570 towers and 64 gates, while the Kumrahar hall stands on polished Chunar sandstone columns!`,
        choices: [
          { label: 'Pataliputra is truly a marvel of engineering.', close: true }
        ]
      };
    }

    if (npcId === 'kavi') {
      questSystem.recordLocalSpoken('kavi', null);
      return {
        speaker: 'Kavi the Chronicler',
        role: 'Elder of the Courtyard',
        text: `Blessings upon you, ${playerName}. Here by the Great Stupa and Sacred Lotus Pond we preserve the wisdom of Kautilya’s Arthashastra and the four-lion Ashokan pillar capitals. Speak with the Royal Scholar nearby when you are ready to test your knowledge!`,
        choices: [
          { label: 'Who designed Pataliputra’s statecraft?', next: () => ({
              speaker: 'Kavi the Chronicler',
              role: 'Elder of the Courtyard',
              text: 'Kautilya—also called Chanakya—authored the Arthashastra and guides the Mauryan throne from the Inner Garrison.',
              choices: [{ label: 'Wise counsel indeed.', close: true }]
            })
          },
          { label: 'Thank you, Elder Kavi.', close: true }
        ]
      };
    }

    if (npcId === 'megasthenes') {
      const q = questSystem.getQuest('megasthenes_indika');
      questSystem.completeStep('megasthenes_indika', 'start_mega');
      const inspectedCount = questSystem.monumentsInspected.size;
      if (q.status === 'completed') {
        return {
          speaker: 'Megasthenes',
          role: 'Greek Ambassador',
          text: `My notes for Indika are already richer thanks to your survey, ${playerName}. May the Ganga carry peace between Hellas and Pataliputra!`,
          choices: [{ label: 'Farewell, Ambassador.', close: true }]
        };
      }
      if (inspectedCount >= 3) {
        return {
          speaker: 'Megasthenes',
          role: 'Greek Ambassador',
          text: `Ah, you have surveyed all three monuments! Tell me, Envoy—what struck you most about Pataliputra’s layout and fortifications?`,
          choices: [
            {
              label: 'The harmony of massive timber palisades with polished stone pillars and stupas.',
              next: () => {
                questSystem.recordChoice('Praised Pataliputra’s synthesis of timber fortification and stone artistry to Megasthenes');
                questSystem.completeStep('megasthenes_indika', 'report_mega');
                return {
                  speaker: 'Megasthenes',
                  role: 'Greek Ambassador',
                  text: 'Superbly observed! I shall record this in my Indika—that Pataliputra rivals Susa and Ecbatana in grandeur.',
                  choices: [{ label: 'An honor to assist your chronicle.', close: true }]
                };
              }
            },
            {
              label: 'The sheer scale of the riverfront ghats feeding the city’s civic heart.',
              next: () => {
                questSystem.recordChoice('Highlighted the Ganga riverfront and civic planning to Megasthenes');
                questSystem.completeStep('megasthenes_indika', 'report_mega');
                return {
                  speaker: 'Megasthenes',
                  role: 'Greek Ambassador',
                  text: 'Yes! The Ganga is the lifeblood of this capital. My report to King Seleucus is now complete!',
                  choices: [{ label: 'May your chronicle endure.', close: true }]
                };
              }
            }
          ]
        };
      }
      return {
        speaker: 'Megasthenes',
        role: 'Greek Ambassador',
        text: `Chairete, ${playerName}! I am Megasthenes, ambassador from the Hellenistic court. I am compiling "Indika" on Pataliputra’s architecture. Please inspect 3 landmarks—the Ashoka Lion Pillar (Central Plaza), the Great Brick Stupa (West Courtyard), and a Palisade Watchtower (South Wall)—and return to me! (${inspectedCount}/3 inspected)`,
        choices: [{ label: 'I will survey those monuments and report back.', close: true }]
      };
    }

    if (npcId === 'chanakya') {
      const q = questSystem.getQuest('chanakya_spy');
      questSystem.completeStep('chanakya_spy', 'start_chanakya');
      if (q.status === 'completed') {
        return {
          speaker: 'Kautilya (Chanakya)',
          role: 'Royal Strategist & Advisor',
          text: `Well executed, ${playerName}. Vigilance keeps the Mauryan realm secure from within and without.`,
          choices: [{ label: 'At your service, Acharya.', close: true }]
        };
      }
      if (questSystem.hasItem('spy_dispatch')) {
        return {
          speaker: 'Kautilya (Chanakya)',
          role: 'Royal Strategist & Advisor',
          text: `You neutralized the agent and retrieved the Encrypted Spy Dispatch! As I wrote in the Arthashastra, swift intelligence foils a thousand swords. How shall we handle his remaining informants?`,
          choices: [
            {
              label: 'Arrest the ring quietly to avoid panicking the market.',
              next: () => {
                questSystem.recordChoice('Advised Kautilya to quietly dismantle the spy network');
                questSystem.completeStep('chanakya_spy', 'report_chanakya');
                return {
                  speaker: 'Kautilya (Chanakya)',
                  role: 'Royal Strategist & Advisor',
                  text: 'Prudent and subtle. You possess the mind of a true Mauryan envoy.',
                  choices: [{ label: 'Thank you, Acharya Kautilya.', close: true }]
                };
              }
            },
            {
              label: 'Make a public example at the garrison to deter foreign agents.',
              next: () => {
                questSystem.recordChoice('Advised Kautilya to make a decisive public warning');
                questSystem.completeStep('chanakya_spy', 'report_chanakya');
                return {
                  speaker: 'Kautilya (Chanakya)',
                  role: 'Royal Strategist & Advisor',
                  text: 'Firm and unmistakable. Let rivals think twice before crossing Pataliputra’s walls.',
                  choices: [{ label: 'For the security of the throne.', close: true }]
                };
              }
            }
          ]
        };
      }
      return {
        speaker: 'Kautilya (Chanakya)',
        role: 'Royal Strategist & Advisor',
        text: `Approach, ${playerName}. My informants report a foreign spy lurking inside our eastern Bustling Market. Question at least two town locals (such as Vasu the Spice Merchant and Devika or Nanda) to verify his appearance, then confront and neutralize the hooded spy in the market!`,
        choices: [{ label: 'I will unmask and stop the spy.', close: true }]
      };
    }

    if (npcId === 'market_spy') {
      const cluesReady = questSystem.spyClues.size >= 1;
      return {
        speaker: 'Hooded Stranger',
        role: 'Suspicious Market Loiterer',
        text: cluesReady
          ? 'Keep walking, envoy. I am merely admiring the saffron and pottery...'
          : 'Mind your own business, traveler. These stalls are crowded enough.',
        choices: [
          {
            label: 'Drop the act! Locals saw you sketching our watchtowers. Surrender your dispatch!',
            next: () => {
              combatSystem.makeSpyHostile();
              return null;
            }
          },
          { label: 'Step back for now.', close: true }
        ]
      };
    }

    if (npcId === 'royal_chef') {
      const done = questSystem.getQuest('royal_chef')?.status === 'completed';
      if (done) {
        return {
          speaker: 'Acharya Suda (Royal Chef)',
          role: 'Master of the Imperial Kitchen',
          text: `The Emperor’s banquet is saved, ${playerName}! Would you like to revisit the spice-sorting baskets?`,
          choices: [
            {
              label: 'Open the Banquet Ingredient Sorting Game',
              next: () => {
                ui.openChefGame();
                return null;
              }
            },
            { label: 'Everything is ready.', close: true }
          ]
        };
      }
      return {
        speaker: 'Acharya Suda (Royal Chef)',
        role: 'Master of the Imperial Kitchen',
        text: `Ah, Envoy ${playerName}! Trade caravans have mixed native Indian produce with exotic imported goods from Greece, Persia, and Central Asia. Help me sort them cleanly before the royal banquet!`,
        choices: [
          {
            label: 'Begin Ingredient Sorting Mini-Game',
            next: () => {
              ui.openChefGame();
              return null;
            }
          },
          { label: 'I will return shortly.', close: true }
        ]
      };
    }

    if (npcId === 'royal_scholar') {
      const done = questSystem.getQuest('royal_scholar')?.status === 'completed';
      return {
        speaker: 'Pandit Vishnugupta (Royal Scholar)',
        role: 'Keeper of Ashokan Edicts',
        text: done
          ? `Your mastery of Mauryan history and Ashokan Dhamma is commendable, ${playerName}.`
          : `Welcome to the Library Courtyard, ${playerName}. Before you enter the Royal Court, prove you understand Mauryan history, Ashoka’s edicts, and what Pataliputra’s townsfolk taught you.`,
        choices: [
          {
            label: done ? 'Retake the Mauryan Wisdom Quiz' : 'Begin the Scholar Quiz',
            next: () => {
              ui.openScholarQuiz();
              return null;
            }
          },
          { label: 'Let me speak with the townsfolk first.', close: true }
        ]
      };
    }

    if (npcId === 'emperor') {
      const { world } = context;
      if (world && world.isPortalActive()) {
        return {
          speaker: 'Emperor Ashoka',
          role: 'Sovereign of the Maurya Empire',
          text: `The Dharma Chakra Time Portal shines before you in the center of the Kumrahar Hall, ${playerName}. Walk into its golden light when you are ready to carry our Era Codex forward into the Gupta Golden Age!`,
          choices: [
            { label: 'I will step into the Dharma Chakra Portal now.', close: true },
            {
              label: 'Review my Mauryan accomplishments first.',
              next: () => {
                ui.openFinaleModal();
                return null;
              }
            }
          ]
        };
      }

      const artifactList = questSystem.inventory.map((i) => i.name).join(', ');
      return {
        speaker: 'Emperor Ashoka',
        role: 'Sovereign of the Maurya Empire',
        text: `Welcome to the Kumrahar Pillared Hall, ${playerName}, honored ${playerGender === 'female' ? 'Warrior' : 'Envoy'}. You bring before the Lion Throne the fruits of your service: ${artifactList}. Let us reflect on what sustains an empire.`,
        choices: [
          {
            label: 'Present your artifacts and reflect on Dharma, Trade, and Knowledge',
            next: () => ({
              speaker: 'Emperor Ashoka',
              role: 'Sovereign of the Maurya Empire',
              text: `• Dharma: By mastering the Royal Scholar’s examination (${questSystem.scholarScore || 'Passed'}) and preserving the Prakrit Edict, you proved that righteousness—not fear—binds every province.\n• Trade: By rescuing Vasu’s Merchant Seal at the Ganga piers, assisting Megasthenes, and sorting the Royal Banquet (${questSystem.chefScore || '10/10'}), you upheld the prosperity linking Bharatavarsha to Greece and Persia.\n• Knowledge & Vigilance: With Kautilya, you shielded Pataliputra from intrigue.`,
              choices: [
                {
                  label: 'Receive Emperor Ashoka’s Blessing & Awaken the Dharma Chakra Portal',
                  next: () => {
                    questSystem.completeStep('royal_court_finale', 'meet_emperor');
                    questSystem.recordChoice('Presented all Mauryan artifacts to Emperor Ashoka and awakened the Dharma Chakra Time Portal');
                    if (world) world.activateTimePortal();
                    ui.showToast('Emperor Ashoka activated the Dharma Chakra Time Portal in the hall center!');
                    return {
                      speaker: 'Emperor Ashoka',
                      role: 'Sovereign of the Maurya Empire',
                      text: `May the wheel of Dharma turn across the ages! Behold—in the center of this pillared hall, the golden Dharma Chakra Time Portal now opens toward a brighter future: the Gupta Golden Age. Walk into the glowing portal to record your Era Codex and step into Chapter 2!`,
                      choices: [{ label: 'Walk toward the Golden Time Portal!', close: true }]
                    };
                  }
                }
              ]
            })
          }
        ]
      };
    }

    if (npcId === 'aryabhata') {
      questSystem.completeStep('gupta_astronomy', 'talk_aryabhata');
      return {
        speaker: 'Aryabhata',
        role: 'Astronomer & Mathematician of Kusumapura',
        text: `Welcome across the centuries, Envoy ${playerName}! Here in the Gupta Golden Age, we measure the rotation of the Earth upon its axis, compute lunar eclipses without superstition, and express boundless numbers through place-value zero (Shunya).`,
        choices: [
          {
            label: 'Tell me about your Brass Armillary Sphere.',
            next: () => ({
              speaker: 'Aryabhata',
              role: 'Astronomer & Mathematician of Kusumapura',
              text: 'Inspect the gleaming Brass Armillary on my observatory terrace! It tracks the ecliptic and planetary epicycles. Carry one with you as a token of Kusumapura’s science.',
              choices: [{ label: 'I will inspect the Armillary Sphere.', close: true }]
            })
          },
          { label: 'Truly inspiring, Acharya Aryabhata.', close: true }
        ]
      };
    }

    if (npcId === 'kalidasa') {
      questSystem.completeStep('gupta_poetry', 'talk_kalidasa');
      return {
        speaker: 'Kalidasa',
        role: 'Poet Laureate of the Gupta Court',
        text: `Greetings, traveler from Ashoka’s timeless court! In this sunlit garden I composed Meghaduta—where a lonely cloud carries messages over rivers, mountains, and marble temples. Step inside my Eastern Residence nearby to collect a copy of the Meghaduta Manuscript!`,
        choices: [
          {
            label: 'How does the Gupta era honor the Mauryan past?',
            next: () => ({
              speaker: 'Kalidasa',
              role: 'Poet Laureate of the Gupta Court',
              text: 'Ashoka’s pillars of Dharma became the bedrock upon which our poets, sculptors, and astronomers built India’s Golden Age.',
              choices: [{ label: 'I will visit the Eastern Residence.', close: true }]
            })
          },
          { label: 'Thank you, Mahakavi Kalidasa.', close: true }
        ]
      };
    }

    if (npcId === 'vikramaditya') {
      return {
        speaker: 'Emperor Chandragupta II (Vikramaditya)',
        role: 'Sovereign of the Gupta Empire',
        text: `Welcome to Kusumapura in the Golden Age, ${playerName}! Your Mauryan Era Codex shines in our archives. Explore our sunlit villas, converse with Aryabhata and Kalidasa, and inspect the treasures of our age!`,
        choices: [
          {
            label: 'Inspect my preserved Mauryan Era Codex',
            next: () => {
              ui.openCodexModal();
              return null;
            }
          },
          { label: 'An honor to walk this Golden Age.', close: true }
        ]
      };
    }

    if (npcId === 'vardhana') {
      return {
        speaker: 'Vardhana the Scholar',
        role: 'Western Villa Resident',
        text: `Step right inside the sunlit Western Gupta Villa behind me, ${playerName}! A newly minted Gupta Gold Dinara awaits on the inner pedestal.`,
        choices: [{ label: 'I will explore inside the villa.', close: true }]
      };
    }

    if (npcId === 'madhavi') {
      return {
        speaker: 'Madhavi the Patron',
        role: 'Eastern Residence Host',
        text: `Please enter our Eastern Poet’s Residence, ${playerName}! Kalidasa’s illuminated palm-leaf Meghaduta Manuscript rests inside on the pedestal.`,
        choices: [{ label: 'Thank you, Madhavi.', close: true }]
      };
    }

    return null;
  }
}
