import { ITEM_ARTWORKS } from './itemArt.js';

export const ITEMS = {
  envoy_seal: {
    id: 'envoy_seal',
    name: 'Mauryan Envoy Signet',
    icon: '🪙',
    artwork: ITEM_ARTWORKS.envoy_seal,
    category: 'Imperial Credential',
    material: 'Cast Magadhan Brass',
    origin: 'Pataliputra Chancery',
    description: 'Brass signet bearing the Dharma wheel and peacock crest of the Mauryan Empire.',
    loreDetails: 'Issued to frontier envoys by the imperial secretariat. Its eight-spoked chakra grants passage at river checkpoints and royal garrisons once border threats are quelled.'
  },
  merchant_seal: {
    id: 'merchant_seal',
    name: 'Ancient Merchant Seal',
    icon: '🏺',
    artwork: ITEM_ARTWORKS.merchant_seal,
    category: 'Trade Relic',
    material: 'Fired Terracotta',
    origin: 'Western Ganga Pier Crate',
    description: 'Terracotta trade seal recovered from a Ganga dockside cargo crate, stamped with a river barge.',
    loreDetails: 'Belongs to Vasu’s spice guild. Guildmasters press these seals into clay over amphorae of Kerala black pepper and Kashmir saffron bound for Taxila.'
  },
  ganga_scroll: {
    id: 'ganga_scroll',
    name: 'Ganga River Scroll',
    icon: '📜',
    artwork: ITEM_ARTWORKS.ganga_scroll,
    category: 'Ghat Manuscript',
    material: 'Inscribed Birch Bark (Bhurjapatra)',
    origin: 'Northern Stone Ghats',
    description: 'Birch-bark manifest detailing river barges from Tamralipti and Taxila docking at Pataliputra.',
    loreDetails: 'Written in early Brahmi ink, this ledger tracks customs duties, timber rafts, and Hellenistic cargo unloaded along the northern stone embankments.'
  },
  copper_edict: {
    id: 'copper_edict',
    name: 'Copper Edict Tablet',
    icon: '🪨',
    artwork: ITEM_ARTWORKS.copper_edict,
    category: 'Prakrit Edict',
    material: 'Hammered Copper Plate',
    origin: 'Timber-and-Brick Townhouse',
    description: 'Engraved Mauryan plate preserved inside a timber-and-brick townhouse, inscribed in Prakrit.',
    loreDetails: 'Proclaims the principles of Dhamma—hospitality to travelers, planting shade trees along royal roads, and fairness in civic courts.'
  },
  spy_dispatch: {
    id: 'spy_dispatch',
    name: 'Encrypted Spy Dispatch',
    icon: '🗝️',
    artwork: ITEM_ARTWORKS.spy_dispatch,
    category: 'Espionage Evidence',
    material: 'Dyed Linen & Wax Seal',
    origin: 'Eastern Spice Market',
    description: 'Intercepted cipher detailing Pataliputra’s palisade watchtowers and river supply routes.',
    loreDetails: 'Seized from the hooded market agent. Contains coded bearings of the 570 palisade towers and customs schedules intended for rival frontier scouts.'
  },
  nbp_amphora: {
    id: 'nbp_amphora',
    name: 'Northern Black Polished Vase',
    icon: '🫖',
    artwork: ITEM_ARTWORKS.nbp_amphora,
    category: 'House Treasure',
    material: 'Mirror-Glazed Terracotta',
    origin: 'Western Timber Townhouse',
    description: 'Lustrous metallic-black Mauryan luxury vessel preserved inside a citizen’s home.',
    loreDetails: 'Hallmark pottery of the Mauryan heartland, fired at high kiln temperatures to achieve a signature metallic sheen prized from Pataliputra to Taxila.'
  },
  ivory_yakshi: {
    id: 'ivory_yakshi',
    name: 'Carved Ivory Yakshi',
    icon: '🗿',
    artwork: ITEM_ARTWORKS.ivory_yakshi,
    category: 'House Treasure',
    material: 'Polished Ivory & Gold Leaf',
    origin: 'Southern Timber Townhouse',
    description: 'Intricately carved Mauryan guardian statuette found inside the artisan’s residence.',
    loreDetails: 'Crafted by Magadhan guild carvers in the style of Didarganj sculptures, symbolizing abundance and household harmony.'
  },
  gupta_dinara: {
    id: 'gupta_dinara',
    name: 'Gupta Gold Dinara',
    icon: '🏅',
    artwork: ITEM_ARTWORKS.gupta_dinara,
    category: 'Golden Age Relic',
    material: 'Pure Struck Gold',
    origin: 'Gupta Merchant Villa',
    description: 'Mint-condition gold coin celebrating the prosperity and artistry of the Gupta Golden Age.',
    loreDetails: 'Struck during the height of Gupta rule, depicting the sovereign performing royal rites alongside classical Sanskrit legends.'
  },
  aryabhata_astrolabe: {
    id: 'aryabhata_astrolabe',
    name: 'Aryabhata Brass Armillary',
    icon: '🔭',
    artwork: ITEM_ARTWORKS.aryabhata_astrolabe,
    category: 'Astronomical Instrument',
    material: 'Graduated Bronze & Brass',
    origin: 'Gupta Celestial Observatory',
    description: 'Precision celestial sphere calibrated for planetary motion and solar eclipses.',
    loreDetails: 'Used by Aryabhata at Kusumapura (Pataliputra) to calculate Earth’s axial rotation, pi to four decimals, and trigonometric sine tables.'
  },
  kalidasa_kavya: {
    id: 'kalidasa_kavya',
    name: 'Meghaduta Manuscript',
    icon: '📖',
    artwork: ITEM_ARTWORKS.kalidasa_kavya,
    category: 'Sanskrit Literature',
    material: 'Bound Palm-Leaf (Tadapatra)',
    origin: 'Gupta Poet’s Residence',
    description: 'Illuminated Sanskrit verse of Kalidasa’s Cloud Messenger stored in a sunlit Gupta house.',
    loreDetails: 'Celebrated across the Golden Age for its lyrical beauty, tracing monsoon clouds across the rivers, temples, and cities of ancient India.'
  }
};

