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
          <span class="lvl-code">${lvl}</span>
          <span class="lvl-name">${LEVEL_NAMES[lvl]}</span>
        </button>
      `).join('')}
    </div>

    <div class="discover-bar">
      <div style="font-size:14px;color:#D1D5DB;font-weight:600;">
        Explore by level: ${state.selectedLevel === 'ALL' ? 'All' : state.selectedLevel}
      </div>
      <button class="hide-learned-btn" id="hideLearnedBtn">
        Hide learned ${state.hideLearned ? '✓' : '○'}
      </button>
    </div>

    <div class="filter-chips">
      ${['ALL', ...LEVELS].map(lvl => `
        <button class="chip ${state.selectedLevel === lvl ? 'active' : ''}" data-chip="${lvl}">
          ${lvl === 'ALL' ? 'All' : lvl}
        </button>
      `).join('')}
    </div>

    <div class="stories-list">
      ${list.length === 0
        ? `<div class="empty-state">درسی برای این فیلتر پیدا نشد.</div>`
        : list.map(p => renderStoryCard(p)).join('')}
    </div>
  `;

  document.querySelectorAll('.level-btn').forEach(btn => {
    btn.addEventListener('click', () => { state.selectedLevel = btn.dataset.level; renderHome(); });
  });
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => { state.selectedLevel = btn.dataset.chip; renderHome(); });
  });
  document.getElementById('hideLearnedBtn').addEventListener('click', () => {
    state.hideLearned = !state.hideLearned; renderHome();
  });
  document.getElementById('topAvatar').addEventListener('click', () => { state.page = 'library'; render(); });
}

