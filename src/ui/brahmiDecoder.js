export function initBrahmiDecoder() {
  if (document.getElementById('brahmi-btn')) return;

  // 1. Add Floating Trigger Button on Top-Right HUD
  const btn = document.createElement('button');
  btn.id = 'brahmi-btn';
  btn.innerHTML = '𑀥 Decode Brahmi Edict';
  Object.assign(btn.style, {
    position: 'fixed', top: '68px', right: '16px', zIndex: '950',
    background: 'linear-gradient(135deg, #b45309, #78350f)', color: '#fef3c7',
    border: '2px solid #f59e0b', borderRadius: '10px', padding: '8px 14px',
    fontWeight: 'bold', fontSize: '14px', cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.4)'
  });
  document.body.appendChild(btn);

  // 2. Create Decoder Modal
  const modal = document.createElement('div');
  modal.id = 'brahmi-modal';
  Object.assign(modal.style, {
    display: 'none', position: 'fixed', inset: '0', zIndex: '1000',
    background: 'rgba(15, 23, 42, 0.85)', alignItems: 'center',
    justifyContent: 'center', padding: '16px', fontFamily: 'serif'
  });

  const puzzles = [
    {
      brahmi: ['𑀥', '𑀁', '𑀫'],
      options: ['DHA', 'MA', 'KA', 'SA', 'M (Nasal)', 'PA'],
      answer: ['DHA', 'M (Nasal)', 'MA'],
      word: 'DHAMMA (धम्म)',
      fact: 'Emperor Ashoka carved "Dhamma" across pillars and rocks to teach compassion, non-violence, and respect for all living beings.'
    },
    {
      brahmi: ['𑀅', '𑀲𑁄', '𑀓'],
      options: ['SO', 'A', 'LI', 'KA', 'PU', 'TRA'],
      answer: ['A', 'SO', 'KA'],
      word: 'ASOKA (अशोक)',
      fact: 'Most edicts called him "Devanampiya Piyadasi" (Beloved of the Gods), while the Maski inscription revealed his personal name: Asoka.'
    },
    {
      brahmi: ['𑀧𑀸', '𑀝', '𑀮𑀺', '𑀧𑀼', '𑀢'],
      options: ['LI', 'PA', 'TA', 'PU', 'TA (Retroflex)', 'DHA'],
      answer: ['PA', 'TA (Retroflex)', 'LI', 'PU', 'TA'],
      word: 'PATALIPUTRA (पाटलिपुत्र)',
      fact: 'Ancient Pataliputra (modern Patna) sat at the confluence of the Ganga and Son rivers and was one of the largest cities in the ancient world.'
    }
  ];

  let step = 0;
  let picked = [];

  function renderPuzzle() {
    const p = puzzles[step];
    modal.innerHTML = `
      <div style="background:#fefce8; color:#451a03; border:3px solid #b45309; border-radius:16px; max-width:520px; width:100%; padding:22px; box-shadow:0 12px 32px rgba(0,0,0,0.5); text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:13px; font-weight:bold; color:#92400e;">☸ ASHOKAN PILLAR INSCRIPTION (${step + 1}/${puzzles.length})</span>
          <button id="close-brahmi" style="background:#991b1b; color:#fff; border:none; border-radius:8px; padding:4px 10px; cursor:pointer; font-weight:bold;">✕</button>
        </div>
        <h2 style="margin:10px 0 4px; color:#78350f;">Decipher the Ancient Brahmi Script</h2>
        <p style="font-size:14px; margin:0 0 14px; color:#713f12;">Click the syllables in left-to-right order to translate the stone carving:</p>

        <div style="background:#fde68a; border:2px dashed #b45309; border-radius:12px; padding:16px; margin-bottom:14px;">
          <div style="font-size:44px; letter-spacing:12px; color:#451a03;">${p.brahmi.join(' ')}</div>
          <div style="font-size:12px; color:#92400e; margin-top:6px;">Hint: ${p.brahmi.map((ch, i) => `${ch} = ${p.answer[i]}`).join('  |  ')}</div>
        </div>

        <div style="min-height:38px; background:#fff; border:1px solid #d97706; border-radius:10px; padding:8px; margin-bottom:12px; font-weight:bold; font-size:16px;">
          ${picked.length ? picked.join(' + ') : '<span style="color:#a8a29e;">Tap syllables below...</span>'}
        </div>

        <div id="brahmi-opts" style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:14px;">
          ${p.options.map(opt => `<button class="b-opt" data-val="${opt}" style="padding:10px; background:#d97706; color:#fff; border:none; border-radius:10px; font-weight:bold; cursor:pointer; font-size:14px;">${opt}</button>`).join('')}
        </div>

        <div id="brahmi-feedback" style="font-size:14px; margin-bottom:10px;"></div>

        <div style="display:flex; gap:10px; justify-content:center;">
          <button id="reset-brahmi" style="background:#78716c; color:#fff; border:none; border-radius:10px; padding:10px 16px; font-weight:bold; cursor:pointer;">Reset</button>
          <button id="next-brahmi" style="display:none; background:#15803d; color:#fff; border:none; border-radius:10px; padding:10px 18px; font-weight:bold; cursor:pointer;">Next Inscription →</button>
        </div>
      </div>
    `;

    modal.querySelector('#close-brahmi').onclick = () => { modal.style.display = 'none'; };
    modal.querySelector('#reset-brahmi').onclick = () => { picked = []; renderPuzzle(); };

    modal.querySelectorAll('.b-opt').forEach(b => {
      b.onclick = () => {
        if (picked.length >= p.answer.length) return;
        picked.push(b.dataset.val);
        renderPuzzle();
        if (picked.length === p.answer.length) {
          const fb = modal.querySelector('#brahmi-feedback');
          if (picked.join('|') === p.answer.join('|')) {
            fb.innerHTML = `<div style="background:#dcfce7; color:#14532d; padding:10px; border-radius:10px; border:1px solid #16a34a;">
              <strong>✅ Decoded: ${p.word}!</strong><br>${p.fact}
            </div>`;
            const nextBtn = modal.querySelector('#next-brahmi');
            nextBtn.style.display = 'inline-block';
            nextBtn.innerText = step < puzzles.length - 1 ? 'Next Inscription →' : 'Complete Edict Trial 🏆';
            nextBtn.onclick = () => {
              if (step < puzzles.length - 1) {
                step++;
                picked = [];
                renderPuzzle();
              } else {
                localStorage.setItem('brahmiMastered', 'true');
                fb.innerHTML = `<div style="background:#fef08a; color:#713f12; padding:10px; border-radius:10px; font-weight:bold;">
                  🏆 Royal Epigraphist Unlocked! You deciphered all 3 Ashokan Brahmi inscriptions.
                </div>`;
                nextBtn.style.display = 'none';
              }
            };
          } else {
            fb.innerHTML = `<span style="color:#b91c1c; font-weight:bold;">❌ Order doesn't match the stone carving—click Reset and try again!</span>`;
          }
        }
      };
    });
  }

  btn.onclick = () => {
    step = 0;
    picked = [];
    modal.style.display = 'flex';
    renderPuzzle();
  };

  document.body.appendChild(modal);
}