export const CHEF_INGREDIENTS = [
  { id: 'mango', name: 'Mango (Amra)', icon: '🥭', category: 'regional' },
  { id: 'pepper', name: 'Black Pepper (Maricha)', icon: '⚫', category: 'regional' },
  { id: 'rice', name: 'Gangetic Rice', icon: '🍚', category: 'regional' },
  { id: 'sesame', name: 'Sesame (Tila)', icon: '🌾', category: 'regional' },
  { id: 'turmeric', name: 'Turmeric (Haridra)', icon: '🟡', category: 'regional' },
  { id: 'olive_oil', name: 'Greek Olive Oil', icon: '🫒', category: 'imported' },
  { id: 'persian_figs', name: 'Persian Figs', icon: '🟣', category: 'imported' },
  { id: 'central_grapes', name: 'Central Asian Grapes', icon: '🍇', category: 'imported' },
  { id: 'pomegranates', name: 'Bactrian Pomegranates', icon: '🍎', category: 'imported' },
  { id: 'syrian_wine', name: 'Hellenistic Grape Must', icon: '🏺', category: 'imported' }
];

export const SCHOLAR_QUESTIONS = [
  {
    question: 'Which royal advisor authored the Arthashastra on statecraft, espionage, and governance?',
    options: [
      'Kautilya (Chanakya)',
      'Megasthenes of Ionia',
      'Porus of Punjab',
      'Darius of Susa'
    ],
    correctIndex: 0,
    explanation: 'Kautilya (also known as Chanakya) served as chief strategist and royal advisor to the Mauryan throne.'
  },
  {
    question: 'What sacred animals crown the polished sandstone Ashoka Pillar in Pataliputra’s central plaza?',
    options: [
      'Twin Winged Bulls',
      'Four Back-to-Back Lions',
      'Bronze Sea Serpents',
      'Marble War Horses'
    ],
    correctIndex: 1,
    explanation: 'The Mauryan pillar capitals famously feature four back-to-back Asiatic lions symbolizing imperial authority and Dhamma.'
  },
  {
    question: 'According to Megasthenes and the locals, what characterizes Pataliputra’s outer fortifications and grand Kumrahar hall?',
    options: [
      'Solid obsidian battlements',
      'Timber palisades with watchtowers and polished sandstone columns',
      'Floating reed islands',
      'Basalt pyramid terraces'
    ],
    correctIndex: 1,
    explanation: 'Pataliputra was ringed by massive wooden palisades and watchtowers, while the Kumrahar hall boasted polished Chunar sandstone pillars.'
  },
  {
    question: 'What core principle do Ashoka’s edicts urge citizens and officials to uphold across the empire?',
    options: [
      'Dhamma — righteousness, compassion, and civic welfare',
      'Endless maritime conquest',
      'Closing all river trade routes',
      'Replacing local languages with Greek'
    ],
    correctIndex: 0,
    explanation: 'Ashoka’s edicts proclaim Dhamma: moral conduct, respect for elders and scholars, and non-violence.'
  },
  {
    question: 'Which mighty river forms the northern trade artery of Pataliputra, lined with stone ghats and wooden piers?',
    options: [
      'The Indus',
      'The Narmada',
      'The Ganga (Ganges)',
      'The Kaveri'
    ],
    correctIndex: 2,
    explanation: 'Pataliputra stood at the confluence of the Ganga and Son rivers, making its northern ghats a hub of imperial commerce.'
  }
];

