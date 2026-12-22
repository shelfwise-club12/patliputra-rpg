// Custom crisp SVG illustrations for all collectible relics, weapons, and monument sketches

export const ITEM_ARTWORKS = {
  envoy_seal: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="gSeal" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#ffe08a"/>
        <stop offset="65%" stop-color="#c8922e"/>
        <stop offset="100%" stop-color="#6e4710"/>
      </radialGradient>
    </defs>
    <rect width="180" height="140" rx="10" fill="#1e150e"/>
    <circle cx="90" cy="70" r="52" fill="url(#gSeal)" stroke="#f6d57a" stroke-width="3"/>
    <circle cx="90" cy="70" r="42" fill="none" stroke="#5a380c" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="90" cy="70" r="24" fill="none" stroke="#472a08" stroke-width="2.5"/>
    <circle cx="90" cy="70" r="6" fill="#472a08"/>
    <g stroke="#472a08" stroke-width="2.2">
      <line x1="90" y1="46" x2="90" y2="94"/>
      <line x1="66" y1="70" x2="114" y2="70"/>
      <line x1="73" y1="53" x2="107" y2="87"/>
      <line x1="107" y1="53" x2="73" y2="87"/>
    </g>
    <text x="90" y="131" text-anchor="middle" fill="#e0b354" font-size="10" font-family="serif" letter-spacing="1.5">DHARMA CHAKRA SIGNET</text>
  </svg>`,

  merchant_seal: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="terra" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#d87f52"/>
        <stop offset="100%" stop-color="#7c3719"/>
      </linearGradient>
    </defs>
    <rect width="180" height="140" rx="10" fill="#1c140e"/>
    <ellipse cx="90" cy="112" rx="48" ry="8" fill="rgba(0,0,0,0.45)"/>
    <rect x="44" y="24" width="92" height="84" rx="14" fill="url(#terra)" stroke="#e7a676" stroke-width="2.5"/>
    <rect x="52" y="32" width="76" height="68" rx="9" fill="none" stroke="#52200c" stroke-width="2"/>
    <!-- Carved River Barge Emblem -->
    <path d="M62 72 Q90 88 118 72 L110 82 Q90 92 70 82 Z" fill="#f3cfa0"/>
    <line x1="90" y1="42" x2="90" y2="72" stroke="#f3cfa0" stroke-width="2.5"/>
    <polygon points="90,43 111,56 90,67" fill="#d99446"/>
    <path d="M58 90 Q74 85 90 90 T122 90" fill="none" stroke="#8ad2e8" stroke-width="2"/>
    <text x="90" y="131" text-anchor="middle" fill="#e0b354" font-size="10" font-family="serif" letter-spacing="1.2">GANGA GUILD SEAL</text>
  </svg>`,

  ganga_scroll: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="parch" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#f2dfb6"/>
        <stop offset="100%" stop-color="#c9a56d"/>
      </linearGradient>
    </defs>
    <rect width="180" height="140" rx="10" fill="#161b20"/>
    <!-- Wooden scroll rods -->
    <rect x="34" y="22" width="112" height="10" rx="4" fill="#6f4222" stroke="#d4a13e" stroke-width="1.5"/>
    <rect x="34" y="102" width="112" height="10" rx="4" fill="#6f4222" stroke="#d4a13e" stroke-width="1.5"/>
    <!-- Birch bark sheet -->
    <rect x="42" y="30" width="96" height="74" fill="url(#parch)" stroke="#8c6434" stroke-width="1.5"/>
    <!-- River map lines & Brahmi-style glyphs -->
    <path d="M52 50 Q78 40 96 54 T128 48" fill="none" stroke="#2d7a9c" stroke-width="3"/>
    <g stroke="#4b321b" stroke-width="2" stroke-linecap="round">
      <line x1="54" y1="68" x2="124" y2="68"/>
      <line x1="54" y1="78" x2="112" y2="78"/>
      <line x1="54" y1="88" x2="118" y2="88"/>
    </g>
    <circle cx="118" cy="88" r="7" fill="#a8322d" opacity="0.85"/>
    <text x="90" y="131" text-anchor="middle" fill="#8ad2e8" font-size="10" font-family="serif" letter-spacing="1.2">TAMRALIPTI MANIFEST</text>
  </svg>`,

  copper_edict: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="copper" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#df8c57"/>
        <stop offset="55%" stop-color="#a85529"/>
        <stop offset="100%" stop-color="#612c12"/>
      </linearGradient>
    </defs>
    <rect width="180" height="140" rx="10" fill="#1b130e"/>
    <polygon points="40,22 140,22 146,32 146,112 34,112 34,32" fill="url(#copper)" stroke="#f0b07b" stroke-width="2"/>
    <circle cx="90" cy="40" r="10" fill="none" stroke="#fbd4a8" stroke-width="2"/>
    <circle cx="90" cy="40" r="3" fill="#fbd4a8"/>
    <!-- Engraved Brahmi-inspired script strokes -->
    <g stroke="#fbd4a8" stroke-width="2" fill="none">
      <path d="M52 60 h12 M58 55 v14 M72 56 v12 h10 M92 56 l8 12 M110 56 v12 M110 62 h12"/>
      <path d="M52 80 h16 M76 76 v12 M84 80 c4-6 10-6 12 0 M106 76 v12 h14"/>
      <path d="M58 98 h64"/>
    </g>
    <text x="90" y="131" text-anchor="middle" fill="#e0b354" font-size="10" font-family="serif" letter-spacing="1.2">PRAKRIT DHAMMA PLATE</text>
  </svg>`,

  spy_dispatch: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <rect width="180" height="140" rx="10" fill="#17121b"/>
    <rect x="38" y="26" width="104" height="82" rx="6" fill="#2c2433" stroke="#9b78c2" stroke-width="2"/>
    <polygon points="38,26 90,66 142,26" fill="#3a2f44" stroke="#9b78c2" stroke-width="1.5"/>
    <!-- Broken crimson wax seal -->
    <circle cx="90" cy="68" r="15" fill="#b32e2e" stroke="#f08c7e" stroke-width="2"/>
    <path d="M84 62 L96 74 M96 62 L84 74" stroke="#ffe0a3" stroke-width="2.2"/>
    <!-- Cipher grid marks -->
    <g stroke="#c6b2de" stroke-width="1.8" opacity="0.85">
      <line x1="52" y1="90" x2="78" y2="90"/>
      <line x1="88" y1="90" x2="128" y2="90"/>
      <line x1="52" y1="98" x2="114" y2="98"/>
    </g>
    <text x="90" y="131" text-anchor="middle" fill="#d98cf2" font-size="10" font-family="serif" letter-spacing="1.2">ENCRYPTED CIPHER</text>
  </svg>`,

  nbp_amphora: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nbpw" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#4e5663"/>
        <stop offset="45%" stop-color="#191d24"/>
        <stop offset="100%" stop-color="#0b0d11"/>
      </linearGradient>
    </defs>
    <rect width="180" height="140" rx="10" fill="#17120e"/>
    <ellipse cx="90" cy="114" rx="34" ry="7" fill="rgba(0,0,0,0.5)"/>
    <path d="M74 30 L106 30 L100 44 C122 54 124 88 104 108 L76 108 C56 88 58 54 80 44 Z" fill="url(#nbpw)" stroke="#b3c4d9" stroke-width="2"/>
    <path d="M68 46 Q52 58 66 76" fill="none" stroke="#9fb0c4" stroke-width="4" stroke-linecap="round"/>
    <path d="M112 46 Q128 58 114 76" fill="none" stroke="#9fb0c4" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="90" cy="30" rx="16" ry="4" fill="#323842" stroke="#b3c4d9" stroke-width="1.5"/>
    <path d="M76 58 Q90 64 104 58" fill="none" stroke="#d4a13e" stroke-width="2"/>
    <text x="90" y="131" text-anchor="middle" fill="#b8cae0" font-size="10" font-family="serif" letter-spacing="1.2">NORTHERN BLACK POLISHED WARE</text>
  </svg>`,

  ivory_yakshi: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ivory" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fff8e6"/>
        <stop offset="100%" stop-color="#d4be96"/>
      </linearGradient>
    </defs>
    <rect width="180" height="140" rx="10" fill="#1b140f"/>
    <rect x="64" y="102" width="52" height="12" rx="3" fill="#7a4c28" stroke="#e0b354" stroke-width="1.5"/>
    <circle cx="90" cy="36" r="12" fill="url(#ivory)" stroke="#a68a5b" stroke-width="1.5"/>
    <circle cx="90" cy="24" r="5" fill="#e0b354"/>
    <path d="M76 50 Q90 46 104 50 L108 102 L72 102 Z" fill="url(#ivory)" stroke="#a68a5b" stroke-width="1.5"/>
    <path d="M76 54 Q90 66 104 54" fill="none" stroke="#d4a13e" stroke-width="2.5"/>
    <text x="90" y="131" text-anchor="middle" fill="#f2deb3" font-size="10" font-family="serif" letter-spacing="1.2">CARVED IVORY YAKSHI</text>
  </svg>`,

  gupta_dinara: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="dinara" cx="45%" cy="40%" r="55%">
        <stop offset="0%" stop-color="#fff0a8"/>
        <stop offset="65%" stop-color="#e3ad32"/>
        <stop offset="100%" stop-color="#8a5d11"/>
      </radialGradient>
    </defs>
    <rect width="180" height="140" rx="10" fill="#17140d"/>
    <circle cx="90" cy="68" r="46" fill="url(#dinara)" stroke="#ffe896" stroke-width="3"/>
    <circle cx="90" cy="68" r="38" fill="none" stroke="#754c0b" stroke-width="1.5" stroke-dasharray="3 3"/>
    <path d="M90 38 L94 58 L108 60 L96 70 L100 92 L90 80 L80 92 L84 70 L72 60 L86 58 Z" fill="#6b4408"/>
    <text x="90" y="131" text-anchor="middle" fill="#ffe27a" font-size="10" font-family="serif" letter-spacing="1.2">GUPTA GOLD DINARA</text>
  </svg>`,

  aryabhata_astrolabe: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <rect width="180" height="140" rx="10" fill="#101824"/>
    <circle cx="90" cy="68" r="44" fill="none" stroke="#e0b354" stroke-width="4"/>
    <ellipse cx="90" cy="68" rx="44" ry="18" fill="none" stroke="#8fd3f4" stroke-width="2.5" transform="rotate(-25 90 68)"/>
    <ellipse cx="90" cy="68" rx="18" ry="44" fill="none" stroke="#f2c94c" stroke-width="2" transform="rotate(18 90 68)"/>
    <circle cx="90" cy="68" r="8" fill="#ffd166"/>
    <circle cx="116" cy="48" r="4" fill="#8fd3f4"/>
    <text x="90" y="131" text-anchor="middle" fill="#8fd3f4" font-size="10" font-family="serif" letter-spacing="1.2">ARYABHATA ARMILLARY</text>
  </svg>`,

  kalidasa_kavya: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <rect width="180" height="140" rx="10" fill="#1c1411"/>
    <rect x="30" y="40" width="120" height="58" rx="6" fill="#eed7a8" stroke="#9e6d36" stroke-width="2.5"/>
    <circle cx="52" cy="69" r="4" fill="#8f2d26"/>
    <circle cx="128" cy="69" r="4" fill="#8f2d26"/>
    <g stroke="#543318" stroke-width="2">
      <line x1="64" y1="56" x2="116" y2="56"/>
      <line x1="64" y1="68" x2="116" y2="68"/>
      <line x1="64" y1="80" x2="108" y2="80"/>
    </g>
    <text x="90" y="131" text-anchor="middle" fill="#f4b8c4" font-size="10" font-family="serif" letter-spacing="1.2">MEGHADUTA PALM MANUSCRIPT</text>
  </svg>`
};
