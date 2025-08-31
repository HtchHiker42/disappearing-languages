
// Disappearing Languages Exhibit app.js
// Behavior: spawn glowing word orbs that slowly fade. Clicking or speaking (Web Speech API) revives them.

const floor = document.getElementById('floor');
const filterInput = document.getElementById('filterInput');
const spawnBtn = document.getElementById('spawnBtn');
const reviveAllBtn = document.getElementById('reviveAllBtn');
const exportBtn = document.getElementById('exportBtn');
const infoPanel = document.getElementById('infoPanel');
const closeInfo = document.getElementById('closeInfo');
const infoWord = document.getElementById('infoWord');
const infoLang = document.getElementById('infoLang');
const infoGloss = document.getElementById('infoGloss');
const infoRegion = document.getElementById('infoRegion');
const infoNote = document.getElementById('infoNote');

// Internal state
let orbs = []; // {id, element, wordObj, life, alive}
const FADE_INTERVAL = 1200; // ms
const LIFE_DECREMENT = 0.08; // per tick
const LIFE_THRESHOLD = 0.18;

// Utility: create orb element
function createOrb(wordObj){
  const el = document.createElement('button');
  el.className = 'orb alive';
  el.setAttribute('data-id', wordObj.id);
  el.innerHTML = `
    <div class="glyph">${(wordObj.word||'—').slice(0,2)}</div>
    <div class="meta">
      <div class="word">${escapeHtml(wordObj.word)}</div>
      <div class="lang">${escapeHtml(wordObj.language)} · ${escapeHtml(wordObj.region)}</div>
    </div>
  `;
  // Click to revive and show info
  el.addEventListener('click', (e)=>{ e.stopPropagation(); reviveOrb(wordObj.id); showInfo(wordObj); });
  return el;
}

function spawnOrbs(count=9){
  // Clear floor then spawn random selection matching filter
  const q = (filterInput.value||'').toLowerCase().trim();
  const pool = WORDS_DATA.filter(w => {
    if(!q) return true;
    return (w.word||'').toLowerCase().includes(q) || (w.gloss||'').toLowerCase().includes(q) || (w.language||'').toLowerCase().includes(q) || (w.region||'').toLowerCase().includes(q);
  });
  if(pool.length === 0){
    floor.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:36px; color:rgba(255,255,255,0.6)">No matches.</div>';
    return;
  }
  floor.innerHTML = '';
  orbs = [];
  // Choose random unique
  const chosen = shuffle(pool).slice(0,Math.min(count,pool.length));
  chosen.forEach(w => {
    const el = createOrb(w);
    floor.appendChild(el);
    orbs.push({id:w.id, el, word:w, life:1.0, alive:true});
  });
}

function reviveOrb(id){
  const o = orbs.find(x=>x.id===id);
  if(!o) return;
  o.life = 1.0; o.alive = true; o.el.classList.remove('fading'); o.el.classList.add('alive');
  // optional: speak the word using Web Speech
  speak(o.word.word + ', ' + o.word.gloss);
}

function reviveAll(){
  orbs.forEach(o=>{ o.life=1.0; o.alive=true; o.el.classList.remove('fading'); o.el.classList.add('alive'); });
}

function tickFade(){
  orbs.forEach(o=>{
    if(!o.alive) return;
    o.life = Math.max(0, o.life - LIFE_DECREMENT);
    // visual map life to opacity/scale
    o.el.style.opacity = 0.45 + (o.life*0.7);
    o.el.style.transform = o.life>0.2 ? 'translateY(-4px) scale('+ (0.98 + o.life*0.02) +')' : 'scale(0.98)';
    if(o.life <= LIFE_THRESHOLD){
      o.el.classList.add('fading');
    }
    if(o.life <= 0.02){
      // Consider dead: make nearly invisible, mark not alive
      o.alive = false;
      o.el.style.pointerEvents = 'none';
      o.el.style.filter = 'grayscale(80%) blur(2px)';
    }
  });
}

// Info panel
function showInfo(wordObj){
  infoPanel.setAttribute('aria-hidden','false');
  infoWord.textContent = wordObj.word || '—';
  infoLang.textContent = 'Language: ' + (wordObj.language || '—');
  infoGloss.textContent = 'Meaning: ' + (wordObj.gloss || '—');
  infoRegion.textContent = 'Region: ' + (wordObj.region || '—');
  infoNote.textContent = 'Click the orb to revive it. Speak the word aloud (microphone) to mark it alive.';
}
closeInfo.addEventListener('click', ()=> infoPanel.setAttribute('aria-hidden','true'));

// Export
exportBtn.addEventListener('click', ()=>{
  const blob = new Blob([JSON.stringify(WORDS_DATA, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'words-data.json'; document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
});

// Controls
spawnBtn.addEventListener('click', ()=> spawnOrbs(12));
reviveAllBtn.addEventListener('click', reviveAll);

// Filter debounce
let fto; filterInput.addEventListener('input', ()=>{ clearTimeout(fto); fto = setTimeout(()=>spawnOrbs(12), 250); });

// Voice recognition: detect spoken word and revive matching orb
let recognition;
if('webkitSpeechRecognition' in window || 'SpeechRecognition' in window){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR();
  recognition.lang = 'en-US';
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.onresult = (evt)=>{
    const text = evt.results[evt.results.length-1][0].transcript.trim().toLowerCase();
    // Try to match any word in orbs by word text
    orbs.forEach(o=>{ if(o.word.word && text.includes(o.word.word.toLowerCase())){ reviveOrb(o.id); showInfo(o.word); } });
  };
  recognition.onerror = ()=>{};
  recognition.start();
}

// Helper: speak text
function speak(text){
  if(!('speechSynthesis' in window)) return;
  const ut = new SpeechSynthesisUtterance(text);
  ut.rate = 0.95; ut.pitch = 1.0;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(ut);
}

// Utilities
function shuffle(a){ return a.slice().sort(()=>Math.random()-0.5); }
function escapeHtml(s){ if(!s) return ''; return s.replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }

// Lifecycle
spawnOrbs(12);
setInterval(tickFade, FADE_INTERVAL);

// Initial small speak/play hint
setTimeout(()=>{ const hint = document.createElement('div'); hint.style.position='absolute'; hint.style.left='20px'; hint.style.bottom='20px'; hint.style.color='rgba(255,255,255,0.7)'; hint.style.fontSize='13px'; hint.textContent='Tip: Click or say a word to revive it.'; document.body.appendChild(hint); setTimeout(()=>hint.remove(),7000); },1200);
