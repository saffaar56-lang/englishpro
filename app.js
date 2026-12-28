// ============================================================
// EnglishPro — Readle Clone + Smart Topic Images + Audio Highlight
// ============================================================

const app = document.getElementById('app');
const nav = document.getElementById('bottomNav');
const modalRoot = document.getElementById('modalRoot');
const audioBarRoot = document.getElementById('audioBarRoot');

const LEVELS = ['A1','A2','B1','B2','C1','C2'];
const LEVEL_NAMES = {A1:'مبتدی',A2:'مقدماتی',B1:'متوسط',B2:'متوسط بالا',C1:'پیشرفته',C2:'عالی'};

// ============================================================
// SMART IMAGE SYSTEM — topic-based Unsplash images
// ============================================================
const TOPIC_IMAGES = {
  family: [
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900&q=80',
    'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=900&q=80'
  ],
  park: [
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=900&q=80'
  ],
  school: [
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&q=80',
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&q=80'
  ],
  food: [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80'
  ],
  weather: [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80',
    'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&q=80'
  ],
  clothes: [
    'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=900&q=80',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=900&q=80'
  ],
  shopping: [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80',
    'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=80'
  ],
  birthday: [
    'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900&q=80',
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80'
  ],
  restaurant: [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=80'
  ],
  travel: [
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&q=80',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=80'
  ],
  mountain: [
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80'
  ],
  tea: [
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900&q=80',
    'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=900&q=80'
  ],
  ocean: [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80',
    'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=900&q=80'
  ],
  books: [
    'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=80',
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=900&q=80'
  ],
  technology: [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80'
  ],
  science: [
    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=80',
    'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=900&q=80'
  ],
  earth: [
    'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=900&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80'
  ],
  health: [
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=900&q=80',
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80'
  ],
  sports: [
    'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=900&q=80',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&q=80'
  ],
  music: [
    'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&q=80',
    'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=900&q=80'
  ],
  space: [
    'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900&q=80',
    'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=900&q=80'
  ],
  city: [
    'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=900&q=80',
    'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=900&q=80'
  ],
  history: [
    'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=900&q=80',
    'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=80'
  ],
  art: [
    'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900&q=80',
    'https://images.unsplash.com/photo-1531913764164-f85c52e6e654?w=900&q=80'
  ],
  nature: [
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=900&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&q=80'
  ],
  animals: [
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900&q=80',
    'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=900&q=80'
  ],
  work: [
    'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=900&q=80',
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&q=80'
  ],
  money: [
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=80',
    'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=900&q=80'
  ],
  social: [
    'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=900&q=80',
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&q=80'
  ],
  environment: [
    'https://images.unsplash.com/photo-1497436072909-f5e4be1713c0?w=900&q=80',
    'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900&q=80'
  ],
  energy: [
    'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&q=80',
    'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&q=80'
  ],
  philosophy: [
    'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=80',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=900&q=80'
  ],
  psychology: [
    'https://images.unsplash.com/photo-1509909756405-be0199881695?w=900&q=80',
    'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80'
  ],
  business: [
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80',
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80'
  ]
};

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80',
  'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=900&q=80'
];