function renderStoryCard(p) {
  const isFav = state.favorites.includes(p.id);
  const preview = p.text.slice(0, 120) + '...';
  const img = getCoverFor(p);
  return `
    <div class="story-card" data-open="${p.id}">
      <div class="story-cover" style="background-image:url('${img}')"></div>
      <div class="story-body">
        <h3>${p.title}</h3>
        <p>${preview}</p>
        <div class="story-footer">
          <div class="story-footer-left">
            <span class="level-badge ${p.level}">${p.level}</span>
            <span>${p.wordCount} words</span>
          </div>
          <button class="fav-btn ${isFav ? 'active' : ''}" data-fav="${p.id}">
            ${isFav ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    e.stopPropagation();
    const id = favBtn.dataset.fav;
    if (state.favorites.includes(id)) state.favorites = state.favorites.filter(x => x !== id);
    else state.favorites.push(id);
    saveAll();
    render();
    return;
  }
  const openCard = e.target.closest('[data-open]');
  if (openCard) openPassage(openCard.dataset.open);
});

// ============================================================
// Reading
// ============================================================
function openPassage(id) {
  const p = getAllPassages().find(x => x.id === id);
  if (!p) return;
  state.activePassage = p;
  state.storyTab = 'story';
  state.quizIndex = 0;
  state.quizAnswers = [];
  state.quizSelected = null;
  state.showTranslation = false;
  state.audioPlaying = false;
  state.readingSentenceIdx = -1;
  state.page = 'reading';
  render();
}

function renderReading() {
  const p = state.activePassage;
  if (!p) { state.page = 'home'; render(); return; }
  const isFav = state.favorites.includes(p.id);
  const isLearned = state.completed.includes(p.id);
  const img = getCoverFor(p);

  app.innerHTML = `
    <div class="reader-hero" style="background-image:url('${img}')">
      <div class="reader-top-bar">
        <div class="left">
          <button class="back-circle" id="backBtn">‹</button>
        </div>
        <div class="right">
          <button class="pill-btn ${isLearned ? 'learned' : ''}" id="markLearnedBtn">
            ✓ ${isLearned ? 'Learned' : 'Mark as learned'}
          </button>
          <button class="pill-icon-btn" id="settingsBtn">⚙️</button>
        </div>
      </div>
    </div>

    <div class="story-tabs">
      <button class="story-tab ${state.storyTab === 'story' ? 'active' : ''}" data-tab="story">Story</button>
      <button class="story-tab ${state.storyTab === 'quiz' ? 'active' : ''}" data-tab="quiz">Quiz</button>
      <button class="story-tab ${state.storyTab === 'keywords' ? 'active' : ''}" data-tab="keywords">Keywords</button>
    </div>

    <div id="tabContent"></div>
  `;

  document.getElementById('backBtn').addEventListener('click', () => {
    stopSpeech();
    state.page = 'home';
    render();
  });
  document.getElementById('markLearnedBtn').addEventListener('click', () => {
    if (state.completed.includes(p.id)) state.completed = state.completed.filter(x => x !== p.id);
    else { state.completed.push(p.id); state.xp += 20; }
    saveAll();
    renderReading();
  });
  document.getElementById('settingsBtn').addEventListener('click', openStorySettings);
  document.querySelectorAll('.story-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.storyTab = tab.dataset.tab;
      stopSpeech();
      renderReading();
    });
  });

  renderTabContent(isFav);
}

function renderTabContent(isFav) {
  const p = state.activePassage;
  const wrap = document.getElementById('tabContent');
  if (state.storyTab === 'story') {
    const sentences = splitSentences(p.text);
    wrap.innerHTML = `
      <div class="story-content-wrap">
        <div class="story-main-title">${p.title}</div>
        <div class="story-meta-row">
          <div class="story-meta-left">
            <span class="level-badge ${p.level}">${p.level}</span>
            <button class="meta-icon-btn" id="eyeBtn" title="Toggle translation">${state.showTranslation ? '👁️' : '🙈'}</button>
            <button class="meta-icon-btn ${isFav ? 'fav-active' : ''}" id="metaFavBtn">${isFav ? '♥' : '♡'}</button>
          </div>
          <div>${p.wordCount} words</div>
        </div>
        <div id="sentencesWrap"></div>
      </div>
    `;
    const sentencesWrap = document.getElementById('sentencesWrap');
    sentencesWrap.innerHTML = sentences.map((s, i) => renderSentenceBlock(s, i)).join('');
    attachSentenceEvents();
    document.getElementById('eyeBtn').addEventListener('click', () => {
      state.showTranslation = !state.showTranslation;
      document.querySelectorAll('.sentence-translation').forEach(el => el.classList.toggle('show', state.showTranslation));
      document.getElementById('eyeBtn').textContent = state.showTranslation ? '👁️' : '🙈';
    });
    document.getElementById('metaFavBtn').addEventListener('click', () => {
      if (state.favorites.includes(p.id)) state.favorites = state.favorites.filter(x => x !== p.id);
      else state.favorites.push(p.id);
      saveAll();
      renderReading();
    });
  } else if (state.storyTab === 'quiz') {
    renderQuizTab(wrap);
  } else {
    renderKeywordsTab(wrap);
  }
}

function splitSentences(text) {
  return text.match(/[^.!?]+[.!?]+/g)?.map(s => s.trim()).filter(Boolean) || [text];
}

function renderSentenceBlock(sentence, idx) {
  const words = sentence.split(/(\s+)/);
  const html = words.map(w => {
    if (/^\s+$/.test(w)) return w;
    const clean = w.replace(/[^a-zA-Z']/g, '');
    if (!clean) return `<span>${w}</span>`;
    const savedPack = findWordPack(clean.toLowerCase());
    const savedClass = savedPack ? `saved-${savedPack}` : '';
    return `<span class="word ${savedClass}" data-word="${clean}">${w}</span>`;
  }).join('');
  const tr = translateSentence(sentence);
  return `
    <div class="sentence-block" data-idx="${idx}">
      <div class="sentence-text">${html}</div>
      <div class="sentence-translation ${state.showTranslation ? 'show' : ''}">${tr}</div>
    </div>
  `;
}

function attachSentenceEvents() {
  // Word tap
  document.querySelectorAll('.sentence-text .word').forEach(w => {
    w.addEventListener('click', (e) => {
      e.stopPropagation();
      showWordPopup(w.dataset.word, w);
    });
  });
  // Sentence tap → play sentence & show translation
  document.querySelectorAll('.sentence-block').forEach(block => {
    block.addEventListener('click', () => {
      const idx = parseInt(block.dataset.idx);
      playSentenceOnly(idx);
    });
  });
}

function playSentenceOnly(idx) {
  stopSpeech();
  const p = state.activePassage;
  const sentences = splitSentences(p.text);
  const s = sentences[idx];
  if (!s) return;
  highlightSentence(idx);
  const u = new SpeechSynthesisUtterance(s);
  u.lang = 'en-US';
  u.rate = state.audioSpeed;
  currentUtterance = u;
  speechSynth.speak(u);
  // Auto-show translation for this sentence
  const block = document.querySelector(`.sentence-block[data-idx="${idx}"]`);
  if (block) {
    const tr = block.querySelector('.sentence-translation');
    if (tr) tr.classList.add('show');
  }
}

// ============================================================
// Word popup
// ============================================================
function showWordPopup(word, el) {
  document.querySelectorAll('.word.active').forEach(x => x.classList.remove('active'));
  el.classList.add('active');
  const meaning = translateWord(word);
  const currentPack = findWordPack(word.toLowerCase());

  modalRoot.innerHTML = `
    <div class="word-popup">
      <div class="wp-head">
        <div class="wp-word">${word}</div>
        <button class="wp-close-btn" id="wpCloseBtn">✕</button>
      </div>
      <div class="wp-meaning">${meaning}</div>
      <div class="wp-pack-row">
        <button class="wp-pack-btn easy ${currentPack === 'easy' ? 'selected-pack' : ''}" data-pack="easy">Easy</button>
        <button class="wp-pack-btn okay ${currentPack === 'okay' ? 'selected-pack' : ''}" data-pack="okay">Okay</button>
        <button class="wp-pack-btn hard ${currentPack === 'hard' ? 'selected-pack' : ''}" data-pack="hard">Hard</button>
      </div>
      ${currentPack ? `<div class="wp-added-note">در بسته «${packName(currentPack)}» ذخیره شده</div>` : ''}
    </div>
  `;
  document.getElementById('wpCloseBtn').addEventListener('click', closeWordPopup);
  document.querySelectorAll('.wp-pack-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addWordToPack(btn.dataset.pack, word, meaning);
      closeWordPopup();
    });
  });
}

function closeWordPopup() {
  modalRoot.innerHTML = '';
  document.querySelectorAll('.word.active').forEach(x => x.classList.remove('active'));
}

function packName(code) { return { easy:'Easy', okay:'Okay', hard:'Hard' }[code] || code; }

function findWordPack(word) {
  for (const pack in state.vocabPacks) {
    if (state.vocabPacks[pack].some(v => v.word.toLowerCase() === word.toLowerCase())) return pack;
  }
  return null;
}

function addWordToPack(pack, word, meaning) {
  for (const k in state.vocabPacks) {
    state.vocabPacks[k] = state.vocabPacks[k].filter(v => v.word.toLowerCase() !== word.toLowerCase());
  }
  state.vocabPacks[pack].push({ word, meaning, addedAt: Date.now() });
  saveAll();
  if (state.page === 'reading') renderReading();
}

// ============================================================
// Quiz
// ============================================================
function renderQuizTab(wrap) {
  const p = state.activePassage;
  const q = p.questions[state.quizIndex];
  if (!q) { finishQuiz(wrap); return; }
  const progress = (state.quizIndex / p.questions.length) * 100;
  wrap.innerHTML = `
    <div class="quiz-hero">
      <div class="quiz-hero-circle">✓</div>
    </div>
    <div class="quiz-wrap">
      <div class="quiz-progress"><div style="width:${progress}%"></div></div>
      <div class="question-card">
        <h3>${q.question}</h3>
        ${q.options.map((opt, i) => `<button class="option-btn" data-i="${i}">${opt}</button>`).join('')}
        <div id="explanationSlot"></div>
      </div>
      <button class="cta-btn" id="quizNextBtn" disabled>Check answer</button>
    </div>
  `;
  wrap.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.quizSelected !== null) return;
      state.quizSelected = parseInt(btn.dataset.i);
      wrap.querySelectorAll('.option-btn').forEach((el, i) => el.classList.toggle('selected', i === state.quizSelected));
      document.getElementById('quizNextBtn').disabled = false;
    });
  });
  document.getElementById('quizNextBtn').addEventListener('click', () => {
    if (state.quizSelected === null) return;
    const btn = document.getElementById('quizNextBtn');
    if (btn.textContent === 'Check answer') checkAnswer(wrap, q);
    else { state.quizIndex++; state.quizSelected = null; renderQuizTab(wrap); }
  });
}

function checkAnswer(wrap, q) {
  state.quizAnswers.push(state.quizSelected);
  wrap.querySelectorAll('.option-btn').forEach((el, i) => {
    el.disabled = true;
    el.style.cursor = 'default';
    if (i === q.correctIndex) el.classList.add('correct');
    else if (i === state.quizSelected) el.classList.add('wrong');
  });
  document.getElementById('explanationSlot').innerHTML = `<div class="explanation">💡 ${q.explanation}</div>`;
  const btn = document.getElementById('quizNextBtn');
  btn.textContent = state.quizIndex < state.activePassage.questions.length - 1 ? 'Next question' : 'See result';
  btn.disabled = false;
}

function finishQuiz(wrap) {
  const p = state.activePassage;
  const correct = state.quizAnswers.filter((a, i) => a === p.questions[i].correctIndex).length;
  const total = p.questions.length;
  const percent = Math.round((correct / total) * 100);
  const xpGained = correct * 10 + (percent >= 80 ? 20 : 0);
  state.xp += xpGained;
  if (!state.completed.includes(p.id)) state.completed.push(p.id);
  saveAll();
  wrap.innerHTML = `
    <div class="quiz-hero">
      <div class="quiz-hero-circle">${percent >= 80 ? '🏆' : percent >= 50 ? '👍' : '💪'}</div>
    </div>
    <div class="quiz-wrap">
      <div class="question-card" style="text-align:center;">
        <h3 style="text-align:center;margin-bottom:8px;">${percent >= 80 ? 'Excellent!' : percent >= 50 ? 'Good job!' : 'Keep trying!'}</h3>
        <p style="color:#9CA3AF;margin-bottom:12px;">You got ${correct} / ${total}</p>
        <div style="font-size:22px;font-weight:800;color:#10B981;">${percent}%</div>
        <div style="color:#9CA3AF;font-size:13px;margin-top:4px;">+${xpGained} XP</div>
      </div>
      <button class="cta-btn" id="retryQuizBtn">Retry quiz</button>
      <button class="cta-btn" style="background:#374151" id="backHomeFromQuiz">Back to stories</button>
    </div>
  `;
  document.getElementById('retryQuizBtn').addEventListener('click', () => {
    state.quizIndex = 0; state.quizAnswers = []; state.quizSelected = null;
    renderQuizTab(wrap);
  });
  document.getElementById('backHomeFromQuiz').addEventListener('click', () => {
    state.page = 'home'; render();
  });
}

// ============================================================
// Keywords
// ============================================================
function renderKeywordsTab(wrap) {
  const p = state.activePassage;
  let keyWords = p.keyVocabulary && p.keyVocabulary.length > 0 ? p.keyVocabulary : extractKeyWords(p.text);
  wrap.innerHTML = `
    <button class="keyword-sprint-btn" id="startSprintBtn">🚀 Start keyword sprint →</button>
    <div class="keywords-grid">
      ${keyWords.map(w => {
        const meaning = translateWord(w);
        const pack = findWordPack(w.toLowerCase());
        return `
          <div class="keyword-item" data-kw="${w}">
            <div class="kw-left">
              <div class="kw-word">${w}</div>
              <div class="kw-meaning">${meaning}${pack ? ` • در بسته ${packName(pack)}` : ''}</div>
            </div>
            <div class="kw-actions">
              <button class="kw-speak-btn" data-speak="${w}">▶</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
  document.getElementById('startSprintBtn').addEventListener('click', () => startKeywordSprint(keyWords));
  wrap.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopSpeech();
      const u = new SpeechSynthesisUtterance(btn.dataset.speak);
      u.lang = 'en-US'; u.rate = 0.85;
      speechSynth.speak(u);
    });
  });
  wrap.querySelectorAll('.keyword-item').forEach(item => {
    item.addEventListener('click', () => showWordPopup(item.dataset.kw, item));
  });
}

function extractKeyWords(text) {
  const stop = new Set(['the','a','an','and','or','but','in','on','at','to','for','of','with','from','is','am','are','was','were','be','been','being','have','has','had','do','does','did','i','you','he','she','it','we','they','this','that','these','those','my','your','his','her','its','our','their','not','no','yes','so','if','as','by','into','about','up','down','out','over','under','then','than','when','where','why','how','what','who','which','can','will','would','could','should','may','might','must','there','here','all','some','any','many','much','more','most','one','two','three','four','five','six','seven','eight','nine','ten']);
  const counts = {};
  text.toLowerCase().match(/[a-z']{4,}/g)?.forEach(w => { if (!stop.has(w)) counts[w] = (counts[w] || 0) + 1; });
  return Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0, 8).map(([w]) => w);
}

function startKeywordSprint(keyWords) {
  const wrap = document.getElementById('tabContent');
  let idx = 0;
  function renderWord() {
    if (idx >= keyWords.length) {
      wrap.innerHTML = `
        <div class="quiz-hero"><div class="quiz-hero-circle">🎉</div></div>
        <div class="quiz-wrap">
          <div class="question-card" style="text-align:center;">
            <h3 style="text-align:center;">Sprint complete!</h3>
            <p style="color:#9CA3AF;">مرور کلمات تمام شد</p>
          </div>
          <button class="cta-btn" id="backToKwBtn">Back to keywords</button>
        </div>
      `;
      document.getElementById('backToKwBtn').addEventListener('click', () => renderKeywordsTab(wrap));
      return;
    }
    const w = keyWords[idx];
    const meaning = translateWord(w);
    wrap.innerHTML = `
      <div class="quiz-hero"><div class="quiz-hero-circle">${idx + 1}/${keyWords.length}</div></div>
      <div class="quiz-wrap">
        <div class="question-card" style="text-align:center;">
          <div style="font-size:26px;font-weight:800;color:#10B981;direction:ltr;margin-bottom:10px;">${w}</div>
          <div style="font-size:16px;color:#E5E7EB;direction:rtl;">${meaning}</div>
        </div>
        <button class="cta-btn" id="sprintNextBtn">Next word →</button>
      </div>
    `;
    document.getElementById('sprintNextBtn').addEventListener('click', () => { idx++; renderWord(); });
  }
  renderWord();
}

// ============================================================
// Story settings
// ============================================================
function openStorySettings() {
  modalRoot.innerHTML = `
    <div class="settings-overlay" id="settingsOverlay">
      <div class="settings-sheet">
        <div class="settings-head">
          <h3>Story settings</h3>
          <button class="settings-close-circle" id="closeSettingsBtn">✕</button>
        </div>
        <div class="settings-card">
          <div class="setting-row">
            <div class="setting-left"><span class="sr-icon">📖</span><span>Visual aid for audio</span></div>
            <label class="switch"><input type="checkbox" id="setVisual" ${state.settings.visualAid ? 'checked' : ''}><span></span></label>
          </div>
          <div class="setting-row">
            <div class="setting-left"><span class="sr-icon">Aa</span><span>Enlarge font size</span></div>
            <label class="switch"><input type="checkbox" id="setFont" ${state.settings.largeFont ? 'checked' : ''}><span></span></label>
          </div>
          <div class="setting-row">
            <div class="setting-left"><span class="sr-icon">🌙</span><span>Dark mode</span></div>
            <label class="switch"><input type="checkbox" id="setDark" ${state.settings.darkMode ? 'checked' : ''}><span></span></label>
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById('closeSettingsBtn').addEventListener('click', () => { modalRoot.innerHTML = ''; });
  document.getElementById('settingsOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'settingsOverlay') modalRoot.innerHTML = '';
  });
  document.getElementById('setVisual').addEventListener('change', (e) => { state.settings.visualAid = e.target.checked; saveAll(); });
  document.getElementById('setFont').addEventListener('change', (e) => { state.settings.largeFont = e.target.checked; applySettings(); saveAll(); });
  document.getElementById('setDark').addEventListener('change', (e) => { state.settings.darkMode = e.target.checked; applySettings(); saveAll(); });
}

// ============================================================
// Training
// ============================================================
function renderTraining() {
  if (state.trainingView === 'flash') { renderFlashcard(); return; }
  const packs = state.vocabPacks;
  const allWordsCount = packs.easy.length + packs.okay.length + packs.hard.length;
  app.innerHTML = `
    <div class="screen-title"><span>Word training</span><span class="info-icon">i</span></div>
    <div class="training-cards">
      <div class="train-card easy" data-pack="easy"><span class="tc-name">Easy</span><span class="tc-count">${packs.easy.length} Words</span><span class="tc-arrow">›</span></div>
      <div class="train-card okay" data-pack="okay"><span class="tc-name">Okay</span><span class="tc-count">${packs.okay.length} Words</span><span class="tc-arrow">›</span></div>
      <div class="train-card hard" data-pack="hard"><span class="tc-name">Hard</span><span class="tc-count">${packs.hard.length} Words</span><span class="tc-arrow">›</span></div>
    </div>
    <div class="training-status-row">
      <div class="status-box"><span class="sb-left">📅 New</span><span class="sb-num">${allWordsCount}</span></div>
      <div class="status-box"><span class="sb-left">✓ Done</span><span class="sb-num">0</span></div>
    </div>
    <button class="due-btn ${allWordsCount === 0 ? 'empty' : ''}" id="startDueBtn">
      ${allWordsCount === 0 ? 'No cards due' : `Start training (${allWordsCount})`}
    </button>
  `;
  document.querySelectorAll('.train-card').forEach(card => {
    card.addEventListener('click', () => {
      state.trainingPack = card.dataset.pack;
      state.trainingView = 'flash';
      state.flashIndex = 0; state.flashRevealed = false;
      render();
    });
  });
  document.getElementById('startDueBtn').addEventListener('click', () => {
    const firstNonEmpty = ['easy','okay','hard'].find(p => state.vocabPacks[p].length > 0);
    if (!firstNonEmpty) return;
    state.trainingPack = firstNonEmpty;
    state.trainingView = 'flash';
    state.flashIndex = 0; state.flashRevealed = false;
    render();
  });
}

function renderFlashcard() {
  const list = state.vocabPacks[state.trainingPack] || [];
  const current = list[state.flashIndex];
  if (!current) {
    app.innerHTML = `
      <div class="screen-title"><span>${packName(state.trainingPack)} pack</span><button class="back-circle" id="backToPacks" style="background:#1F252B;">‹</button></div>
      <div class="empty-state">این بسته خالی است.</div>
    `;
    document.getElementById('backToPacks').addEventListener('click', () => { state.trainingView = 'packs'; render(); });
    return;
  }
  app.innerHTML = `
    <div class="screen-title"><span>${packName(state.trainingPack)} — ${state.flashIndex + 1}/${list.length}</span><button class="back-circle" id="backToPacks" style="background:#1F252B;">‹</button></div>
    <div class="flash-wrap">
      <div class="flash-card" id="flashCard">
        <div class="fc-word">${current.word}</div>
        ${state.flashRevealed ? `<div class="fc-meaning">${current.meaning}</div>` : `<div class="fc-hint">برای دیدن معنی روی کارت بزن</div>`}
      </div>
      <div class="flash-nav-row">
        <button class="flash-nav-btn" id="flashPrev">‹ قبلی</button>
        <button class="flash-nav-btn primary" id="flashNext">بعدی ›</button>
      </div>
      <div class="flash-nav-row">
        <button class="flash-nav-btn" id="flashRemove" style="color:#FCA5A5;">حذف از بسته</button>
      </div>
    </div>
  `;
  document.getElementById('backToPacks').addEventListener('click', () => { state.trainingView = 'packs'; render(); });
  document.getElementById('flashCard').addEventListener('click', () => { state.flashRevealed = !state.flashRevealed; renderFlashcard(); });
  document.getElementById('flashPrev').addEventListener('click', () => { if (state.flashIndex > 0) { state.flashIndex--; state.flashRevealed = false; renderFlashcard(); } });
  document.getElementById('flashNext').addEventListener('click', () => { if (state.flashIndex < list.length - 1) { state.flashIndex++; state.flashRevealed = false; renderFlashcard(); } });
  document.getElementById('flashRemove').addEventListener('click', () => {
    state.vocabPacks[state.trainingPack] = state.vocabPacks[state.trainingPack].filter(v => v.word !== current.word);
    saveAll();
    if (state.flashIndex >= state.vocabPacks[state.trainingPack].length) state.flashIndex = Math.max(0, state.vocabPacks[state.trainingPack].length - 1);
    state.flashRevealed = false;
    renderFlashcard();
  });
}

// ============================================================
// Library
// ============================================================
function renderLibrary() {
  if (state.libraryView === 'favorites') {
    const list = getAllPassages().filter(p => state.favorites.includes(p.id));
    app.innerHTML = `
      <div class="screen-title"><span>Favorites</span><button class="back-circle" id="backLib" style="background:#1F252B;">‹</button></div>
      <div class="stories-list">
        ${list.length === 0 ? `<div class="empty-state">هنوز داستانی را به علاقه‌مندی اضافه نکردی.</div>` : list.map(p => renderStoryCard(p)).join('')}
      </div>
    `;
    document.getElementById('backLib').addEventListener('click', () => { state.libraryView = 'root'; render(); });
    return;
  }
  if (state.libraryView === 'learned') {
    const list = getAllPassages().filter(p => state.completed.includes(p.id));
    app.innerHTML = `
      <div class="screen-title"><span>Learned stories</span><button class="back-circle" id="backLib" style="background:#1F252B;">‹</button></div>
      <div class="stories-list">
        ${list.length === 0 ? `<div class="empty-state">هنوز درسی را یادگرفته علامت نزدی.</div>` : list.map(p => renderStoryCard(p)).join('')}
      </div>
    `;
    document.getElementById('backLib').addEventListener('click', () => { state.libraryView = 'root'; render(); });
    return;
  }
  app.innerHTML = `
    <div class="screen-title"><span>My library</span></div>
    <div class="library-list">
      <div class="library-card" id="libFavCard">
        <div class="lc-left"><span class="lc-icon">♡</span><div><div class="lc-title">Favorites</div><div class="lc-sub">${state.favorites.length} item</div></div></div>
        <span class="lc-arrow">›</span>
      </div>
      <div class="library-card" id="libLearnedCard">
        <div class="lc-left"><span class="lc-icon">✅</span><div><div class="lc-title">Learned stories</div><div class="lc-sub">${state.completed.length} item</div></div></div>
        <span class="lc-arrow">›</span>
      </div>
    </div>
  `;
  document.getElementById('libFavCard').addEventListener('click', () => { state.libraryView = 'favorites'; render(); });
  document.getElementById('libLearnedCard').addEventListener('click', () => { state.libraryView = 'learned'; render(); });
}

init();
