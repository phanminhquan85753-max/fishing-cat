const fishTypes = [
  { id: 'goldfish', name: '金鱼', emoji: '🐠', rarity: '常见' }, { id: 'clownfish', name: '小丑鱼', emoji: '🐟', rarity: '常见' },
  { id: 'puffer', name: '河豚', emoji: '🐡', rarity: '少见' }, { id: 'tropical', name: '热带鱼', emoji: '🐠', rarity: '少见' },
  { id: 'blue', name: '蓝鳍鱼', emoji: '🐟', rarity: '稀有' }, { id: 'shrimp', name: '小龙虾', emoji: '🦐', rarity: '稀有' },
  { id: 'squid', name: '小鱿鱼', emoji: '🦑', rarity: '珍贵' }, { id: 'whale', name: '迷你鲸', emoji: '🐳', rarity: '传说' },
  { id: 'carp', name: '锦鲤', emoji: '🎏', rarity: '少见' }, { id: 'turtle', name: '小海龟', emoji: '🐢', rarity: '稀有' },
  { id: 'crab', name: '红螃蟹', emoji: '🦀', rarity: '少见' }, { id: 'jellyfish', name: '水母', emoji: '🪼', rarity: '珍贵' },
  { id: 'dolphin', name: '海豚', emoji: '🐬', rarity: '珍贵' }, { id: 'octopus', name: '章鱼', emoji: '🐙', rarity: '稀有' },
  { id: 'seahorse', name: '海马', emoji: '🌊', rarity: '稀有' }, { id: 'salmon', name: '鲑鱼', emoji: '🐟', rarity: '常见' },
  { id: 'lobster', name: '龙虾', emoji: '🦞', rarity: '珍贵' }, { id: 'shell', name: '珍珠贝', emoji: '🐚', rarity: '稀有' },
  { id: 'shark', name: '小鲨鱼', emoji: '🦈', rarity: '传说' }, { id: 'whale2', name: '蓝鲸宝宝', emoji: '🐋', rarity: '传说' }
];
const storageKey = 'desktop-fishing-cat-save-v1';
let save = loadSave();
let fishing = false;
let biteTimer, fishTimer, toastTimer, dragging = false, didDrag = false, dragOffset = { x: 0, y: 0 };
const $ = id => document.getElementById(id);
const cat = $('cat'), scene = $('scene'), fishButton = $('fish');
function loadSave() {
  try { const data = JSON.parse(localStorage.getItem(storageKey) || '{}'); return { total: Number(data.total) || 0, caught: Array.isArray(data.caught) ? data.caught : [], size: Math.min(150, Math.max(60, Number(data.size) || 100)), x: Number.isFinite(data.x) ? data.x : 106, y: Number.isFinite(data.y) ? data.y : 106 }; }
  catch { return { total: 0, caught: [], size: 100, x: 106, y: 106 }; }
}
function persist() { localStorage.setItem(storageKey, JSON.stringify(save)); }
function setStatus(text, state = '') { $('status').textContent = text; $('status').className = `status ${state}`.trim(); }
function updateCatSize() {
  const scale = save.size / 100;
  cat.style.width = `${260 * scale}px`; cat.style.height = `${250 * scale}px`;
  cat.style.left = `${save.x}px`; cat.style.top = `${save.y}px`;
  $('sizeRange').value = save.size; $('sizeValue').textContent = `${save.size}%`;
  clampCat();
}
function clampCat() {
  const maxX = Math.max(0, scene.clientWidth - cat.offsetWidth), maxY = Math.max(0, scene.clientHeight - cat.offsetHeight);
  save.x = Math.min(maxX, Math.max(0, save.x)); save.y = Math.min(maxY, Math.max(0, save.y));
  cat.style.left = `${save.x}px`; cat.style.top = `${save.y}px`;
}
function renderCatalog() {
  const caught = new Set(save.caught);
  $('fishGrid').innerHTML = fishTypes.map(f => { const found = caught.has(f.id); return `<article class="fish-card ${found ? '' : 'undiscovered'}"><span class="fish-art">${found ? f.emoji : '？'}</span><span><strong>${found ? f.name : '未发现'}</strong><small>${found ? f.rarity : '等待发现'}</small></span></article>`; }).join('');
  $('progressText').textContent = `已发现 ${caught.size} / ${fishTypes.length} 种`;
  $('progress').style.width = `${caught.size / fishTypes.length * 100}%`;
  $('foundCount').textContent = caught.size; $('catchCount').textContent = save.total;
}
function toast(text) { const el = $('toast'); el.textContent = text; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200); }
function showOverlay(id) { $(id).classList.add('open'); $(id).setAttribute('aria-hidden', 'false'); }
function hideOverlay(id) { $(id).classList.remove('open'); $(id).setAttribute('aria-hidden', 'true'); }
function startFishing() {
  if (fishing) return;
  fishing = true; fishButton.disabled = true; fishButton.textContent = '⏳ 等鱼上钩…'; cat.classList.add('fishing'); $('ripple').classList.add('active'); setStatus('鱼竿甩出去啦，安静等待…', 'waiting'); biteTimer = setTimeout(showBite, 4500 + Math.random() * 6500);
}
function showBite() { if (!fishing) return; cat.classList.remove('fishing'); cat.classList.add('biting'); $('bobber').classList.add('active'); $('bite').classList.add('show'); setStatus('有鱼上钩啦！快帮猫咪收竿！', 'biting'); fishTimer = setTimeout(() => finishFishing(false), 7000); }
function finishFishing(caught) {
  if (!fishing) return;
  clearTimeout(biteTimer); clearTimeout(fishTimer); fishing = false; cat.classList.remove('fishing', 'biting'); $('bobber').classList.remove('active'); $('bite').classList.remove('show'); $('ripple').classList.remove('active'); fishButton.disabled = false; fishButton.textContent = '🎣 再钓一次';
  if (!caught) { setStatus('哎呀，鱼溜走啦，再试一次吧。'); toast('鱼儿游走了，下次要眼疾手快哦！'); return; }
  const fish = fishTypes[Math.floor(Math.random() * fishTypes.length)], isNew = !save.caught.includes(fish.id);
  if (isNew) save.caught.push(fish.id); save.total++; persist(); renderCatalog(); setStatus(isNew ? `钓到新朋友：${fish.name}！` : `又钓到一条${fish.name}！`); toast(isNew ? `${fish.emoji} 新发现：${fish.name}，收入图鉴！` : `${fish.emoji} 钓到${fish.name}啦！`); cat.classList.add('petted'); setTimeout(() => cat.classList.remove('petted'), 500);
}
function petCat() { if (fishing) { toast('嘘…猫咪正在专心钓鱼呢！'); return; } cat.classList.add('petted'); $('heart').classList.add('show'); setStatus('呼噜呼噜～猫咪很喜欢你！'); setTimeout(() => { cat.classList.remove('petted'); $('heart').classList.remove('show'); }, 900); }
cat.addEventListener('pointerdown', event => { if (event.button !== 0) return; dragging = true; didDrag = false; dragOffset = { x: event.clientX - cat.offsetLeft, y: event.clientY - cat.offsetTop }; cat.setPointerCapture(event.pointerId); });
cat.addEventListener('pointermove', event => { if (!dragging) return; const x = event.clientX - dragOffset.x, y = event.clientY - dragOffset.y; if (Math.abs(x - save.x) + Math.abs(y - save.y) > 3) didDrag = true; save.x = x; save.y = y; clampCat(); });
cat.addEventListener('pointerup', () => { if (!dragging) return; dragging = false; if (didDrag) persist(); else petCat(); });
cat.addEventListener('pointercancel', () => { dragging = false; });
cat.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); petCat(); } });
fishButton.addEventListener('click', startFishing); $('catch').addEventListener('click', () => finishFishing(true));
$('collectionOpen').addEventListener('click', () => { renderCatalog(); showOverlay('catalog'); }); $('catalogBtn').addEventListener('click', () => { renderCatalog(); showOverlay('catalog'); }); $('catalogClose').addEventListener('click', () => hideOverlay('catalog'));
$('settingsOpen').addEventListener('click', () => showOverlay('settings')); $('settingsClose').addEventListener('click', () => hideOverlay('settings'));
$('sizeRange').addEventListener('input', event => { save.size = Number(event.target.value); updateCatSize(); persist(); }); $('resetSize').addEventListener('click', () => { save.size = 100; updateCatSize(); persist(); });
$('catalog').addEventListener('click', e => { if (e.target === $('catalog')) hideOverlay('catalog'); }); $('settings').addEventListener('click', e => { if (e.target === $('settings')) hideOverlay('settings'); });
$('close').addEventListener('click', () => window.desktopCat?.close()); $('minimize').addEventListener('click', () => window.desktopCat?.minimize()); document.addEventListener('keydown', e => { if (e.key === 'Escape') { hideOverlay('catalog'); hideOverlay('settings'); } });
updateCatSize(); renderCatalog();