// Keywords to detect topic from title + text
const TOPIC_KEYWORDS = {
  family: ['family','father','mother','brother','sister','grandfather','grandmother','parents','children','dad','mom'],
  park: ['park','bench','picnic','playground','swings','walk'],
  school: ['school','classroom','teacher','student','lesson','homework','class','library'],
  food: ['food','pizza','soup','cook','restaurant','kitchen','breakfast','lunch','dinner','meal','sandwich','bread','cheese','fruit','salad','rice','chicken'],
  weather: ['weather','rain','rainy','sunny','cloudy','snow','storm','wind','sky','warm','cold'],
  clothes: ['clothes','shirt','jacket','jeans','shoes','hat','dress','sweater'],
  shopping: ['shopping','supermarket','buy','market','wallet','money','pay','shop','store','customer'],
  birthday: ['birthday','party','cake','gift','celebrate','candles'],
  restaurant: ['restaurant','waiter','menu','order','bill','dinner','lunch'],
  travel: ['travel','trip','journey','vacation','holiday','hotel','airport','beach','visit','tour'],
  mountain: ['mountain','hike','climb','peak','camp','tent','cave','storm'],
  tea: ['tea','teacup','caffeine','herbal','beverage'],
  ocean: ['ocean','sea','beach','wave','swim','island','marine','fish','coral'],
  books: ['book','read','library','story','novel','author','writing','literature'],
  technology: ['computer','internet','technology','digital','software','online','phone','app','website','email','robot','ai','artificial intelligence','machine'],
  science: ['science','scientist','research','experiment','physics','chemistry','biology','data','discovery'],
  earth: ['earth','planet','climate','global','environment','nature','ecosystem','atmosphere'],
  health: ['health','doctor','hospital','medicine','sick','disease','flu','fever','body','exercise'],
  sports: ['football','sport','match','game','goal','team','player','soccer','basketball','swim','run','exercise'],
  music: ['music','song','sing','instrument','piano','guitar','band','melody'],
  space: ['space','planet','star','galaxy','astronaut','moon','rocket','mars','universe'],
  city: ['city','urban','street','building','traffic','road','town','village','subway','metro'],
  history: ['history','ancient','century','empire','king','queen','war','revolution','civilization'],
  art: ['art','painting','artist','museum','gallery','draw','sculpture','portrait'],
  nature: ['nature','forest','tree','flower','garden','green','wildlife'],
  animals: ['pet','cat','dog','bird','animal','wildlife','horse','sheep','farm'],
  work: ['work','job','office','company','career','business','meeting','interview','interviewer','manager','employee'],
  money: ['money','bank','finance','economy','economic','income','salary','invest','tax','wealth','budget'],
  social: ['social','media','facebook','instagram','twitter','network','community'],
  environment: ['environment','climate','pollution','recycle','waste','plastic','ecosystem','greenhouse'],
  energy: ['energy','renewable','solar','wind','electric','power','fuel','fossil','oil','coal'],
  philosophy: ['philosophy','philosopher','stoic','stoicism','existential','ethics','moral','reason','logic','mind','consciousness'],
  psychology: ['psychology','psychologist','procrastination','happiness','emotion','behavior','stress','habit','mind','brain'],
  business: ['business','globalization','economics','market','trade','investment','industry']
};

function detectTopic(passage) {
  const text = (passage.title + ' ' + passage.text + ' ' + (passage.keyVocabulary || []).join(' ')).toLowerCase();
  let bestTopic = null;
  let bestScore = 0;

  for (const topic in TOPIC_KEYWORDS) {
    let score = 0;
    TOPIC_KEYWORDS[topic].forEach(kw => {
      const matches = (text.match(new RegExp('\\b' + kw, 'g')) || []).length;
      score += matches;
      if (passage.title.toLowerCase().includes(kw)) score += 3;
    });
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }
  return bestScore > 0 ? bestTopic : null;
}

function getCoverFor(passage) {
  const topic = detectTopic(passage);
  if (topic && TOPIC_IMAGES[topic]) {
    const arr = TOPIC_IMAGES[topic];
    return arr[hashString(passage.id) % arr.length];
  }
  return DEFAULT_IMAGES[hashString(passage.id) % DEFAULT_IMAGES.length];
}

