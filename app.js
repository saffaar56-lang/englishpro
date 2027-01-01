// ============================================================
// EnglishPro — Final Version
// - Rich SVG covers + real Unsplash photos
// - Persian word meaning (local dict + online fallback)
// - Persian sentence translation (translations.js + fallback)
// - Light / Dark mode
// - Audio, Quiz, Keywords, Training, Flashcards, Library
// ============================================================

const app = document.getElementById('app');
const nav = document.getElementById('bottomNav');
const modalRoot = document.getElementById('modalRoot');
const audioBarRoot = document.getElementById('audioBarRoot');

const LEVELS = ['A1','A2','B1','B2','C1','C2'];
const LEVEL_NAMES = {A1:'مبتدی',A2:'مقدماتی',B1:'متوسط',B2:'متوسط بالا',C1:'پیشرفته',C2:'عالی'};

// ============================================================
// AD SLOT — کادر تبلیغات صفحه اصلی
// راهنما: یکی از سه روش زیر را پر کنید:
//  ۱) تبلیغ خودتان: image = آدرس عکس بنر (پیشنهاد: عرضی، حدود ۹۷۰×۳۰۰ یا ۶۴۰×۲۰۰)، link = لینک مقصد بعد از کلیک
//  ۲) کد تبلیغ شبکه دیگر (مثلاً iframe یا اسکریپت): html = کد تبلیغ
//  ۳) اگر هر دو خالی باشند، کادر «محل تبلیغات» نمایش داده می‌شود.
// برای خاموش کردن کامل کادر: enabled را false کنید.
// اندازه کادر ثابت است (ارتفاع ۱۰۰px، تمام عرض صفحه) تا چیدمان صفحه به هم نریزد.
// ============================================================
const APP_LANG = { code:'en', nameFa:'انگلیسی', flag:'🇬🇧', title:'آموزش انگلیسی از پایه تا عالی' };
const PREMIUM_PRICE = '300,000';
const PREMIUM_BAZAAR_URL = 'https://cafebazaar.ir/app/com.azmoonyar.englishpro';
const MOTIVATIONAL = [
  "Keep going! Every new word today brings you closer to fluency. 💪",
  "Don't give up — small steps every day lead to big progress! 🌟",
  "You are doing great! Practice a little more and shine. ✨",
  "Every sentence you read makes your English stronger. 📚",
  "Believe in yourself — you can become fluent! 🚀",
  "Consistency beats perfection. Keep learning! 💙",
  "Today's effort is tomorrow's confidence. Keep going! 🏆",
];
function todayMotivation(){ const d=new Date(); return MOTIVATIONAL[(d.getDate()+d.getMonth()*31)%MOTIVATIONAL.length]; }
const AD_CONFIG = {
  enabled: true,
  image: '',
  link:  '',
  // همه جایگاه‌ها کد واقعی یکتانت دارند (ساخته‌شده در پنل ناشر):
  // home-top=125236، home-bottom=125244، lesson-top=125245،
  // lesson-bottom=125246، training=125247، flashcard=125248، library=125249
  html:   '<div id="pos-article-display-125236"></div>',
  slots: {
    'home-bottom': '<div id="pos-article-display-125244"></div>',
    'lesson-top': '<div id="pos-article-display-125245"></div>',
    'lesson-bottom': '<div id="pos-article-display-125246"></div>',
    'training': '<div id="pos-article-display-125247"></div>',
    'flashcard': '<div id="pos-article-display-125248"></div>',
    'library': '<div id="pos-article-display-125249"></div>'
  }
};

function renderAdSlot(slot) {
  if (!AD_CONFIG.enabled || state.premium) return '';
  const extra = slot && AD_CONFIG.slots ? (AD_CONFIG.slots[slot] || '') : '';
  if (slot && slot !== 'home-top') {
    if (extra) return `<div class="ad-slot" dir="ltr" aria-label="تبلیغات"><span class="ad-label">تبلیغات</span><div class="ad-slot-inner ad-html">${extra}</div></div>`;
    return `<div class="ad-slot" dir="ltr" aria-label="تبلیغات"><span class="ad-label">تبلیغات</span><div class="ad-slot-inner ad-motivation"><div class="ad-motivation-text">${todayMotivation()}</div></div></div>`;
  }
  let inner;
  if (AD_CONFIG.html) {
    inner = `<div class="ad-slot-inner ad-html">${AD_CONFIG.html}</div>`;
  } else if (AD_CONFIG.image) {
    const img = `<img class="ad-img" src="${AD_CONFIG.image}" alt="تبلیغات" loading="lazy">`;
    inner = AD_CONFIG.link
      ? `<a class="ad-slot-inner" href="${AD_CONFIG.link}" target="_blank" rel="noopener">${img}</a>`
      : `<div class="ad-slot-inner">${img}</div>`;
  } else {
    inner = `<div class="ad-slot-inner ad-motivation"><div class="ad-motivation-text">${todayMotivation()}</div></div>`;
  }
  return `<div class="ad-slot" dir="rtl" aria-label="تبلیغات"><span class="ad-label">تبلیغات</span>${inner}</div>`;
}

// ============================================================
// سایر برنامه‌های توسعه‌دهنده (بازار/مایکت)
// هر اپ جدیدی که منتشر شد، فقط یک خط به این لیست اضافه کنید؛
// لینک بازار از روی packageId خودکار ساخته می‌شود.
// myket (اختیاری): لینک مایکت؛ اگر خالی باشد دکمه مایکت نمایش داده نمی‌شود.
// ============================================================
const DEVELOPER_APPS = [
  { name: 'آزمون‌یار دکتری', desc: 'زبان تخصصی دکتری؛ لغت، گرامر و درک مطلب', icon: '🎓', packageId: 'com.azmoonyar.phdzaban', myket: '' },
];

function bazaarUrl(pkg) { return 'https://cafebazaar.ir/app/' + pkg; }

function renderDeveloperApps() {
  const items = DEVELOPER_APPS.map(a => `
    <div class="dev-app-row">
      <div class="dev-app-icon">${a.icon || '📱'}</div>
      <div class="dev-app-info">
        <div class="dev-app-name">${a.name}</div>
        ${a.desc ? `<div class="dev-app-desc">${a.desc}</div>` : ''}
      </div>
      <div class="dev-app-links">
        <a class="dev-app-link" href="${bazaarUrl(a.packageId)}" target="_blank" rel="noopener">بازار</a>
        ${a.myket ? `<a class="dev-app-link" href="${a.myket}" target="_blank" rel="noopener">مایکت</a>` : ''}
      </div>
    </div>`).join('');
  return `
    <h4 class="dev-apps-title" dir="rtl">سایر برنامه‌های توسعه‌دهنده</h4>
    <div class="settings-card dev-apps-card" dir="rtl">${items || '<div class="dev-app-empty">به‌زودی…</div>'}</div>`;
}

// ============================================================
// Topic style for SVG + Photo covers
// ============================================================
const TOPICS = {
  family:     { c1:'#10B981', c2:'#065F46', icon:'👨‍👩‍👧', scene:'forest',   photo:'1511895426328-dc8714191300' },
  routine:    { c1:'#3B82F6', c2:'#1E3A8A', icon:'⏰',   scene:'clouds',   photo:'1506784983877-45594efa4cbe' },
  school:     { c1:'#F59E0B', c2:'#92400E', icon:'🏫',   scene:'clouds',   photo:'1580582932707-520aed937b7b' },
  pet:        { c1:'#EC4899', c2:'#831843', icon:'🐱',   scene:'forest',   photo:'1514888286974-6c03e2ca1dba' },
  friend:     { c1:'#06B6D4', c2:'#0E7490', icon:'👬',   scene:'clouds',   photo:'1529156069898-49953e39b3ac' },
  park:       { c1:'#22C55E', c2:'#166534', icon:'🌳',   scene:'forest',   photo:'1441974231531-c6227db76b6e' },
  home:       { c1:'#EA580C', c2:'#7C2D12', icon:'🏠',   scene:'clouds',   photo:'1568605114967-8130f3a36994' },
  food:       { c1:'#EF4444', c2:'#991B1B', icon:'🍕',   scene:'clouds',   photo:'1565299624946-b28f40a0ae38' },
  weather:    { c1:'#38BDF8', c2:'#0369A1', icon:'🌤️', scene:'clouds',   photo:'1500530855697-b586d89ba3ee' },
  clothes:    { c1:'#8B5CF6', c2:'#4C1D95', icon:'👕',   scene:'clouds',   photo:'1489987707025-afc232f7ea0f' },
  shopping:   { c1:'#10B981', c2:'#065F46', icon:'🛒',   scene:'city',     photo:'1542838132-92c53300491e' },
  birthday:   { c1:'#F472B6', c2:'#9D174D', icon:'🎂',   scene:'stars',    photo:'1464349095431-e9a21285b5f3' },
  bus:        { c1:'#FBBF24', c2:'#B45309', icon:'🚌',   scene:'city',     photo:'1495364141860-b0d03eccd065' },
  room:       { c1:'#6B7280', c2:'#1F2937', icon:'🛏️', scene:'clouds',   photo:'1616594039964-ae9021a400a0' },
  letter:     { c1:'#14B8A6', c2:'#0F766E', icon:'✉️', scene:'clouds',   photo:'1516387938699-a93567ec168e' },
  restaurant: { c1:'#DC2626', c2:'#7F1D1D', icon:'🍴',   scene:'clouds',   photo:'1517248135467-4c7edcad34c4' },
  teacher:    { c1:'#60A5FA', c2:'#1E40AF', icon:'👨‍🏫', scene:'clouds', photo:'1503676260728-1c00da094a0b' },
  rain:       { c1:'#64748B', c2:'#334155', icon:'🌧️', scene:'clouds',   photo:'1519692933481-e162a57d6721' },
  weekend:    { c1:'#4ADE80', c2:'#15803D', icon:'🎉',   scene:'forest',   photo:'1513151233558-d860c5398176' },
  bicycle:    { c1:'#0284C7', c2:'#0C4A6E', icon:'🚲',   scene:'clouds',   photo:'1485965120184-e220f721d03e' },
  mountain:   { c1:'#38BDF8', c2:'#1E3A8A', icon:'⛰️', scene:'mountains', photo:'1519681393784-d120267933ba' },
  wallet:     { c1:'#B45309', c2:'#78350F', icon:'👛',   scene:'clouds',   photo:'1627123424574-724758594e93' },
  health:     { c1:'#4ADE80', c2:'#166534', icon:'🥗',   scene:'clouds',   photo:'1490645935967-10de6ba17061' },
  class:      { c1:'#FB923C', c2:'#9A3412', icon:'🎒',   scene:'clouds',   photo:'1577896851231-70ef18881754' },
  beach:      { c1:'#22D3EE', c2:'#0369A1', icon:'🏖️', scene:'sea',      photo:'1507525428034-b723cf961d3e' },
  music:      { c1:'#A78BFA', c2:'#4C1D95', icon:'🎵',   scene:'stars',    photo:'1511379938547-c1f69419868d' },
  job:        { c1:'#A8A29E', c2:'#57534E', icon:'💼',   scene:'city',     photo:'1521587760476-6c12a4b040da' },
  book:       { c1:'#3B82F6', c2:'#1E3A8A', icon:'📖',   scene:'books',    photo:'1507842217343-583bb7270b66' },
  gift:       { c1:'#F472B6', c2:'#831843', icon:'🧶',   scene:'clouds',   photo:'1556905055-8f358a7a47b2' },
  language:   { c1:'#2DD4BF', c2:'#0F766E', icon:'🗣️', scene:'clouds',   photo:'1546410531-bb4caa6b424d' },
  recycle:    { c1:'#4ADE80', c2:'#166534', icon:'♻️', scene:'forest',   photo:'1532996122724-e3c354a0b15b' },
  football:   { c1:'#4ADE80', c2:'#15803D', icon:'⚽',   scene:'clouds',   photo:'1579952363873-27f3bade9f55' },
  internet:   { c1:'#475569', c2:'#1E293B', icon:'🌐',   scene:'city',     photo:'1518770660439-4636190af475' },
  doctor:     { c1:'#38BDF8', c2:'#0369A1', icon:'🩺',   scene:'clouds',   photo:'1576091160399-112ba8d25d1d' },
  hometown:   { c1:'#4ADE80', c2:'#166534', icon:'🏡',   scene:'forest',   photo:'1501785888041-af3ef285b470' },
  cooking:    { c1:'#EA580C', c2:'#7C2D12', icon:'🍲',   scene:'clouds',   photo:'1556910103-1c02745aae4d' },
  library:    { c1:'#60A5FA', c2:'#1E3A8A', icon:'🏫',   scene:'books',    photo:'1521587760476-6c12a4b040da' },
  complaint:  { c1:'#EF4444', c2:'#991B1B', icon:'📝',   scene:'clouds',   photo:'1516387938699-a93567ec168e' },
  museum:     { c1:'#D97706', c2:'#78350F', icon:'🏛️', scene:'clouds',   photo:'1554907984-15263bfd63bd' },
  kindness:   { c1:'#F472B6', c2:'#831843', icon:'💗',   scene:'clouds',   photo:'1521791136064-7986c2920216' },
  volunteer:  { c1:'#10B981', c2:'#065F46', icon:'🤝',   scene:'forest',   photo:'1559027615-cd4628902d4a' },
  mystery:    { c1:'#64748B', c2:'#1E293B', icon:'👀',   scene:'stars',    photo:'1472214103451-9374bd1c798e' },
  tea:        { c1:'#4ADE80', c2:'#166534', icon:'🍵',   scene:'clouds',   photo:'1544787219-7f47ccb76574' },
  social:     { c1:'#A78BFA', c2:'#4C1D95', icon:'📱',   scene:'stars',    photo:'1611262588024-d12430b98920' },
  clock:      { c1:'#B45309', c2:'#78350F', icon:'🕰️', scene:'clouds',   photo:'1495364141860-b0d03eccd065' },
  money:      { c1:'#22C55E', c2:'#166534', icon:'💰',   scene:'clouds',   photo:'1554224155-6726b3ff858f' },
  ocean:      { c1:'#0284C7', c2:'#0C4A6E', icon:'🌊',   scene:'sea',      photo:'1518709268805-4e9042af9f23' },
  sleep:      { c1:'#475569', c2:'#1E293B', icon:'😴',   scene:'stars',    photo:'1541781774459-bb2af2f05b55' },
  traffic:    { c1:'#3B82F6', c2:'#1E3A8A', icon:'📝',   scene:'city',     photo:'1516387938699-a93567ec168e' },
  telephone:  { c1:'#D97706', c2:'#78350F', icon:'☎️', scene:'clouds',   photo:'1520923642038-b4259acecbd7' },
  adventure:  { c1:'#38BDF8', c2:'#1E3A8A', icon:'⛰️', scene:'mountains', photo:'1506905925346-21bda4d32df4' },
  dream:      { c1:'#8B5CF6', c2:'#4C1D95', icon:'💭',   scene:'stars',    photo:'1534447677768-be436bb09401' },
  future:     { c1:'#14B8A6', c2:'#0F766E', icon:'🚗',   scene:'city',     photo:'1593941707882-a5bba14938c7' },
  interview:  { c1:'#64748B', c2:'#1E293B', icon:'💼',   scene:'clouds',   photo:'1521737604893-d14cc237f11d' },
  speaking:   { c1:'#EA580C', c2:'#7C2D12', icon:'🎤',   scene:'clouds',   photo:'1475721027785-f74eccf877e2' },
  earth:      { c1:'#10B981', c2:'#065F46', icon:'🌍',   scene:'clouds',   photo:'1614730321146-b6fa6a46bcb4' },
  refugee:    { c1:'#D97706', c2:'#78350F', icon:'🏃',   scene:'clouds',   photo:'1469571486292-0ba58a3f068b' },
  failure:    { c1:'#3B82F6', c2:'#1E3A8A', icon:'💡',   scene:'stars',    photo:'1509228468518-180dd4864904' },
  friendship: { c1:'#EC4899', c2:'#831843', icon:'👫',   scene:'clouds',   photo:'1529156069898-49953e39b3ac' },
  digital:    { c1:'#475569', c2:'#1E293B', icon:'💻',   scene:'city',     photo:'1518770660439-4636190af475' },
  psychology: { c1:'#8B5CF6', c2:'#4C1D95', icon:'🧠',   scene:'stars',    photo:'1509909756405-be0199881695' },
  energy:     { c1:'#4ADE80', c2:'#166534', icon:'⚡',   scene:'clouds',   photo:'1509391366360-2e959784a276' },
  ai:         { c1:'#3B82F6', c2:'#1E3A8A', icon:'🤖',   scene:'city',     photo:'1620712943543-bcc4688e7485' },
  culture:    { c1:'#EA580C', c2:'#7C2D12', icon:'🌐',   scene:'clouds',   photo:'1526304640581-d334cdbbf45e' },
  genetics:   { c1:'#2DD4BF', c2:'#0F766E', icon:'🧬',   scene:'stars',    photo:'1532187863486-abf9dbad1b69' },
  global:     { c1:'#38BDF8', c2:'#0369A1', icon:'🌏',   scene:'clouds',   photo:'1526778548025-fa2f459cd5c1' },
  negotiation:{ c1:'#D97706', c2:'#78350F', icon:'🤝',   scene:'clouds',   photo:'1521791136064-7986c2920216' },
  workfuture: { c1:'#64748B', c2:'#1E293B', icon:'💼',   scene:'city',     photo:'1497032628192-86f99bcd76bc' },
  happiness:  { c1:'#F472B6', c2:'#9D174D', icon:'😊',   scene:'clouds',   photo:'1499209974431-9dddcece7f88' },
  media:      { c1:'#60A5FA', c2:'#1E3A8A', icon:'📰',   scene:'clouds',   photo:'1504711434969-e33886168f5c' },
  history:    { c1:'#D97706', c2:'#78350F', icon:'🕸️', scene:'stars',    photo:'1451187580459-43490279c0fa' },
  urban:      { c1:'#475569', c2:'#1E293B', icon:'🏙️', scene:'city',     photo:'1480714378408-67cf0d13bc1b' },
  habits:     { c1:'#22C55E', c2:'#166534', icon:'🔁',   scene:'clouds',   photo:'1506784365847-bbad939e9335' },
  plastic:    { c1:'#38BDF8', c2:'#0369A1', icon:'🧴',   scene:'sea',      photo:'1621451537084-482c73073a0f' },
  critical:   { c1:'#A78BFA', c2:'#4C1D95', icon:'🤔',   scene:'clouds',   photo:'1456406644174-8ddd4cd52a06' },
  education:  { c1:'#3B82F6', c2:'#1E3A8A', icon:'🎓',   scene:'clouds',   photo:'1503676260728-1c00da094a0b' },
  medicine:   { c1:'#2DD4BF', c2:'#0F766E', icon:'🩺',   scene:'clouds',   photo:'1576091160399-112ba8d25d1d' },
  advertising:{ c1:'#F472B6', c2:'#9D174D', icon:'📢',   scene:'clouds',   photo:'1563986768609-322da13575f3' },
  eq:         { c1:'#A78BFA', c2:'#4C1D95', icon:'💗',   scene:'stars',    photo:'1559757175-5700dde675bc' },
  stoicism:   { c1:'#D97706', c2:'#78350F', icon:'🏛️', scene:'books',    photo:'1507842217343-583bb7270b66' },
  inequality: { c1:'#3B82F6', c2:'#1E3A8A', icon:'📊',   scene:'clouds',   photo:'1554224155-6726b3ff858f' },
  memory:     { c1:'#8B5CF6', c2:'#4C1D95', icon:'🧠',   scene:'stars',    photo:'1559757175-5700dde675bc' },
  aiethics:   { c1:'#475569', c2:'#1E293B', icon:'🤖',   scene:'city',     photo:'1620712943543-bcc4688e7485' },
  existential:{ c1:'#EA580C', c2:'#7C2D12', icon:'📖',   scene:'books',    photo:'1495446815901-a7297e633e8d' },
  climatepolit:{ c1:'#4ADE80', c2:'#166534', icon:'🌍', scene:'clouds',   photo:'1614730321146-b6fa6a46bcb4' },
  socmedia:   { c1:'#A78BFA', c2:'#4C1D95', icon:'📱',   scene:'stars',    photo:'1611262588024-d12430b98920' },
  democracy:  { c1:'#D97706', c2:'#78350F', icon:'🏛️', scene:'clouds',   photo:'1552832230-c0197dd311b5' },
  decision:   { c1:'#60A5FA', c2:'#1E3A8A', icon:'🤔',   scene:'clouds',   photo:'1509909756405-be0199881695' },
  biotech:    { c1:'#2DD4BF', c2:'#0F766E', icon:'🧬',   scene:'stars',    photo:'1532187863486-abf9dbad1b69' },
  rhetoric:   { c1:'#EA580C', c2:'#7C2D12', icon:'🎤',   scene:'clouds',   photo:'1475721027785-f74eccf877e2' },
  healthcare: { c1:'#38BDF8', c2:'#0369A1', icon:'🏥',   scene:'clouds',   photo:'1576091160399-112ba8d25d1d' },
  anthropology:{ c1:'#EF4444', c2:'#991B1B', icon:'🍽️', scene:'clouds',   photo:'1504674900247-0877df9cc836' },
  climatemodel:{ c1:'#38BDF8', c2:'#0369A1', icon:'🌡️', scene:'clouds',   photo:'1569511166187-97eb6e387e19' },
  philosophy: { c1:'#8B5CF6', c2:'#4C1D95', icon:'💭',   scene:'stars',    photo:'1559757175-5700dde675bc' },
  silkroad:   { c1:'#D97706', c2:'#78350F', icon:'🐪',   scene:'clouds',   photo:'1533105079780-92b9be482077' },
  prejudice:  { c1:'#EC4899', c2:'#831843', icon:'🧑‍🤝‍🧑', scene:'clouds', photo:'1529156069898-49953e39b3ac' },
  urbanplan:  { c1:'#64748B', c2:'#1E293B', icon:'🏙️', scene:'city',     photo:'1480714378408-67cf0d13bc1b' },
  journalism: { c1:'#60A5FA', c2:'#1E3A8A', icon:'📰',   scene:'clouds',   photo:'1504711434969-e33886168f5c' },
  neuroscience:{ c1:'#8B5CF6', c2:'#4C1D95', icon:'🧠', scene:'stars',    photo:'1559757175-5700dde675bc' },
  consciousness:{ c1:'#8B5CF6', c2:'#4C1D95', icon:'🧠', scene:'stars',   photo:'1559757175-5700dde675bc' },
  choice:     { c1:'#3B82F6', c2:'#1E3A8A', icon:'⚖️', scene:'clouds',   photo:'1516321318423-f06f85e504b3' },
  epistemology:{ c1:'#2DD4BF', c2:'#0F766E', icon:'🔬', scene:'stars',    photo:'1532094349884-543bc11b234d' },
  innovation: { c1:'#D97706', c2:'#78350F', icon:'💡',   scene:'clouds',   photo:'1454165804606-c3d57bc86b40' },
  modernart:  { c1:'#EC4899', c2:'#831843', icon:'🎨',   scene:'clouds',   photo:'1541961017774-22349e4a1262' },
  euthanasia: { c1:'#38BDF8', c2:'#0369A1', icon:'⚕️', scene:'clouds',   photo:'1576091160399-112ba8d25d1d' },
  languageDeath:{ c1:'#EA580C', c2:'#7C2D12', icon:'🗣️', scene:'clouds', photo:'1507842217343-583bb7270b66' },
  geopolitics:{ c1:'#475569', c2:'#1E293B', icon:'🛢️', scene:'clouds',   photo:'1611273426858-450d8e3c9fce' },
  freedom:    { c1:'#8B5CF6', c2:'#4C1D95', icon:'🕊️', scene:'stars',    photo:'1495446815901-a7297e633e8d' },
  ritual:     { c1:'#D97706', c2:'#78350F', icon:'🎭',   scene:'clouds',   photo:'1514525253161-7a46d19cd819' },
  complex:    { c1:'#2DD4BF', c2:'#0F766E', icon:'🕸️', scene:'stars',    photo:'1509228468518-180dd4864904' },
  economicthought:{ c1:'#3B82F6', c2:'#1E3A8A', icon:'📈', scene:'clouds', photo:'1554224155-6726b3ff858f' },
  creativity: { c1:'#EC4899', c2:'#831843', icon:'🎨',   scene:'stars',    photo:'1509909756405-be0199881695' },
  war:        { c1:'#EF4444', c2:'#991B1B', icon:'⚔️', scene:'clouds',   photo:'1521791136064-7986c2920216' },
  religion:   { c1:'#D97706', c2:'#78350F', icon:'🕌',   scene:'clouds',   photo:'1548625361-58a9b86aa83b' },
  evolution:  { c1:'#2DD4BF', c2:'#0F766E', icon:'🧬',   scene:'stars',    photo:'1532187863486-abf9dbad1b69' },
  languagephil:{ c1:'#A78BFA', c2:'#4C1D95', icon:'💬', scene:'clouds',   photo:'1495446815901-a7297e633e8d' },
  climatelaw: { c1:'#4ADE80', c2:'#166534', icon:'🌍',   scene:'clouds',   photo:'1614730321146-b6fa6a46bcb4' },
  emotionneuro:{ c1:'#A78BFA', c2:'#4C1D95', icon:'💗', scene:'stars',    photo:'1559757175-5700dde675bc' },
  translation:{ c1:'#60A5FA', c2:'#1E3A8A', icon:'📚',   scene:'books',    photo:'1455390582262-044cdead277a' },
  nature:     { c1:'#22C55E', c2:'#166534', icon:'🌿',   scene:'forest',   photo:'1447752875215-b2761acb3c5d' }
};

const LESSON_COVERS = {
  comp_a1_01:'family', comp_a1_02:'routine', comp_a1_03:'school', comp_a1_04:'pet', comp_a1_05:'friend',
  comp_a1_06:'park', comp_a1_07:'home', comp_a1_08:'food', comp_a1_09:'weather', comp_a1_10:'clothes',
  comp_a1_11:'shopping', comp_a1_12:'birthday', comp_a1_13:'bus', comp_a1_14:'room', comp_a1_15:'letter',
  comp_a1_16:'restaurant', comp_a1_17:'teacher', comp_a1_18:'rain', comp_a1_19:'weekend', comp_a1_20:'bicycle',
  comp_a2_01:'mountain', comp_a2_02:'wallet', comp_a2_03:'health', comp_a2_04:'class', comp_a2_05:'beach',
  comp_a2_06:'music', comp_a2_07:'job', comp_a2_08:'book', comp_a2_09:'gift', comp_a2_10:'language',
  comp_a2_11:'recycle', comp_a2_12:'football', comp_a2_13:'internet', comp_a2_14:'doctor', comp_a2_15:'hometown',
  comp_a2_16:'cooking', comp_a2_17:'library', comp_a2_18:'complaint', comp_a2_19:'museum', comp_a2_20:'kindness',
  comp_b1_01:'volunteer', comp_b1_02:'mystery', comp_b1_03:'tea', comp_b1_04:'social', comp_b1_05:'clock',
  comp_b1_06:'money', comp_b1_07:'ocean', comp_b1_08:'sleep', comp_b1_09:'traffic', comp_b1_10:'telephone',
  comp_b1_11:'adventure', comp_b1_12:'dream', comp_b1_13:'future', comp_b1_14:'interview', comp_b1_15:'speaking',
  comp_b1_16:'earth', comp_b1_17:'refugee', comp_b1_18:'failure', comp_b1_19:'ocean', comp_b1_20:'friendship',
  comp_b2_01:'digital', comp_b2_02:'psychology', comp_b2_03:'energy', comp_b2_04:'ai', comp_b2_05:'culture',
  comp_b2_06:'genetics', comp_b2_07:'global', comp_b2_08:'negotiation', comp_b2_09:'workfuture', comp_b2_10:'happiness',
  comp_b2_11:'media', comp_b2_12:'history', comp_b2_13:'urban', comp_b2_14:'habits', comp_b2_15:'plastic',
  comp_b2_16:'critical', comp_b2_17:'education', comp_b2_18:'medicine', comp_b2_19:'advertising', comp_b2_20:'eq',
  comp_c1_01:'stoicism', comp_c1_02:'inequality', comp_c1_03:'memory', comp_c1_04:'aiethics', comp_c1_05:'existential',
  comp_c1_06:'climatepolit', comp_c1_07:'socmedia', comp_c1_08:'democracy', comp_c1_09:'decision', comp_c1_10:'biotech',
  comp_c1_11:'rhetoric', comp_c1_12:'healthcare', comp_c1_13:'anthropology', comp_c1_14:'climatemodel', comp_c1_15:'philosophy',
  comp_c1_16:'silkroad', comp_c1_17:'prejudice', comp_c1_18:'urbanplan', comp_c1_19:'journalism', comp_c1_20:'neuroscience',
  comp_c2_01:'consciousness', comp_c2_02:'choice', comp_c2_03:'epistemology', comp_c2_04:'innovation', comp_c2_05:'modernart',
  comp_c2_06:'euthanasia', comp_c2_07:'languageDeath', comp_c2_08:'geopolitics', comp_c2_09:'freedom', comp_c2_10:'ritual',
  comp_c2_11:'complex', comp_c2_12:'economicthought', comp_c2_13:'creativity', comp_c2_14:'war', comp_c2_15:'religion',
  comp_c2_16:'evolution', comp_c2_17:'languagephil', comp_c2_18:'climatelaw', comp_c2_19:'emotionneuro', comp_c2_20:'translation'
};