export const ZONES = [
  { name: 'Dusty Border Road', check: (x, z) => z > 51 },
  { name: 'Main Palisade Gate', check: (x, z) => z >= 44 && z <= 51 && Math.abs(x) < 15 },
  { name: 'Ganga Riverfront & Docks', check: (x, z) => z < -51 },
  { name: 'The Royal Court (Kumrahar Hall)', check: (x, z) => z <= -21 && z >= -48 && Math.abs(x) <= 16 },
  { name: 'Palace Kitchen Courtyard', check: (x, z) => x > 22 && z < -4 && z >= -51 },
  { name: 'Monument & Library Courtyard', check: (x, z) => x < -22 && z < 4 && z >= -51 },
  { name: 'Inner Garrison', check: (x, z) => x > 26 && z >= -4 && z <= 24 },
  { name: 'Timber Townhouses', check: (x, z) => x < -10 && z >= 4 && z <= 48 },
  { name: 'Bustling Market Square', check: (x, z) => x >= 6 && z >= 14 && z <= 48 },
  { name: 'Central Lion Plaza', check: () => true }
];

export const MONUMENTS = [
  {
    id: 'monument_pillar',
    name: 'Ashoka Lion Pillar',
    x: 0,
    z: 4,
    note: 'A monolithic polished Chunar sandstone shaft crowned by four proud lions.'
  },
  {
    id: 'monument_stupa',
    name: 'Great Brick Stupa',
    x: -42,
    z: -22,
    note: 'A hemispherical lime-plastered dome with a carved stone torana gateway.'
  },
  {
    id: 'monument_watchtower',
    name: 'Palisade Watchtower',
    x: 10,
    z: 47,
    note: 'A towering timber watchtower flanking the southern palisade wall with archer loopholes.'
  }
];

export const COLLECTIBLES = [
  {
    id: 'merchant_seal',
    itemId: 'merchant_seal',
    label: 'Dockside Cargo Crate (Ancient Merchant Seal)',
    x: -18,
    z: -66,
    hint: 'On the western Ganga wooden pier'
  },
  {
    id: 'ganga_scroll',
    itemId: 'ganga_scroll',
    label: 'Ganga River Scroll',
    x: 6,
    z: -58,
    hint: 'Resting on the northern stone ghat steps'
  },
  {
    id: 'copper_edict',
    itemId: 'copper_edict',
    label: 'Copper Edict Tablet',
    x: -28,
    z: 26,
    hint: 'Inside the walk-in timber-and-brick townhouse'
  },
  {
    id: 'nbp_amphora',
    itemId: 'nbp_amphora',
    label: 'Northern Black Polished Vase',
    x: -44,
    z: 28,
    hint: 'Inside the northwestern walk-in townhouse'
  },
  {
    id: 'ivory_yakshi',
    itemId: 'ivory_yakshi',
    label: 'Carved Ivory Yakshi',
    x: -44,
    z: 14,
    hint: 'Inside the southwestern walk-in townhouse'
  }
];

export const GUPTA_COLLECTIBLES = [
  {
    id: 'gupta_dinara',
    itemId: 'gupta_dinara',
    label: 'Gupta Gold Dinara',
    x: -24,
    z: 16,
    hint: 'Inside the sunlit Western Gupta Villa'
  },
  {
    id: 'kalidasa_kavya',
    itemId: 'kalidasa_kavya',
    label: 'Meghaduta Manuscript',
    x: 24,
    z: 16,
    hint: 'Inside the Eastern Poet’s Residence'
  },
  {
    id: 'aryabhata_astrolabe',
    itemId: 'aryabhata_astrolabe',
    label: 'Aryabhata Brass Armillary',
    x: -28,
    z: -16,
    hint: 'On the Celestial Observatory terrace'
  }
];

export const GUPTA_ZONES = [
  { name: 'Gupta Celestial Observatory', check: (x, z) => x < -12 && z < -4 },
  { name: 'Kalidasa’s Poetic Pavilion', check: (x, z) => x > 12 && z < -4 },
  { name: 'Shikhara Temple Courtyard', check: (x, z) => Math.abs(x) <= 14 && z < -12 },
  { name: 'Western Gupta Villa', check: (x, z) => x < -14 && z >= 6 },
  { name: 'Eastern Poet’s Residence', check: (x, z) => x > 14 && z >= 6 },
  { name: 'Sunlit Kusumapura Avenue (Gupta Golden Age)', check: () => true }
];