function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// ============================================================
// Dictionary
// ============================================================
const WORD_DICT = {
  'hello':'سلام','hi':'سلام','name':'نام','family':'خانواده','father':'پدر','mother':'مادر',
  'brother':'برادر','sister':'خواهر','teacher':'معلم','doctor':'دکتر','small':'کوچک','big':'بزرگ',
  'house':'خانه','love':'عشق/دوست داشتن','wake':'بیدار شدن','morning':'صبح','face':'صورت',
  'brush':'مسواک زدن','teeth':'دندان‌ها','eat':'خوردن','breakfast':'صبحانه','bread':'نان','cheese':'پنیر',
  'school':'مدرسه','study':'مطالعه کردن','english':'انگلیسی','math':'ریاضی','home':'خانه',
  'afternoon':'بعدازظهر','homework':'تکلیف','evening':'عصر','watch':'تماشا کردن','read':'خواندن',
  'book':'کتاب','bed':'تخت','go':'رفتن','seven':'هفت','eight':'هشت','ten':'ده','friend':'دوست',
  'friends':'دوستان','tall':'قدبلند','thin':'لاغر','hair':'مو','kind':'مهربان',
  'funny':'بامزه','play':'بازی کردن','football':'فوتبال','friday':'جمعه','help':'کمک کردن',
  'park':'پارک','green':'سبز','trees':'درختان','flowers':'گل‌ها','children':'کودکان',
  'bench':'نیمکت','picnic':'پیک‌نیک','sandwiches':'ساندویچ','juice':'آب‌میوه','kitchen':'آشپزخانه',
  'room':'اتاق','bedroom':'اتاق خواب','clean':'تمیز','cook':'پختن','food':'غذا','window':'پنجره',
  'garden':'باغچه','grow':'کاشتن','favorite':'موردعلاقه','pizza':'پیتزا','tomato':'گوجه',
  'pepper':'فلفل','delicious':'خوشمزه','weather':'آب‌وهوا','sunny':'آفتابی','warm':'گرم',
  'sky':'آسمان','blue':'آبی','clear':'صاف','sun':'خورشید','umbrella':'چتر','shirt':'پیراهن',
  'clothes':'لباس‌ها','jeans':'شلوار جین','white':'سفید','winter':'زمستان','jacket':'کاپشن',
  'black':'مشکی','shoes':'کفش','red':'قرمز','hat':'کلاه','cold':'سرد','supermarket':'سوپرمارکت',
  'sunday':'یکشنبه','milk':'شیر','eggs':'تخم‌مرغ','fruit':'میوه','fresh':'تازه','hot':'داغ',
  'sweet':'شیرین','birthday':'تولد','year':'سال','party':'مهمانی','cake':'کیک',
  'chocolate':'شکلات','gift':'هدیه','bicycle':'دوچرخه','happy':'خوشحال','today':'امروز',
  'busy':'شلوغ','late':'دیر','time':'زمان','bus':'اتوبوس','wait':'منتظر ماندن','arrive':'رسیدن',
  'class':'کلاس','start':'شروع کردن','tomorrow':'فردا','early':'زود','lamp':'چراغ','desk':'میز',
  'wall':'دیوار','picture':'عکس','letter':'نامه','dear':'عزیز','fine':'خوب','new':'جدید',
  'city':'شهر','many':'بسیار','old':'قدیمی','soon':'به‌زودی','summer':'تابستان','visit':'دیدار کردن',
  'restaurant':'رستوران','waiter':'گارسون','menu':'منو','rice':'برنج','chicken':'مرغ','salad':'سالاد',
  'orange':'پرتقال','pay':'پرداخت کردن','bill':'صورت‌حساب','car':'ماشین','england':'انگلستان',
  'patient':'صبور','slowly':'آهسته','clearly':'واضح','games':'بازی‌ها','subject':'درس',
  'rain':'باران','rainy':'بارانی','grey':'خاکستری','stay':'ماندن','computer':'رایانه',
  'listen':'گوش دادن','music':'موسیقی','soup':'سوپ','quiet':'آرام','weekend':'آخر هفته',
  'sleep':'خوابیدن','grandmother':'مادربزرگ','cookies':'شیرینی‌ها','movie':'فیلم','bell':'زنگ',
  'basket':'سبد','ride':'سوار شدن','helmet':'کلاه‌ایمنی','thing':'چیز'
};

const PHRASE_DICT = {
  'i am from iran':'من اهل ایران هستم',
  'my name is ali':'اسم من علی است',
  'nice to meet you':'از آشنایی خوشحالم',
  'how are you':'حالت چطور است',
  'i am fine':'خوبم',
  'my father is a teacher':'پدر من معلم است',
  'my mother is a doctor':'مادر من دکتر است',
  'i have one brother and one sister':'من یک برادر و یک خواهر دارم',
  'we live in a big house':'ما در یک خانه بزرگ زندگی می‌کنیم',
  'i love my family very much':'من خانواده‌ام را خیلی دوست دارم',
  'i go to school at eight o\'clock':'من ساعت هشت به مدرسه می‌روم',
  'i play football with my friends there':'من آنجا با دوستانم فوتبال بازی می‌کنم',
  'my favorite food is pizza':'غذای موردعلاقه من پیتزا است'
};