// ============================================================
// SVG cover generator
// ============================================================
function buildSvgCover(style) {
  const scenes = {
    mountains: `
      <path d="M0 380 L140 200 L250 320 L390 170 L520 300 L670 160 L800 340 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.14"/>
      <path d="M0 400 L180 260 L320 370 L480 240 L640 350 L800 280 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.09"/>
      <circle cx="650" cy="120" r="42" fill="#fff" fill-opacity="0.35"/>
    `,
    sea: `
      <circle cx="620" cy="150" r="55" fill="#fff" fill-opacity="0.35"/>
      <path d="M0 330 Q200 300 400 330 T800 330 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.15"/>
      <path d="M0 370 Q200 345 400 370 T800 370 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.10"/>
      <path d="M0 405 Q200 385 400 405 T800 405 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.07"/>
    `,
    forest: `
      <circle cx="120" cy="340" r="70" fill="#ffffff" fill-opacity="0.10"/>
      <circle cx="240" cy="310" r="80" fill="#ffffff" fill-opacity="0.08"/>
      <circle cx="620" cy="330" r="75" fill="#ffffff" fill-opacity="0.10"/>
      <circle cx="730" cy="290" r="85" fill="#ffffff" fill-opacity="0.07"/>
      <circle cx="410" cy="120" r="60" fill="#ffffff" fill-opacity="0.15"/>
    `,
    city: `
      <rect x="30" y="270" width="70" height="180" fill="#ffffff" fill-opacity="0.12"/>
      <rect x="120" y="200" width="90" height="250" fill="#ffffff" fill-opacity="0.10"/>
      <rect x="230" y="250" width="60" height="200" fill="#ffffff" fill-opacity="0.12"/>
      <rect x="310" y="170" width="80" height="280" fill="#ffffff" fill-opacity="0.09"/>
      <rect x="420" y="230" width="70" height="220" fill="#ffffff" fill-opacity="0.11"/>
      <rect x="600" y="240" width="65" height="210" fill="#ffffff" fill-opacity="0.12"/>
      <rect x="685" y="190" width="80" height="260" fill="#ffffff" fill-opacity="0.09"/>
      <rect x="80" y="290" width="12" height="12" fill="#fff" fill-opacity="0.3"/>
      <rect x="140" y="220" width="12" height="12" fill="#fff" fill-opacity="0.3"/>
      <rect x="340" y="190" width="12" height="12" fill="#fff" fill-opacity="0.3"/>
      <rect x="710" y="210" width="12" height="12" fill="#fff" fill-opacity="0.3"/>
    `,
    clouds: `
      <ellipse cx="150" cy="110" rx="80" ry="34" fill="#fff" fill-opacity="0.20"/>
      <ellipse cx="640" cy="90" rx="90" ry="38" fill="#fff" fill-opacity="0.18"/>
      <ellipse cx="400" cy="60" rx="65" ry="26" fill="#fff" fill-opacity="0.15"/>
      <ellipse cx="750" cy="150" rx="55" ry="24" fill="#fff" fill-opacity="0.14"/>
    `,
    stars: `
      <circle cx="100" cy="80" r="2.5" fill="#fff"/>
      <circle cx="180" cy="130" r="1.5" fill="#fff"/>
      <circle cx="300" cy="70" r="2" fill="#fff"/>
      <circle cx="500" cy="100" r="1.5" fill="#fff"/>
      <circle cx="620" cy="60" r="2.5" fill="#fff"/>
      <circle cx="700" cy="140" r="1.5" fill="#fff"/>
      <circle cx="420" cy="45" r="2" fill="#fff"/>
      <circle cx="250" cy="40" r="1.5" fill="#fff"/>
      <circle cx="550" cy="130" r="1.5" fill="#fff"/>
      <circle cx="150" cy="180" r="2" fill="#fff"/>
      <circle cx="780" cy="50" r="2" fill="#fff"/>
    `,
    books: `
      <rect x="60" y="330" width="680" height="42" rx="8" fill="#fff" fill-opacity="0.10"/>
      <rect x="90" y="288" width="130" height="44" rx="6" fill="#fff" fill-opacity="0.15"/>
      <rect x="230" y="288" width="150" height="44" rx="6" fill="#fff" fill-opacity="0.10"/>
      <rect x="390" y="288" width="120" height="44" rx="6" fill="#fff" fill-opacity="0.15"/>
      <rect x="520" y="288" width="140" height="44" rx="6" fill="#fff" fill-opacity="0.10"/>
      <rect x="670" y="288" width="60" height="44" rx="6" fill="#fff" fill-opacity="0.15"/>
    `
  };
  const scene = scenes[style.scene] || scenes.clouds;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="${style.c1}"/>
<stop offset="100%" stop-color="${style.c2}"/>
</linearGradient>
<radialGradient id="glow" cx="50%" cy="40%" r="60%">
<stop offset="0%" stop-color="#ffffff" stop-opacity="0.30"/>
<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="800" height="450" fill="url(#bg)"/>
<rect width="800" height="450" fill="url(#glow)"/>
${scene}
<text x="400" y="240" font-size="180" text-anchor="middle" dominant-baseline="middle">${style.icon}</text>
</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function getCoverData(p) {
  const topic = LESSON_COVERS[p.id] || 'nature';
  const style = TOPICS[topic] || TOPICS.nature;
  return {
    svg: buildSvgCover(style),
    photo: `https://images.unsplash.com/photo-${style.photo}?w=800&q=75`,
    grad: `linear-gradient(135deg, ${style.c1}, ${style.c2})`
  };
}

// ============================================================
// Persian dictionary (for words)
// ============================================================
const WORD_DICT = {
  'family':'خانواده','father':'پدر','dad':'بابا','mother':'مادر','mom':'مامان','brother':'برادر','sister':'خواهر',
  'grandfather':'پدربزرگ','grandmother':'مادربزرگ','son':'پسر','daughter':'دختر','children':'کودکان','child':'کودک',
  'man':'مرد','woman':'زن','boy':'پسر','girl':'دختر','people':'مردم','person':'شخص','friend':'دوست','friends':'دوستان',
  'neighbor':'همسایه','teacher':'معلم','student':'دانش‌آموز','doctor':'دکتر','nurse':'پرستار','driver':'راننده',
  'worker':'کارگر','manager':'مدیر','employee':'کارمند','waiter':'گارسون','customer':'مشتری',
  'today':'امروز','tomorrow':'فردا','yesterday':'دیروز','morning':'صبح','afternoon':'بعدازظهر','evening':'عصر',
  'night':'شب','week':'هفته','month':'ماه','year':'سال','day':'روز','hour':'ساعت','minute':'دقیقه','time':'زمان',
  'monday':'دوشنبه','tuesday':'سه‌شنبه','wednesday':'چهارشنبه','thursday':'پنج‌شنبه','friday':'جمعه','saturday':'شنبه','sunday':'یکشنبه',
  'summer':'تابستان','winter':'زمستان','spring':'بهار','autumn':'پاییز','fall':'پاییز',
  'house':'خانه','home':'خانه','room':'اتاق','bedroom':'اتاق خواب','kitchen':'آشپزخانه','bathroom':'حمام',
  'door':'در','window':'پنجره','wall':'دیوار','garden':'باغچه','yard':'حیاط','bed':'تخت','desk':'میز','chair':'صندلی','table':'میز',
  'lamp':'چراغ','sofa':'مبل','food':'غذا','meal':'وعده غذایی','breakfast':'صبحانه','lunch':'ناهار','dinner':'شام',
  'bread':'نان','rice':'برنج','meat':'گوشت','chicken':'مرغ','fish':'ماهی','egg':'تخم‌مرغ','eggs':'تخم‌مرغ‌ها',
  'milk':'شیر','cheese':'پنیر','butter':'کره','fruit':'میوه','apple':'سیب','banana':'موز','orange':'پرتقال',
  'vegetable':'سبزی','tomato':'گوجه','potato':'سیب‌زمینی','onion':'پیاز','carrot':'هویج','pepper':'فلفل','salad':'سالاد',
  'soup':'سوپ','pizza':'پیتزا','sandwich':'ساندویچ','cake':'کیک','chocolate':'شکلات','sugar':'شکر','salt':'نمک',
  'water':'آب','tea':'چای','coffee':'قهوه','juice':'آب‌میوه','cup':'فنجان','glass':'لیوان','plate':'بشقاب','bowl':'کاسه',
  'school':'مدرسه','class':'کلاس','classroom':'کلاس درس','university':'دانشگاه','library':'کتابخانه','book':'کتاب','books':'کتاب‌ها',
  'story':'داستان','letter':'نامه','word':'کلمه','language':'زبان','english':'انگلیسی','math':'ریاضی','homework':'تکلیف',
  'lesson':'درس','subject':'درس','exam':'امتحان','test':'آزمون','question':'سؤال','answer':'پاسخ',
  'office':'اداره','company':'شرکت','job':'شغل','work':'کار','meeting':'جلسه','interview':'مصاحبه','career':'حرفه','money':'پول','bank':'بانک','salary':'حقوق',
  'park':'پارک','bench':'نیمکت','tree':'درخت','trees':'درختان','flower':'گل','flowers':'گل‌ها','grass':'چمن','leaf':'برگ',
  'forest':'جنگل','mountain':'کوه','mountains':'کوه‌ها','hill':'تپه','river':'رود','lake':'دریاچه','sea':'دریا','ocean':'اقیانوس',
  'beach':'ساحل','wave':'موج','sand':'ماسه','sky':'آسمان','sun':'خورشید','moon':'ماه','star':'ستاره','stars':'ستاره‌ها',
  'cloud':'ابر','clouds':'ابرها','rain':'باران','snow':'برف','wind':'باد','storm':'طوفان','weather':'آب‌وهوا',
  'sunny':'آفتابی','cloudy':'ابری','rainy':'بارانی','snowy':'برفی','windy':'بادی','warm':'گرم','hot':'داغ','cold':'سرد',
  'cat':'گربه','dog':'سگ','bird':'پرنده','horse':'اسب','cow':'گاو','sheep':'گوسفند','goat':'بز','pig':'خوک',
  'rabbit':'خرگوش','mouse':'موش','lion':'شیر','tiger':'ببر','elephant':'فیل','monkey':'میمون','bear':'خرس','wolf':'گرگ',
  'fox':'روباه','deer':'گوزن','snake':'مار','frog':'قورباغه','turtle':'لاک پشت','duck':'اردک','butterfly':'پروانه',
  'bee':'زنبور','ant':'مورچه','spider':'عنکبوت','animal':'حیوان','pet':'حیوان خانگی',
  'red':'قرمز','blue':'آبی','green':'سبز','yellow':'زرد','black':'مشکی','white':'سفید','purple':'بنفش','pink':'صورتی','brown':'قهوه‌ای','grey':'خاکستری','gray':'خاکستری','color':'رنگ',
  'big':'بزرگ','small':'کوچک','tall':'بلند','short':'کوتاه','long':'دراز','thin':'لاغر','fat':'چاق','young':'جوان','old':'پیر',
  'new':'جدید','good':'خوب','bad':'بد','best':'بهترین','better':'بهتر','nice':'قشنگ','beautiful':'زیبا','happy':'خوشحال',
  'sad':'غمگین','angry':'عصبانی','tired':'خسته','hungry':'گرسنه','thirsty':'تشنه','sick':'بیمار','healthy':'سالم',
  'strong':'قوی','weak':'ضعیف','fast':'سریع','slow':'آهسته','easy':'آسان','difficult':'سخت','hard':'سخت','soft':'نرم',
  'clean':'تمیز','dirty':'کثیف','full':'پر','empty':'خالی','expensive':'گران','cheap':'ارزان','rich':'ثروتمند','poor':'فقیر',
  'early':'زود','late':'دیر','ready':'آماده','busy':'شلوغ','free':'آزاد','kind':'مهربان','funny':'بامزه','smart':'باهوش',
  'brave':'شجاع','quiet':'آرام','loud':'بلند','noisy':'پر سر و صدا','different':'متفاوت','same':'یکسان',
  'important':'مهم','interesting':'جالب','boring':'خسته‌کننده','wonderful':'شگفت‌انگیز','delicious':'خوشمزه',
  'sweet':'شیرین','sour':'ترش','fresh':'تازه','favorite':'موردعلاقه',
  'go':'رفتن','come':'آمدن','get':'گرفتن','make':'ساختن','take':'گرفتن','see':'دیدن','know':'دانستن','think':'فکر کردن',
  'say':'گفتن','tell':'گفتن','give':'دادن','find':'پیدا کردن','want':'خواستن','need':'نیاز داشتن','use':'استفاده کردن',
  'try':'تلاش کردن','ask':'پرسیدن','work':'کار کردن','feel':'احساس کردن','leave':'ترک کردن','call':'صدا زدن',
  'keep':'نگه داشتن','begin':'شروع کردن','start':'شروع کردن','stop':'توقف','talk':'صحبت کردن','speak':'صحبت کردن',
  'listen':'گوش دادن','read':'خواندن','write':'نوشتن','walk':'راه رفتن','run':'دویدن','sit':'نشستن','stand':'ایستادن',
  'sleep':'خوابیدن','wake':'بیدار شدن','eat':'خوردن','drink':'نوشیدن','cook':'پختن','wash':'شستن','clean':'تمیز کردن',
  'buy':'خریدن','sell':'فروختن','pay':'پرداخت کردن','help':'کمک کردن','learn':'یاد گرفتن','study':'مطالعه کردن',
  'teach':'درس دادن','play':'بازی کردن','watch':'تماشا کردن','look':'نگاه کردن','open':'باز کردن','close':'بستن',
  'live':'زندگی کردن','love':'عشق','like':'دوست داشتن','hate':'متنفر بودن','smile':'لبخند زدن','laugh':'خندیدن','cry':'گریه کردن',
  'wait':'منتظر ماندن','arrive':'رسیدن','return':'برگشتن','visit':'دیدار کردن','travel':'سفر کردن','drive':'رانندگی کردن',
  'ride':'سوار شدن','fly':'پرواز کردن','swim':'شنا کردن','climb':'بالا رفتن','fall':'افتادن','break':'شکستن','cut':'بریدن',
  'carry':'حمل کردن','bring':'آوردن','send':'فرستادن','show':'نشان دادن','hold':'نگه داشتن','move':'حرکت کردن',
  'change':'تغییر دادن','grow':'رشد کردن','die':'مردن','stay':'ماندن','become':'شدن','happen':'اتفاق افتادن',
  'remember':'به یاد آوردن','forget':'فراموش کردن','understand':'فهمیدن','decide':'تصمیم گرفتن','choose':'انتخاب کردن',
  'believe':'باور داشتن','hope':'امید داشتن','wish':'آرزو کردن','plan':'برنامه‌ریزی','prepare':'آماده کردن','finish':'تمام کردن',
  'continue':'ادامه دادن','join':'پیوستن','meet':'ملاقات کردن','introduce':'معرفی کردن','share':'به اشتراک گذاشتن',
  'save':'ذخیره کردن','protect':'محافظت کردن','destroy':'نابود کردن','build':'ساختن','create':'خلق کردن',
  'discover':'کشف کردن','explore':'کاوش کردن','improve':'بهبود دادن','develop':'توسعه دادن','produce':'تولید کردن',
  'reduce':'کاهش دادن','increase':'افزایش دادن','cause':'ایجاد کردن','prevent':'جلوگیری کردن','allow':'اجازه دادن',
  'refuse':'رد کردن','accept':'قبول کردن','agree':'موافقت کردن','argue':'بحث کردن','explain':'توضیح دادن','describe':'توصیف کردن',
  'compare':'مقایسه کردن','consider':'در نظر گرفتن','imagine':'تصور کردن','realize':'متوجه شدن','notice':'توجه کردن',
  'recognize':'شناختن','appear':'ظاهر شدن','disappear':'ناپدید شدن',
  'car':'ماشین','bus':'اتوبوس','train':'قطار','plane':'هواپیما','bicycle':'دوچرخه','bike':'دوچرخه','taxi':'تاکسی',
  'ship':'کشتی','boat':'قایق','ticket':'بلیت','airport':'فرودگاه','station':'ایستگاه','hotel':'هتل','restaurant':'رستوران',
  'shop':'مغازه','store':'فروشگاه','supermarket':'سوپرمارکت','market':'بازار','hospital':'بیمارستان','pharmacy':'داروخانه',
  'museum':'موزه','cinema':'سینما','street':'خیابان','road':'جاده','city':'شهر','town':'شهرک','village':'روستا','country':'کشور','world':'جهان',
  'computer':'رایانه','phone':'تلفن','internet':'اینترنت','website':'وبسایت','email':'ایمیل','online':'آنلاین',
  'digital':'دیجیتال','technology':'تکنولوژی','robot':'ربات','machine':'ماشین','picture':'عکس','photos':'عکس‌ها',
  'music':'موسیقی','song':'آهنگ','movie':'فیلم','game':'بازی','sport':'ورزش','football':'فوتبال','ball':'توپ',
  'clothes':'لباس','shirt':'پیراهن','pants':'شلوار','jeans':'شلوار جین','shoes':'کفش','hat':'کلاه','jacket':'کاپشن',
  'umbrella':'چتر','bag':'کیف','wallet':'کیف پول','gift':'هدیه','birthday':'تولد','party':'مهمانی',
  'i':'من','you':'تو','he':'او','she':'او','it':'آن','we':'ما','they':'آن‌ها','my':'مال من','your':'مال تو',
  'his':'مال او','her':'مال او','our':'مال ما','their':'مال آن‌ها','this':'این','that':'آن','these':'این‌ها','those':'آن‌ها',
  'is':'است','am':'هستم','are':'هستند','was':'بود','were':'بودند','be':'بودن','been':'شده','have':'داشتن','has':'دارد',
  'had':'داشت','do':'انجام دادن','does':'انجام می‌دهد','did':'انجام داد','can':'می‌تواند','will':'خواهد','would':'می‌خواست',
  'should':'باید','could':'می‌توانست','may':'ممکن است','might':'شاید','must':'باید','not':'نه','no':'نه','yes':'بله',
  'and':'و','or':'یا','but':'اما','so':'پس','if':'اگر','as':'مثل','in':'در','on':'روی','at':'در','to':'به','for':'برای',
  'of':'از','with':'با','from':'از','by':'توسط','about':'درباره','into':'به داخل','over':'روی','under':'زیر','out':'خارج',
  'up':'بالا','down':'پایین','here':'اینجا','there':'آنجا','now':'حالا','then':'سپس','when':'چه زمانی','where':'کجا',
  'why':'چرا','how':'چطور','what':'چه','who':'چه کسی','which':'کدام','all':'همه','some':'برخی','any':'هر','many':'بسیار',
  'much':'زیاد','more':'بیشتر','most':'بیشترین','very':'خیلی','too':'همچنین','also':'نیز','only':'فقط','just':'همین الان',
  'still':'هنوز','even':'حتی','well':'خوب','back':'برگشتن','again':'دوباره','one':'یک','two':'دو','three':'سه',
  'four':'چهار','five':'پنج','six':'شش','seven':'هفت','eight':'هشت','nine':'نه','ten':'ده'
};

function localWordMeaning(w) {
  const clean = w.toLowerCase().replace(/[^a-z']/g, '');
  return WORD_DICT[clean] || null;
}

function localSentenceMeaning(sent) {
  const parts = sent.split(/\s+/).map(w => WORD_DICT[w.toLowerCase().replace(/[^a-z']/g,'')]).filter(Boolean);
  if (parts.length >= sent.split(/\s+/).length * 0.6) return parts.join(' ');
  return null;
}

// ============================================================
// Online translation (MyMemory)
// ============================================================
const transCache = {};
async function onlineTranslate(text) {
  const key = text.toLowerCase().trim();
  if (transCache[key]) return transCache[key];
  // 1) Google Translate (بدون کلید) — سریع و بدون سهمیه روزانه محدود MyMemory
  try {
    const ctrl = new AbortController(); const t1 = setTimeout(() => ctrl.abort(), 8000);
    const g = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fa&dt=t&q=${encodeURIComponent(text)}`, {signal: ctrl.signal});
    clearTimeout(t1);
    const gd = await g.json();
    const gt = cleanMeaning((gd?.[0] || []).map(x => x?.[0] || '').join(''));
    if (gt && gt.toLowerCase() !== key) { transCache[key] = gt; return gt; }
  } catch (e) {}
  // 2) MyMemory به‌عنوان پشتیبان
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|fa`;
    const res = await fetch(url, {signal: ctrl.signal});
    clearTimeout(timer);
    const data = await res.json();
    let tr = cleanMeaning(data?.responseData?.translatedText);
    if (tr && /MYMEMORY WARNING|USED ALL AVAILABLE|QUERY LENGTH LIMIT|INVALID/i.test(tr)) tr = null;
    if (tr && tr.toLowerCase() !== key) { transCache[key] = tr; return tr; }
  } catch (e) { clearTimeout(timer); }
  return null;
}

function cleanMeaning(m) {
  if (!m) return null;
  const t = String(m).trim();
  if (!t || t.length < 2 || /^[\s.،,;:!?\-—…]+$/.test(t)) return null;
  return t;
}
async function getWordMeaning(word) {
  const clean = String(word).toLowerCase().replace(/[^a-z']/g, '');
  if (!clean) return '—';
  const variants = [clean];
  if (clean.endsWith('ies') && clean.length > 3) variants.push(clean.slice(0,-3)+'y');
  if (clean.endsWith('es')) variants.push(clean.slice(0,-2));
  if (clean.endsWith('s')) variants.push(clean.slice(0,-1));
  if (clean.endsWith('ing') && clean.length > 4) { variants.push(clean.slice(0,-3)); variants.push(clean.slice(0,-3)+'e'); }
  if (clean.endsWith('ed') && clean.length > 3) { variants.push(clean.slice(0,-2)); variants.push(clean.slice(0,-1)); }
  for (const v of variants) { const l = localWordMeaning(v); if (cleanMeaning(l)) return l; }
  for (const v of variants) { const o = cleanMeaning(await onlineTranslate(v)); if (o && o.toLowerCase() !== v) return o; }
  return 'معنی یافت نشد';
}

async function getSentenceMeaning(sent) {
  const trimmed = sent.trim();
  const pid = state.activePassage ? state.activePassage.id : null;

  // 1. ترجمه روان آماده از translations.js
  if (pid && window.SENTENCE_TRANSLATIONS && window.SENTENCE_TRANSLATIONS[pid]) {
    const dict = window.SENTENCE_TRANSLATIONS[pid];
    if (dict[trimmed]) return dict[trimmed];
  }

  // 2. دیکشنری محلی
  const local = localSentenceMeaning(trimmed);
  if (local) return local;

  // 3. آنلاین
  const online = await onlineTranslate(trimmed);
  return online || '(ترجمه در دسترس نیست)';
}

// ============================================================
// STATE
// ============================================================
const state = {
  page: 'home',
  selectedLevel: 'ALL',
  activePassage: null,
  storyTab: 'story',
  showTranslation: false,
  quizIndex: 0, quizAnswers: [], quizSelected: null,
  xp: parseInt(localStorage.getItem('xp') || '0'),
  completed: JSON.parse(localStorage.getItem('completed') || '[]'),
  favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
  vocabPacks: JSON.parse(localStorage.getItem('vocabPacks') || '{"easy":[],"okay":[],"hard":[]}'),
  settings: JSON.parse(localStorage.getItem('settings') || '{"visualAid":true,"largeFont":false,"darkMode":true}'),
  data: {}, loading: true,
  audioPlaying: false, audioSpeed: 1, audioLoop: false,
  readingSentenceIdx: -1,
  trainingView: 'packs', trainingPack: 'easy', flashIndex: 0, flashRevealed: false,
  libraryView: 'root',
  hideLearned: false,
  premium: localStorage.getItem('premium') === '1',
  lessonReturnId: null, lessonReturnTab: 'story'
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
  if (state.settings.darkMode) {
    document.body.classList.remove('light-mode');
  } else {
    document.body.classList.add('light-mode');
  }
}

function saveAll() {
  localStorage.setItem('xp', state.xp);
  localStorage.setItem('completed', JSON.stringify(state.completed));
  localStorage.setItem('favorites', JSON.stringify(state.favorites));
  localStorage.setItem('vocabPacks', JSON.stringify(state.vocabPacks));
  localStorage.setItem('settings', JSON.stringify(state.settings));
  localStorage.setItem('premium', state.premium ? '1' : '0');
}

// EMBEDDED_CONVERSATIONS_START
const EMBEDDED_CONVERSATIONS = {"A1": [{"id": "conv_a1_01", "type": "conversation", "title": "Conversation: Meeting a New Classmate", "titleFa": "آشنایی با همکلاسی جدید", "level": "A1", "wordCount": 75, "text": "Jack: Hi, I'm Jack. What's your name?\nMary: Hi Jack, I'm Mary. Nice to meet you.\nJack: Nice to meet you too. Where are you from, Mary?\nMary: I'm from Canada, but I live here now. And you?\nJack: I'm from England. This is my first English class.\nMary: Really? How do you like the class so far?\nJack: It's good. The teacher is very friendly.\nMary: Yes, she is! See you in class tomorrow.", "turns": [{"speaker": "Jack", "text": "Hi, I'm Jack. What's your name?", "translation": "سلام، من جک هستم. اسمت چیه؟"}, {"speaker": "Mary", "text": "Hi Jack, I'm Mary. Nice to meet you.", "translation": "سلام جک، من ماری هستم. خوشوقتم."}, {"speaker": "Jack", "text": "Nice to meet you too. Where are you from, Mary?", "translation": "منم همین‌طور. اهل کجایی، ماری؟"}, {"speaker": "Mary", "text": "I'm from Canada, but I live here now. And you?", "translation": "من اهل کانادا هستم، ولی الان اینجا زندگی می‌کنم. تو چطور؟"}, {"speaker": "Jack", "text": "I'm from England. This is my first English class.", "translation": "من اهل انگلستان هستم. این اولین کلاس انگلیسی من است."}, {"speaker": "Mary", "text": "Really? How do you like the class so far?", "translation": "واقعاً؟ تا حالا کلاس چطور بوده؟"}, {"speaker": "Jack", "text": "It's good. The teacher is very friendly.", "translation": "خوب است. معلم خیلی مهربان است."}, {"speaker": "Mary", "text": "Yes, she is! See you in class tomorrow.", "translation": "بله، همین‌طور است! فردا در کلاس می‌بینمت."}], "questions": [{"question": "Where is Mary from originally?", "options": ["England", "Canada", "Iran", "France"], "correctIndex": 1, "explanation": "Mary says she is from Canada."}, {"question": "Why is it Jack's first class?", "options": ["He is a new teacher", "He missed the bus", "It is his first English class.", "He is lost"], "correctIndex": 2, "explanation": "Jack says this is his first English class."}]}, {"id": "conv_a1_02", "type": "conversation", "title": "Conversation: Ordering Coffee at a Café", "titleFa": "سفارش قهوه در کافه", "level": "A1", "wordCount": 54, "text": "Jack: Good morning. Can I have a coffee, please?\nMary: Of course. Small or large?\nJack: Large, please. With milk, no sugar.\nMary: Here you are. That's five dollars.\nJack: Can I pay by card?\nMary: Yes, of course. Just tap here.\nJack: Thank you very much.\nMary: You're welcome. Have a nice day!", "turns": [{"speaker": "Jack", "text": "Good morning. Can I have a coffee, please?", "translation": "صبح بخیر. می‌توانم یک قهوه داشته باشم، لطفاً؟"}, {"speaker": "Mary", "text": "Of course. Small or large?", "translation": "حتماً. کوچک یا بزرگ؟"}, {"speaker": "Jack", "text": "Large, please. With milk, no sugar.", "translation": "بزرگ، لطفاً. با شیر، بدون شکر."}, {"speaker": "Mary", "text": "Here you are. That's five dollars.", "translation": "بفرمایید. می‌شود پنج دلار."}, {"speaker": "Jack", "text": "Can I pay by card?", "translation": "می‌توانم با کارت پرداخت کنم؟"}, {"speaker": "Mary", "text": "Yes, of course. Just tap here.", "translation": "بله، حتماً. فقط اینجا بکشید."}, {"speaker": "Jack", "text": "Thank you very much.", "translation": "خیلی ممنونم."}, {"speaker": "Mary", "text": "You're welcome. Have a nice day!", "translation": "خواهش می‌کنم. روز خوبی داشته باشید!"}], "questions": [{"question": "How does Jack take his coffee?", "options": ["With sugar, no milk", "Black, with sugar", "With milk, no sugar", "With milk and sugar"], "correctIndex": 2, "explanation": "Jack asks for milk and no sugar."}, {"question": "How does he pay?", "options": ["Cash only", "He doesn't pay", "With coins", "By card"], "correctIndex": 3, "explanation": "Jack asks to pay by card."}]}, {"id": "conv_a1_03", "type": "conversation", "title": "Conversation: Asking for Directions", "titleFa": "آدرس پرسیدن", "level": "A1", "wordCount": 63, "text": "Jack: Excuse me, is there a bank near here?\nMary: Yes. Go straight and turn left at the corner.\nJack: Left at the corner. And then?\nMary: The bank is next to the post office.\nJack: How far is it from here?\nMary: It's about five minutes on foot.\nJack: Thank you so much for your help.\nMary: Anytime. Have a good day!", "turns": [{"speaker": "Jack", "text": "Excuse me, is there a bank near here?", "translation": "ببخشید، نزدیک اینجا بانک هست؟"}, {"speaker": "Mary", "text": "Yes. Go straight and turn left at the corner.", "translation": "بله. مستقیم برو و سر نبش به چپ بپیچ."}, {"speaker": "Jack", "text": "Left at the corner. And then?", "translation": "سر نبش به چپ. بعدش چی؟"}, {"speaker": "Mary", "text": "The bank is next to the post office.", "translation": "بانک کنار اداره پست است."}, {"speaker": "Jack", "text": "How far is it from here?", "translation": "از اینجا چقدر راه است؟"}, {"speaker": "Mary", "text": "It's about five minutes on foot.", "translation": "حدود پنج دقیقه پیاده است."}, {"speaker": "Jack", "text": "Thank you so much for your help.", "translation": "خیلی ممنون از کمکتان."}, {"speaker": "Mary", "text": "Anytime. Have a good day!", "translation": "هر وقت. روز خوبی داشته باشید!"}], "questions": [{"question": "Where is the bank?", "options": ["Inside the park", "Across from the school", "Behind the station", "Next to the post office"], "correctIndex": 3, "explanation": "Mary says the bank is next to the post office."}, {"question": "How long does it take to walk there?", "options": ["About five minutes", "About an hour", "Two minutes", "Ten minutes"], "correctIndex": 0, "explanation": "She says about five minutes on foot."}]}, {"id": "conv_a1_04", "type": "conversation", "title": "Conversation: Buying Shoes at a Shop", "titleFa": "خرید کفش در فروشگاه", "level": "A1", "wordCount": 65, "text": "Jack: Hello, I'm looking for running shoes.\nMary: What size are you?\nJack: Size forty-two. Do you have them in blue?\nMary: Yes, we do. You can try this pair on.\nJack: They feel a little tight. Can I try a bigger size?\nMary: Of course, one moment please.\nJack: These fit perfectly. How much are they?\nMary: They're on sale today for sixty dollars.", "turns": [{"speaker": "Jack", "text": "Hello, I'm looking for running shoes.", "translation": "سلام، دنبال کفش دویدن هستم."}, {"speaker": "Mary", "text": "What size are you?", "translation": "سایزتان چیست؟"}, {"speaker": "Jack", "text": "Size forty-two. Do you have them in blue?", "translation": "سایز ۴۲. آبی‌اش را دارید؟"}, {"speaker": "Mary", "text": "Yes, we do. You can try this pair on.", "translation": "بله. می‌توانید این جفت را امتحان کنید."}, {"speaker": "Jack", "text": "They feel a little tight. Can I try a bigger size?", "translation": "کمی تنگ هستند. می‌توانم سایز بزرگ‌تر امتحان کنم؟"}, {"speaker": "Mary", "text": "Of course, one moment please.", "translation": "حتماً، یک لحظه لطفاً."}, {"speaker": "Jack", "text": "These fit perfectly. How much are they?", "translation": "این‌ها کاملاً اندازه‌اند. قیمتشان چقدر است؟"}, {"speaker": "Mary", "text": "They're on sale today for sixty dollars.", "translation": "امروز با تخفیف ۶۰ دلار هستند."}], "questions": [{"question": "What size does Jack need?", "options": ["Size forty-two", "Size forty", "Size forty-four", "Size thirty-nine"], "correctIndex": 0, "explanation": "Jack says size forty-two."}, {"question": "Why do the first shoes not work?", "options": ["They are too big", "They are a little tight", "They are brown", "They are broken"], "correctIndex": 1, "explanation": "Jack says they feel a little tight."}]}, {"id": "conv_a1_05", "type": "conversation", "title": "Conversation: At the Doctor's Office", "titleFa": "در مطب دکتر", "level": "A1", "wordCount": 65, "text": "Jack: Good morning, doctor. I don't feel well.\nMary: What's the problem?\nJack: I have a headache and a sore throat.\nMary: How long have you had these symptoms?\nJack: Since yesterday. I also feel very tired.\nMary: Open your mouth, please. ... It looks like a cold.\nJack: Should I stay home from work?\nMary: Rest for two days and drink plenty of fluids.", "turns": [{"speaker": "Jack", "text": "Good morning, doctor. I don't feel well.", "translation": "صبح بخیر دکتر. حالم خوب نیست."}, {"speaker": "Mary", "text": "What's the problem?", "translation": "مشکل چیست؟"}, {"speaker": "Jack", "text": "I have a headache and a sore throat.", "translation": "سردرد و گلودرد دارم."}, {"speaker": "Mary", "text": "How long have you had these symptoms?", "translation": "این علائم چقدر است که داری؟"}, {"speaker": "Jack", "text": "Since yesterday. I also feel very tired.", "translation": "از دیروز. خیلی هم خسته‌ام."}, {"speaker": "Mary", "text": "Open your mouth, please. ... It looks like a cold.", "translation": "دهانت را باز کن لطفاً. ... به نظر می‌رسد سرماخوردگی است."}, {"speaker": "Jack", "text": "Should I stay home from work?", "translation": "باید از محل کار در خانه بمانم؟"}, {"speaker": "Mary", "text": "Rest for two days and drink plenty of fluids.", "translation": "دو روز استراحت کن و مایعات زیاد بنوش."}], "questions": [{"question": "What are Jack's symptoms?", "options": ["Stomach ache", "Headache and sore throat", "Back pain", "A broken arm"], "correctIndex": 1, "explanation": "Jack has a headache and a sore throat."}, {"question": "What does the doctor advise?", "options": ["Play football", "Stop drinking water", "Rest and drink plenty of fluids", "Work overtime"], "correctIndex": 2, "explanation": "The doctor advises rest and fluids."}]}, {"id": "conv_a1_06", "type": "conversation", "title": "Conversation: Making a Phone Call to a Friend", "titleFa": "تلفن کردن به دوست", "level": "A1", "wordCount": 61, "text": "Jack: Hi Mary, it's Jack. Are you free this evening?\nMary: Hi Jack. Yes, I'm free. Why?\nJack: I'm cooking dinner. Would you like to come?\nMary: That sounds great! What time?\nJack: Around seven. Is that all right?\nMary: Perfect. Should I bring anything?\nJack: Just bring yourself. See you at seven.\nMary: See you then. Thanks for inviting me!", "turns": [{"speaker": "Jack", "text": "Hi Mary, it's Jack. Are you free this evening?", "translation": "سلام ماری، جک هستم. امشب آزادی؟"}, {"speaker": "Mary", "text": "Hi Jack. Yes, I'm free. Why?", "translation": "سلام جک. بله، آزادم. چرا؟"}, {"speaker": "Jack", "text": "I'm cooking dinner. Would you like to come?", "translation": "دارم شام درست می‌کنم. دوست داری بیایی؟"}, {"speaker": "Mary", "text": "That sounds great! What time?", "translation": "عالی است! چه ساعتی؟"}, {"speaker": "Jack", "text": "Around seven. Is that all right?", "translation": "حدود ساعت هفت. اشکالی ندارد؟"}, {"speaker": "Mary", "text": "Perfect. Should I bring anything?", "translation": "عالی است. چیزی بیاورم؟"}, {"speaker": "Jack", "text": "Just bring yourself. See you at seven.", "translation": "فقط خودت را بیاور. ساعت هفت می‌بینمت."}, {"speaker": "Mary", "text": "See you then. Thanks for inviting me!", "translation": "همان موقع می‌بینمت. ممنون از دعوتت!"}], "questions": [{"question": "Why does Jack call Mary?", "options": ["To ask for money", "To cancel class", "To invite her to dinner", "To say goodbye"], "correctIndex": 2, "explanation": "Jack invites Mary to dinner."}, {"question": "What time is dinner?", "options": ["At nine", "At noon", "At six", "Around seven"], "correctIndex": 3, "explanation": "Jack says around seven."}]}, {"id": "conv_a1_07", "type": "conversation", "title": "Conversation: Borrowing a Book at the Library", "titleFa": "امانت گرفتن کتاب از کتابخانه", "level": "A1", "wordCount": 72, "text": "Jack: Excuse me, I'm looking for a book about history.\nMary: Certainly. History books are on the second floor.\nJack: Thank you. Can I borrow two books at a time?\nMary: Yes, you can borrow up to three books.\nJack: How long can I keep them?\nMary: For two weeks. After that you pay a small fine.\nJack: And can I return them here?\nMary: Yes, just bring them to this desk.", "turns": [{"speaker": "Jack", "text": "Excuse me, I'm looking for a book about history.", "translation": "ببخشید، دنبال یک کتاب درباره تاریخ هستم."}, {"speaker": "Mary", "text": "Certainly. History books are on the second floor.", "translation": "حتماً. کتاب‌های تاریخ در طبقه دوم هستند."}, {"speaker": "Jack", "text": "Thank you. Can I borrow two books at a time?", "translation": "ممنون. می‌توانم هم‌زمان دو کتاب امانت بگیرم؟"}, {"speaker": "Mary", "text": "Yes, you can borrow up to three books.", "translation": "بله، تا سه کتاب می‌توانید امانت بگیرید."}, {"speaker": "Jack", "text": "How long can I keep them?", "translation": "چقدر می‌توانم نگهشان دارم؟"}, {"speaker": "Mary", "text": "For two weeks. After that you pay a small fine.", "translation": "دو هفته. بعد از آن جریمه کمی پرداخت می‌کنی."}, {"speaker": "Jack", "text": "And can I return them here?", "translation": "و می‌توانم آن‌ها را اینجا برگردانم؟"}, {"speaker": "Mary", "text": "Yes, just bring them to this desk.", "translation": "بله، فقط به این میز بیاورشان."}], "questions": [{"question": "Where are history books?", "options": ["On the first floor", "In the basement", "Outside", "On the second floor"], "correctIndex": 3, "explanation": "The librarian says second floor."}, {"question": "How long can Jack keep the books?", "options": ["Two weeks", "One day", "One month", "A year"], "correctIndex": 0, "explanation": "Books can be kept for two weeks."}]}, {"id": "conv_a1_08", "type": "conversation", "title": "Conversation: Planning a Birthday Party", "titleFa": "برنامه‌ریزی مهمانی تولد", "level": "A1", "wordCount": 71, "text": "Jack: I want to have a small party for my mum's birthday.\nMary: That's a lovely idea. When is her birthday?\nJack: Next Saturday. About ten people will come.\nMary: Can I help you buy the food?\nJack: Yes please. We need cake, fruit and drinks.\nMary: I'll buy the cake on Friday afternoon.\nJack: Thank you, Mary. You are a great friend.\nMary: Anytime! It will be a wonderful party.", "turns": [{"speaker": "Jack", "text": "I want to have a small party for my mum's birthday.", "translation": "می‌خواهم برای تولد مادرم یک مهمانی کوچک بگیرم."}, {"speaker": "Mary", "text": "That's a lovely idea. When is her birthday?", "translation": "ایده خیلی خوبی است. تولدش کی است؟"}, {"speaker": "Jack", "text": "Next Saturday. About ten people will come.", "translation": "شنبه آینده. حدود ده نفر می‌آیند."}, {"speaker": "Mary", "text": "Can I help you buy the food?", "translation": "می‌توانم در خرید غذا کمکت کنم؟"}, {"speaker": "Jack", "text": "Yes please. We need cake, fruit and drinks.", "translation": "بله لطفاً. کیک، میوه و نوشیدنی لازم داریم."}, {"speaker": "Mary", "text": "I'll buy the cake on Friday afternoon.", "translation": "عصر جمعه کیک را می‌خرم."}, {"speaker": "Jack", "text": "Thank you, Mary. You are a great friend.", "translation": "ممنون ماری. تو دوست خیلی خوبی هستی."}, {"speaker": "Mary", "text": "Anytime! It will be a wonderful party.", "translation": "هر وقت! مهمانی فوق‌العاده‌ای خواهد شد."}], "questions": [{"question": "Whose birthday is the party for?", "options": ["Jack's mum's", "Mary's sister", "Jack's brother", "His teacher"], "correctIndex": 0, "explanation": "The party is for Jack's mum."}, {"question": "How many people are coming?", "options": ["About fifty", "About ten", "Only three", "Twenty"], "correctIndex": 1, "explanation": "About ten people will come."}]}, {"id": "conv_a1_09", "type": "conversation", "title": "Conversation: Taking a Taxi to the Airport", "titleFa": "تاکسی گرفتن تا فرودگاه", "level": "A1", "wordCount": 70, "text": "Jack: Hello, I need a taxi to the airport, please.\nMary: Of course. Where are you now?\nJack: I'm at the Central Hotel on Main Street.\nMary: I'll be there in ten minutes. Please wait outside.\nJack: My flight is at six. Is that enough time?\nMary: Yes, the airport is only thirty minutes away.\nJack: Great. I'll be waiting at the door.\nMary: Perfect. See you in ten minutes.", "turns": [{"speaker": "Jack", "text": "Hello, I need a taxi to the airport, please.", "translation": "سلام، یک تاکسی تا فرودگاه لازم دارم لطفاً."}, {"speaker": "Mary", "text": "Of course. Where are you now?", "translation": "حتماً. الان کجایی؟"}, {"speaker": "Jack", "text": "I'm at the Central Hotel on Main Street.", "translation": "در هتل مرکزی در خیابان اصلی هستم."}, {"speaker": "Mary", "text": "I'll be there in ten minutes. Please wait outside.", "translation": "ده دقیقه دیگر آنجا هستم. لطفاً بیرون منتظر بمان."}, {"speaker": "Jack", "text": "My flight is at six. Is that enough time?", "translation": "پروازم ساعت شش است. کافی است؟"}, {"speaker": "Mary", "text": "Yes, the airport is only thirty minutes away.", "translation": "بله، فرودگاه فقط سی دقیقه راه است."}, {"speaker": "Jack", "text": "Great. I'll be waiting at the door.", "translation": "عالی است. کنار در منتظر می‌مانم."}, {"speaker": "Mary", "text": "Perfect. See you in ten minutes.", "translation": "عالی است. ده دقیقه دیگر می‌بینمت."}], "questions": [{"question": "Where is Jack now?", "options": ["At home", "At the Central Hotel", "At the airport", "At the station"], "correctIndex": 1, "explanation": "Jack is at the Central Hotel."}, {"question": "What time is his flight?", "options": ["At eight", "At noon", "At six", "At seven"], "correctIndex": 2, "explanation": "His flight is at six."}]}, {"id": "conv_a1_10", "type": "conversation", "title": "Conversation: Learning to Cook Rice", "titleFa": "یاد گرفتن پخت برنج", "level": "A1", "wordCount": 65, "text": "Jack: Mary, can you teach me how to cook rice?\nMary: Of course. First wash the rice well.\nJack: How much water do I need?\nMary: Two cups of water for one cup of rice.\nJack: And then?\nMary: Cook it on low heat for twenty minutes. Don't open the lid.\nJack: Should I add salt?\nMary: Yes, a little salt makes it taste better.", "turns": [{"speaker": "Jack", "text": "Mary, can you teach me how to cook rice?", "translation": "ماری، می‌توانی پخت برنج را به من یاد بدهی؟"}, {"speaker": "Mary", "text": "Of course. First wash the rice well.", "translation": "حتماً. اول برنج را خوب بشور."}, {"speaker": "Jack", "text": "How much water do I need?", "translation": "چقدر آب لازم دارم؟"}, {"speaker": "Mary", "text": "Two cups of water for one cup of rice.", "translation": "برای یک پیمانه برنج، دو پیمانه آب."}, {"speaker": "Jack", "text": "And then?", "translation": "و بعدش؟"}, {"speaker": "Mary", "text": "Cook it on low heat for twenty minutes. Don't open the lid.", "translation": "روی حرارت کم بیست دقیقه بپز. درش را باز نکن."}, {"speaker": "Jack", "text": "Should I add salt?", "translation": "نمک اضافه کنم؟"}, {"speaker": "Mary", "text": "Yes, a little salt makes it taste better.", "translation": "بله، کمی نمک طعمش را بهتر می‌کند."}], "questions": [{"question": "How much water for one cup of rice?", "options": ["One cup", "Three cups", "Two cups", "Half a cup"], "correctIndex": 2, "explanation": "Two cups of water for one cup of rice."}, {"question": "How long does it cook?", "options": ["Ten minutes", "An hour", "Five minutes", "Twenty minutes on low heat"], "correctIndex": 3, "explanation": "Cook for twenty minutes on low heat."}]}], "A2": [{"id": "conv_a2_01", "type": "conversation", "title": "Conversation: Checking In at a Hotel", "titleFa": "پذیرش در هتل", "level": "A2", "wordCount": 74, "text": "Jack: Good evening. I have a reservation under the name Jack Smith.\nMary: Let me check... Yes, a double room for three nights.\nJack: Perfect. Does the room have a sea view?\nMary: Yes, on the fifth floor. Breakfast is included.\nJack: What time is breakfast served?\nMary: From seven to ten in the dining room.\nJack: Thank you. Could I have a wake-up call at six tomorrow?\nMary: Of course. Enjoy your stay!", "turns": [{"speaker": "Jack", "text": "Good evening. I have a reservation under the name Jack Smith.", "translation": "عصر بخیر. من به نام جک اسمیت رزرو دارم."}, {"speaker": "Mary", "text": "Let me check... Yes, a double room for three nights.", "translation": "بگذارید چک کنم... بله، یک اتاق دوتخته برای سه شب."}, {"speaker": "Jack", "text": "Perfect. Does the room have a sea view?", "translation": "عالی است. اتاق رو به دریا است؟"}, {"speaker": "Mary", "text": "Yes, on the fifth floor. Breakfast is included.", "translation": "بله، در طبقه پنجم. صبحانه شامل است."}, {"speaker": "Jack", "text": "What time is breakfast served?", "translation": "صبحانه چه ساعتی سرو می‌شود؟"}, {"speaker": "Mary", "text": "From seven to ten in the dining room.", "translation": "از ساعت هفت تا ده در سالن غذاخوری."}, {"speaker": "Jack", "text": "Thank you. Could I have a wake-up call at six tomorrow?", "translation": "ممنون. می‌توانم فردا ساعت شش بیدارباش داشته باشم؟"}, {"speaker": "Mary", "text": "Of course. Enjoy your stay!", "translation": "حتماً. از اقامتتان لذت ببرید!"}], "questions": [{"question": "How many nights is Jack staying?", "options": ["Two nights", "Three nights", "Five nights", "One night"], "correctIndex": 1, "explanation": "A double room for three nights."}, {"question": "What is included in the price?", "options": ["A taxi", "Lunch", "Breakfast", "Internet only"], "correctIndex": 2, "explanation": "Breakfast is included."}]}, {"id": "conv_a2_02", "type": "conversation", "title": "Conversation: A Job Interview", "titleFa": "مصاحبه کاری", "level": "A2", "wordCount": 82, "text": "Jack: Thanks for inviting me today. I'm happy to be here.\nMary: Welcome, Jack. Could you tell us about yourself?\nJack: I have three years of experience in customer service.\nMary: What are your strongest skills?\nJack: I'm patient, organized, and I work well in a team.\nMary: Why do you want to work for our company?\nJack: Because your company is growing, and I want to learn new things.\nMary: Great. When could you start if we offer you the job?", "turns": [{"speaker": "Jack", "text": "Thanks for inviting me today. I'm happy to be here.", "translation": "ممنون که امروز دعوتم کردید. خوشحالم که اینجا هستم."}, {"speaker": "Mary", "text": "Welcome, Jack. Could you tell us about yourself?", "translation": "خوش آمدید جک. می‌توانید درباره خودتان بگویید؟"}, {"speaker": "Jack", "text": "I have three years of experience in customer service.", "translation": "سه سال سابقه در خدمات مشتری دارم."}, {"speaker": "Mary", "text": "What are your strongest skills?", "translation": "قوی‌ترین مهارت‌هایتان چیست؟"}, {"speaker": "Jack", "text": "I'm patient, organized, and I work well in a team.", "translation": "صبور و منظم هستم و خوب کار تیمی می‌کنم."}, {"speaker": "Mary", "text": "Why do you want to work for our company?", "translation": "چرا می‌خواهید برای شرکت ما کار کنید؟"}, {"speaker": "Jack", "text": "Because your company is growing, and I want to learn new things.", "translation": "چون شرکت شما در حال رشد است و می‌خواهم چیزهای جدید یاد بگیرم."}, {"speaker": "Mary", "text": "Great. When could you start if we offer you the job?", "translation": "عالی است. اگر شغل را به شما بدهیم، کی می‌توانید شروع کنید؟"}], "questions": [{"question": "How much experience does Jack have?", "options": ["Five years", "One year", "Three years", "No experience"], "correctIndex": 2, "explanation": "Three years in customer service."}, {"question": "What does Jack say are his strengths?", "options": ["Fast driver", "Good at football", "Speaks five languages", "Patient, organized, good team worker"], "correctIndex": 3, "explanation": "He is patient, organized and works well in a team."}]}, {"id": "conv_a2_03", "type": "conversation", "title": "Conversation: Viewing a Flat to Rent", "titleFa": "بازدید از آپارتمان اجاره‌ای", "level": "A2", "wordCount": 69, "text": "Jack: Hi Mary, thanks for showing me the flat.\nMary: Of course. This is the living room, and the kitchen is through there.\nJack: It's bright. Is it furnished?\nMary: Yes, it comes with a sofa, a table and a washing machine.\nJack: How much is the rent each month?\nMary: Nine hundred dollars, including heating.\nJack: Is there parking nearby?\nMary: Yes, there's a garage behind the building.", "turns": [{"speaker": "Jack", "text": "Hi Mary, thanks for showing me the flat.", "translation": "سلام ماری، ممنون که آپارتمان را به من نشان دادی."}, {"speaker": "Mary", "text": "Of course. This is the living room, and the kitchen is through there.", "translation": "حتماً. این اتاق نشیمن است و آشپزخانه آن طرف است."}, {"speaker": "Jack", "text": "It's bright. Is it furnished?", "translation": "روشن است. مبله است؟"}, {"speaker": "Mary", "text": "Yes, it comes with a sofa, a table and a washing machine.", "translation": "بله، با مبل، میز و ماشین لباسشویی می‌آید."}, {"speaker": "Jack", "text": "How much is the rent each month?", "translation": "اجاره ماهانه چقدر است؟"}, {"speaker": "Mary", "text": "Nine hundred dollars, including heating.", "translation": "۹۰۰ دلار، شامل گرمایش."}, {"speaker": "Jack", "text": "Is there parking nearby?", "translation": "نزدیک اینجا پارکینگ هست؟"}, {"speaker": "Mary", "text": "Yes, there's a garage behind the building.", "translation": "بله، پشت ساختمان یک گاراژ هست."}], "questions": [{"question": "What furniture comes with the flat?", "options": ["A piano and a TV", "Beds only", "Nothing", "Sofa, table and washing machine"], "correctIndex": 3, "explanation": "It comes with a sofa, a table and a washing machine."}, {"question": "When can Jack move in?", "options": ["Not mentioned", "Immediately", "Next year", "In ten years"], "correctIndex": 0, "explanation": "Rent and parking are discussed, not the move-in date."}]}, {"id": "conv_a2_04", "type": "conversation", "title": "Conversation: Changing a Train Ticket", "titleFa": "تعویض بلیت قطار", "level": "A2", "wordCount": 75, "text": "Jack: Hello, I need to change my train ticket, please.\nMary: Of course. When would you like to travel instead?\nJack: On Friday morning, not Thursday evening.\nMary: There is a train at nine fifteen on Friday.\nJack: That's fine. Is there an extra charge?\nMary: No, you can change it for free at this counter.\nJack: And do I keep the same seat?\nMary: You'll get a new seat number on the new ticket.", "turns": [{"speaker": "Jack", "text": "Hello, I need to change my train ticket, please.", "translation": "سلام، باید بلیتم قطارم را عوض کنم لطفاً."}, {"speaker": "Mary", "text": "Of course. When would you like to travel instead?", "translation": "حتماً. به جای آن کی می‌خواهید سفر کنید؟"}, {"speaker": "Jack", "text": "On Friday morning, not Thursday evening.", "translation": "صبح جمعه، نه عصر پنجشنبه."}, {"speaker": "Mary", "text": "There is a train at nine fifteen on Friday.", "translation": "صبح جمعه قطاری ساعت نه و ربع هست."}, {"speaker": "Jack", "text": "That's fine. Is there an extra charge?", "translation": "اشکالی ندارد. هزینه اضافی دارد؟"}, {"speaker": "Mary", "text": "No, you can change it for free at this counter.", "translation": "نه، می‌توانید همین‌جا رایگان عوضش کنید."}, {"speaker": "Jack", "text": "And do I keep the same seat?", "translation": "و صندلی من همان قبلی می‌ماند؟"}, {"speaker": "Mary", "text": "You'll get a new seat number on the new ticket.", "translation": "روی بلیت جدید شماره صندلی جدید می‌گیرید."}], "questions": [{"question": "When does Jack want to travel instead?", "options": ["Friday morning", "Thursday evening", "Monday night", "Saturday noon"], "correctIndex": 0, "explanation": "He wants Friday morning, not Thursday."}, {"question": "Is there an extra charge?", "options": ["Yes, fifty dollars", "No, it is free to change", "Yes, ten dollars", "He pays double"], "correctIndex": 1, "explanation": "He can change it for free."}]}, {"id": "conv_a2_05", "type": "conversation", "title": "Conversation: Opening a Bank Account", "titleFa": "باز کردن حساب بانکی", "level": "A2", "wordCount": 78, "text": "Jack: I'd like to open a bank account, please.\nMary: Certainly. Do you have your passport with you?\nJack: Yes, here it is. Do I need anything else?\nMary: Your passport is enough to start. Please fill in this form.\nJack: Can I also get a debit card?\nMary: Yes, the card will arrive by post in a week.\nJack: Is there a monthly fee?\nMary: No fee for students. You just need to keep a minimum balance.", "turns": [{"speaker": "Jack", "text": "I'd like to open a bank account, please.", "translation": "می‌خواهم یک حساب بانکی باز کنم لطفاً."}, {"speaker": "Mary", "text": "Certainly. Do you have your passport with you?", "translation": "حتماً. پاسپورتتان را همراه دارید؟"}, {"speaker": "Jack", "text": "Yes, here it is. Do I need anything else?", "translation": "بله، بفرمایید. چیز دیگری هم لازم دارم؟"}, {"speaker": "Mary", "text": "Your passport is enough to start. Please fill in this form.", "translation": "پاسپورت شما برای شروع کافی است. لطفاً این فرم را پر کنید."}, {"speaker": "Jack", "text": "Can I also get a debit card?", "translation": "می‌توانم کارت نقدی هم بگیرم؟"}, {"speaker": "Mary", "text": "Yes, the card will arrive by post in a week.", "translation": "بله، کارت ظرف یک هفته با پست می‌رسد."}, {"speaker": "Jack", "text": "Is there a monthly fee?", "translation": "کارمزد ماهانه دارد؟"}, {"speaker": "Mary", "text": "No fee for students. You just need to keep a minimum balance.", "translation": "برای دانشجویان کارمزد ندارد. فقط باید حداقل موجودی را نگه دارید."}], "questions": [{"question": "What document does Jack need?", "options": ["A driver's license", "His passport", "A school report", "A birth certificate"], "correctIndex": 1, "explanation": "His passport is enough to start."}, {"question": "When will the debit card arrive?", "options": ["Tomorrow at the bank", "In a month", "In a week by post", "Never"], "correctIndex": 2, "explanation": "The card will arrive by post in a week."}]}, {"id": "conv_a2_06", "type": "conversation", "title": "Conversation: Booking a Table at a Restaurant", "titleFa": "رزرو میز در رستوران", "level": "A2", "wordCount": 67, "text": "Jack: Hello, I'd like to book a table for two tonight.\nMary: Of course. What time would you like?\nJack: At seven thirty, if possible.\nMary: That's fine. And under what name?\nJack: Under Jack Wilson, please.\nMary: One more thing: my friend is allergic to nuts.\nJack: Thank you for telling us. I'll make a note for the kitchen.\nMary: Great, see you at seven thirty.", "turns": [{"speaker": "Jack", "text": "Hello, I'd like to book a table for two tonight.", "translation": "سلام، می‌خواهم برای امشب یک میز دو نفره رزرو کنم."}, {"speaker": "Mary", "text": "Of course. What time would you like?", "translation": "حتماً. چه ساعتی می‌خواهید؟"}, {"speaker": "Jack", "text": "At seven thirty, if possible.", "translation": "اگر ممکن باشد، ساعت هفت و نیم."}, {"speaker": "Mary", "text": "That's fine. And under what name?", "translation": "اشکالی ندارد. به چه نامی؟"}, {"speaker": "Jack", "text": "Under Jack Wilson, please.", "translation": "به نام جک ویلسون، لطفاً."}, {"speaker": "Mary", "text": "One more thing: my friend is allergic to nuts.", "translation": "یک چیز دیگر: دوستم به آجیل حساسیت دارد."}, {"speaker": "Jack", "text": "Thank you for telling us. I'll make a note for the kitchen.", "translation": "ممنون که گفتید. برای آشپزخانه یادداشت می‌کنم."}, {"speaker": "Mary", "text": "Great, see you at seven thirty.", "translation": "عالی است، ساعت هفت و نیم می‌بینمتان."}], "questions": [{"question": "For how many people is the table?", "options": ["Four people", "Six people", "Two people", "One person"], "correctIndex": 2, "explanation": "A table for two tonight."}, {"question": "What should the kitchen know?", "options": ["She wants spicy food", "She is vegetarian", "She hates fish", "Mary's friend is allergic to nuts"], "correctIndex": 3, "explanation": "The kitchen is told about the nut allergy."}]}, {"id": "conv_a2_07", "type": "conversation", "title": "Conversation: Asking a Stranger for Help", "titleFa": "کمک خواستن از یک غریبه", "level": "A2", "wordCount": 67, "text": "Jack: Excuse me, I've lost my way. Could you help me?\nMary: Of course. Where are you trying to go?\nJack: I'm looking for the city museum.\nMary: It's about ten minutes from here. Go straight ahead.\nJack: Should I turn anywhere?\nMary: Turn right at the station, and you'll see it.\nJack: Thank you very much. I really appreciate it.\nMary: You're welcome. Enjoy the museum!", "turns": [{"speaker": "Jack", "text": "Excuse me, I've lost my way. Could you help me?", "translation": "ببخشید، راهم را گم کرده‌ام. می‌توانید کمکم کنید؟"}, {"speaker": "Mary", "text": "Of course. Where are you trying to go?", "translation": "حتماً. می‌خواهید به کجا بروید؟"}, {"speaker": "Jack", "text": "I'm looking for the city museum.", "translation": "دنبال موزه شهر هستم."}, {"speaker": "Mary", "text": "It's about ten minutes from here. Go straight ahead.", "translation": "از اینجا حدود ده دقیقه است. مستقیم بروید."}, {"speaker": "Jack", "text": "Should I turn anywhere?", "translation": "باید جایی بپیچم؟"}, {"speaker": "Mary", "text": "Turn right at the station, and you'll see it.", "translation": "در ایستگاه به راست بپیچید و آن را می‌بینید."}, {"speaker": "Jack", "text": "Thank you very much. I really appreciate it.", "translation": "خیلی ممنونم. واقعاً قدردانم."}, {"speaker": "Mary", "text": "You're welcome. Enjoy the museum!", "translation": "خواهش می‌کنم. از موزه لذت ببرید!"}], "questions": [{"question": "What is Jack looking for?", "options": ["The airport", "A hotel", "The station", "The city museum"], "correctIndex": 3, "explanation": "He is looking for the city museum."}, {"question": "Where does he turn?", "options": ["Right at the station", "Left at the hotel", "Nowhere", "At the park"], "correctIndex": 0, "explanation": "Turn right at the station."}]}, {"id": "conv_a2_08", "type": "conversation", "title": "Conversation: The Dentist Appointment", "titleFa": "وقت دندانپزشکی", "level": "A2", "wordCount": 73, "text": "Jack: Hello, I have an appointment with Dr. Lee at ten.\nMary: Please take a seat. The doctor will be with you shortly.\nJack: Thank you. My tooth hurts when I eat cold food.\nMary: How long has it hurt?\nJack: About a week. It gets worse every day.\nMary: The dentist will check it now. Please come in.\nJack: Will it hurt a lot?\nMary: Don't worry, the doctor is very gentle.", "turns": [{"speaker": "Jack", "text": "Hello, I have an appointment with Dr. Lee at ten.", "translation": "سلام، من ساعت ده با دکتر لی وقت دارم."}, {"speaker": "Mary", "text": "Please take a seat. The doctor will be with you shortly.", "translation": "لطفاً بنشینید. دکتر کمی دیگر پیش شما خواهد بود."}, {"speaker": "Jack", "text": "Thank you. My tooth hurts when I eat cold food.", "translation": "ممنون. وقتی غذای سرد می‌خورم، دنداندرد دارم."}, {"speaker": "Mary", "text": "How long has it hurt?", "translation": "چقدر است که درد دارد؟"}, {"speaker": "Jack", "text": "About a week. It gets worse every day.", "translation": "حدود یک هفته. هر روز بدتر می‌شود."}, {"speaker": "Mary", "text": "The dentist will check it now. Please come in.", "translation": "دندانپزشک الان آن را بررسی می‌کند. لطفاً بفرمایید داخل."}, {"speaker": "Jack", "text": "Will it hurt a lot?", "translation": "خیلی درد می‌کند؟"}, {"speaker": "Mary", "text": "Don't worry, the doctor is very gentle.", "translation": "نگران نباشید، دکتر خیلی ملایم است."}], "questions": [{"question": "What is Jack's problem?", "options": ["His tooth hurts with cold food", "His back hurts", "He broke his arm", "He has a fever"], "correctIndex": 0, "explanation": "His tooth hurts when he eats cold food."}, {"question": "How long has it hurt?", "options": ["A month", "About a week", "One day", "A year"], "correctIndex": 1, "explanation": "About a week."}]}, {"id": "conv_a2_09", "type": "conversation", "title": "Conversation: Helping a Friend Move House", "titleFa": "کمک به دوست برای اسباب‌کشی", "level": "A2", "wordCount": 70, "text": "Jack: I'm moving house on Saturday. Can you help me, Jack?\nMary: Of course! What time should I come?\nJack: Around nine in the morning would be great.\nMary: What should I bring?\nJack: Just yourself, and maybe some boxes if you have.\nMary: No problem. I'll hire a van for the afternoon.\nJack: That's very kind. I'll make lunch for us.\nMary: Perfect, it's a plan. See you Saturday!", "turns": [{"speaker": "Jack", "text": "I'm moving house on Saturday. Can you help me, Jack?", "translation": "شنبه دارم اسباب‌کشی می‌کنم. می‌توانی کمکم کنی جک؟"}, {"speaker": "Mary", "text": "Of course! What time should I come?", "translation": "حتماً! چه ساعتی بیایم؟"}, {"speaker": "Jack", "text": "Around nine in the morning would be great.", "translation": "حدود ساعت نه صبح عالی می‌شود."}, {"speaker": "Mary", "text": "What should I bring?", "translation": "چه چیزی بیاورم؟"}, {"speaker": "Jack", "text": "Just yourself, and maybe some boxes if you have.", "translation": "فقط خودت را، و اگر داری چند جعبه."}, {"speaker": "Mary", "text": "No problem. I'll hire a van for the afternoon.", "translation": "اشکالی ندارد. برای بعدازظهر یک ون اجاره می‌کنم."}, {"speaker": "Jack", "text": "That's very kind. I'll make lunch for us.", "translation": "خیلی لطف داری. برایمان ناهار درست می‌کنم."}, {"speaker": "Mary", "text": "Perfect, it's a plan. See you Saturday!", "translation": "عالی است، برنامه همین است. شنبه می‌بینمت!"}], "questions": [{"question": "When is Mary moving?", "options": ["On Sunday", "On Saturday", "Next month", "Today"], "correctIndex": 1, "explanation": "She is moving on Saturday."}, {"question": "What will Jack hire?", "options": ["A truck", "A bicycle", "A van for the afternoon", "A boat"], "correctIndex": 2, "explanation": "Jack will hire a van."}]}, {"id": "conv_a2_10", "type": "conversation", "title": "Conversation: Parents' Evening at School", "titleFa": "جلسه اولیا در مدرسه", "level": "A2", "wordCount": 86, "text": "Jack: Thank you for coming this evening, Mr. Wilson.\nMary: Thank you, Mary. How is my son doing in class?\nJack: He's doing well in maths, but he's quiet in group work.\nMary: Does he have problems with his homework?\nJack: No, he always hands it in on time. His reading is excellent.\nMary: That's good to hear. What can we do to help him speak more?\nJack: Encourage him to join the after-school drama club.\nMary: I'll talk to him about it tonight. Thank you.", "turns": [{"speaker": "Jack", "text": "Thank you for coming this evening, Mr. Wilson.", "translation": "ممنون که امشب آمدید، آقای ویلسون."}, {"speaker": "Mary", "text": "Thank you, Mary. How is my son doing in class?", "translation": "ممنون ماری. پسرم در کلاس چطور پیش می‌رود؟"}, {"speaker": "Jack", "text": "He's doing well in maths, but he's quiet in group work.", "translation": "در ریاضی خوب است، ولی در کار گروهی ساکت است."}, {"speaker": "Mary", "text": "Does he have problems with his homework?", "translation": "در تکالیفش مشکلی دارد؟"}, {"speaker": "Jack", "text": "No, he always hands it in on time. His reading is excellent.", "translation": "نه، همیشه سر وقت تحویل می‌دهد. کتاب خواندنش عالی است."}, {"speaker": "Mary", "text": "That's good to hear. What can we do to help him speak more?", "translation": "خوب است که می‌شنوم. برای اینکه بیشتر صحبت کند چه می‌توانیم بکنیم؟"}, {"speaker": "Jack", "text": "Encourage him to join the after-school drama club.", "translation": "تشویقش کنید به باشگاه تئاتر بعد از مدرسه بپیوندد."}, {"speaker": "Mary", "text": "I'll talk to him about it tonight. Thank you.", "translation": "امشب با او درباره‌اش صحبت می‌کنم. ممنونم."}], "questions": [{"question": "In which subject is Jack's son doing well?", "options": ["History", "Art", "Maths", "Geography"], "correctIndex": 2, "explanation": "He is doing well in maths."}, {"question": "What activity does the teacher suggest?", "options": ["Football team", "Chess club", "Science fair", "After-school drama club"], "correctIndex": 3, "explanation": "She suggests the drama club."}]}], "B1": [{"id": "conv_b1_01", "type": "conversation", "title": "Conversation: Rescheduling a Business Meeting", "titleFa": "جابه‌جا کردن جلسه کاری", "level": "B1", "wordCount": 82, "text": "Jack: Mary, I'm afraid I can't make our meeting tomorrow at ten.\nMary: What's happened? Is everything all right?\nJack: My train from Chicago is delayed, and I won't arrive until noon.\nMary: No problem. Shall we move it to Thursday morning?\nJack: That would be perfect. Does eleven still work for you?\nMary: Yes. I'll send a new invitation with the updated time.\nJack: Thank you, I really appreciate your flexibility.\nMary: Not at all. Safe travels, and see you Thursday!", "turns": [{"speaker": "Jack", "text": "Mary, I'm afraid I can't make our meeting tomorrow at ten.", "translation": "مری، متأسفانه نمی‌توانم فردا ساعت ده در جلسه حاضر شوم."}, {"speaker": "Mary", "text": "What's happened? Is everything all right?", "translation": "چه شده؟ همه چیز مرتب است؟"}, {"speaker": "Jack", "text": "My train from Chicago is delayed, and I won't arrive until noon.", "translation": "قطارم از شیکاگو تأخیر دارد و تا ظهر نمی‌رسم."}, {"speaker": "Mary", "text": "No problem. Shall we move it to Thursday morning?", "translation": "اشکالی ندارد. آن را به پنجشنبه صبح منتقل کنیم؟"}, {"speaker": "Jack", "text": "That would be perfect. Does eleven still work for you?", "translation": "عالی می‌شود. ساعت یازده هنوز برایت مناسب است؟"}, {"speaker": "Mary", "text": "Yes. I'll send a new invitation with the updated time.", "translation": "بله. دعوت جدید را با زمان تازه می‌فرستم."}, {"speaker": "Jack", "text": "Thank you, I really appreciate your flexibility.", "translation": "ممنونم، واقعاً از انعطاف‌پذیری‌ات سپاسگزارم."}, {"speaker": "Mary", "text": "Not at all. Safe travels, and see you Thursday!", "translation": "خواهش می‌کنم. سفر خوبی داشته باشی، پنجشنبه می‌بینمت!"}], "questions": [{"question": "Why can't Jack attend tomorrow's meeting?", "options": ["He is ill", "His train is delayed", "He forgot", "The office is closed"], "correctIndex": 1, "explanation": "His train from Chicago is delayed."}, {"question": "When is the new meeting?", "options": ["Friday at ten", "Tomorrow at noon", "Thursday at eleven", "Monday morning"], "correctIndex": 2, "explanation": "They move it to Thursday morning, eleven."}]}, {"id": "conv_b1_02", "type": "conversation", "title": "Conversation: Returning a Faulty Laptop", "titleFa": "بازگرداندن لپ‌تاپ معیوب", "level": "B1", "wordCount": 88, "text": "Jack: Hello, I bought this laptop here last month, but it keeps shutting down.\nMary: I'm sorry to hear that. Do you have the receipt?\nJack: Yes, I brought it with me. It also gets very hot.\nMary: Let me take a look... I can see the problem. We'll repair it for free.\nJack: How long will the repair take?\nMary: About a week. We'll call you when it's ready.\nJack: And if it happens again?\nMary: Then you can get a full refund. Here's your repair ticket.", "turns": [{"speaker": "Jack", "text": "Hello, I bought this laptop here last month, but it keeps shutting down.", "translation": "سلام، این لپ‌تاپ را ماه گذشته اینجا خریده‌ام، اما مدام خاموش می‌شود."}, {"speaker": "Mary", "text": "I'm sorry to hear that. Do you have the receipt?", "translation": "متأسفم که این‌طور شده. رسید را دارید؟"}, {"speaker": "Jack", "text": "Yes, I brought it with me. It also gets very hot.", "translation": "بله، همراهم آورده‌ام. خیلی هم داغ می‌شود."}, {"speaker": "Mary", "text": "Let me take a look... I can see the problem. We'll repair it for free.", "translation": "بگذارید نگاهی بیندازم... مشکل را می‌بینم. رایگان تعمیرش می‌کنیم."}, {"speaker": "Jack", "text": "How long will the repair take?", "translation": "تعمیر چقدر طول می‌کشد؟"}, {"speaker": "Mary", "text": "About a week. We'll call you when it's ready.", "translation": "حدود یک هفته. وقتی آماده شد تماس می‌گیریم."}, {"speaker": "Jack", "text": "And if it happens again?", "translation": "و اگر دوباره اتفاق افتاد چه؟"}, {"speaker": "Mary", "text": "Then you can get a full refund. Here's your repair ticket.", "translation": "آن‌وقت می‌توانید کامل پولتان را پس بگیرید. بفرمایید بلیت تعمیرتان."}], "questions": [{"question": "What is wrong with the laptop?", "options": ["The screen is broken", "The keyboard is missing", "It shuts down and gets hot", "It has no battery"], "correctIndex": 2, "explanation": "It keeps shutting down and gets hot."}, {"question": "What if the problem happens again?", "options": ["Nothing", "A new phone", "A discount", "A full refund"], "correctIndex": 3, "explanation": "Then he can get a full refund."}]}, {"id": "conv_b1_03", "type": "conversation", "title": "Conversation: Sorting Out a Leaking Tap", "titleFa": "رسیدگی به شیر آب چکه‌کننده", "level": "B1", "wordCount": 93, "text": "Jack: Hi Mary, sorry to bother you, but there's a leak under my kitchen sink.\nMary: Oh no, thanks for telling me quickly. Is water everywhere?\nJack: Not everywhere, but it's dripping constantly and the cabinet is wet.\nMary: I'll send a plumber tomorrow morning between nine and eleven.\nJack: Do I need to be at home?\nMary: Please, if you can. He may need access to the pipe under the sink.\nJack: Of course, I'll take the morning off work.\nMary: Thank you, Jack. I'll let you know the plumber's name tonight.", "turns": [{"speaker": "Jack", "text": "Hi Mary, sorry to bother you, but there's a leak under my kitchen sink.", "translation": "سلام مری، ببخشید مزاحم می‌شوم، ولی زیر سینک آشپزخانه‌ام نشتی هست."}, {"speaker": "Mary", "text": "Oh no, thanks for telling me quickly. Is water everywhere?", "translation": "اوه نه، ممنون که سریع گفتی. آب همه جا را گرفته؟"}, {"speaker": "Jack", "text": "Not everywhere, but it's dripping constantly and the cabinet is wet.", "translation": "نه همه جا، اما مدام چکه می‌کند و کابینت خیس شده."}, {"speaker": "Mary", "text": "I'll send a plumber tomorrow morning between nine and eleven.", "translation": "فردا صبح بین ساعت نه تا یازده یک لوله‌کش می‌فرستم."}, {"speaker": "Jack", "text": "Do I need to be at home?", "translation": "لازم است در خانه باشم؟"}, {"speaker": "Mary", "text": "Please, if you can. He may need access to the pipe under the sink.", "translation": "لطفاً، اگر می‌توانی. ممکن است به لوله زیر سینک دسترسی لازم داشته باشد."}, {"speaker": "Jack", "text": "Of course, I'll take the morning off work.", "translation": "حتماً، صبح را از سر کار مرخصی می‌گیرم."}, {"speaker": "Mary", "text": "Thank you, Jack. I'll let you know the plumber's name tonight.", "translation": "ممنون جک. امشب نام لوله‌کش را به تو می‌گویم."}], "questions": [{"question": "Where is the leak?", "options": ["In the bathroom", "On the roof", "In the garden", "Under the kitchen sink"], "correctIndex": 3, "explanation": "The leak is under the kitchen sink."}, {"question": "When will the plumber come?", "options": ["Tomorrow morning, nine to eleven", "Today at noon", "Friday afternoon", "Next week"], "correctIndex": 0, "explanation": "Tomorrow morning between nine and eleven."}]}, {"id": "conv_b1_04", "type": "conversation", "title": "Conversation: Planning a Study Group Project", "titleFa": "برنامه‌ریزی پروژه گروهی درسی", "level": "B1", "wordCount": 87, "text": "Jack: We need to finish our history project by next Monday, Mary.\nMary: You're right. I've hardly started. Let's divide the work.\nJack: Good idea. I'll write the introduction and find the photos.\nMary: I'll do the second part and make the slides.\nJack: Can we meet at the library on Wednesday after school?\nMary: Yes, at four. Bring your notes, and I'll bring my laptop.\nJack: Perfect. Let's also agree to finish our parts by Friday.\nMary: Agreed. That leaves the weekend to check everything together.", "turns": [{"speaker": "Jack", "text": "We need to finish our history project by next Monday, Mary.", "translation": "باید پروژه تاریخ‌مان را تا دوشنبه آینده تمام کنیم مری."}, {"speaker": "Mary", "text": "You're right. I've hardly started. Let's divide the work.", "translation": "درست می‌گویی. من تقریباً شروع نکرده‌ام. کار را تقسیم کنیم."}, {"speaker": "Jack", "text": "Good idea. I'll write the introduction and find the photos.", "translation": "ایده خوبی است. من مقدمه را می‌نویسم و عکس‌ها را پیدا می‌کنم."}, {"speaker": "Mary", "text": "I'll do the second part and make the slides.", "translation": "من بخش دوم را انجام می‌دهم و اسلایدها را می‌سازم."}, {"speaker": "Jack", "text": "Can we meet at the library on Wednesday after school?", "translation": "می‌توانیم چهارشنبه بعد از مدرسه در کتابخانه ملاقات کنیم؟"}, {"speaker": "Mary", "text": "Yes, at four. Bring your notes, and I'll bring my laptop.", "translation": "بله، ساعت چهار. یادداشت‌هایت را بیاور، من لپ‌تاپم را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let's also agree to finish our parts by Friday.", "translation": "عالی است. توافق کنیم تا جمعه کارهایمان را تمام کنیم."}, {"speaker": "Mary", "text": "Agreed. That leaves the weekend to check everything together.", "translation": "موافقم. آن‌وقت آخر هفته را داریم با هم همه چیز را چک کنیم."}], "questions": [{"question": "What is the project about?", "options": ["History", "Science", "English", "Maths"], "correctIndex": 0, "explanation": "It is a history project."}, {"question": "When will they meet at the library?", "options": ["Monday morning", "Wednesday at four", "Friday evening", "Tuesday at noon"], "correctIndex": 1, "explanation": "Wednesday at four."}]}, {"id": "conv_b1_05", "type": "conversation", "title": "Conversation: Getting a Car Repair Quote", "titleFa": "گرفتن قیمت تعمیر خودرو", "level": "B1", "wordCount": 92, "text": "Jack: Hello, my car makes a strange noise when I brake.\nMary: That could be the brake pads. Let me check the car first.\nJack: How much would it cost to fix, approximately?\nMary: If it's just the pads, around two hundred dollars. We'll know more after checking.\nJack: How long will it take?\nMary: We can do it today if you leave the car until lunch.\nJack: All right. Can I walk to the café and come back at one?\nMary: Of course. We'll call you if we find anything serious.", "turns": [{"speaker": "Jack", "text": "Hello, my car makes a strange noise when I brake.", "translation": "سلام، ماشینم وقتی ترمز می‌گیرم صدای عجیبی می‌دهد."}, {"speaker": "Mary", "text": "That could be the brake pads. Let me check the car first.", "translation": "ممکن است لنت ترمز باشد. بگذارید اول ماشین را چک کنم."}, {"speaker": "Jack", "text": "How much would it cost to fix, approximately?", "translation": "تقریباً چقدر هزینه دارد درست کردنش؟"}, {"speaker": "Mary", "text": "If it's just the pads, around two hundred dollars. We'll know more after checking.", "translation": "اگر فقط لنت باشد، حدود ۲۰۰ دلار. بعد از چک کردن بیشتر می‌دانیم."}, {"speaker": "Jack", "text": "How long will it take?", "translation": "چقدر طول می‌کشد؟"}, {"speaker": "Mary", "text": "We can do it today if you leave the car until lunch.", "translation": "اگر ماشین را تا ناهار اینجا بگذاری، امروز انجامش می‌دهیم."}, {"speaker": "Jack", "text": "All right. Can I walk to the café and come back at one?", "translation": "باشه. می‌توانم تا کافه پیاده بروم و ساعت یک برگردم؟"}, {"speaker": "Mary", "text": "Of course. We'll call you if we find anything serious.", "translation": "حتماً. اگر چیز جدی‌ای پیدا کنیم تماس می‌گیریم."}], "questions": [{"question": "What noise does the car make?", "options": ["When starting", "When braking", "When turning", "All the time"], "correctIndex": 1, "explanation": "A strange noise when he brakes."}, {"question": "When can the repair be done?", "options": ["Next week", "Tomorrow only", "Today, by lunch", "In a month"], "correctIndex": 2, "explanation": "It can be done today if he leaves the car until lunch."}]}, {"id": "conv_b1_06", "type": "conversation", "title": "Conversation: Preparing for a Visa Interview", "titleFa": "آماده شدن برای مصاحبه ویزا", "level": "B1", "wordCount": 85, "text": "Jack: I'm a bit nervous about my visa interview tomorrow, Mary.\nMary: That's completely normal. Have you prepared your documents?\nJack: Yes, my passport, bank statements and university letter are in one folder.\nMary: Good. Just answer honestly and don't worry if they ask twice.\nJack: What if they ask why I want to study there?\nMary: Explain your plans clearly: your course, and what you'll do afterwards.\nJack: Thanks, that helps. I'll practise my answers tonight.\nMary: You'll be fine, Jack. Good luck tomorrow!", "turns": [{"speaker": "Jack", "text": "I'm a bit nervous about my visa interview tomorrow, Mary.", "translation": "کمی برای مصاحبه ویزای فردایم عصبی هستم مری."}, {"speaker": "Mary", "text": "That's completely normal. Have you prepared your documents?", "translation": "کاملاً طبیعی است. مدارکت را آماده کرده‌ای؟"}, {"speaker": "Jack", "text": "Yes, my passport, bank statements and university letter are in one folder.", "translation": "بله، پاسپورت، صورت‌حساب بانکی و نامه دانشگاهم در یک پوشه است."}, {"speaker": "Mary", "text": "Good. Just answer honestly and don't worry if they ask twice.", "translation": "خوب است. فقط صادقانه جواب بده و اگر دو بار پرسیدند نگران نشو."}, {"speaker": "Jack", "text": "What if they ask why I want to study there?", "translation": "اگر بپرسند چرا می‌خواهم آنجا درس بخوانم چه؟"}, {"speaker": "Mary", "text": "Explain your plans clearly: your course, and what you'll do afterwards.", "translation": "برنامه‌ات را روشن توضیح بده: دوره‌ات و بعدش چه کار می‌کنی."}, {"speaker": "Jack", "text": "Thanks, that helps. I'll practise my answers tonight.", "translation": "ممنون، کمکم می‌کند. امشب پاسخ‌هایم را تمرین می‌کنم."}, {"speaker": "Mary", "text": "You'll be fine, Jack. Good luck tomorrow!", "translation": "خوب می‌شود جک. فردا موفق باشی!"}], "questions": [{"question": "What documents has Jack prepared?", "options": ["Only his passport", "A driver's license", "Passport, bank statements and university letter", "Work contract"], "correctIndex": 2, "explanation": "Passport, bank statements and university letter."}, {"question": "What is the main advice?", "options": ["Memorize everything", "Speak very fast", "Bring friends", "Answer honestly and clearly"], "correctIndex": 3, "explanation": "Answer honestly and explain plans clearly."}]}, {"id": "conv_b1_07", "type": "conversation", "title": "Conversation: Volunteering at a Food Bank", "titleFa": "داوطلب شدن در بانک غذا", "level": "B1", "wordCount": 76, "text": "Jack: I signed up to volunteer at the food bank on Saturdays, Mary.\nMary: That's wonderful! What will you do there?\nJack: Mostly packing boxes for families who need food.\nMary: How many hours a week?\nJack: About four hours, from nine to one.\nMary: Can I join you next week? I'd like to help too.\nJack: Of course! I'll send you the registration link tonight.\nMary: Great. It'll be nice to do something useful together.", "turns": [{"speaker": "Jack", "text": "I signed up to volunteer at the food bank on Saturdays, Mary.", "translation": "ثبت‌نام کرده‌ام شنبه‌ها در بانک غذا داوطلب شوم مری."}, {"speaker": "Mary", "text": "That's wonderful! What will you do there?", "translation": "عالی است! آنجا چه کاری انجام می‌دهی؟"}, {"speaker": "Jack", "text": "Mostly packing boxes for families who need food.", "translation": "عمدتاً بسته‌بندی جعبه برای خانواده‌های نیازمند."}, {"speaker": "Mary", "text": "How many hours a week?", "translation": "هفته‌ای چند ساعت؟"}, {"speaker": "Jack", "text": "About four hours, from nine to one.", "translation": "حدود چهار ساعت، از نه تا یک."}, {"speaker": "Mary", "text": "Can I join you next week? I'd like to help too.", "translation": "می‌توانم هفته آینده با تو بیایم؟ من هم دوست دارم کمک کنم."}, {"speaker": "Jack", "text": "Of course! I'll send you the registration link tonight.", "translation": "حتماً! امشب لینک ثبت‌نام را برایت می‌فرستم."}, {"speaker": "Mary", "text": "Great. It'll be nice to do something useful together.", "translation": "عالی است. خوب است با هم کار مفیدی انجام دهیم."}], "questions": [{"question": "When does Jack volunteer?", "options": ["On Sundays", "Weekday evenings", "Every day", "On Saturdays, nine to one"], "correctIndex": 3, "explanation": "Saturdays from nine to one."}, {"question": "What does he mostly do?", "options": ["Pack boxes for families", "Cook meals", "Drive a truck", "Clean floors"], "correctIndex": 0, "explanation": "Packing boxes for families."}]}, {"id": "conv_b1_08", "type": "conversation", "title": "Conversation: Dealing with a Noisy Neighbour", "titleFa": "برخورد با همسایه پرسر‌وصدا", "level": "B1", "wordCount": 93, "text": "Jack: Mary, I need your advice about something delicate.\nMary: Of course, what's the problem?\nJack: Your music is very loud late at night, and I have to be up at five.\nMary: Oh, I'm so sorry! I had no idea it was that loud.\nJack: Don't worry, I just wanted to mention it before it became a bigger problem.\nMary: I'll turn it down after ten from now on, I promise.\nJack: Thank you, Mary. I really appreciate it.\nMary: And thanks for telling me nicely instead of complaining to the landlord.", "turns": [{"speaker": "Jack", "text": "Mary, I need your advice about something delicate.", "translation": "مری، درباره موضوع حساسی به مشورت تو نیاز دارم."}, {"speaker": "Mary", "text": "Of course, what's the problem?", "translation": "حتماً، مشکل چیست؟"}, {"speaker": "Jack", "text": "Your music is very loud late at night, and I have to be up at five.", "translation": "موسیقی‌ات شب‌ها خیلی بلند است و من باید ساعت پنج بیدار شوم."}, {"speaker": "Mary", "text": "Oh, I'm so sorry! I had no idea it was that loud.", "translation": "اوه، خیلی متأسفم! نمی‌دانستم این‌قدر بلند است."}, {"speaker": "Jack", "text": "Don't worry, I just wanted to mention it before it became a bigger problem.", "translation": "نگران نباش، فقط خواستم قبل از اینکه بزرگ‌تر شود مطرحش کنم."}, {"speaker": "Mary", "text": "I'll turn it down after ten from now on, I promise.", "translation": "از حالا به بعد بعد از ساعت ده صدایش را کم می‌کنم، قول می‌دهم."}, {"speaker": "Jack", "text": "Thank you, Mary. I really appreciate it.", "translation": "ممنون ماری. واقعاً قدردانم."}, {"speaker": "Mary", "text": "And thanks for telling me nicely instead of complaining to the landlord.", "translation": "و ممنون که به‌جای شکایت به صاحبخانه، مؤدبانه به خودم گفتی."}], "questions": [{"question": "Why is Jack unhappy?", "options": ["The music is loud at night and he rises at five", "The neighbour parties all day", "Music in the morning", "A barking dog"], "correctIndex": 0, "explanation": "Loud late-night music; he must be up at five."}, {"question": "What will Mary do?", "options": ["Move out", "Turn music down after ten", "Play it louder", "Stop all music"], "correctIndex": 1, "explanation": "She promises to turn it down after ten."}]}, {"id": "conv_b1_09", "type": "conversation", "title": "Conversation: Booking a Delayed-Flight Hotel", "titleFa": "رزرو هتل به‌علت تأخیر پرواز", "level": "B1", "wordCount": 86, "text": "Jack: Hello, my flight was cancelled and the airline told me to book a hotel here.\nMary: I'm sorry. Do you have a voucher from the airline?\nJack: Yes, here it is. I need a room for tonight only.\nMary: Perfect, the voucher covers the room and breakfast.\nJack: What time is breakfast tomorrow?\nMary: From six. Your new flight is at eleven, isn't it?\nJack: That's right. Can I leave my suitcase here until eleven?\nMary: Of course, we'll keep it safely behind the desk.", "turns": [{"speaker": "Jack", "text": "Hello, my flight was cancelled and the airline told me to book a hotel here.", "translation": "سلام، پروازم لغو شده و شرکت هواپیمایی گفته اینجا هتل رزرو کنم."}, {"speaker": "Mary", "text": "I'm sorry. Do you have a voucher from the airline?", "translation": "متأسفم. از شرکت هواپیمایی کوپن دارید؟"}, {"speaker": "Jack", "text": "Yes, here it is. I need a room for tonight only.", "translation": "بله، بفرمایید. فقط برای امشب اتاق لازم دارم."}, {"speaker": "Mary", "text": "Perfect, the voucher covers the room and breakfast.", "translation": "عالی است، کوپن اتاق و صبحانه را پوشش می‌دهد."}, {"speaker": "Jack", "text": "What time is breakfast tomorrow?", "translation": "صبحانه فردا چه ساعتی است؟"}, {"speaker": "Mary", "text": "From six. Your new flight is at eleven, isn't it?", "translation": "از ساعت شش. پرواز جدیدتان ساعت یازده است، درست است؟"}, {"speaker": "Jack", "text": "That's right. Can I leave my suitcase here until eleven?", "translation": "درست است. می‌توانم چمدانم را تا ساعت یازده اینجا بگذارم؟"}, {"speaker": "Mary", "text": "Of course, we'll keep it safely behind the desk.", "translation": "حتماً، آن را امن پشت میز نگه می‌داریم."}], "questions": [{"question": "Why does Jack need a hotel?", "options": ["He is on holiday", "His flight was cancelled", "He missed his bus", "He loves hotels"], "correctIndex": 1, "explanation": "His flight was cancelled."}, {"question": "What does the voucher cover?", "options": ["Only breakfast", "A taxi", "Room and breakfast", "Dinner"], "correctIndex": 2, "explanation": "The voucher covers room and breakfast."}]}, {"id": "conv_b1_10", "type": "conversation", "title": "Conversation: Starting a Fitness Routine", "titleFa": "شروع برنامه ورزشی", "level": "B1", "wordCount": 87, "text": "Jack: I want to get fit this year, Mary, but I hate running.\nMary: You don't have to run. Cycling is gentler on your knees.\nJack: That's true. I haven't cycled in years, though.\nMary: We could start with short rides twice a week.\nJack: And what about food? I eat too much fast food.\nMary: Start by cooking at home three days a week. Small steps.\nJack: That sounds doable. Let's go for a ride this Sunday.\nMary: Deal! I'll bring the spare helmet for you.", "turns": [{"speaker": "Jack", "text": "I want to get fit this year, Mary, but I hate running.", "translation": "می‌خواهم امسال متناسب شوم مری، اما از دویدن متنفرم."}, {"speaker": "Mary", "text": "You don't have to run. Cycling is gentler on your knees.", "translation": "لازم نیست بدوی. دوچرخه‌سواری برای زانوهایت ملایم‌تر است."}, {"speaker": "Jack", "text": "That's true. I haven't cycled in years, though.", "translation": "درست است. گرچه سال‌هاست دوچرخه‌سواری نکرده‌ام."}, {"speaker": "Mary", "text": "We could start with short rides twice a week.", "translation": "می‌توانیم با سواری‌های کوتاه هفته‌ای دو بار شروع کنیم."}, {"speaker": "Jack", "text": "And what about food? I eat too much fast food.", "translation": "و غذا چطور؟ خیلی فست‌فود می‌خورم."}, {"speaker": "Mary", "text": "Start by cooking at home three days a week. Small steps.", "translation": "با آشپزی در خانه هفته‌ای سه روز شروع کن. قدم‌های کوچک."}, {"speaker": "Jack", "text": "That sounds doable. Let's go for a ride this Sunday.", "translation": "این شدنی به نظر می‌رسد. بیا یکشنبه یک سواری برویم."}, {"speaker": "Mary", "text": "Deal! I'll bring the spare helmet for you.", "translation": "قبول است! کلاه یدکی را برایت می‌آورم."}], "questions": [{"question": "Why doesn't Jack run?", "options": ["His doctor forbade it", "He has no shoes", "He hates running (and cycling is gentler)", "He is lazy only"], "correctIndex": 2, "explanation": "He hates running; cycling is suggested."}, {"question": "What food change is suggested?", "options": ["Stop eating", "Only salad", "Skip breakfast", "Cook at home three days a week"], "correctIndex": 3, "explanation": "Cook at home three days a week."}]}], "B2": [{"id": "conv_b2_01", "type": "conversation", "title": "Conversation: Negotiating a Project Deadline", "titleFa": "مذاکره بر سر مهلت پروژه", "level": "B2", "wordCount": 104, "text": "Jack: Mary, we need to talk about the delivery date for the new website.\nMary: Our team estimated six weeks, but your brief only allows four.\nJack: Four weeks was our original hope, but quality matters more. What can you deliver in five?\nMary: In five weeks we can launch the core site, and add the blog afterwards.\nJack: That works for us, provided the payment schedule stays the same.\nMary: Agreed. I'll adjust the contract and send it today for signature.\nJack: One condition: weekly progress reports, even if it's just a short email.\nMary: Absolutely. Transparency helps both sides avoid surprises later.", "turns": [{"speaker": "Jack", "text": "Mary, we need to talk about the delivery date for the new website.", "translation": "مری، باید درباره تاریخ تحویل وب‌سایت جدید صحبت کنیم."}, {"speaker": "Mary", "text": "Our team estimated six weeks, but your brief only allows four.", "translation": "تیم ما شش هفته تخمین زده، اما بریف شما فقط چهار هفته اجازه می‌دهد."}, {"speaker": "Jack", "text": "Four weeks was our original hope, but quality matters more. What can you deliver in five?", "translation": "چهار هفته امید اولیه ما بود، اما کیفیت مهم‌تر است. در پنج هفته چه می‌توانید تحویل دهید؟"}, {"speaker": "Mary", "text": "In five weeks we can launch the core site, and add the blog afterwards.", "translation": "در پنج هفته می‌توانیم سایت اصلی را راه‌اندازی کنیم و وبلاگ را بعداً اضافه کنیم."}, {"speaker": "Jack", "text": "That works for us, provided the payment schedule stays the same.", "translation": "برای ما قابل قبول است، به شرطی که جدول پرداخت همان بماند."}, {"speaker": "Mary", "text": "Agreed. I'll adjust the contract and send it today for signature.", "translation": "موافقم. قرارداد را اصلاح می‌کنم و امروز برای امضا می‌فرستم."}, {"speaker": "Jack", "text": "One condition: weekly progress reports, even if it's just a short email.", "translation": "یک شرط: گزارش پیشرفت هفتگی، حتی اگر فقط یک ایمیل کوتاه باشد."}, {"speaker": "Mary", "text": "Absolutely. Transparency helps both sides avoid surprises later.", "translation": "حتماً. شفافیت به هر دو طرف کمک می‌کند بعداً غافلگیر نشوند."}], "questions": [{"question": "How long did Mary's team estimate?", "options": ["Four weeks", "Six weeks", "Eight weeks", "Five weeks"], "correctIndex": 1, "explanation": "They estimated six weeks."}, {"question": "What compromise is agreed?", "options": ["Everything in four weeks", "Delay to eight weeks", "Core site in five weeks, blog later", "No website"], "correctIndex": 2, "explanation": "Launch core site in five weeks, blog afterwards."}]}, {"id": "conv_b2_02", "type": "conversation", "title": "Conversation: Discussing Symptoms with a Doctor", "titleFa": "گفت‌وگو با دکتر درباره علائم", "level": "B2", "wordCount": 97, "text": "Jack: Doctor, I've had this pain in my shoulder for about three weeks now.\nMary: Does it hurt all the time, or only when you move your arm?\nJack: Mainly when I lift things or reach for a shelf above my head.\nMary: Have you injured it recently, perhaps at the gym?\nJack: I started weight training last month, maybe I did too much too soon.\nMary: That often causes strain. I'll prescribe anti-inflammatories and rest it.\nJack: Should I avoid the gym completely?\nMary: Avoid heavy lifting for two weeks, but gentle movement is actually helpful.", "turns": [{"speaker": "Jack", "text": "Doctor, I've had this pain in my shoulder for about three weeks now.", "translation": "دکتر، حدود سه هفته است که این درد شانه را دارم."}, {"speaker": "Mary", "text": "Does it hurt all the time, or only when you move your arm?", "translation": "همیشه درد دارد یا فقط وقتی بازویت را حرکت می‌دهی؟"}, {"speaker": "Jack", "text": "Mainly when I lift things or reach for a shelf above my head.", "translation": "عمدتاً وقتی چیزی بلند می‌کنم یا به قفسه بالای سرم دست دراز می‌کنم."}, {"speaker": "Mary", "text": "Have you injured it recently, perhaps at the gym?", "translation": "اخیراً آسیبی دیده‌ای، شاید در باشگاه؟"}, {"speaker": "Jack", "text": "I started weight training last month, maybe I did too much too soon.", "translation": "ماه گذشته وزنه‌برداری را شروع کردم، شاید خیلی زود خیلی زیاد انجام دادم."}, {"speaker": "Mary", "text": "That often causes strain. I'll prescribe anti-inflammatories and rest it.", "translation": "این اغلب باعث کشیدگی می‌شود. داروهای ضدالتهاب تجویز می‌کنم و استراحت."}, {"speaker": "Jack", "text": "Should I avoid the gym completely?", "translation": "باید کاملاً از باشگاه دوری کنم؟"}, {"speaker": "Mary", "text": "Avoid heavy lifting for two weeks, but gentle movement is actually helpful.", "translation": "دو هفته از وزنه سنگین دوری کن، اما حرکت ملایم در واقع مفید است."}], "questions": [{"question": "How long has the pain lasted?", "options": ["Three days", "Three months", "About three weeks", "A year"], "correctIndex": 2, "explanation": "About three weeks."}, {"question": "What caused it likely?", "options": ["A fall", "Arthritis confirmed", "A car accident", "Weight training, too much too soon"], "correctIndex": 3, "explanation": "He started weight training and may have overdone it."}]}, {"id": "conv_b2_03", "type": "conversation", "title": "Conversation: Preparing a University Application Interview", "titleFa": "آماده‌سازی مصاحبه درخواست دانشگاه", "level": "B2", "wordCount": 94, "text": "Jack: I'm preparing for my interview at the university next Tuesday, Mary.\nMary: What course are you applying for?\nJack: Public policy. I want to understand how governments make decisions.\nMary: They'll surely ask why this university. What's your answer?\nJack: Because its research centre works on housing policy, which is my thesis topic.\nMary: Good, that's specific. And your backup plan if they ask about weaknesses?\nJack: I'll be honest: my statistics need work, but I'm taking a course this summer.\nMary: That honesty will impress them more than pretending to be perfect.", "turns": [{"speaker": "Jack", "text": "I'm preparing for my interview at the university next Tuesday, Mary.", "translation": "برای مصاحبه‌ام در دانشگاه سه‌شنبه آینده آماده می‌شوم مری."}, {"speaker": "Mary", "text": "What course are you applying for?", "translation": "برای چه رشته‌ای درخواست داده‌ای؟"}, {"speaker": "Jack", "text": "Public policy. I want to understand how governments make decisions.", "translation": "سیاست‌گذاری عمومی. می‌خواهم بفهمم دولت‌ها چطور تصمیم می‌گیرند."}, {"speaker": "Mary", "text": "They'll surely ask why this university. What's your answer?", "translation": "حتماً می‌پرسند چرا این دانشگاه. جوابت چیست؟"}, {"speaker": "Jack", "text": "Because its research centre works on housing policy, which is my thesis topic.", "translation": "چون مرکز پژوهشی‌اش روی سیاست مسکن کار می‌کند که موضوع پایان‌نامه من است."}, {"speaker": "Mary", "text": "Good, that's specific. And your backup plan if they ask about weaknesses?", "translation": "خوب است، مشخص است. و اگر درباره نقاط ضعف پرسیدند برنامه پشتیبان چیست؟"}, {"speaker": "Jack", "text": "I'll be honest: my statistics need work, but I'm taking a course this summer.", "translation": "صادقانه می‌گویم: آمارم نیاز به تقویت دارد، اما تابستان امسال یک دوره می‌گذرانم."}, {"speaker": "Mary", "text": "That honesty will impress them more than pretending to be perfect.", "translation": "آن صداقت بیشتر از وانمود کردن به بی‌نقص بودن تأثیر می‌گذارد."}], "questions": [{"question": "What course is Jack applying for?", "options": ["Medicine", "Literature", "Engineering", "Public policy"], "correctIndex": 3, "explanation": "Public policy."}, {"question": "What weakness will he admit?", "options": ["His statistics need work", "He is always late", "He hates reading", "He has no experience"], "correctIndex": 0, "explanation": "His statistics need improvement, but he is taking a course."}]}, {"id": "conv_b2_04", "type": "conversation", "title": "Conversation: Making an Offer on a House", "titleFa": "ارائه پیشنهاد برای خرید خانه", "level": "B2", "wordCount": 90, "text": "Jack: We've fallen in love with this house, Mary. The garden is perfect for the kids.\nMary: I understand, but let's think about the price carefully.\nJack: The asking price is four hundred thousand. Houses here sell fast.\nMary: Our budget is three hundred and eighty-five. Should we offer less?\nJack: Offering below asking is normal. Let's offer three hundred and seventy-five, with room to negotiate.\nMary: And if they refuse?\nJack: Then we raise it slightly, but not before they've countered.\nMary: Wise strategy. Let's write the offer tonight.", "turns": [{"speaker": "Jack", "text": "We've fallen in love with this house, Mary. The garden is perfect for the kids.", "translation": "عاشق این خانه شده‌ایم مری. باغ برای بچه‌ها عالی است."}, {"speaker": "Mary", "text": "I understand, but let's think about the price carefully.", "translation": "می‌فهمم، اما بیا درباره قیمت با دقت فکر کنیم."}, {"speaker": "Jack", "text": "The asking price is four hundred thousand. Houses here sell fast.", "translation": "قیمت درخواستی ۴۰۰ هزار است. خانه‌های اینجا سریع فروش می‌روند."}, {"speaker": "Mary", "text": "Our budget is three hundred and eighty-five. Should we offer less?", "translation": "بودجه ما ۳۸۵ هزار است. کمتر پیشنهاد بدهیم؟"}, {"speaker": "Jack", "text": "Offering below asking is normal. Let's offer three hundred and seventy-five, with room to negotiate.", "translation": "پیشنهاد زیر قیمت درخواستی طبیعی است. ۳۷۵ هزار پیشنهاد بدهیم، با جا برای مذاکره."}, {"speaker": "Mary", "text": "And if they refuse?", "translation": "و اگر رد کنند چه؟"}, {"speaker": "Jack", "text": "Then we raise it slightly, but not before they've countered.", "translation": "آن‌وقت کمی بالا می‌بریم، اما نه قبل از اینکه آن‌ها پیشنهاد متقابل بدهند."}, {"speaker": "Mary", "text": "Wise strategy. Let's write the offer tonight.", "translation": "استراتژی عاقلانه‌ای است. بیا امشب پیشنهاد را بنویسیم."}], "questions": [{"question": "What is the asking price?", "options": ["Four hundred thousand", "Three hundred thousand", "Half a million", "Three seventy-five"], "correctIndex": 0, "explanation": "Asking price is 400,000."}, {"question": "What offer do they decide?", "options": ["400,000", "375,000 initially", "385,000", "350,000"], "correctIndex": 1, "explanation": "Offer 375,000 with room to negotiate."}]}, {"id": "conv_b2_05", "type": "conversation", "title": "Conversation: Troubleshooting a Computer Problem", "titleFa": "رفع اشکال کامپیوتر", "level": "B2", "wordCount": 95, "text": "Jack: Mary, my laptop suddenly stopped connecting to the Wi-Fi at work.\nMary: Does it see other networks, or is Wi-Fi completely gone?\nJack: It sees the café network at home, just not the office one.\nMary: Then the problem is likely the office router, not your laptop.\nJack: IT said they restarted it this morning, but nothing changed.\nMary: Ask them to check the settings for your specific username. Sometimes devices get blocked.\nJack: I'll email them now with the exact error message.\nMary: Good idea. Screenshot the message — it saves everyone time.", "turns": [{"speaker": "Jack", "text": "Mary, my laptop suddenly stopped connecting to the Wi-Fi at work.", "translation": "مری، لپ‌تاپم ناگهان از اتصال به وای‌فای در محل کار باز ایستاد."}, {"speaker": "Mary", "text": "Does it see other networks, or is Wi-Fi completely gone?", "translation": "شبکه‌های دیگر را می‌بیند یا وای‌فای کاملاً رفته است؟"}, {"speaker": "Jack", "text": "It sees the café network at home, just not the office one.", "translation": "شبکه کافه در خانه را می‌بیند، فقط شبکه دفتر را نه."}, {"speaker": "Mary", "text": "Then the problem is likely the office router, not your laptop.", "translation": "پس مشکل احتمالاً روتر دفتر است، نه لپ‌تاپ تو."}, {"speaker": "Jack", "text": "IT said they restarted it this morning, but nothing changed.", "translation": "فناوری اطلاعات گفت صبح امروز راه‌اندازی مجددش کردند، اما چیزی عوض نشد."}, {"speaker": "Mary", "text": "Ask them to check the settings for your specific username. Sometimes devices get blocked.", "translation": "از آن‌ها بخواه تنظیمات نام کاربری خاص تو را چک کنند. گاهی دستگاه‌ها مسدود می‌شوند."}, {"speaker": "Jack", "text": "I'll email them now with the exact error message.", "translation": "الان با پیام دقیق خطا به آن‌ها ایمیل می‌زنم."}, {"speaker": "Mary", "text": "Good idea. Screenshot the message — it saves everyone time.", "translation": "ایده خوبی است. از پیام اسکرین‌شات بگیر — برای همه وقت صرفه‌جویی می‌شود."}], "questions": [{"question": "Whose Wi-Fi fails?", "options": ["Home one", "The office one, not home", "All networks", "None"], "correctIndex": 1, "explanation": "It sees home café network, not office."}, {"question": "What is the likely cause?", "options": ["Broken laptop", "No internet in city", "Office router / device blocked", "Wrong password typed"], "correctIndex": 2, "explanation": "Likely router or device blocked; IT should check username settings."}]}, {"id": "conv_b2_06", "type": "conversation", "title": "Conversation: Planning a Wedding on a Budget", "titleFa": "برنامه‌ریزی عروسی با بودجه محدود", "level": "B2", "wordCount": 89, "text": "Jack: Mary, we have twelve thousand saved for the wedding. Is that realistic?\nMary: It's tight but possible if we prioritize what matters to us.\nJack: For us, a small venue with good food matters more than decorations.\nMary: Exactly. Food for sixty guests costs far more than flowers.\nJack: Shall we cut the guest list to fifty to save on catering?\nMary: Yes, and book a weekday — venues are cheaper then.\nJack: What about the honeymoon?\nMary: A short trip by train nearby. Experiences over expensive flights.", "turns": [{"speaker": "Jack", "text": "Mary, we have twelve thousand saved for the wedding. Is that realistic?", "translation": "مری، برای عروسی دوازده هزار پس‌انداز داریم. واقع‌بینانه است؟"}, {"speaker": "Mary", "text": "It's tight but possible if we prioritize what matters to us.", "translation": "تنگ است اما ممکن است اگر چیزهایی را که برایمان مهم است در اولویت بگذاریم."}, {"speaker": "Jack", "text": "For us, a small venue with good food matters more than decorations.", "translation": "برای ما یک سالن کوچک با غذای خوب مهم‌تر از تزئینات است."}, {"speaker": "Mary", "text": "Exactly. Food for sixty guests costs far more than flowers.", "translation": "دقیقاً. غذای شصت مهمان خیلی بیشتر از گل‌ها هزینه دارد."}, {"speaker": "Jack", "text": "Shall we cut the guest list to fifty to save on catering?", "translation": "میهمان‌ها را به پنجاه نفر برسانیم تا در پذیرایی صرفه‌جویی کنیم؟"}, {"speaker": "Mary", "text": "Yes, and book a weekday — venues are cheaper then.", "translation": "بله، و یک روز وسط هفته رزرو کنیم — سالن‌ها آن‌وقت ارزان‌ترند."}, {"speaker": "Jack", "text": "What about the honeymoon?", "translation": "ماه عسل چطور؟"}, {"speaker": "Mary", "text": "A short trip by train nearby. Experiences over expensive flights.", "translation": "یک سفر کوتاه با قطار به نزدیک‌ها. تجربه‌ها مهم‌تر از پروازهای گران."}], "questions": [{"question": "How much have they saved?", "options": ["Twenty thousand", "Five thousand", "Twelve thousand", "One hundred thousand"], "correctIndex": 2, "explanation": "Twelve thousand saved."}, {"question": "How will they save money?", "options": ["Cancel the wedding", "Borrow money", "No food", "Fewer guests and a weekday venue"], "correctIndex": 3, "explanation": "Cut guests to fifty and book a weekday."}]}, {"id": "conv_b2_07", "type": "conversation", "title": "Conversation: Arguing a Landlord Deposit Dispute", "titleFa": "بحث بر سر پس گرفتن ودیعه از صاحبخانه", "level": "B2", "wordCount": 103, "text": "Jack: Mary, my landlord won't return my deposit. He claims I damaged the walls.\nMary: Did you take photos when you moved in?\nJack: Yes, dated photos of every room, plus the inventory we both signed.\nMary: Then the burden of proof is on him to show new damage.\nJack: He wants to keep eight hundred for repainting. The walls were marked when I arrived.\nMary: Reply in writing, attach your photos, and ask for an itemized deduction.\nJack: I'll do that today. If he refuses, I'll contact the housing association.\nMary: Good. Most disputes settle once the evidence is on the table.", "turns": [{"speaker": "Jack", "text": "Mary, my landlord won't return my deposit. He claims I damaged the walls.", "translation": "مری، صاحبخانه‌ام ودیعه‌ام را پس نمی‌دهد. ادعا می‌کند به دیوارها آسیب زده‌ام."}, {"speaker": "Mary", "text": "Did you take photos when you moved in?", "translation": "وقتی آمدی عکس گرفتی؟"}, {"speaker": "Jack", "text": "Yes, dated photos of every room, plus the inventory we both signed.", "translation": "بله، عکس‌های تاریخ‌دار از هر اتاق، به‌علاوه صورت اموال که هر دو امضا کردیم."}, {"speaker": "Mary", "text": "Then the burden of proof is on him to show new damage.", "translation": "پس بار اثبات بر عهده اوست که آسیب جدید را نشان دهد."}, {"speaker": "Jack", "text": "He wants to keep eight hundred for repainting. The walls were marked when I arrived.", "translation": "می‌خواهد ۸۰۰ تا برای رنگ‌آمیزی نگه دارد. دیوارها وقتی رسیدم خط‌خطی بودند."}, {"speaker": "Mary", "text": "Reply in writing, attach your photos, and ask for an itemized deduction.", "translation": "کتبی جواب بده، عکس‌هایت را ضمیمه کن و ریز هزینه را بخواه."}, {"speaker": "Jack", "text": "I'll do that today. If he refuses, I'll contact the housing association.", "translation": "امروز این کار را می‌کنم. اگر رد کرد، با انجمن مسکن تماس می‌گیرم."}, {"speaker": "Mary", "text": "Good. Most disputes settle once the evidence is on the table.", "translation": "خوب است. بیشتر اختلاف‌ها وقتی شواهد روی میز باشد حل می‌شوند."}], "questions": [{"question": "Why won't the landlord return the deposit?", "options": ["Late rent", "A broken window", "No reason given", "He claims wall damage"], "correctIndex": 3, "explanation": "He claims Jack damaged walls."}, {"question": "What evidence does Jack have?", "options": ["Dated photos and a signed inventory", "Witnesses only", "A video", "Nothing"], "correctIndex": 0, "explanation": "Dated photos and signed inventory."}]}, {"id": "conv_b2_08", "type": "conversation", "title": "Conversation: A Performance Review Discussion", "titleFa": "گفت‌وگوی ارزیابی عملکرد", "level": "B2", "wordCount": 86, "text": "Jack: Thanks for meeting, Mary. I'd like to discuss my progress this year.\nMary: Of course. Overall, your project delivery has been strong.\nJack: Where do you think I could improve most?\nMary: Communication with clients. Sometimes updates come too late.\nJack: That's fair. I'll send weekly summaries from now on.\nMary: Good. Also, I'd like you to mentor our new junior analyst.\nJack: I'd enjoy that — mentoring was the best part of my previous role.\nMary: Excellent. Let's revisit these goals in six months.", "turns": [{"speaker": "Jack", "text": "Thanks for meeting, Mary. I'd like to discuss my progress this year.", "translation": "ممنون که ملاقات کردی مری. می‌خواهم درباره پیشرفت امسال‌ام صحبت کنم."}, {"speaker": "Mary", "text": "Of course. Overall, your project delivery has been strong.", "translation": "حتماً. در مجموع تحویل پروژه‌هایت قوی بوده است."}, {"speaker": "Jack", "text": "Where do you think I could improve most?", "translation": "به نظرت کجا بیشترین جای پیشرفت دارم؟"}, {"speaker": "Mary", "text": "Communication with clients. Sometimes updates come too late.", "translation": "ارتباط با مشتریان. گاهی به‌روزرسانی‌ها دیر می‌رسند."}, {"speaker": "Jack", "text": "That's fair. I'll send weekly summaries from now on.", "translation": "منصفانه است. از حالا به بعد خلاصه هفتگی می‌فرستم."}, {"speaker": "Mary", "text": "Good. Also, I'd like you to mentor our new junior analyst.", "translation": "خوب است. همچنین می‌خواهم به تحلیلگر تازه‌کار ما منتور شوی."}, {"speaker": "Jack", "text": "I'd enjoy that — mentoring was the best part of my previous role.", "translation": "خوشم می‌آید — منتورینگ بهترین بخش نقش قبلی‌ام بود."}, {"speaker": "Mary", "text": "Excellent. Let's revisit these goals in six months.", "translation": "عالی است. بیا شش ماه دیگر این اهداف را دوباره مرور کنیم."}], "questions": [{"question": "What is Jack's main improvement area?", "options": ["Client communication", "Coding skills", "Punctuality", "Teamwork"], "correctIndex": 0, "explanation": "Client communication / late updates."}, {"question": "What new responsibility is offered?", "options": ["Managing the team", "Mentoring the junior analyst", "Hiring staff", "Sales"], "correctIndex": 1, "explanation": "Mentor the new junior analyst."}]}, {"id": "conv_b2_09", "type": "conversation", "title": "Conversation: Planning a Multi-City Trip", "titleFa": "برنامه‌ریزی سفر چندشهری", "level": "B2", "wordCount": 91, "text": "Jack: Mary, I have two weeks and want to visit three cities in Europe.\nMary: Then don't try to see everything in each one. Two or three days per city is enough.\nJack: I'm thinking Paris, Brussels and Amsterdam, in that order.\nMary: That's a sensible route by train — Brussels breaks the journey nicely.\nJack: Should I book trains in advance?\nMary: Yes, early tickets are much cheaper, especially for Paris to Brussels.\nJack: And accommodation? Hotels seem expensive.\nMary: Try small family-run hotels near the stations. Central but affordable.", "turns": [{"speaker": "Jack", "text": "Mary, I have two weeks and want to visit three cities in Europe.", "translation": "مری، دو هفته وقت دارم و می‌خواهم سه شهر اروپا را ببینم."}, {"speaker": "Mary", "text": "Then don't try to see everything in each one. Two or three days per city is enough.", "translation": "آن‌وقت سعی نکن در هر کدام همه چیز را ببینی. دو تا سه روز برای هر شهر کافی است."}, {"speaker": "Jack", "text": "I'm thinking Paris, Brussels and Amsterdam, in that order.", "translation": "دارم به پاریس، بروکسل و آمستردام به همین ترتیب فکر می‌کنم."}, {"speaker": "Mary", "text": "That's a sensible route by train — Brussels breaks the journey nicely.", "translation": "مسیر منطقی‌ای با قطار است — بروکسل سفر را خوب تقسیم می‌کند."}, {"speaker": "Jack", "text": "Should I book trains in advance?", "translation": "باید قطارها را از قبل رزرو کنم؟"}, {"speaker": "Mary", "text": "Yes, early tickets are much cheaper, especially for Paris to Brussels.", "translation": "بله، بلیت‌های زودهنگام خیلی ارزان‌ترند، مخصوصاً پاریس به بروکسل."}, {"speaker": "Jack", "text": "And accommodation? Hotels seem expensive.", "translation": "و اقامت چطور؟ هتل‌ها گران به نظر می‌رسند."}, {"speaker": "Mary", "text": "Try small family-run hotels near the stations. Central but affordable.", "translation": "هتل‌های کوچک خانوادگی نزدیک ایستگاه‌ها را امتحان کن. مرکزی ولی مقرون‌به‌صرفه."}], "questions": [{"question": "Which cities in order?", "options": ["London, Rome, Madrid", "Paris, Brussels, Amsterdam", "Berlin, Vienna, Prague", "Only Paris"], "correctIndex": 1, "explanation": "Paris, Brussels and Amsterdam in that order."}, {"question": "What travel tip is given?", "options": ["Fly everywhere", "Rent a car", "Book trains early; cheaper", "Travel at night only"], "correctIndex": 2, "explanation": "Book early train tickets — much cheaper."}]}, {"id": "conv_b2_10", "type": "conversation", "title": "Conversation: Community Project for a Local Park", "titleFa": "پروژه مردمی برای پارک محلی", "level": "B2", "wordCount": 89, "text": "Jack: Mary, the council wants volunteers to restore our local park.\nMary: That's brilliant. What exactly needs doing?\nJack: The play area is unsafe, and the paths are full of puddles after rain.\nMary: I could organize a Saturday clean-up with my colleagues.\nJack: And the council will pay for new equipment repairs?\nMary: Yes, if we raise part of the budget through local fundraising.\nJack: I'll design a leaflet and post it in the library and shops.\nMary: Perfect. Small things done together make a real difference here.", "turns": [{"speaker": "Jack", "text": "Mary, the council wants volunteers to restore our local park.", "translation": "مری، شورا می‌خواهد داوطلبان پارک محلی ما را بازسازی کنند."}, {"speaker": "Mary", "text": "That's brilliant. What exactly needs doing?", "translation": "عالی است. دقیقاً چه کاری لازم است؟"}, {"speaker": "Jack", "text": "The play area is unsafe, and the paths are full of puddles after rain.", "translation": "زمین بازی ناامن است و مسیرها بعد از باران پر از آب می‌شوند."}, {"speaker": "Mary", "text": "I could organize a Saturday clean-up with my colleagues.", "translation": "می‌توانم یک پاک‌سازی شنبه با همکارانم سازماندهی کنم."}, {"speaker": "Jack", "text": "And the council will pay for new equipment repairs?", "translation": "و شورا هزینه تعمیر تجهیزات جدید را می‌پردازد؟"}, {"speaker": "Mary", "text": "Yes, if we raise part of the budget through local fundraising.", "translation": "بله، اگر بخشی از بودجه را از طریق جذب سرمایه محلی تأمین کنیم."}, {"speaker": "Jack", "text": "I'll design a leaflet and post it in the library and shops.", "translation": "یک برگه طراحی می‌کنم و می‌کنم و در کتابخانه و مغازه‌ها نصب می‌کنم."}, {"speaker": "Mary", "text": "Perfect. Small things done together make a real difference here.", "translation": "عالی است. کارهای کوچکِ با هم انجام‌شده اینجا تفاوت واقعی ایجاد می‌کنند."}], "questions": [{"question": "What is wrong with the park?", "options": ["No trees", "Too many visitors", "Unsafe play area and puddled paths", "A broken fountain"], "correctIndex": 2, "explanation": "Play area unsafe; paths full of puddles."}, {"question": "Who pays for equipment?", "options": ["Volunteers only", "A bank", "Nobody", "The council, if part is fundraised locally"], "correctIndex": 3, "explanation": "Council pays if they raise part locally."}]}], "C1": [{"id": "conv_c1_01", "type": "conversation", "title": "Conversation: Debating Artificial Intelligence in the Workplace", "titleFa": "بحث درباره هوش مصنوعی در محیط کار", "level": "C1", "wordCount": 102, "text": "Jack: Mary, the board wants to automate half our reporting process next year.\nMary: That's inevitable to some extent, but we must consider the human cost.\nJack: Exactly. Automation saves time, yet it also erodes institutional knowledge when people leave.\nMary: We could retrain staff for analysis roles rather than simply cutting posts.\nJack: That requires investment upfront, which finance will resist.\nMary: True, but the alternative — losing expertise — will cost far more in the long run.\nJack: Then let's propose a phased pilot: one department, measurable outcomes, then decide.\nMary: Agreed. Evidence will persuade the board better than speculation.", "turns": [{"speaker": "Jack", "text": "Mary, the board wants to automate half our reporting process next year.", "translation": "مری، هیئت مدیره می‌خواهد سال آینده نیمی از فرایند گزارش‌دهی ما را خودکار کند."}, {"speaker": "Mary", "text": "That's inevitable to some extent, but we must consider the human cost.", "translation": "این تا حدی اجتناب‌ناپذیر است، اما باید هزینه انسانی آن را هم در نظر بگیریم."}, {"speaker": "Jack", "text": "Exactly. Automation saves time, yet it also erodes institutional knowledge when people leave.", "translation": "دقیقاً. خودکارسازی وقت را ذخیره می‌کند، اما وقتی افراد می‌روند دانش سازمانی را هم از بین می‌برد."}, {"speaker": "Mary", "text": "We could retrain staff for analysis roles rather than simply cutting posts.", "translation": "می‌توانیم کارمندان را برای نقش‌های تحلیلی بازآموزی کنیم به جای اینکه صرفاً پست‌ها را حذف کنیم."}, {"speaker": "Jack", "text": "That requires investment upfront, which finance will resist.", "translation": "این نیازمند سرمایه‌گذاری اولیه است که بخش مالی مقاومت خواهد کرد."}, {"speaker": "Mary", "text": "True, but the alternative — losing expertise — will cost far more in the long run.", "translation": "درست است، اما جایگزین — از دست دادن تخصص — در بلندمدت بسیار پرهزینه‌تر خواهد بود."}, {"speaker": "Jack", "text": "Then let's propose a phased pilot: one department, measurable outcomes, then decide.", "translation": "پس یک پایلوت مرحله‌ای پیشنهاد بدهیم: یک دپارتمان، نتایج قابل سنجش، بعد تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Evidence will persuade the board better than speculation.", "translation": "موافقم. شواهد بهتر از حدس و گمان هیئت را متقاعد می‌کند."}], "questions": [{"question": "What does the board want?", "options": ["To hire more staff", "To automate half the reporting", "To close the office", "To outsource everything"], "correctIndex": 1, "explanation": "Automate half the reporting process."}, {"question": "What compromise do they propose?", "options": ["Immediate full automation", "No change at all", "A phased pilot in one department", "Fire half the staff"], "correctIndex": 2, "explanation": "A phased pilot with measurable outcomes."}]}, {"id": "conv_c1_02", "type": "conversation", "title": "Conversation: Mediating a Workplace Conflict", "titleFa": "میانجی‌گری در تعارض محیط کار", "level": "C1", "wordCount": 91, "text": "Jack: Mary, you've seen the tension between our two senior designers.\nMary: I have. They barely speak now, and it's affecting deadlines.\nJack: It's not really about the project — it's about credit for last month's launch.\nMary: Then we need a conversation about recognition, not blame.\nJack: I'll bring them together tomorrow, with one rule: no interruptions.\nMary: Good. If each explains their contribution calmly, the issue may dissolve.\nJack: And afterwards, we should document who owns which decisions going forward.\nMary: Exactly. Clear ownership prevents the next credit dispute.", "turns": [{"speaker": "Jack", "text": "Mary, you've seen the tension between our two senior designers.", "translation": "مری، تنش میان دو طراح ارشدمان را دیده‌ای."}, {"speaker": "Mary", "text": "I have. They barely speak now, and it's affecting deadlines.", "translation": "دیده‌ام. حالا تقریباً با هم حرف نمی‌زنند و روی مهلت‌ها اثر گذاشته."}, {"speaker": "Jack", "text": "It's not really about the project — it's about credit for last month's launch.", "translation": "واقعاً درباره پروژه نیست — درباره اعتبار لانچ ماه گذشته است."}, {"speaker": "Mary", "text": "Then we need a conversation about recognition, not blame.", "translation": "پس به گفت‌وگویی درباره قدردانی نیاز داریم، نه سرزنش."}, {"speaker": "Jack", "text": "I'll bring them together tomorrow, with one rule: no interruptions.", "translation": "فردا آن‌ها را دور هم می‌آورم، با یک قانون: حرف هم را قطع نکنند."}, {"speaker": "Mary", "text": "Good. If each explains their contribution calmly, the issue may dissolve.", "translation": "خوب است. اگر هر کدام آرام سهمشان را توضیح دهند، مسئله ممکن است حل شود."}, {"speaker": "Jack", "text": "And afterwards, we should document who owns which decisions going forward.", "translation": "و بعد از آن، باید مشخص کنیم از این به بعد تصمیم‌های هر بخش با کیست."}, {"speaker": "Mary", "text": "Exactly. Clear ownership prevents the next credit dispute.", "translation": "دقیقاً. مالکیت روشن، از اختلاف بعدی بر سر اعتبار جلوگیری می‌کند."}], "questions": [{"question": "What is the real cause of the conflict?", "options": ["Salary differences", "Office space", "Credit for last month's launch", "Working hours"], "correctIndex": 2, "explanation": "It is about credit for the launch."}, {"question": "What rule will Jack set?", "options": ["No phones", "Meetings in English", "No coffee", "No interruptions"], "correctIndex": 3, "explanation": "One rule: no interruptions."}]}, {"id": "conv_c1_03", "type": "conversation", "title": "Conversation: Pitching an Article to an Editor", "titleFa": "ارائه پیشنهاد مقاله به سردبیر", "level": "C1", "wordCount": 86, "text": "Jack: Mary, I'd like to pitch a long-form piece on housing shortages.\nMary: Go on. What's your angle?\nJack: I'm focusing on young families renting in small towns, not just big cities.\nMary: That's a fresh angle — most coverage is metropolitan. Who will you interview?\nJack: Tenants, a local landlord, and a housing officer. Three perspectives.\nMary: What's your deadline for a first draft?\nJack: Three weeks, with photo suggestions included.\nMary: Good. Send me a one-page outline by Friday and we'll discuss the fee.", "turns": [{"speaker": "Jack", "text": "Mary, I'd like to pitch a long-form piece on housing shortages.", "translation": "مری، می‌خواهم یک گزارش بلند درباره کمبود مسکن پیشنهاد دهم."}, {"speaker": "Mary", "text": "Go on. What's your angle?", "translation": "بگو. زاویه‌ات چیست؟"}, {"speaker": "Jack", "text": "I'm focusing on young families renting in small towns, not just big cities.", "translation": "روی خانواده‌های جوانی تمرکز کرده‌ام که در شهرهای کوچک اجاره می‌کنند، نه فقط کلان‌شهرها."}, {"speaker": "Mary", "text": "That's a fresh angle — most coverage is metropolitan. Who will you interview?", "translation": "زاویه تازه‌ای است — بیشتر پوشش‌ها شهری‌اند. با چه کسی مصاحبه می‌کنی؟"}, {"speaker": "Jack", "text": "Tenants, a local landlord, and a housing officer. Three perspectives.", "translation": "مستأجرها، یک صاحبخانه محلی و یک مسئول مسکن. سه دیدگاه."}, {"speaker": "Mary", "text": "What's your deadline for a first draft?", "translation": "مهلت پیش‌نویس اول چقدر است؟"}, {"speaker": "Jack", "text": "Three weeks, with photo suggestions included.", "translation": "سه هفته، با پیشنهادهای عکس."}, {"speaker": "Mary", "text": "Good. Send me a one-page outline by Friday and we'll discuss the fee.", "translation": "خوب است. تا جمعه یک طرح کلی یک‌صفحه‌ای بفرست تا درباره دستمزد صحبت کنیم."}], "questions": [{"question": "What is Jack's angle?", "options": ["Luxury apartments", "Homelessness in capitals", "Government offices", "Young families renting in small towns"], "correctIndex": 3, "explanation": "Young families in small towns."}, {"question": "When will he send the outline?", "options": ["By Friday", "By Monday", "In three weeks", "Tomorrow"], "correctIndex": 0, "explanation": "One-page outline by Friday."}]}, {"id": "conv_c1_04", "type": "conversation", "title": "Conversation: Presenting Research Findings", "titleFa": "ارائه یافته‌های پژوهش", "level": "C1", "wordCount": 90, "text": "Jack: Mary, thank you for attending. Our study followed two hundred patients over five years.\nMary: Impressive sample. What was your main finding?\nJack: Early intervention reduced hospital readmissions by nearly a third.\nMary: That's significant. Did you control for socioeconomic factors?\nJack: Yes, and the effect held across all income groups, which strengthened our conclusion.\nMary: What are the limitations you'd acknowledge?\nJack: Mostly that our cohort came from one region, so generalising requires caution.\nMary: Thank you for being candid — that builds more trust than overstating results.", "turns": [{"speaker": "Jack", "text": "Mary, thank you for attending. Our study followed two hundred patients over five years.", "translation": "مری، ممنون که در جلسه حاضر شدی. مطالعه ما ۲۰۰ بیمار را طی پنج سال دنبال کرد."}, {"speaker": "Mary", "text": "Impressive sample. What was your main finding?", "translation": "نمونه چشمگیری است. یافته اصلی‌تان چه بود؟"}, {"speaker": "Jack", "text": "Early intervention reduced hospital readmissions by nearly a third.", "translation": "مداخله زودهنگام بستری مجدد در بیمارستان را تقریباً یک‌سوم کاهش داد."}, {"speaker": "Mary", "text": "That's significant. Did you control for socioeconomic factors?", "translation": "این مهم است. عوامل اجتماعی‌اقتصادی را کنترل کردید؟"}, {"speaker": "Jack", "text": "Yes, and the effect held across all income groups, which strengthened our conclusion.", "translation": "بله، و اثر در همه گروه‌های درآمدی برقرار ماند که نتیجه‌گیری ما را تقویت کرد."}, {"speaker": "Mary", "text": "What are the limitations you'd acknowledge?", "translation": "چه محدودیت‌هایی را اقرار می‌کنی؟"}, {"speaker": "Jack", "text": "Mostly that our cohort came from one region, so generalising requires caution.", "translation": "عمدتاً اینکه نمونه ما از یک منطقه آمده، پس تعمیم دادن نیازمند احتیاط است."}, {"speaker": "Mary", "text": "Thank you for being candid — that builds more trust than overstating results.", "translation": "ممنون که صادق بودی — این بیشتر از اغراق در نتایج اعتماد می‌سازد."}], "questions": [{"question": "How many patients and how long?", "options": ["200 patients over five years", "50 patients, one year", "500 patients, ten years", "100 patients, two years"], "correctIndex": 0, "explanation": "Two hundred patients over five years."}, {"question": "What limitation is acknowledged?", "options": ["No control group", "Cohort from one region", "Small effect", "Cheap equipment"], "correctIndex": 1, "explanation": "Single-region cohort limits generalisation."}]}, {"id": "conv_c1_05", "type": "conversation", "title": "Conversation: Negotiating Contract Terms", "titleFa": "مذاکره بر سر شرایط قرارداد", "level": "C1", "wordCount": 95, "text": "Jack: Mary, our legal team has concerns about the termination clause.\nMary: I understand. What specifically troubles you?\nJack: Ninety days' notice is too long if we need to part ways quickly.\nMary: We could accept sixty days with a shorter exit for material breach.\nJack: That is workable. What about intellectual property rights to the deliverables?\nMary: They remain yours once payment is complete — that's already in the draft.\nJack: Then we are close. I'll confirm with our legal team today.\nMary: Let's initial the revised terms this week and move to signature.", "turns": [{"speaker": "Jack", "text": "Mary, our legal team has concerns about the termination clause.", "translation": "مری، تیم حقوقی ما درباره بند فسخ نگرانی دارد."}, {"speaker": "Mary", "text": "I understand. What specifically troubles you?", "translation": "می‌فهمم. دقیقاً چه چیزی نگرانتان می‌کند؟"}, {"speaker": "Jack", "text": "Ninety days' notice is too long if we need to part ways quickly.", "translation": "۹۰ روز اعلام قبلی اگر لازم باشد سریع جدا شویم خیلی طولانی است."}, {"speaker": "Mary", "text": "We could accept sixty days with a shorter exit for material breach.", "translation": "می‌توانیم ۶۰ روز را بپذیریم، با خروج کوتاه‌تر در صورت نقض اساسی."}, {"speaker": "Jack", "text": "That is workable. What about intellectual property rights to the deliverables?", "translation": "این شدنی است. درباره حقوق مالکیت فکری خروجی‌ها چطور؟"}, {"speaker": "Mary", "text": "They remain yours once payment is complete — that's already in the draft.", "translation": "وقتی پرداخت کامل شود متعلق به شما می‌مانند — این در پیش‌نویس هست."}, {"speaker": "Jack", "text": "Then we are close. I'll confirm with our legal team today.", "translation": "پس نزدیک هستیم. امروز با تیم حقوقی‌مان تأیید می‌کنم."}, {"speaker": "Mary", "text": "Let's initial the revised terms this week and move to signature.", "translation": "بیا این هفته شرایط اصلاح‌شده را پاراف کنیم و به امضا برویم."}], "questions": [{"question": "What clause is disputed?", "options": ["Price only", "Termination / notice period", "Delivery address", "Staff names"], "correctIndex": 1, "explanation": "The termination clause."}, {"question": "What compromise on notice?", "options": ["Ninety days unchanged", "Thirty days for everything", "Sixty days, shorter for material breach", "No exit clause"], "correctIndex": 2, "explanation": "Sixty days with shorter exit for material breach."}]}, {"id": "conv_c1_06", "type": "conversation", "title": "Conversation: Discussing Climate Policy Trade-offs", "titleFa": "بحث درباره مصالحه‌های سیاست اقلیمی", "level": "C1", "wordCount": 89, "text": "Jack: Mary, our draft recommends phasing out coal by twenty thirty-five.\nMary: That's ambitious. What about regions dependent on mining jobs?\nJack: That's precisely why we propose a transition fund for retraining.\nMary: Without it, the policy would be politically impossible in those areas.\nJack: Agreed. Economic fairness isn't a distraction — it's a precondition.\nMary: And the grid capacity? Renewables must be ready before closures.\nJack: Our modelling shows capacity keeps pace if permitting is reformed.\nMary: Then the recommendation stands, provided the fund is binding, not aspirational.", "turns": [{"speaker": "Jack", "text": "Mary, our draft recommends phasing out coal by twenty thirty-five.", "translation": "مری، پیش‌نویس ما توصیه می‌کند تا ۲۰۳۵ به‌تدریج زغال‌سنگ حذف شود."}, {"speaker": "Mary", "text": "That's ambitious. What about regions dependent on mining jobs?", "translation": "جاه‌طلبانه است. مناطق وابسته به مشاغل معدنکاری چطور؟"}, {"speaker": "Jack", "text": "That's precisely why we propose a transition fund for retraining.", "translation": "دقیقاً به همین دلیل صندوق گذار برای بازآموزی پیشنهاد می‌کنیم."}, {"speaker": "Mary", "text": "Without it, the policy would be politically impossible in those areas.", "translation": "بدون آن، سیاست در آن مناطق از نظر سیاسی ناممکن خواهد بود."}, {"speaker": "Jack", "text": "Agreed. Economic fairness isn't a distraction — it's a precondition.", "translation": "موافقم. عدالت اقتصادی حواس‌پرتی نیست — پیش‌شرط است."}, {"speaker": "Mary", "text": "And the grid capacity? Renewables must be ready before closures.", "translation": "و ظرفیت شبکه چطور؟ انرژی‌های تجدیدپذیر باید قبل از تعطیلی‌ها آماده باشند."}, {"speaker": "Jack", "text": "Our modelling shows capacity keeps pace if permitting is reformed.", "translation": "مدل‌سازی ما نشان می‌دهد اگر مجوزها اصلاح شوند ظرفیت همگام پیش می‌رود."}, {"speaker": "Mary", "text": "Then the recommendation stands, provided the fund is binding, not aspirational.", "translation": "پس توصیه پابرجاست، به شرطی که صندوق الزام‌آور باشد نه آرزومندانه."}], "questions": [{"question": "When phase out coal?", "options": ["By 2025", "By 2050", "By 2035", "Never"], "correctIndex": 2, "explanation": "Phasing out coal by 2035."}, {"question": "Why is a transition fund needed?", "options": ["To build offices", "For advertising", "For lobbying", "For mining-dependent regions / retraining"], "correctIndex": 3, "explanation": "Help for mining regions and retraining."}]}, {"id": "conv_c1_07", "type": "conversation", "title": "Conversation: A Startup Funding Pitch", "titleFa": "ارائه طرح استارتاپ برای سرمایه", "level": "C1", "wordCount": 79, "text": "Jack: Mary, investors always ask about our churn rate first. Let's rehearse.\nMary: Then lead with it: 2% monthly, down from 5% last year.\nJack: And revenue growth?\nMary: Doubled year on year, driven by team plans, not one-offs.\nJack: They'll push on defensibility. What's our moat?\nMary: The integrations — switching away would mean rebuilding their whole workflow.\nJack: Strong. End with a specific ask: amount, use, timeline.\nMary: Seven figures, eighteen months of runway, hiring mainly engineers.", "turns": [{"speaker": "Jack", "text": "Mary, investors always ask about our churn rate first. Let's rehearse.", "translation": "مری، سرمایه‌گذاران همیشه اول درباره نرخ ریزش مشتری می‌پرسند. بیا تمرین کنیم."}, {"speaker": "Mary", "text": "Then lead with it: 2% monthly, down from 5% last year.", "translation": "پس با آن شروع کن: ماهانه ۲٪، پایین از ۵٪ پارسال."}, {"speaker": "Jack", "text": "And revenue growth?", "translation": "و رشد درآمد چطور؟"}, {"speaker": "Mary", "text": "Doubled year on year, driven by team plans, not one-offs.", "translation": "سال‌به‌سال دو برابر شده، ناشی از پلن‌های تیمی، نه فروش‌های تک‌باره."}, {"speaker": "Jack", "text": "They'll push on defensibility. What's our moat?", "translation": "روی دفاع‌پذیری فشار می‌آورند. خندق ما چیست؟"}, {"speaker": "Mary", "text": "The integrations — switching away would mean rebuilding their whole workflow.", "translation": "یکپارچه‌سازی‌ها — رفتن یعنی بازسازی کل گردش کارشان."}, {"speaker": "Jack", "text": "Strong. End with a specific ask: amount, use, timeline.", "translation": "قوی است. با درخواست مشخص تمام کن: مبلغ، کاربرد، جدول زمانی."}, {"speaker": "Mary", "text": "Seven figures, eighteen months of runway, hiring mainly engineers.", "translation": "مبلغ هفت‌رقمی، هجده ماه سوخت، عمدتاً استخدام مهندس."}], "questions": [{"question": "What is the current churn rate?", "options": ["5% monthly", "10% monthly", "0%", "2% monthly"], "correctIndex": 3, "explanation": "2% monthly, down from 5%."}, {"question": "Why is the product defensible?", "options": ["Integrations make switching costly", "Cheapest price", "Secret code", "Celebrity founder"], "correctIndex": 0, "explanation": "Integrations embed them in workflows."}]}, {"id": "conv_c1_08", "type": "conversation", "title": "Conversation: Analysing a Literary Adaptation", "titleFa": "تحلیل اقتباس ادبی", "level": "C1", "wordCount": 98, "text": "Jack: Mary, the film adaptation changes the ending entirely. Is that betrayal?\nMary: Not necessarily. Cinema has different constraints — runtime, visuals, pacing.\nJack: But the novel's ambiguity was the point. The film resolves everything neatly.\nMary: That's the real loss: ambiguity invites the reader to participate.\nJack: Do you think a faithful adaptation is even possible?\nMary: Faithfulness to spirit, not letter. Some scenes must change to survive translation.\nJack: So judge it as a work in its own right, not a copy.\nMary: Exactly. We can admire the film and still defend the novel's open ending.", "turns": [{"speaker": "Jack", "text": "Mary, the film adaptation changes the ending entirely. Is that betrayal?", "translation": "مری، اقتباس سینمایی پایان را کاملاً عوض کرده. خیانت است؟"}, {"speaker": "Mary", "text": "Not necessarily. Cinema has different constraints — runtime, visuals, pacing.", "translation": "لزوماً نه. سینما محدودیت‌های دیگری دارد — زمان، تصویر، ریتم."}, {"speaker": "Jack", "text": "But the novel's ambiguity was the point. The film resolves everything neatly.", "translation": "اما ابهام رمان نکته اصلی بود. فیلم همه چیز را مرتب حل می‌کند."}, {"speaker": "Mary", "text": "That's the real loss: ambiguity invites the reader to participate.", "translation": "این از دست دادن واقعی است: ابهام خواننده را دعوت می‌کند مشارکت کند."}, {"speaker": "Jack", "text": "Do you think a faithful adaptation is even possible?", "translation": "فکر می‌کنی اقتباس وفادار اصلاً ممکن است؟"}, {"speaker": "Mary", "text": "Faithfulness to spirit, not letter. Some scenes must change to survive translation.", "translation": "وفاداری به روح، نه حرف. بعضی صحنه‌ها باید برای زنده ماندن در ترجمه عوض شوند."}, {"speaker": "Jack", "text": "So judge it as a work in its own right, not a copy.", "translation": "پس آن را به‌عنوان اثری مستقل قضاوت کن، نه کپی."}, {"speaker": "Mary", "text": "Exactly. We can admire the film and still defend the novel's open ending.", "translation": "دقیقاً. می‌توانیم فیلم را تحسین کنیم و هنوز از پایان باز رمان دفاع کنیم."}], "questions": [{"question": "What did the film change?", "options": ["The ending entirely", "The characters' names", "The setting", "The language"], "correctIndex": 0, "explanation": "It changes the ending entirely."}, {"question": "What is the real loss?", "options": ["The budget", "The novel's ambiguity", "The actors", "The music"], "correctIndex": 1, "explanation": "Loss of ambiguity that invited readers in."}]}, {"id": "conv_c1_09", "type": "conversation", "title": "Conversation: Managing a Crisis Communication", "titleFa": "مدیریت ارتباطات در بحران", "level": "C1", "wordCount": 98, "text": "Jack: Mary, a customer video criticising our service is going viral. We need a response today.\nMary: First, acknowledge the issue publicly within the hour — silence looks like indifference.\nJack: Should we offer compensation immediately?\nMary: Offer a genuine apology and a direct contact, not a discount code that feels scripted.\nJack: And internally? Staff are anxious.\nMary: Brief team leads now, so nobody learns the story from social media.\nJack: I'll draft the statement and run it past you in thirty minutes.\nMary: Good. Speed matters, but accuracy matters more — no promises we can't keep.", "turns": [{"speaker": "Jack", "text": "Mary, a customer video criticising our service is going viral. We need a response today.", "translation": "مری، ویدیوی مشتری که از خدماتمان انتقاد می‌کند در حال فراگیر شدن است. امروز به پاسخ نیاز داریم."}, {"speaker": "Mary", "text": "First, acknowledge the issue publicly within the hour — silence looks like indifference.", "translation": "اول، ظرف یک ساعت علناً مسئله را به رسمیت بشناس — سکوت بی‌تفاوتی به نظر می‌رسد."}, {"speaker": "Jack", "text": "Should we offer compensation immediately?", "translation": "باید فوراً جبران خسارت پیشنهاد دهیم؟"}, {"speaker": "Mary", "text": "Offer a genuine apology and a direct contact, not a discount code that feels scripted.", "translation": "عذرخواهی واقعی و تماس مستقیم پیشنهاد بده، نه کد تخفیفی که ساختگی حس شود."}, {"speaker": "Jack", "text": "And internally? Staff are anxious.", "translation": "و داخلی چطور؟ کارمندان مضطرب‌اند."}, {"speaker": "Mary", "text": "Brief team leads now, so nobody learns the story from social media.", "translation": "سرپرست‌های تیم را الان توجیه کن، تا هیچ‌کس داستان را از شبکه‌های اجتماعی نفهمد."}, {"speaker": "Jack", "text": "I'll draft the statement and run it past you in thirty minutes.", "translation": "بیانیه را پیش‌نویس می‌کنم و تا سی دقیقه دیگر برایت می‌فرستم."}, {"speaker": "Mary", "text": "Good. Speed matters, but accuracy matters more — no promises we can't keep.", "translation": "خوب است. سرعت مهم است، اما دقت مهم‌تر — قولی ندهیم که نمی‌توانیم نگه داریم."}], "questions": [{"question": "How quickly respond publicly?", "options": ["Within a week", "Within the hour", "Tomorrow", "Never"], "correctIndex": 1, "explanation": "Acknowledge within the hour."}, {"question": "What should NOT be offered?", "options": ["A genuine apology", "Direct contact", "A scripted-looking discount code", "Team briefing"], "correctIndex": 2, "explanation": "Not a discount code that feels scripted."}]}, {"id": "conv_c1_10", "type": "conversation", "title": "Conversation: Seminar Discussion on Housing Economics", "titleFa": "بحث سمینار درباره اقتصاد مسکن", "level": "C1", "wordCount": 102, "text": "Jack: Mary, your paper argues supply alone won't fix affordability. I find that provocative.\nMary: Provocative is fair. Supply is necessary, but distribution matters too.\nJack: Our city built record homes last year, yet rents rose. That supports your claim.\nMary: Because new units were luxury stock, not the mid-market families need.\nJack: So policy should target tenure and location, not just unit counts.\nMary: Precisely. Counting homes is easy; ensuring they are homes people can afford is hard.\nJack: Then your conclusion — regulate short-term rentals too?\nMary: As one lever among several, yes. No single lever moves a housing market.", "turns": [{"speaker": "Jack", "text": "Mary, your paper argues supply alone won't fix affordability. I find that provocative.", "translation": "مری، مقاله‌ات استدلال می‌کند عرضه به‌تنهایی مقرون‌به‌صرفه بودن را درست نمی‌کند. تحریک‌کننده می‌دانمش."}, {"speaker": "Mary", "text": "Provocative is fair. Supply is necessary, but distribution matters too.", "translation": "تحریک‌کننده منصفانه است. عرضه لازم است، اما توزیع هم مهم است."}, {"speaker": "Jack", "text": "Our city built record homes last year, yet rents rose. That supports your claim.", "translation": "شهر ما پارسال رکورد ساخت داشت، اما اجاره‌ها بالا رفت. این ادعایت را تأیید می‌کند."}, {"speaker": "Mary", "text": "Because new units were luxury stock, not the mid-market families need.", "translation": "چون واحدهای جدید لوکس بودند، نه بازار میانی که خانواده‌ها لازم دارند."}, {"speaker": "Jack", "text": "So policy should target tenure and location, not just unit counts.", "translation": "پس سیاست باید هدفش تصرف و مکان باشد، نه فقط شمار واحدها."}, {"speaker": "Mary", "text": "Precisely. Counting homes is easy; ensuring they are homes people can afford is hard.", "translation": "دقیقاً. شمردن خانه‌ها آسان است؛ اطمینان از مقرون‌به‌صرفه بودنشان سخت است."}, {"speaker": "Jack", "text": "Then your conclusion — regulate short-term rentals too?", "translation": "پس نتیجه‌ات — اجاره کوتاه‌مدت را هم تنظیم کنیم؟"}, {"speaker": "Mary", "text": "As one lever among several, yes. No single lever moves a housing market.", "translation": "به‌عنوان یکی از چند اهرم، بله. هیچ اهرم واحدی بازار مسکن را حرکت نمی‌دهد."}], "questions": [{"question": "What is Mary's central claim?", "options": ["Build more luxury homes", "Freeze rents forever", "Supply alone won't fix affordability", "Stop all building"], "correctIndex": 2, "explanation": "Supply alone is insufficient."}, {"question": "Why did rents rise despite building?", "options": ["No houses were built", "Population fell", "Interest rates zero", "New units were luxury, not mid-market"], "correctIndex": 3, "explanation": "Luxury stock, not mid-market."}]}], "C2": [{"id": "conv_c2_01", "type": "conversation", "title": "Conversation: Ethics of Artificial Intelligence", "titleFa": "اخلاق هوش مصنوعی", "level": "C2", "wordCount": 104, "text": "Jack: Mary, we are convened to determine whether autonomous systems may be deployed without human review.\nMary: The question is not whether we can, but under what accountability conditions we should.\nJack: Indeed. Delegating consequential decisions diffuses responsibility until no one bears it.\nMary: Hence my insistence on a named human signatory for every consequential output.\nJack: Some will call that bureaucracy. I call it the preservation of moral agency.\nMary: Yet excessive review may nullify the efficiency that justified automation.\nJack: Efficiency purchased by abandoning judgement is a bargain we shall regret.\nMary: Then let us draft principles that balance proportionality with accountability.", "turns": [{"speaker": "Jack", "text": "Mary, we are convened to determine whether autonomous systems may be deployed without human review.", "translation": "مری، ما گرد آمده‌ایم تا تعیین کنیم آیا می‌توان سیستم‌های خودکار را بدون بازبینی انسانی به کار گرفت."}, {"speaker": "Mary", "text": "The question is not whether we can, but under what accountability conditions we should.", "translation": "پرسش این نیست که می‌توانیم یا نه، بلکه تحت چه شرایط پاسخگویی باید چنین کنیم."}, {"speaker": "Jack", "text": "Indeed. Delegating consequential decisions diffuses responsibility until no one bears it.", "translation": "دقیقاً. تفویض تصمیم‌های مهم، مسئولیت را چنان پخش می‌کند که هیچ‌کس بر عهده‌اش نمی‌گیرد."}, {"speaker": "Mary", "text": "Hence my insistence on a named human signatory for every consequential output.", "translation": "از این رو بر امضاکننده انسانی مشخص برای هر خروجی مهم پافشاری می‌کنم."}, {"speaker": "Jack", "text": "Some will call that bureaucracy. I call it the preservation of moral agency.", "translation": "برخی آن را بروکراسی می‌خوانند. من آن را حفظ عاملیت اخلاقی می‌دانم."}, {"speaker": "Mary", "text": "Yet excessive review may nullify the efficiency that justified automation.", "translation": "با این حال بازبینی افراطی ممکن است کارایی توجیه‌کننده خودکارسازی را نابود کند."}, {"speaker": "Jack", "text": "Efficiency purchased by abandoning judgement is a bargain we shall regret.", "translation": "کارایی‌ای که با رها کردن قضاوت خریده شود معامله‌ای است که پشیمان خواهیم شد."}, {"speaker": "Mary", "text": "Then let us draft principles that balance proportionality with accountability.", "translation": "پس بیا اصولی تدوین کنیم که تناسب را با پاسخگویی متعادل کند."}], "questions": [{"question": "What condition does Mary insist on?", "options": ["No automation at all", "A named human signatory for consequential outputs", "Secret algorithms", "Profit sharing"], "correctIndex": 1, "explanation": "A named human signatory."}, {"question": "What trade-off is recognised?", "options": ["Cost of computers", "Staff holidays", "Review may nullify efficiency gains", "Data storage"], "correctIndex": 2, "explanation": "Excessive review may nullify efficiency."}]}, {"id": "conv_c2_02", "type": "conversation", "title": "Conversation: Diplomatic Negotiation over Trade", "titleFa": "مذاکره دیپلماتیک بر سر تجارت", "level": "C2", "wordCount": 99, "text": "Jack: Our delegation cannot accept tariffs that discriminate against our agricultural exports.\nMary: We understand the sensitivity, yet our farmers face identical pressures at home.\nJack: Then let us seek a phased reduction, reviewed annually against agreed benchmarks.\nMary: A review clause is acceptable, provided benchmarks are objectively verifiable.\nJack: Agreed. Ambiguity in trade texts invariably becomes dispute in implementation.\nMary: We shall instruct our technical teams to draft that language this evening.\nJack: Excellent. Constructive ambiguity served diplomacy in the past; precision serves trade better.\nMary: Then we have the outline of an agreement both capitals can defend.", "turns": [{"speaker": "Jack", "text": "Our delegation cannot accept tariffs that discriminate against our agricultural exports.", "translation": "هیئت ما نمی‌تواند تعرفه‌هایی را بپذیرد که علیه صادرات کشاورزی ما تبعیض قائل شود."}, {"speaker": "Mary", "text": "We understand the sensitivity, yet our farmers face identical pressures at home.", "translation": "حساسیت را درک می‌کنیم، اما کشاورزان ما در داخل با فشارهای یکسانی روبه‌رو هستند."}, {"speaker": "Jack", "text": "Then let us seek a phased reduction, reviewed annually against agreed benchmarks.", "translation": "پس به‌دنبال کاهش مرحله‌ای باشیم که سالانه در برابر معیارهای توافق‌شده بازبینی شود."}, {"speaker": "Mary", "text": "A review clause is acceptable, provided benchmarks are objectively verifiable.", "translation": "بند بازبینی قابل قبول است، به شرطی که معیارها عینی و قابل راستی‌آزمایی باشند."}, {"speaker": "Jack", "text": "Agreed. Ambiguity in trade texts invariably becomes dispute in implementation.", "translation": "موافقم. ابهام در متون تجاری بی‌تردید در اجرا به اختلاف تبدیل می‌شود."}, {"speaker": "Mary", "text": "We shall instruct our technical teams to draft that language this evening.", "translation": "امشب به تیم‌های فنی‌مان دستور می‌دهیم آن متن را پیش‌نویس کنند."}, {"speaker": "Jack", "text": "Excellent. Constructive ambiguity served diplomacy in the past; precision serves trade better.", "translation": "عالی است. ابهام سازنده در گذشته به دیپلماسی خدمت کرد؛ دقت به تجارت بهتر خدمت می‌کند."}, {"speaker": "Mary", "text": "Then we have the outline of an agreement both capitals can defend.", "translation": "پس طرح کلی توافقی را داریم که هر دو پایتخت می‌توانند از آن دفاع کنند."}], "questions": [{"question": "What phased approach is agreed?", "options": ["Immediate abolition", "No review", "Annual review against benchmarks", "Secret quotas"], "correctIndex": 2, "explanation": "Phased reduction reviewed annually."}, {"question": "Why precision over ambiguity?", "options": ["Ambiguity is illegal", "Precision is faster", "Translation issues", "Ambiguity becomes disputes in implementation"], "correctIndex": 3, "explanation": "Ambiguity turns into disputes."}]}, {"id": "conv_c2_03", "type": "conversation", "title": "Conversation: Academic Viva Defence", "titleFa": "دفاع دکتری در جلسه ویوا", "level": "C2", "wordCount": 91, "text": "Jack: Dr. Lee, thank you for examining my thesis on migration narratives.\nMary: Your central argument qualifies existing theory considerably. Defend that qualification.\nJack: My evidence shows identity is negotiated retrospectively, not merely inherited.\nMary: A sceptical reader might call that unfalsifiable. How do you respond?\nJack: By triangulating interviews with archival records; where they diverged, I reported the divergence.\nMary: That candour strengthens, rather than weakens, the thesis.\nJack: Then may I ask about chapter four's methodology?\nMary: Please do — the sampling decisions there were the hardest to justify.", "turns": [{"speaker": "Jack", "text": "Dr. Lee, thank you for examining my thesis on migration narratives.", "translation": "دکتر لی، ممنون که پایان‌نامه‌ام درباره روایت‌های مهاجرت را بررسی می‌کنید."}, {"speaker": "Mary", "text": "Your central argument qualifies existing theory considerably. Defend that qualification.", "translation": "استدلال مرکزی‌تان نظریه موجود را به‌طور قابل‌توجهی تعدیل می‌کند. از آن تعدیل دفاع کنید."}, {"speaker": "Jack", "text": "My evidence shows identity is negotiated retrospectively, not merely inherited.", "translation": "شواهد من نشان می‌دهد هویت به‌صورت گذشته‌نگر مذاکره می‌شود، نه صرفاً به ارث رسیده."}, {"speaker": "Mary", "text": "A sceptical reader might call that unfalsifiable. How do you respond?", "translation": "خواننده‌ای شکاک ممکن است آن را ابطال‌ناپذیر بخواند. پاسخ‌تان چیست؟"}, {"speaker": "Jack", "text": "By triangulating interviews with archival records; where they diverged, I reported the divergence.", "translation": "با مثلث‌سازی مصاحبه‌ها با اسناد آرشیوی؛ هر جا متفاوت بودند، آن واگرایی را گزارش کردم."}, {"speaker": "Mary", "text": "That candour strengthens, rather than weakens, the thesis.", "translation": "آن صداقت پایان‌نامه را تقویت می‌کند، نه تضعیف."}, {"speaker": "Jack", "text": "Then may I ask about chapter four's methodology?", "translation": "پس می‌توانم درباره روش‌شناسی فصل چهارم بپرسم؟"}, {"speaker": "Mary", "text": "Please do — the sampling decisions there were the hardest to justify.", "translation": "لطفاً بپرسید — تصمیم‌های نمونه‌گیری آنجا دشوارترین‌ها برای توجیه بودند."}], "questions": [{"question": "What is Jack's central argument?", "options": ["Identity purely inherited", "Migration has ended", "Stories are fiction", "Identity negotiated retrospectively"], "correctIndex": 3, "explanation": "Identity negotiated retrospectively."}, {"question": "How does he answer unfalsifiability charge?", "options": ["Triangulating interviews with archives", "Ignoring the critic", "Citing authority", "Changing the thesis"], "correctIndex": 0, "explanation": "Triangulation with archival records."}]}, {"id": "conv_c2_04", "type": "conversation", "title": "Conversation: Film Festival Panel on Adaptation", "titleFa": "پانل جشنواره فیلم درباره اقتباس", "level": "C2", "wordCount": 106, "text": "Jack: Mary, as a novelist you watched your book become a film. Were you betrayed?\nMary: Betrayed is too strong. Translated, inevitably with loss — but also with revelation.\nJack: What did the medium reveal that prose could not?\nMary: Silence. A held shot of a face can carry guilt that three pages only describe.\nJack: Yet audiences now judge the book by the film's ending. Does that trouble you?\nMary: It instructs me. Culture is a conversation between versions, not a hierarchy.\nJack: Then fidelity is the wrong virtue for adaptation?\nMary: Necessity is a better one: does the new work justify its own existence?", "turns": [{"speaker": "Jack", "text": "Mary, as a novelist you watched your book become a film. Were you betrayed?", "translation": "مری، به‌عنوان رمان‌نویس دیدی کتاب‌ات فیلم شد. خیانت شد؟"}, {"speaker": "Mary", "text": "Betrayed is too strong. Translated, inevitably with loss — but also with revelation.", "translation": "خیانت واژه سنگینی است. ترجمه شد، بی‌تردید با از دست دادن — اما با مکاشفه هم."}, {"speaker": "Jack", "text": "What did the medium reveal that prose could not?", "translation": "رسانه چه چیزی را آشکار کرد که نثر نمی‌توانست؟"}, {"speaker": "Mary", "text": "Silence. A held shot of a face can carry guilt that three pages only describe.", "translation": "سکوت. یک نمای نگه‌داشته از چهره می‌تواند گناهی را حمل کند که سه صفحه فقط توصیفش می‌کند."}, {"speaker": "Jack", "text": "Yet audiences now judge the book by the film's ending. Does that trouble you?", "translation": "با این حال تماشاگران حالا کتاب را با پایان فیلم قضاوت می‌کنند. ناراحت‌ات می‌کند؟"}, {"speaker": "Mary", "text": "It instructs me. Culture is a conversation between versions, not a hierarchy.", "translation": "به من می‌آموزد. فرهنگ گفت‌وگویی میان نسخه‌هاست، نه سلسله‌مراتب."}, {"speaker": "Jack", "text": "Then fidelity is the wrong virtue for adaptation?", "translation": "پس وفاداری فضیلت درستی برای اقتباس نیست؟"}, {"speaker": "Mary", "text": "Necessity is a better one: does the new work justify its own existence?", "translation": "ضرورت فضیلت بهتری است: آیا اثر جدید وجود خودش را توجیه می‌کند؟"}], "questions": [{"question": "What does cinema reveal best, per Mary?", "options": ["Silence / a held shot carrying guilt", "Explosions", "Songs", "Car chases"], "correctIndex": 0, "explanation": "A held shot can carry guilt."}, {"question": "What virtue replaces fidelity?", "options": ["Copying exactly", "Necessity — justifying its own existence", "Fame", "Length"], "correctIndex": 1, "explanation": "Necessity / self-justification."}]}, {"id": "conv_c2_05", "type": "conversation", "title": "Conversation: Debate on Economic Inequality", "titleFa": "مناظره درباره نابرابری اقتصادی", "level": "C2", "wordCount": 96, "text": "Jack: Mary, you argue inequality is now a macroeconomic risk, not merely a moral one.\nMary: Precisely. Concentrated income depresses demand, and demand sustains growth.\nJack: Yet redistribution may blunt incentives that drive investment.\nMary: Evidence for that chilling effect is remarkably thin at moderate levels.\nJack: Concede the point partially — but design matters: unpredictable levies deter more than stable ones.\nMary: Then our disagreement narrows to predictability, not principle.\nJack: A narrow disagreement is progress. Let us draft jointly on that basis.\nMary: Agreed — and let data, not rhetoric, arbitrate the remaining gaps.", "turns": [{"speaker": "Jack", "text": "Mary, you argue inequality is now a macroeconomic risk, not merely a moral one.", "translation": "مری، استدلال می‌کنی نابرابری حالا ریسک کلان اقتصادی است، نه فقط اخلاقی."}, {"speaker": "Mary", "text": "Precisely. Concentrated income depresses demand, and demand sustains growth.", "translation": "دقیقاً. درآمد متمرکز تقاضا را سرکوب می‌کند و تقاضا رشد را نگه می‌دارد."}, {"speaker": "Jack", "text": "Yet redistribution may blunt incentives that drive investment.", "translation": "با این حال بازتوزیع ممکن است انگیزه‌های محرک سرمایه‌گذاری را کند کند."}, {"speaker": "Mary", "text": "Evidence for that chilling effect is remarkably thin at moderate levels.", "translation": "شواهد آن اثر سردکننده در سطوح معتدل به‌طرز چشمگیری ضعیف است."}, {"speaker": "Jack", "text": "Concede the point partially — but design matters: unpredictable levies deter more than stable ones.", "translation": "بخشی از نکته را می‌پذیرم — اما طراحی مهم است: عوارض غیرقابل پیش‌بینی بیشتر از پایدارها بازمی‌دارند."}, {"speaker": "Mary", "text": "Then our disagreement narrows to predictability, not principle.", "translation": "پس اختلاف ما به قابل پیش‌بینی بودن محدود می‌شود، نه اصل."}, {"speaker": "Jack", "text": "A narrow disagreement is progress. Let us draft jointly on that basis.", "translation": "اختلاف محدود پیشرفت است. بیا بر آن مبنا مشترکاً پیش‌نویس کنیم."}, {"speaker": "Mary", "text": "Agreed — and let data, not rhetoric, arbitrate the remaining gaps.", "translation": "موافقم — و بگذار داده، نه بلاغت، شکاف‌های باقی‌مانده را داوری کند."}], "questions": [{"question": "Why is inequality a macro risk?", "options": ["It raises taxes", "Concentrated income depresses demand", "It stops exports", "It lowers savings"], "correctIndex": 1, "explanation": "It depresses demand."}, {"question": "Where do they converge?", "options": ["Abolish all taxes", "No redistribution", "Predictability of policy matters", "Higher tariffs"], "correctIndex": 2, "explanation": "Design/predictability, not principle."}]}, {"id": "conv_c2_06", "type": "conversation", "title": "Conversation: Medical Ethics Board Deliberation", "titleFa": "مداقه هیئت اخلاق پزشکی", "level": "C2", "wordCount": 97, "text": "Jack: The committee must decide whether the new protocol may proceed without individual consent.\nMary: Efficiency argues yes; autonomy argues otherwise. Autonomy must prevail.\nJack: Yet waiver of consent is established practice in minimal-risk studies.\nMary: Minimal risk is the operative phrase — this protocol exceeds it, in my judgement.\nJack: Then we require حق انصراف at minimum, prominently communicated.\nMary: And independent monitoring, with authority to halt recruitment.\nJack: I can support the protocol under those two conditions, recorded in minutes.\nMary: Then we are unanimous — conditionally. Let the minutes reflect dissent on risk classification.", "turns": [{"speaker": "Jack", "text": "The committee must decide whether the new protocol may proceed without individual consent.", "translation": "کمیته باید تصمیم بگیرد آیا پروتکل جدید می‌تواند بدون رضایت فردی پیش برود."}, {"speaker": "Mary", "text": "Efficiency argues yes; autonomy argues otherwise. Autonomy must prevail.", "translation": "کارایی می‌گوید بله؛ خودمختاری خلافش را می‌گوید. خودمختاری باید غالب شود."}, {"speaker": "Jack", "text": "Yet waiver of consent is established practice in minimal-risk studies.", "translation": "با این حال صرف‌نظر از رضایت در مطالعات کم‌خطر رویه تثبیت‌شده‌ای است."}, {"speaker": "Mary", "text": "Minimal risk is the operative phrase — this protocol exceeds it, in my judgement.", "translation": "کم‌خطر بودن عبارت کلیدی است — این پروتکل، به قضاوت من، از آن فراتر است."}, {"speaker": "Jack", "text": "Then we require حق انصراف at minimum, prominently communicated.", "translation": "پس دست‌کم انصراف (حق انصراف) می‌خواهیم، که برجسته اطلاع‌رسانی شود."}, {"speaker": "Mary", "text": "And independent monitoring, with authority to halt recruitment.", "translation": "و پایش مستقل، با اختیار توقف جذب."}, {"speaker": "Jack", "text": "I can support the protocol under those two conditions, recorded in minutes.", "translation": "می‌توانم پروتکل را تحت آن دو شرط حمایت کنم، که در صورت‌جلسه ثبت شود."}, {"speaker": "Mary", "text": "Then we are unanimous — conditionally. Let the minutes reflect dissent on risk classification.", "translation": "پس متفق‌القولیم — مشروطاً. بگذار صورت‌جلسه مخالفت درباره طبقه‌بندی ریسک را ثبت کند."}], "questions": [{"question": "What conditions allow the protocol?", "options": ["No consent needed", "Faster recruitment only", "Opt-out prominently communicated + independent monitoring", "Secret data"], "correctIndex": 2, "explanation": "Opt-out and independent monitoring."}, {"question": "Why not full waiver?", "options": ["Too expensive", "Patients complained", "Board divided", "Protocol exceeds minimal risk"], "correctIndex": 3, "explanation": "It exceeds minimal-risk threshold."}]}, {"id": "conv_c2_07", "type": "conversation", "title": "Conversation: Analysing a Historical Treaty", "titleFa": "تحلیل یک پیمان تاریخی", "level": "C2", "wordCount": 100, "text": "Jack: Mary, historians still dispute whether this treaty ended the war or merely paused it.\nMary: The text says 'cessation', deliberately. Ambiguity was the price of signature.\nJack: Both delegations claimed victory before their own publics — that suggests successful drafting.\nMary: Successful drafting, perhaps; but the unresolved borders guaranteed the next conflict.\nJack: Was resolution even possible in that exhausted year?\nMary: Probably not. Treaties record what power permits, not what justice prefers.\nJack: A sobering conclusion for diplomatists who read this treaty as a model.\nMary: Models should be studied for their constraints, not copied for their clauses.", "turns": [{"speaker": "Jack", "text": "Mary, historians still dispute whether this treaty ended the war or merely paused it.", "translation": "مری، مورخان هنوز اختلاف دارند که آیا این پیمان جنگ را پایان داد یا فقط متوقفش کرد."}, {"speaker": "Mary", "text": "The text says 'cessation', deliberately. Ambiguity was the price of signature.", "translation": "متن می‌گوید «توقف»، عمداً. ابهام بهای امضا بود."}, {"speaker": "Jack", "text": "Both delegations claimed victory before their own publics — that suggests successful drafting.", "translation": "هر دو هیئت نزد مردم خود ادعای پیروزی کردند — این از پیش‌نویس موفق حکایت دارد."}, {"speaker": "Mary", "text": "Successful drafting, perhaps; but the unresolved borders guaranteed the next conflict.", "translation": "پیش‌نویس موفق، شاید؛ اما مرزهای حل‌نشده درگیری بعدی را تضمین کردند."}, {"speaker": "Jack", "text": "Was resolution even possible in that exhausted year?", "translation": "آیا در آن سال فرسوده اصلاً حل ممکن بود؟"}, {"speaker": "Mary", "text": "Probably not. Treaties record what power permits, not what justice prefers.", "translation": "احتمالاً نه. پیمان‌ها ثبت می‌کنند قدرت چه اجازه می‌دهد، نه عدالت چه ترجیح می‌دهد."}, {"speaker": "Jack", "text": "A sobering conclusion for diplomatists who read this treaty as a model.", "translation": "نتیجه‌ای هشیارکننده برای دیپلمات‌هایی که این پیمان را الگو می‌خوانند."}, {"speaker": "Mary", "text": "Models should be studied for their constraints, not copied for their clauses.", "translation": "الگوها باید برای محدودیت‌هایشان مطالعه شوند، نه برای بندهایشان کپی."}], "questions": [{"question": "Why did text say 'cessation'?", "options": ["Printer error", "Translation issue", "Secret clause", "Ambiguity was price of signature"], "correctIndex": 3, "explanation": "Deliberate ambiguity enabled signing."}, {"question": "What guaranteed next conflict?", "options": ["Unresolved borders", "High reparations", "Weak army", "New weapons"], "correctIndex": 0, "explanation": "Unresolved borders."}]}, {"id": "conv_c2_08", "type": "conversation", "title": "Conversation: Climate Justice Forum", "titleFa": "مجمع عدالت اقلیمی", "level": "C2", "wordCount": 92, "text": "Jack: Mary, the forum's theme is loss and damage. Who bears responsibility historically?\nMary: Those who industrialised earliest emitted most, yet suffer least from impacts.\nJack: The principle of common but differentiated responsibility exists precisely for this.\nMary: Principles without finance mechanisms, however, are rhetoric at summits.\nJack: Then our proposal links historical emissions to contributions, transparently indexed.\nMary: Indexation defuses the blame debate — it becomes arithmetic, not accusation.\nJack: Arithmetic both sides can audit is the only consensus available here.\nMary: Let us present it as such tomorrow, without triumphalism.", "turns": [{"speaker": "Jack", "text": "Mary, the forum's theme is loss and damage. Who bears responsibility historically?", "translation": "مری، موضوع مجمع «زیان و خسارت» است. از نظر تاریخی چه کسی مسئول است؟"}, {"speaker": "Mary", "text": "Those who industrialised earliest emitted most, yet suffer least from impacts.", "translation": "آن‌ها که زودتر صنعتی شدند بیشترین انتشار را داشتند، اما کمترین آسیب را می‌بینند."}, {"speaker": "Jack", "text": "The principle of common but differentiated responsibility exists precisely for this.", "translation": "اصل «مسئولیت مشترک اما متمایز» دقیقاً برای همین وجود دارد."}, {"speaker": "Mary", "text": "Principles without finance mechanisms, however, are rhetoric at summits.", "translation": "اصول بدون سازوکار مالی، اما، در اجلاس‌ها بلاغت‌اند."}, {"speaker": "Jack", "text": "Then our proposal links historical emissions to contributions, transparently indexed.", "translation": "پس پیشنهاد ما انتشار تاریخی را شفاف و شاخص‌بندی‌شده به مشارکت‌ها پیوند می‌دهد."}, {"speaker": "Mary", "text": "Indexation defuses the blame debate — it becomes arithmetic, not accusation.", "translation": "شاخص‌بندی بحث سرزنش را خنثی می‌کند — به حساب تبدیل می‌شود، نه اتهام."}, {"speaker": "Jack", "text": "Arithmetic both sides can audit is the only consensus available here.", "translation": "حسابی که هر دو طرف بتوانند حسابرسی کنند تنها اجماع ممکن اینجاست."}, {"speaker": "Mary", "text": "Let us present it as such tomorrow, without triumphalism.", "translation": "بیا فردا همین‌طور ارائه‌اش کنیم، بدون پیروزی‌طلبی."}], "questions": [{"question": "Principle invoked?", "options": ["Common but differentiated responsibility", "Polluter pays only", "No responsibility", "Equal emissions"], "correctIndex": 0, "explanation": "Common but differentiated responsibility."}, {"question": "How defuse blame?", "options": ["Secret negotiations", "Transparent indexation of historical emissions", "No finance", "Delay"], "correctIndex": 1, "explanation": "Index contributions to historical emissions."}]}, {"id": "conv_c2_09", "type": "conversation", "title": "Conversation: Constitutional Law Discussion", "titleFa": "بحث حقوق اساسی", "level": "C2", "wordCount": 88, "text": "Jack: Mary, does the constitution permit emergency decrees without parliamentary approval?\nMary: Only within enumerated circumstances, and subject to retrospective ratification.\nJack: Retrospective ratification risks becoming a rubber stamp under pressure.\nMary: That risk is managed by a short statutory window — thirty days in our text.\nJack: And judicial review during those thirty days?\nMary: Expedited, but available. Rights suspended without review would void legitimacy.\nJack: Then the safeguard is temporal as much as institutional.\nMary: Precisely. Emergency power is tolerable only when it is visibly expiring.", "turns": [{"speaker": "Jack", "text": "Mary, does the constitution permit emergency decrees without parliamentary approval?", "translation": "مری، آیا قانون اساسی اجازه صدور احکام اضطراری بدون تصویب پارلمان را می‌دهد؟"}, {"speaker": "Mary", "text": "Only within enumerated circumstances, and subject to retrospective ratification.", "translation": "فقط در شرایط برشمرده، و منوط به تصویب پسینی."}, {"speaker": "Jack", "text": "Retrospective ratification risks becoming a rubber stamp under pressure.", "translation": "تصویب پسینی خطر دارد که تحت فشار به مهر تأیید تبدیل شود."}, {"speaker": "Mary", "text": "That risk is managed by a short statutory window — thirty days in our text.", "translation": "آن خطر با یک مهلت قانونی کوتاه مدیریت می‌شود — در متن ما سی روز."}, {"speaker": "Jack", "text": "And judicial review during those thirty days?", "translation": "و بازبینی قضایی در آن سی روز چطور؟"}, {"speaker": "Mary", "text": "Expedited, but available. Rights suspended without review would void legitimacy.", "translation": "تسریع‌شده، اما موجود. حقوق معلق بدون بازبینی مشروعیت را باطل می‌کرد."}, {"speaker": "Jack", "text": "Then the safeguard is temporal as much as institutional.", "translation": "پس ضمانت همان‌قدر زمانی است که نهادی."}, {"speaker": "Mary", "text": "Precisely. Emergency power is tolerable only when it is visibly expiring.", "translation": "دقیقاً. قدرت اضطراری فقط وقتی قابل تحمل است که انقضایش آشکار باشد."}], "questions": [{"question": "What limits emergency decrees?", "options": ["President's will", "Enumerated circumstances + ratification within 30 days", "No limits", "Army approval"], "correctIndex": 1, "explanation": "30-day retrospective ratification window."}, {"question": "What is also available?", "options": ["Media trials", "Public vote", "Expedited judicial review", "No review"], "correctIndex": 2, "explanation": "Expedited judicial review."}]}, {"id": "conv_c2_10", "type": "conversation", "title": "Conversation: Closing a Literary Debate", "titleFa": "جمع‌بندی یک بحث ادبی", "level": "C2", "wordCount": 86, "text": "Jack: Mary, we have argued all evening about whether endings matter. Your final word?\nMary: Endings matter because readers remember retrospectively — they rewrite the beginning in memory.\nJack: Then an ending is an interpretation imposed on everything before it.\nMary: Exactly. That is why great endings feel inevitable yet surprising.\nJack: And weak endings merely stop, rather than conclude.\nMary: A distinction every writer should fear and pursue.\nJack: Shall we drink to inevitable surprises, then?\nMary: To endings that earn their inevitability. Cheers, Jack.", "turns": [{"speaker": "Jack", "text": "Mary, we have argued all evening about whether endings matter. Your final word?", "translation": "مری، تمام عصر درباره اینکه آیا پایان‌ها مهم‌اند بحث کرده‌ایم. حرف آخرت چیست؟"}, {"speaker": "Mary", "text": "Endings matter because readers remember retrospectively — they rewrite the beginning in memory.", "translation": "پایان‌ها مهم‌اند چون خوانندگان گذشته‌نگر به یاد می‌آورند — آغاز را در حافظه بازنویسی می‌کنند."}, {"speaker": "Jack", "text": "Then an ending is an interpretation imposed on everything before it.", "translation": "پس پایان تفسیری است تحمیل‌شده بر همه چیز پیش از آن."}, {"speaker": "Mary", "text": "Exactly. That is why great endings feel inevitable yet surprising.", "translation": "دقیقاً. به همین دلیل پایان‌های بزرگ هم اجتناب‌ناپذیر هم غافلگیرکننده حس می‌شوند."}, {"speaker": "Jack", "text": "And weak endings merely stop, rather than conclude.", "translation": "و پایان‌های ضعیف صرفاً می‌ایستند، نه اینکه نتیجه‌گیری کنند."}, {"speaker": "Mary", "text": "A distinction every writer should fear and pursue.", "translation": "تمایزی که هر نویسنده‌ای باید از آن بترسد و دنبالش کند."}, {"speaker": "Jack", "text": "Shall we drink to inevitable surprises, then?", "translation": "پس به غافلگیری‌های اجتناب‌ناپذیر بنوشیم؟"}, {"speaker": "Mary", "text": "To endings that earn their inevitability. Cheers, Jack.", "translation": "به پایان‌هایی که اجتناب‌ناپذیری‌شان را به دست می‌آورند. به سلامتی جک."}], "questions": [{"question": "Why do endings matter?", "options": ["Readers skip them", "Printers require them", "They retrospectively rewrite the beginning in memory", "Films need them"], "correctIndex": 2, "explanation": "They rewrite the beginning in memory."}, {"question": "What distinguishes weak endings?", "options": ["They are long", "They are sad", "They rhyme", "They merely stop rather than conclude"], "correctIndex": 3, "explanation": "They stop instead of concluding."}]}]};
// EMBEDDED_CONVERSATIONS_END



const ALPHABET_LESSON = { id:'alpha_a1_01', title:'The Alphabet — الفبا', level:'A1', wordCount:26, type:'alphabet',
 text:'A a — apple (اِپِل) means سیب. B b — ball (بال) means توپ. C c — cat (کَت) means گربه. D d — dog (داگ) means سگ. E e — egg (اِگ) means تخم‌مرغ. F f — fish (فیش) means ماهی. G g — goat (گوت) means بز. H h — hat (هَت) means کلاه. I i — ice cream (آیس‌کریم) means بستنی. J j — juice (جوس) means آبمیوه. K k — kite (کایت) means بادبادک. L l — lion (لایان) means شیر. M m — moon (مون) means ماه. N n — nose (نوز) means بینی. O o — orange (اُرِنج) means پرتقال. P p — pig (پیگ) means خوک. Q q — queen (کوئین) means ملکه. R r — rabbit (رَبیت) means خرگوش. S s — sun (سان) means خورشید. T t — tiger (تایگِر) means ببر. U u — umbrella (آمبِرِلا) means چتر. V v — violin (وایِلین) means ویولن. W w — water (واتِر) means آب. X x — box (باکس) means جعبه؛ در انگلیسی کلمه‌ای که با X شروع شود کم است، پس با عکسِ جعبه یادش می‌گیریم. Y y — yellow (یِلو) means زرد. Z z — zebra (زیبرا) means گورخر.',
 questions:[
  {question:'Which word starts with the letter B?',options:['ball','cat','dog','egg'],correctIndex:0,explanation:'B is for ball (توپ).'},
  {question:'Which letter does "tiger" start with?',options:['S','T','U','V'],correctIndex:1,explanation:'Tiger starts with T.'},
  {question:'"Sun" means چه چیزی؟',options:['ماه','خورشید','ستاره','ابر'],correctIndex:1,explanation:'Sun یعنی خورشید.'},
  {question:'Which word starts with Z?',options:['zebra','yellow','water','umbrella'],correctIndex:0,explanation:'Z is for zebra (گورخر).'},
  {question:'"Cat" (کَت) means چه چیزی؟',options:['سگ','گربه','ماهی','پرنده'],correctIndex:1,explanation:'Cat یعنی گربه.'}
 ]};

// کارت‌های تصویری الفبا: برای هر حرف یک عکس (ایموجی بزرگ)، زیرش کادر «A a» و زیر آن کادر کلمه.
// با کلیک روی کلمه، همان کلمه تلفظ می‌شود؛ با کلیک روی کادر حرف، نام حرف تلفظ می‌شود.
const ALPHABET_ITEMS = [
 {L:'A',word:'apple',fa:'سیب',pic:'🍎'}, {L:'B',word:'ball',fa:'توپ',pic:'⚽'},
 {L:'C',word:'cat',fa:'گربه',pic:'🐱'}, {L:'D',word:'dog',fa:'سگ',pic:'🐶'},
 {L:'E',word:'egg',fa:'تخم‌مرغ',pic:'🥚'}, {L:'F',word:'fish',fa:'ماهی',pic:'🐟'},
 {L:'G',word:'goat',fa:'بز',pic:'🐐'}, {L:'H',word:'hat',fa:'کلاه',pic:'🎩'},
 {L:'I',word:'ice cream',fa:'بستنی',pic:'🍦'}, {L:'J',word:'juice',fa:'آبمیوه',pic:'🧃'},
 {L:'K',word:'kite',fa:'بادبادک',pic:'🪁'}, {L:'L',word:'lion',fa:'شیر',pic:'🦁'},
 {L:'M',word:'moon',fa:'ماه',pic:'🌙'}, {L:'N',word:'nose',fa:'بینی',pic:'👃'},
 {L:'O',word:'orange',fa:'پرتقال',pic:'🍊'}, {L:'P',word:'pig',fa:'خوک',pic:'🐷'},
 {L:'Q',word:'queen',fa:'ملکه',pic:'👑'}, {L:'R',word:'rabbit',fa:'خرگوش',pic:'🐰'},
 {L:'S',word:'sun',fa:'خورشید',pic:'☀️'}, {L:'T',word:'tiger',fa:'ببر',pic:'🐯'},
 {L:'U',word:'umbrella',fa:'چتر',pic:'☂️'}, {L:'V',word:'violin',fa:'ویولن',pic:'🎻'},
 {L:'W',word:'water',fa:'آب',pic:'💧'}, {L:'X',word:'box',fa:'جعبه',pic:'📦'},
 {L:'Y',word:'yellow',fa:'زرد',pic:'🟡'}, {L:'Z',word:'zebra',fa:'گورخر',pic:'🦓'}
];
function speakEnglishWord(w){ try{ const u=new SpeechSynthesisUtterance(w); u.lang='en-US'; u.rate=0.85; speechSynthesis.cancel(); speechSynthesis.speak(u);}catch(e){} }
function renderAlphabetCards(){
  return `<div class="alpha-grid" dir="ltr">` + ALPHABET_ITEMS.map(it => `
    <div class="alpha-card">
      <div class="alpha-pic" aria-hidden="true">${it.pic}</div>
      <button type="button" class="alpha-letter-box" data-speak-letter="${it.L}" title="${it.L}">${it.L} ${it.L.toLowerCase()}</button>
      <button type="button" class="alpha-word-box" data-speak-word="${it.word}" title="🔊 ${it.word}">${it.word} <span class="alpha-speak-icon">🔊</span></button>
      <div class="alpha-fa">${it.fa}</div>
    </div>`).join('') + `</div><p class="alpha-hint" dir="rtl">روی کلمهٔ انگلیسی کلیک کنید تا تلفظش را بشنوید 🔊</p>`;
}
function bindAlphabetCards(){
  document.querySelectorAll('[data-speak-word]').forEach(b => b.addEventListener('click', () => speakEnglishWord(b.dataset.speakWord)));
  document.querySelectorAll('[data-speak-letter]').forEach(b => b.addEventListener('click', () => speakEnglishWord(b.dataset.speakLetter)));
}

function getAllPassages() {
  const all = [];
  LEVELS.forEach(lvl => {
    const seen = new Set();
    if (lvl === 'A1') { seen.add(ALPHABET_LESSON.id); all.push({ ...ALPHABET_LESSON, level: lvl }); }
    (state.data[lvl] || []).forEach(p => { seen.add(p.id); all.push({ ...p, level: lvl }); });
    (EMBEDDED_CONVERSATIONS[lvl] || []).forEach(p => { if (!seen.has(p.id)) all.push({ ...p, level: lvl }); });
  });
  return all;
}

// ============================================================
// Bottom Nav
// ============================================================
const NAV_ITEMS = [
  { id:'home', icon:'🌐', label:'Stories' },
  { id:'training', icon:'🏋️', label:'Training' },
  { id:'settings', icon:'⚙️', label:'Settings' },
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
      if (btn.dataset.page === 'settings') { openStorySettings(); return; }
      if (state.page === 'reading' && state.activePassage && btn.dataset.page !== 'reading') {
        state.lessonReturnId = state.activePassage.id;
        state.lessonReturnTab = state.storyTab;
      }
      // دکمه «Stories» همیشه به صفحه اصلی (خانه) برمی‌گردد؛
      // بازگشت به همان درس فقط با دکمه مخصوص «بازگشت به درس» در Training/Library انجام می‌شود.
      state.page = btn.dataset.page;
      state.storyTab = 'story';
      state.trainingView = 'packs';
      state.libraryView = 'root';
      if (state.page === 'home') state.selectedLevel = 'ALL';
      render();
    });
  });
}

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
  if (state.page !== 'reading') { audioBarRoot.innerHTML = ''; return; }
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
    state.audioSpeed = speeds[(speeds.indexOf(state.audioSpeed) + 1) % speeds.length];
    renderAudioBar();
  });
  document.getElementById('audioLoopBtn').addEventListener('click', () => {
    state.audioLoop = !state.audioLoop; renderAudioBar();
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
    const sentences = (p.type === 'conversation' && p.turns) ? p.turns.map(tn => tn.speaker + ': ' + tn.text) : splitSentences(p.text);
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
      u.lang = 'en-US'; u.rate = state.audioSpeed;
      u.onend = () => { i++; readNext(); };
      currentUtterance = u;
      speechSynth.speak(u);
    }
    readNext();
  } else {
    const u = new SpeechSynthesisUtterance(p.text);
    u.lang = 'en-US'; u.rate = state.audioSpeed;
    u.onend = () => {
      if (state.audioLoop) toggleWholeStoryAudio();
      else { state.audioPlaying = false; renderAudioBar(); }
    };
    currentUtterance = u;
    speechSynth.speak(u);
  }
}

function highlightSentence(idx) {
  document.querySelectorAll('.sentence-block').forEach(el => el.classList.remove('reading-now'));
  const block = document.querySelector(`.sentence-block[data-idx="${idx}"]`);
  if (block) { block.classList.add('reading-now'); block.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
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
      <div style="display:flex;align-items:center;gap:10px;"><img class="app-flag-logo" src="./flag-logo.png" alt="پرچم" onerror="this.outerHTML='<span style=\"font-size:34px\">🇬🇧</span>'"><div><h1 style="font-size:18px;">${APP_LANG.title}</h1><p>New stories</p></div></div>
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
      <div style="font-size:14px;color:var(--text);font-weight:600;">Explore by level: ${state.selectedLevel === 'ALL' ? 'All' : state.selectedLevel}</div>
      <button class="hide-learned-btn" id="hideLearnedBtn">Hide learned ${state.hideLearned ? '✓' : '○'}</button>
    </div>
    ${renderAdSlot('home-top')}
    <div class="filter-chips">
      ${['ALL', ...LEVELS].map(lvl => `
        <button class="chip ${state.selectedLevel === lvl ? 'active' : ''}" data-chip="${lvl}">
          ${lvl === 'ALL' ? 'All' : lvl}
        </button>
      `).join('')}
    </div>
    <div class="stories-list">
      ${list.length === 0 ? `<div class="empty-state">درسی برای این فیلتر پیدا نشد.</div>` : list.map(p => renderStoryCard(p)).join('')}
    </div>
    ${renderAdSlot('home-bottom')}
  `;

  document.querySelectorAll('.level-btn').forEach(btn => btn.addEventListener('click', () => { state.selectedLevel = btn.dataset.level; renderHome(); }));
  document.querySelectorAll('.chip').forEach(btn => btn.addEventListener('click', () => { state.selectedLevel = btn.dataset.chip; renderHome(); }));
  document.getElementById('hideLearnedBtn').addEventListener('click', () => { state.hideLearned = !state.hideLearned; renderHome(); });
  document.getElementById('topAvatar').addEventListener('click', () => { state.page = 'library'; render(); });
}

function renderStoryCard(p) {
  const isFav = state.favorites.includes(p.id);
  const preview = p.text.slice(0, 120) + '...';
  const cover = getCoverData(p);
  const imgId = 'img_' + Math.random().toString(36).slice(2, 8);

  setTimeout(() => {
    const el = document.getElementById(imgId);
    if (!el) return;
    el.style.backgroundImage = `url('${cover.svg}')`;
    const test = new Image();
    test.onload = () => {
      el.style.backgroundImage = `url('${cover.photo}'), url('${cover.svg}')`;
    };
    test.src = cover.photo;
  }, 0);

  return `
    <div class="story-card" data-open="${p.id}">
      <div id="${imgId}" class="story-cover"></div>
      <div class="story-body">
        <h3>${p.title}</h3>
        <p>${preview}</p>
        <div class="story-footer">
          <div class="story-footer-left">
            <span class="level-badge ${p.level}">${p.level}</span>${p.type === 'conversation' ? ' <span class="level-badge">💬 مکالمه</span>' : ''}
            <span>${p.wordCount} words</span>
          </div>
          <button class="fav-btn ${isFav ? 'active' : ''}" data-fav="${p.id}">${isFav ? '♥' : '♡'}</button>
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
    saveAll(); render(); return;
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
  state.quizIndex = 0; state.quizAnswers = []; state.quizSelected = null;
  state.showTranslation = false;
  state.audioPlaying = false; state.readingSentenceIdx = -1;
  state.page = 'reading';
  render();
}

function renderReading() {
  const p = state.activePassage;
  if (!p) { state.page = 'home'; render(); return; }
  const isFav = state.favorites.includes(p.id);
  const isLearned = state.completed.includes(p.id);
  const cover = getCoverData(p);

  app.innerHTML = `
    <div class="reader-hero" style="position:relative;">
      <div id="heroBg" style="position:absolute;inset:0;background-size:cover;background-position:center;"></div>
      <div class="reader-top-bar" style="position:relative;z-index:3;">
        <div class="left"><button class="back-circle" id="backBtn">‹</button></div>
        <div class="right">
          <button class="pill-btn ${isLearned ? 'learned' : ''}" id="markLearnedBtn">✓ ${isLearned ? 'Learned' : 'Mark as learned'}</button>
          <button class="pill-icon-btn" id="settingsBtn">⚙️</button>
        </div>
      </div>
    </div>
    ${renderAdSlot('lesson-top')}
    <div class="story-tabs">
      <button class="story-tab ${state.storyTab === 'story' ? 'active' : ''}" data-tab="story">Story</button>
      <button class="story-tab ${state.storyTab === 'quiz' ? 'active' : ''}" data-tab="quiz">Quiz</button>
      <button class="story-tab ${state.storyTab === 'keywords' ? 'active' : ''}" data-tab="keywords">Keywords</button>
    </div>
    <div id="tabContent"></div>
    ${renderAdSlot('lesson-bottom')}
  `;

  const heroBg = document.getElementById('heroBg');
  if (heroBg) {
    heroBg.style.backgroundImage = `url('${cover.svg}')`;
    const test = new Image();
    test.onload = () => {
      heroBg.style.backgroundImage = `url('${cover.photo}'), url('${cover.svg}')`;
    };
    test.src = cover.photo;
  }

  document.getElementById('backBtn').addEventListener('click', () => { stopSpeech(); state.page = 'home'; render(); });
  document.getElementById('markLearnedBtn').addEventListener('click', () => {
    if (state.completed.includes(p.id)) state.completed = state.completed.filter(x => x !== p.id);
    else { state.completed.push(p.id); state.xp += 20; }
    saveAll(); renderReading();
  });
  document.getElementById('settingsBtn').addEventListener('click', openStorySettings);
  document.querySelectorAll('.story-tab').forEach(tab => {
    tab.addEventListener('click', () => { state.storyTab = tab.dataset.tab; stopSpeech(); renderReading(); });
  });

  renderTabContent(isFav);
}

function renderTabContent(isFav) {
  const p = state.activePassage;
  const wrap = document.getElementById('tabContent');
  if (state.storyTab === 'story') {
    const isConv = p.type === 'conversation' && Array.isArray(p.turns);
    const sentences = isConv ? p.turns.map(tn => tn.text) : splitSentences(p.text);
    wrap.innerHTML = `
      <div class="story-content-wrap">
        <div class="story-main-title">${p.title}</div>
        <div class="story-meta-row">
          <div class="story-meta-left">
            <span class="level-badge ${p.level}">${p.level}</span>${p.type === 'conversation' ? ' <span class="level-badge">💬 مکالمه</span>' : ''}
            <button class="meta-icon-btn" id="eyeBtn">${state.showTranslation ? '👁️' : '🙈'}</button>
            <button class="meta-icon-btn ${isFav ? 'fav-active' : ''}" id="metaFavBtn">${isFav ? '♥' : '♡'}</button>
          </div>
          <div>${p.wordCount} words</div>
        </div>
        <div id="sentencesWrap"></div>
      </div>
    `;
    const sentencesWrap = document.getElementById('sentencesWrap');
    if (p.type === 'alphabet') {
      sentencesWrap.innerHTML = renderAlphabetCards();
      bindAlphabetCards();
    } else if (isConv) {
      sentencesWrap.innerHTML = p.turns.map((tn, i) => renderTurnBlock(tn, i)).join('');
    } else {
      sentencesWrap.innerHTML = renderParagraphs(p.text);
    }
    attachSentenceEvents();
    fillSentenceTranslations(sentences);
    document.getElementById('eyeBtn').addEventListener('click', () => {
      state.showTranslation = !state.showTranslation;
      document.querySelectorAll('.sentence-translation').forEach(el => el.classList.toggle('show', state.showTranslation));
      document.getElementById('eyeBtn').textContent = state.showTranslation ? '👁️' : '🙈';
    });
    document.getElementById('metaFavBtn').addEventListener('click', () => {
      if (state.favorites.includes(p.id)) state.favorites = state.favorites.filter(x => x !== p.id);
      else state.favorites.push(p.id);
      saveAll(); renderReading();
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
  return `<span class="sentence-block" data-idx="${idx}"><span class="sentence-text">${html}</span><span class="sentence-translation ${state.showTranslation ? 'show' : ''}" data-tr-idx="${idx}">در حال ترجمه...</span></span> `;
}

// Group sentences into flowing paragraphs (no break after every sentence).
// Explicit blank lines in the text define paragraphs; otherwise 4 sentences per paragraph.
function renderParagraphs(text) {
  const paras = String(text).includes('\n\n') ? String(text).split(/\n\n+/) : null;
  let idx = 0; let html = '';
  const paraSentences = paras ? paras.map(x => splitSentences(x)) : chunkSentences(splitSentences(text), 4);
  paraSentences.forEach(list => {
    html += '<p class="paragraph">' + list.map(s => renderSentenceBlock(s, idx++)).join('') + '</p>';
  });
  return html;
}
function chunkSentences(arr, n) { const out=[]; for(let i=0;i<arr.length;i+=n) out.push(arr.slice(i,i+n)); return out; }

function renderTurnBlock(turn, idx) {
  const words = String(turn.text).split(/(\s+)/);
  const html = words.map(w => {
    if (/^\s+$/.test(w)) return w;
    const clean = w.replace(/[^a-zA-Z']/g, '');
    if (!clean) return `<span>${w}</span>`;
    const savedPack = findWordPack(clean.toLowerCase());
    const savedClass = savedPack ? `saved-${savedPack}` : '';
    return `<span class="word ${savedClass}" data-word="${clean}">${w}</span>`;
  }).join('');
  const side = idx % 2 === 1 ? ' right' : '';
  return `<div class="conv-turn${side}"><div class="conv-speaker">${turn.speaker}</div><div class="conv-bubble sentence-block" data-idx="${idx}"><span class="sentence-text">${html}</span><div class="sentence-translation ${state.showTranslation ? 'show' : ''}" data-tr-idx="${idx}">${turn.translation || ''}</div></div></div>`;
}

async function fillSentenceTranslations(sentences) {
  const p = state.activePassage;
  const pid = p ? p.id : null;
  const dict = (pid && window.SENTENCE_TRANSLATIONS && window.SENTENCE_TRANSLATIONS[pid]) || {};
  // همه جملات را موازی ترجمه کن (نه یکی‌یکی) تا گیر کردن یک درخواست، بقیه را قفل نکند.
  await Promise.all(sentences.map(async (raw, i) => {
    const el = document.querySelector(`[data-tr-idx="${i}"]`);
    if (!el) return;
    try {
      if (p && p.type === 'conversation' && p.turns && p.turns[i]) { el.textContent = p.turns[i].translation || ''; return; }
      const trimmed = String(raw || '').trim();
      if (!trimmed) { el.textContent = ''; return; }
      if (dict[trimmed]) { el.textContent = dict[trimmed]; return; }
      const local = localSentenceMeaning(trimmed);
      if (local) { el.textContent = local; return; }
      const meaning = await getSentenceMeaning(trimmed);
      el.textContent = cleanMeaning(meaning) || 'بعدا تلاش کنید';
    } catch (e) {
      el.textContent = 'بعدا تلاش کنید';
    }
  }));
}

function attachSentenceEvents() {
  document.querySelectorAll('.sentence-text .word').forEach(w => {
    w.addEventListener('click', (e) => {
      e.stopPropagation();
      showWordPopup(w.dataset.word, w);
    });
  });
  document.querySelectorAll('.sentence-block').forEach(block => {
    block.addEventListener('click', () => playSentenceOnly(parseInt(block.dataset.idx)));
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
  u.lang = 'en-US'; u.rate = state.audioSpeed;
  currentUtterance = u;
  speechSynth.speak(u);
  const block = document.querySelector(`.sentence-block[data-idx="${idx}"]`);
  if (block) {
    const tr = block.querySelector('.sentence-translation');
    if (tr) tr.classList.add('show');
  }
}

// ============================================================
// Word popup
// ============================================================
async function showWordPopup(word, el) {
  document.querySelectorAll('.word.active').forEach(x => x.classList.remove('active'));
  el.classList.add('active');
  const currentPack = findWordPack(word.toLowerCase());
  modalRoot.innerHTML = `
    <div class="word-popup">
      <div class="wp-head">
        <div class="wp-word">${word}</div>
        <button class="wp-close-btn" id="wpCloseBtn">✕</button>
      </div>
      <div class="wp-meaning" id="wpMeaningEl">${cleanMeaning(localWordMeaning(word)) || 'در حال یافتن معنی...'}</div>
      <div class="wp-pron" id="wpPronEl"></div>
      <div class="wp-pack-row">
        <button class="wp-pack-btn easy ${currentPack === 'easy' ? 'selected-pack' : ''}" data-pack="easy">Easy</button>
        <button class="wp-pack-btn okay ${currentPack === 'okay' ? 'selected-pack' : ''}" data-pack="okay">Okay</button>
        <button class="wp-pack-btn hard ${currentPack === 'hard' ? 'selected-pack' : ''}" data-pack="hard">Hard</button>
      </div>
      ${currentPack ? `<div class="wp-added-note">در بسته «${packName(currentPack)}» ذخیره شده</div>` : ''}
    </div>
  `;
  document.getElementById('wpCloseBtn').addEventListener('click', closeWordPopup);
  let meaning = cleanMeaning(localWordMeaning(word));
  document.querySelectorAll('.wp-pack-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!meaning) meaning = await getWordMeaning(word);
      addWordToPack(btn.dataset.pack, word, meaning);
      closeWordPopup();
    });
  });
  const pronEl = document.getElementById('wpPronEl');
  if (pronEl) pronEl.innerHTML = `<button class="wp-speak-btn" id="wpSpeakBtn">🔊 تلفظ</button>`;
  const spk = document.getElementById('wpSpeakBtn');
  if (spk) spk.addEventListener('click', () => { try{ const u=new SpeechSynthesisUtterance(word); u.lang='en-US'; speechSynthesis.speak(u);}catch(e){} });
  getWordMeaning(word).then(m => {
    meaning = m;
    const el2 = document.getElementById('wpMeaningEl');
    if (el2) el2.textContent = m;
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
// جمله انگیزشی بالای کوییز — به زبان مقصد (انگلیسی) و متناسب با سطح درس
const QUIZ_MOTIVATION = {
  A1: ['You can do it! One step at a time. 🌱','Great try! Every word counts. ⭐','Keep going — you are learning fast! 💪'],
  A2: ['Small steps every day lead to big progress. 🚀','Mistakes help you learn. Keep trying! 🌟','You are getting better every day. Keep going! 💪'],
  B1: ['Every question makes you stronger. Keep going! 🚀','Learning a language takes courage — well done! ⭐','Stay curious and keep practicing every day. 🌱'],
  B2: ['Consistency turns effort into real fluency. Keep pushing! 🔥','Each challenge is a chance to grow. You\'ve got this! 💪','Progress comes from practice, one step at a time. 🚀'],
  C1: ['True mastery is built through persistent practice. Keep refining your skills. 🎯','Every challenge sharpens your thinking. Embrace it. 💡','Excellence is a habit, not an accident. Keep going. ⭐'],
  C2: ['Distinction is earned through discipline and curiosity. Rise to the challenge. 🏆','Nuance is mastered by those who persist. Keep striving. 🎓','Great minds embrace complexity — you are on your way. 🌍']
};
function quizMotivation(level, index) {
  const arr = QUIZ_MOTIVATION[level] || QUIZ_MOTIVATION.A1;
  return arr[(index || 0) % arr.length];
}
function renderQuizTab(wrap) {
  const p = state.activePassage;
  const q = p.questions[state.quizIndex];
  if (!q) { finishQuiz(wrap); return; }
  const progress = (state.quizIndex / p.questions.length) * 100;
  wrap.innerHTML = `
    <div class="quiz-hero"><div class="quiz-motivation" dir="ltr">${quizMotivation(p.level, state.quizIndex)}</div></div>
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
      // کاربر می‌تواند قبل از فشردن «Check answer» پاسخش را هر چند بار بخواهد عوض کند.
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
    el.disabled = true; el.style.cursor = 'default';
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
    <div class="quiz-hero"><div class="quiz-hero-circle">${percent >= 80 ? '🏆' : percent >= 50 ? '👍' : '💪'}</div></div>
    <div class="quiz-wrap">
      <div class="question-card" style="text-align:center;">
        <h3 style="text-align:center;margin-bottom:8px;">${percent >= 80 ? 'Excellent!' : percent >= 50 ? 'Good job!' : 'Keep trying!'}</h3>
        <p style="color:var(--text-secondary);margin-bottom:12px;">You got ${correct} / ${total}</p>
        <div style="font-size:22px;font-weight:800;color:#10B981;">${percent}%</div>
        <div style="color:var(--text-secondary);font-size:13px;margin-top:4px;">+${xpGained} XP</div>
      </div>
      <button class="cta-btn" id="retryQuizBtn">Retry quiz</button>
      <button class="cta-btn" style="background:var(--surface-2);color:var(--text)" id="backHomeFromQuiz">Back to stories</button>
    </div>
  `;
  document.getElementById('retryQuizBtn').addEventListener('click', () => {
    state.quizIndex = 0; state.quizAnswers = []; state.quizSelected = null; renderQuizTab(wrap);
  });
  document.getElementById('backHomeFromQuiz').addEventListener('click', () => { state.page = 'home'; render(); });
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
      ${keyWords.map(w => `
        <div class="keyword-item" data-kw="${w}">
          <div class="kw-left">
            <div class="kw-word">${w}</div>
            <div class="kw-meaning">${localWordMeaning(w) || '...'}</div>
          </div>
          <div class="kw-actions"><button class="kw-speak-btn" data-speak="${w}">▶</button></div>
        </div>
      `).join('')}
    </div>
  `;
  keyWords.forEach(async (w) => {
    if (localWordMeaning(w)) return;
    const m = await getWordMeaning(w);
    const item = wrap.querySelector(`.keyword-item[data-kw="${w}"] .kw-meaning`);
    if (item) item.textContent = m;
  });
  document.getElementById('startSprintBtn').addEventListener('click', () => startKeywordSprint(keyWords));
  wrap.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); stopSpeech();
      const u = new SpeechSynthesisUtterance(btn.dataset.speak);
      u.lang = 'en-US'; u.rate = 0.85; speechSynth.speak(u);
    });
  });
  wrap.querySelectorAll('.keyword-item').forEach(item => item.addEventListener('click', () => showWordPopup(item.dataset.kw, item)));
}
function extractKeyWords(text) {
  const stop = new Set(['the','a','an','and','or','but','in','on','at','to','for','of','with','from','is','am','are','was','were','be','been','being','have','has','had','do','does','did','i','you','he','she','it','we','they','this','that','these','those','my','your','his','her','its','our','their','not','no','yes','so','if','as','by','into','about','up','down','out','over','under','then','than','when','where','why','how','what','who','which','can','will','would','could','should','may','might','must','there','here','all','some','any','many','much','more','most','one','two','three','four','five','six','seven','eight','nine','ten']);
  const counts = {};
  text.toLowerCase().match(/[a-z']{4,}/g)?.forEach(w => { if (!stop.has(w)) counts[w] = (counts[w] || 0) + 1; });
  return Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0, 8).map(([w]) => w);
}
async function startKeywordSprint(keyWords) {
  const wrap = document.getElementById('tabContent');
  let idx = 0;
  async function renderWord() {
    if (idx >= keyWords.length) {
      wrap.innerHTML = `
        <div class="quiz-hero"><div class="quiz-hero-circle">🎉</div></div>
        <div class="quiz-wrap">
          <div class="question-card" style="text-align:center;">
            <h3 style="text-align:center;">Sprint complete!</h3>
            <p style="color:var(--text-secondary);">مرور کلمات تمام شد</p>
          </div>
          <button class="cta-btn" id="backToKwBtn">Back to keywords</button>
        </div>
      `;
      document.getElementById('backToKwBtn').addEventListener('click', () => renderKeywordsTab(wrap));
      return;
    }
    const w = keyWords[idx];
    const meaning = await getWordMeaning(w);
    wrap.innerHTML = `
      <div class="quiz-hero"><div class="quiz-hero-circle">${idx + 1}/${keyWords.length}</div></div>
      <div class="quiz-wrap">
        <div class="question-card" style="text-align:center;">
          <div style="font-size:26px;font-weight:800;color:#10B981;direction:ltr;margin-bottom:10px;">${w}</div>
          <div style="font-size:16px;color:var(--text);direction:rtl;">${meaning}</div>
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
        ${state.premium ? '<div class="settings-card" dir="rtl" style="margin-top:16px;"><div class="setting-row"><div class="setting-left">⭐ نسخه پرمیوم فعال است (تبلیغات حذف شده)</div></div></div>'
 : `<div class="settings-card premium-card" dir="rtl" style="margin-top:16px;">
      <div class="setting-row"><div class="setting-left"><span class="sr-icon">⭐</span><div>نسخه پرمیوم<br><small style="color:var(--text-secondary)">حذف تبلیغات — ${PREMIUM_PRICE} تومان</small></div></div>
      <a class="dev-app-link" href="${PREMIUM_BAZAAR_URL}" target="_blank" rel="noopener">خرید از بازار</a></div>
      <div class="setting-row"><button class="premium-activate-btn" id="premiumActivateBtn">بعد از خرید در بازار، اینجا فعال کن</button></div>
    </div>`}
        ${renderDeveloperApps()}
      </div>
    </div>
  `;
  document.getElementById('closeSettingsBtn').addEventListener('click', () => { modalRoot.innerHTML = ''; });
  document.getElementById('settingsOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'settingsOverlay') modalRoot.innerHTML = '';
  });
  document.getElementById('setVisual').addEventListener('change', (e) => { state.settings.visualAid = e.target.checked; saveAll(); });
  document.getElementById('setFont').addEventListener('change', (e) => { state.settings.largeFont = e.target.checked; applySettings(); saveAll(); });
    const paBtn = document.getElementById('premiumActivateBtn');
    if (paBtn) paBtn.addEventListener('click', () => { state.premium = true; saveAll(); const ov=document.getElementById('settingsOverlay'); if(ov) ov.remove(); render(); });
  document.getElementById('setDark').addEventListener('change', (e) => { state.settings.darkMode = e.target.checked; applySettings(); saveAll(); });
}

// ============================================================
// Training
// ============================================================
function lessonReturnBtn(){ return (state.lessonReturnId && state.activePassage) ? `<button class="due-btn" id="lessonReturnBtn">🔙 برگشت به درس: ${state.activePassage.title}</button>` : ''; }
function bindLessonReturn(){ const b=document.getElementById('lessonReturnBtn'); if(b) b.addEventListener('click',()=>{ const id=state.lessonReturnId; state.lessonReturnId=null; openPassage(id); state.storyTab=state.lessonReturnTab||'story'; renderReading(); }); }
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
    ${lessonReturnBtn()}
    ${renderAdSlot('training')}
  `;
  bindLessonReturn();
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
      <div class="screen-title"><span>${packName(state.trainingPack)} pack</span><button class="back-circle" id="backToPacks" style="background:var(--surface-2);color:var(--text);">‹</button></div>
      <div class="empty-state">این بسته خالی است.</div>
    `;
    document.getElementById('backToPacks').addEventListener('click', () => { state.trainingView = 'packs'; render(); });
    return;
  }
  app.innerHTML = `
    <div class="screen-title"><span>${packName(state.trainingPack)} — ${state.flashIndex + 1}/${list.length}</span><button class="back-circle" id="backToPacks" style="background:var(--surface-2);color:var(--text);">‹</button></div>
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
    ${lessonReturnBtn()}
    ${renderAdSlot('flashcard')}
  `;
  bindLessonReturn();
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
      <div class="screen-title"><span>Favorites</span><button class="back-circle" id="backLib" style="background:var(--surface-2);color:var(--text);">‹</button></div>
      <div class="stories-list">
        ${list.length === 0 ? `<div class="empty-state">هنوز داستانی را به علاقه‌مندی اضافه نکردی.</div>` : list.map(p => renderStoryCard(p)).join('')}
      </div>
      ${lessonReturnBtn()}${renderAdSlot('library')}
    `;
    bindLessonReturn();
    document.getElementById('backLib').addEventListener('click', () => { state.libraryView = 'root'; render(); });
    return;
  }
  if (state.libraryView === 'learned') {
    const list = getAllPassages().filter(p => state.completed.includes(p.id));
    app.innerHTML = `
      <div class="screen-title"><span>Learned stories</span><button class="back-circle" id="backLib" style="background:var(--surface-2);color:var(--text);">‹</button></div>
      <div class="stories-list">
        ${list.length === 0 ? `<div class="empty-state">هنوز درسی را یادگرفته علامت نزدی.</div>` : list.map(p => renderStoryCard(p)).join('')}
      </div>
      ${lessonReturnBtn()}${renderAdSlot('library')}
    `;
    bindLessonReturn();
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
    ${lessonReturnBtn()}
    ${renderAdSlot('library')}
  `;
  bindLessonReturn();
  document.getElementById('libFavCard').addEventListener('click', () => { state.libraryView = 'favorites'; render(); });
  document.getElementById('libLearnedCard').addEventListener('click', () => { state.libraryView = 'learned'; render(); });
}

// ============================================================
// Hardware / Android Back button: step back inside the app first.
// On the home page, ask for exit confirmation instead of quitting.
// ============================================================
let _exitingApp = false;
function guardHist() { try { history.pushState({ epguard: true }, ''); } catch (e) {} }

function askExit() {
  if (document.getElementById('exitModal')) return;
  const m = document.createElement('div');
  m.id = 'exitModal'; m.className = 'exit-modal';
  m.innerHTML = `<div class="exit-box" dir="rtl">
    <div style="font-size:34px">🚪</div>
    <h3>خروج از برنامه</h3>
    <p>آیا واقعاً می‌خواهید از برنامه خارج شوید؟</p>
    <div class="exit-btns">
      <button id="exitNo" class="secondary">انصراف</button>
      <button id="exitYes" class="primary">بله، خروج</button>
    </div>
  </div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.querySelector('#exitNo').addEventListener('click', close);
  m.querySelector('#exitYes').addEventListener('click', () => {
    close();
    _exitingApp = true;
    stopSpeech();
    try { history.back(); } catch (e) {}
    // Fallbacks for standalone PWA where history.back may not leave the app:
    setTimeout(() => { try { window.close(); } catch (e) {} }, 350);
  });
  m.addEventListener('click', e => { if (e.target === m) close(); });
}

function handleAppBack() {
  // 1) Close any open modal / popup first
  if (document.getElementById('exitModal')) { document.getElementById('exitModal').remove(); return true; }
  if (modalRoot && modalRoot.innerHTML.trim()) { modalRoot.innerHTML = ''; return true; }
  stopSpeech();
  // 2) Reading: quiz/keywords tab -> story tab -> home
  if (state.page === 'reading') {
    if (state.storyTab && state.storyTab !== 'story') { state.storyTab = 'story'; render(); }
    else { state.page = 'home'; state.storyTab = 'story'; render(); }
    return true;
  }
  // 3) Training: flashcard -> packs -> home
  if (state.page === 'training') {
    if (state.trainingView === 'flash') { state.trainingView = 'packs'; render(); }
    else { state.page = 'home'; render(); }
    return true;
  }
  // 4) Library: sub-list -> library root -> home
  if (state.page === 'library') {
    if (state.libraryView && state.libraryView !== 'root') { state.libraryView = 'root'; render(); }
    else { state.page = 'home'; render(); }
    return true;
  }
  // 5) Home (main page): ask before exiting
  askExit();
  return true;
}

window.addEventListener('popstate', () => {
  if (_exitingApp) return; // user confirmed exit: let the browser/TWA leave
  handleAppBack();
  guardHist(); // keep the guard entry so Back stays inside the app
});

guardHist();
init();