export const GUPTA_QUEST_DEFINITIONS = [
  {
    id: 'gupta_astronomy',
    title: 'Stars of Aryabhata',
    description: 'Visit Aryabhata at the Gupta Celestial Observatory and recover his Brass Armillary.',
    marker: { x: -26, z: -14 },
    steps: [
      { id: 'talk_aryabhata', text: 'Speak with Aryabhata at the Celestial Observatory' },
      { id: 'collect_armillary', text: 'Inspect & collect the Aryabhata Brass Armillary' }
    ]
  },
  {
    id: 'gupta_poetry',
    title: 'Verses of Kalidasa',
    description: 'Meet Kalidasa in the Poetic Pavilion and recover the Meghaduta Manuscript from the eastern house.',
    marker: { x: 26, z: -14 },
    steps: [
      { id: 'talk_kalidasa', text: 'Speak with Kalidasa at the Poetic Pavilion' },
      { id: 'collect_kavya', text: 'Enter the Eastern Gupta Residence to collect the Meghaduta Manuscript' }
    ]
  },
  {
    id: 'gupta_golden_treasures',
    title: 'Houses of the Golden Age',
    description: 'Explore the sunlit Gupta houses and recover the Gupta Gold Dinara.',
    marker: { x: -24, z: 16 },
    steps: [
      { id: 'collect_dinara', text: 'Enter the Western Gupta Villa to collect the Gupta Gold Dinara' }
    ]
  }
];

export const QUEST_DEFINITIONS = [
  {
    id: 'border_gate',
    title: 'At the Gates of Pataliputra',
    description: 'Clear the border bandits blocking the southern approach so the city gate opens.',
    marker: { x: 0, z: 62 },
    steps: [
      { id: 'defeat_bandits', text: 'Defeat the 3 border bandits outside the palisade wall' }
    ]
  },
  {
    id: 'voices_locals',
    title: 'Voices of Pataliputra',
    description: 'Speak with Pataliputra’s townsfolk and recover 3 scattered city relics.',
    marker: { x: -18, z: 26 },
    steps: [
      { id: 'talk_locals', text: 'Speak with 3 town locals (market, townhouses, or docks)' },
      { id: 'collect_seal', text: 'Recover the Ancient Merchant Seal from the Ganga pier crate' },
      { id: 'collect_scroll', text: 'Collect the Ganga River Scroll from the stone ghats' },
      { id: 'collect_edict', text: 'Find the Copper Edict Tablet inside the timber townhouse' }
    ]
  },
  {
    id: 'megasthenes_indika',
    title: 'Chronicles of Indika',
    description: 'Meet Greek Ambassador Megasthenes at the Ganga docks and survey 3 landmarks.',
    marker: { x: 16, z: -56 },
    steps: [
      { id: 'start_mega', text: 'Speak with Megasthenes at the northern Ganga docks' },
      { id: 'inspect_pillar', text: 'Inspect the Ashoka Lion Pillar in Central Plaza' },
      { id: 'inspect_stupa', text: 'Inspect the Great Brick Stupa in the West Courtyard' },
      { id: 'inspect_tower', text: 'Inspect the Palisade Watchtower near the South Gate' },
      { id: 'report_mega', text: 'Report your architectural observations to Megasthenes' }
    ]
  },
  {
    id: 'chanakya_spy',
    title: 'Shadows in the Bazaar',
    description: 'Consult Kautilya (Chanakya) at the Inner Garrison, gather clues, and stop a market spy.',
    marker: { x: 40, z: 10 },
    steps: [
      { id: 'start_chanakya', text: 'Speak with Kautilya (Chanakya) at the Inner Garrison' },
      { id: 'gather_clues', text: 'Question locals (Vasu & Devika/Nanda) for clues about the spy' },
      { id: 'neutralize_spy', text: 'Confront and defeat the hooded Market Spy in the eastern bazaar' },
      { id: 'report_chanakya', text: 'Deliver the Encrypted Spy Dispatch to Kautilya' }
    ]
  },
  {
    id: 'royal_chef',
    title: "The Emperor's Banquet",
    description: 'Assist the Royal Chef in the Palace Kitchen Courtyard by sorting ingredients.',
    marker: { x: 38, z: -18 },
    steps: [
      { id: 'sort_banquet', text: 'Sort Regional Indian & Imported ingredients for the Royal Chef' }
    ]
  },
  {
    id: 'royal_scholar',
    title: 'Wisdom of the Edicts',
    description: 'Pass the Royal Scholar’s examination in the Library Courtyard.',
    marker: { x: -34, z: -10 },
    steps: [
      { id: 'pass_quiz', text: 'Pass the Royal Scholar’s Mauryan history & lore quiz' }
    ]
  },
  {
    id: 'royal_court_finale',
    title: 'Audience at the Royal Court',
    description: 'With all city duties fulfilled, enter the Kumrahar Audience Hall to meet the Emperor.',
    marker: { x: 0, z: -38 },
    steps: [
      { id: 'meet_emperor', text: 'Enter the unlocked Royal Court and speak with the Emperor' }
    ]
  }
];