function translateWord(w) {
  const clean = w.toLowerCase().replace(/[^a-z']/g, '');
  return WORD_DICT[clean] || '—';
}

function translateSentence(sent) {
  const lower = sent.toLowerCase().replace(/[.?!,]/g, '').trim();
  for (const k in PHRASE_DICT) {
    if (lower.includes(k)) return PHRASE_DICT[k];
  }
  return sent.split(/\s+/).map(w => {
    const c = w.toLowerCase().replace(/[^a-z']/g, '');
    return WORD_DICT[c] || '';
  }).filter(Boolean).join(' ') || '(ترجمه در دسترس نیست)';
}

// ============================================================
// State
// ============================================================
const state = {
  page: 'home',
  selectedLevel: 'ALL',
  activePassage: null,
  storyTab: 'story',
  showTranslation: false,
  quizIndex: 0,
  quizAnswers: [],
  quizSelected: null,
  xp: parseInt(localStorage.getItem('xp') || '0'),
  completed: JSON.parse(localStorage.getItem('completed') || '[]'),
  favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
  vocabPacks: JSON.parse(localStorage.getItem('vocabPacks') || '{"easy":[],"okay":[],"hard":[]}'),
  settings: JSON.parse(localStorage.getItem('settings') || '{"visualAid":true,"largeFont":false,"darkMode":true}'),
  data: {},
  loading: true,
  audioPlaying: false,
  audioSpeed: 1,
  audioLoop: false,
  readingSentenceIdx: -1,
  trainingView: 'packs',
  trainingPack: 'easy',
  flashIndex: 0,
  flashRevealed: false,
  libraryView: 'root',
  hideLearned: false
};

// ============================================================
// INIT
// ============================================================
async function init() {
  applySettings();
  await loadAllData();
  render();
}

async function loadAllData() {
  const results = await Promise.all(
    LEVELS.map(async lvl => {
      try {
        const res = await fetch(`data/${lvl.toLowerCase()}.json`);
        return [lvl, await res.json()];
      } catch { return [lvl, []]; }
    })
  );
  results.forEach(([lvl, data]) => { state.data[lvl] = data; });
  state.loading = false;
}

function applySettings() {
  document.documentElement.style.setProperty('--font-size-mult', state.settings.largeFont ? '1.22' : '1');
  document.body.style.background = state.settings.darkMode ? '#0B0E11' : '#F9FAFB';
  document.body.style.color = state.settings.darkMode ? '#FFFFFF' : '#111827';
}

function saveAll() {
  localStorage.setItem('xp', state.xp);
  localStorage.setItem('completed', JSON.stringify(state.completed));
  localStorage.setItem('favorites', JSON.stringify(state.favorites));
  localStorage.setItem('vocabPacks', JSON.stringify(state.vocabPacks));
  localStorage.setItem('settings', JSON.stringify(state.settings));
}

function getAllPassages() {
  const all = [];
  LEVELS.forEach(lvl => (state.data[lvl] || []).forEach(p => all.push({ ...p, level: lvl })));
  return all;
}

// ============================================================
// Bottom Nav
// ============================================================
const NAV_ITEMS = [
  { id:'home', icon:'🌐', label:'Stories' },
  { id:'training', icon:'🏋️', label:'Training' },
  { id:'library', icon:'📚', label:'My library' }
];

function renderBottomNav() {
  nav.innerHTML = NAV_ITEMS.map(n => `
    <button class="nav-item ${state.page === n.id || (state.page === 'reading' && n.id === 'home') ? 'active' : ''}" data-page="${n.id}">
      <span class="nav-icon">${n.icon}</span>
      <span>${n.label}</span>
    </button>
  `).join('');
  nav.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      stopSpeech();
      state.page = btn.dataset.page;
      state.storyTab = 'story';
      state.trainingView = 'packs';
      state.libraryView = 'root';
      if (state.page === 'home') state.selectedLevel = 'ALL';
      render();
    });
  });
}

// ============================================================
// Render dispatcher
// ============================================================
function render() {
  window.scrollTo(0, 0);
  applySettings();
  renderBottomNav();
  renderAudioBar();
  if (state.loading) {
    app.innerHTML = `<div class="empty-state">Loading...</div>`;
    return;
  }
  switch (state.page) {
    case 'home': renderHome(); break;
    case 'reading': renderReading(); break;
    case 'training': renderTraining(); break;
    case 'library': renderLibrary(); break;
  }
}

// ============================================================
// Audio bar
// ============================================================
function renderAudioBar() {
  if (state.page !== 'reading') {
    audioBarRoot.innerHTML = '';
    return;
  }
  audioBarRoot.innerHTML = `
    <div class="audio-bar-wrap">
      <div class="audio-bar">
        <button class="audio-play-btn" id="audioPlayBtn">${state.audioPlaying ? '⏸' : '▶'}</button>
        <span class="audio-label">story</span>
        <button class="audio-speed-btn" id="audioSpeedBtn">${state.audioSpeed}x</button>
        <button class="audio-loop-btn ${state.audioLoop ? 'active' : ''}" id="audioLoopBtn">🔁</button>
      </div>
    </div>
  `;
  document.getElementById('audioPlayBtn').addEventListener('click', toggleWholeStoryAudio);
  document.getElementById('audioSpeedBtn').addEventListener('click', () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    const i = speeds.indexOf(state.audioSpeed);
    state.audioSpeed = speeds[(i + 1) % speeds.length];
    renderAudioBar();
  });
  document.getElementById('audioLoopBtn').addEventListener('click', () => {
    state.audioLoop = !state.audioLoop;
    renderAudioBar();
  });
}

let speechSynth = window.speechSynthesis;
let currentUtterance = null;

function stopSpeech() {
  if (speechSynth) speechSynth.cancel();
  state.audioPlaying = false;
  state.readingSentenceIdx = -1;
  document.querySelectorAll('.sentence-block.reading-now').forEach(el => el.classList.remove('reading-now'));
  renderAudioBar();
}

function toggleWholeStoryAudio() {
  if (state.audioPlaying) { stopSpeech(); return; }
  const p = state.activePassage;
  if (!p) return;
  state.audioPlaying = true;
  renderAudioBar();

  if (state.settings.visualAid) {
    // Sentence-by-sentence reading with highlight
    const sentences = splitSentences(p.text);
    let i = 0;
    function readNext() {
      if (!state.audioPlaying) return;
      if (i >= sentences.length) {
        if (state.audioLoop) { i = 0; readNext(); }
        else { state.audioPlaying = false; state.readingSentenceIdx = -1; renderAudioBar(); }
        return;
      }
      state.readingSentenceIdx = i;
      highlightSentence(i);
      const u = new SpeechSynthesisUtterance(sentences[i]);
      u.lang = 'en-US';
      u.rate = state.audioSpeed;
      u.onend = () => { i++; readNext(); };
      currentUtterance = u;
      speechSynth.speak(u);
    }
    readNext();
  } else {
    const utter = new SpeechSynthesisUtterance(p.text);
    utter.lang = 'en-US';
    utter.rate = state.audioSpeed;
    utter.onend = () => {
      if (state.audioLoop) toggleWholeStoryAudio();
      else { state.audioPlaying = false; renderAudioBar(); }
    };
    currentUtterance = utter;
    speechSynth.speak(utter);
  }
}

function highlightSentence(idx) {
  document.querySelectorAll('.sentence-block').forEach(el => el.classList.remove('reading-now'));
  const block = document.querySelector(`.sentence-block[data-idx="${idx}"]`);
  if (block) {
    block.classList.add('reading-now');
    block.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// ============================================================
// HOME
// ============================================================
function renderHome() {
  const all = getAllPassages();
  let list = all;
  if (state.selectedLevel !== 'ALL') list = list.filter(p => p.level === state.selectedLevel);
  if (state.hideLearned) list = list.filter(p => !state.completed.includes(p.id));

  app.innerHTML = `
    <div class="top-header">
      <div>
        <h1>Discover English</h1>
        <p>New stories</p>
      </div>
      <button class="avatar-btn" id="topAvatar">👤</button>
    </div>

    <div class="level-grid">
      ${LEVELS.map(lvl => `
        <button class="level-btn ${lvl}" data-level="${lvl}">
          <span class
