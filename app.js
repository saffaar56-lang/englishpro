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
const EMBEDDED_CONVERSATIONS = {"A1": [{"id": "conv_a1_01", "type": "conversation", "title": "Conversation: At the Market", "titleFa": "بازار", "level": "A1", "wordCount": 64, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want apples.\nMary: Good. We have apples here in the the park.\nJack: How much is it? I need three kilos.\nMary: It is cheap. You can take three kilos Saturday.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want apples.", "translation": "خوبم. من سیب می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have apples here in the the park.", "translation": "خوب است. ما سیب را اینجا در پارک داریم."}, {"speaker": "Jack", "text": "How much is it? I need three kilos.", "translation": "قیمتش چقدر است؟ من به سه کیلو نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take three kilos Saturday.", "translation": "ارزان است. می‌توانید سه کیلو را شنبه بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "apples", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about apples."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["park", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "park is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three kilos?", "options": ["It is not mentioned", "three kilos", "Mazandaran", "Ten days"], "correctIndex": 1, "explanation": "three kilos is mentioned in the dialogue."}]}, {"id": "conv_a1_02", "type": "conversation", "title": "Conversation: Booking a Hotel", "titleFa": "رزرو هتل", "level": "A1", "wordCount": 73, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want a single room.\nMary: Good. We have a single room here in the the hotel.\nJack: How much is it? I need two nights.\nMary: It is cheap. You can take two nights Friday.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want a single room.", "translation": "خوبم. من یک اتاق یک‌نفره می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have a single room here in the the hotel.", "translation": "خوب است. ما یک اتاق یک‌نفره را اینجا در هتل داریم."}, {"speaker": "Jack", "text": "How much is it? I need two nights.", "translation": "قیمتش چقدر است؟ من به دو شب نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take two nights Friday.", "translation": "ارزان است. می‌توانید دو شب را جمعه بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a single room", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a single room."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["hotel", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "hotel is mentioned in the conversation."}, {"question": "What amount or time is mentioned: two nights?", "options": ["It is not mentioned", "two nights", "Tehran", "Ten days"], "correctIndex": 1, "explanation": "two nights is mentioned in the dialogue."}]}, {"id": "conv_a1_03", "type": "conversation", "title": "Conversation: At the Doctor", "titleFa": "پزشک", "level": "A1", "wordCount": 62, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want a headache.\nMary: Good. We have a headache here in the the clinic.\nJack: How much is it? I need a fever.\nMary: It is cheap. You can take a fever today.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want a headache.", "translation": "خوبم. من سردرد می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have a headache here in the the clinic.", "translation": "خوب است. ما سردرد را اینجا در درمانگاه داریم."}, {"speaker": "Jack", "text": "How much is it? I need a fever.", "translation": "قیمتش چقدر است؟ من به تب نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take a fever today.", "translation": "ارزان است. می‌توانید تب را امروز بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a headache", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a headache."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["clinic", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "clinic is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a fever?", "options": ["It is not mentioned", "a fever", "7 days", "Ten days"], "correctIndex": 1, "explanation": "a fever is mentioned in the dialogue."}]}, {"id": "conv_a1_04", "type": "conversation", "title": "Conversation: Job Interview", "titleFa": "مصاحبه شغلی", "level": "A1", "wordCount": 67, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want this job.\nMary: Good. We have this job here in the a company.\nJack: How much is it? I need three years.\nMary: It is cheap. You can take three years Monday.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want this job.", "translation": "خوبم. من این شغل می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have this job here in the a company.", "translation": "خوب است. ما این شغل را اینجا در یک شرکت داریم."}, {"speaker": "Jack", "text": "How much is it? I need three years.", "translation": "قیمتش چقدر است؟ من به سه سال نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take three years Monday.", "translation": "ارزان است. می‌توانید سه سال را دوشنبه بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this job", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this job."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["a company", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "a company is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three years?", "options": ["It is not mentioned", "three years", "Yasuj", "Ten days"], "correctIndex": 1, "explanation": "three years is mentioned in the dialogue."}]}, {"id": "conv_a1_05", "type": "conversation", "title": "Conversation: Planning a Trip", "titleFa": "برنامه‌ریزی سفر", "level": "A1", "wordCount": 66, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want this trip.\nMary: Good. We have this trip here in the Isfahan.\nJack: How much is it? I need four days.\nMary: It is cheap. You can take four days spring.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want this trip.", "translation": "خوبم. من این سفر می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have this trip here in the Isfahan.", "translation": "خوب است. ما این سفر را اینجا در اصفهان داریم."}, {"speaker": "Jack", "text": "How much is it? I need four days.", "translation": "قیمتش چقدر است؟ من به چهار روز نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take four days spring.", "translation": "ارزان است. می‌توانید چهار روز را بهار بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this trip", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this trip."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["Isfahan", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "Isfahan is mentioned in the conversation."}, {"question": "What amount or time is mentioned: four days?", "options": ["It is not mentioned", "four days", "Shiraz", "Ten days"], "correctIndex": 1, "explanation": "four days is mentioned in the dialogue."}]}, {"id": "conv_a1_06", "type": "conversation", "title": "Conversation: At the University", "titleFa": "دانشگاه", "level": "A1", "wordCount": 67, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want this course.\nMary: Good. We have this course here in the university.\nJack: How much is it? I need one term.\nMary: It is cheap. You can take one term next week.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want this course.", "translation": "خوبم. من این درس می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have this course here in the university.", "translation": "خوب است. ما این درس را اینجا در دانشگاه داریم."}, {"speaker": "Jack", "text": "How much is it? I need one term.", "translation": "قیمتش چقدر است؟ من به یک ترم نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take one term next week.", "translation": "ارزان است. می‌توانید یک ترم را هفته آینده بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this course", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this course."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["university", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "university is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one semester?", "options": ["It is not mentioned", "one semester", "Shiraz University", "Ten days"], "correctIndex": 1, "explanation": "one semester is mentioned in the dialogue."}]}, {"id": "conv_a1_07", "type": "conversation", "title": "Conversation: Buying a Phone", "titleFa": "خرید تلفن", "level": "A1", "wordCount": 66, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want this phone.\nMary: Good. We have this phone here in the the shop.\nJack: How much is it? I need one year.\nMary: It is cheap. You can take one year tomorrow.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want this phone.", "translation": "خوبم. من این تلفن می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have this phone here in the the shop.", "translation": "خوب است. ما این تلفن را اینجا در فروشگاه داریم."}, {"speaker": "Jack", "text": "How much is it? I need one year.", "translation": "قیمتش چقدر است؟ من به یک سال نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take one year tomorrow.", "translation": "ارزان است. می‌توانید یک سال را فردا بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this phone", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this phone."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["shop", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "shop is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one year?", "options": ["It is not mentioned", "one year", "Kerman", "Ten days"], "correctIndex": 1, "explanation": "one year is mentioned in the dialogue."}]}, {"id": "conv_a1_08", "type": "conversation", "title": "Conversation: Lost and Found", "titleFa": "اشیای گمشده", "level": "A1", "wordCount": 64, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want the umbrella.\nMary: Good. We have the umbrella here in the the station.\nJack: How much is it? I need this morning.\nMary: It is cheap. You can take this morning yesterday.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want the umbrella.", "translation": "خوبم. من چتر می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have the umbrella here in the the station.", "translation": "خوب است. ما چتر را اینجا در ایستگاه داریم."}, {"speaker": "Jack", "text": "How much is it? I need this morning.", "translation": "قیمتش چقدر است؟ من به امروز صبح نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take this morning yesterday.", "translation": "ارزان است. می‌توانید امروز صبح را دیروز بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the umbrella", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the umbrella."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["station", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "station is mentioned in the conversation."}, {"question": "What amount or time is mentioned: this morning?", "options": ["It is not mentioned", "this morning", "Tabriz", "Ten days"], "correctIndex": 1, "explanation": "this morning is mentioned in the dialogue."}]}, {"id": "conv_a1_09", "type": "conversation", "title": "Conversation: A Birthday Party", "titleFa": "مهمانی تولد", "level": "A1", "wordCount": 66, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want the party.\nMary: Good. We have the party here in the home.\nJack: How much is it? I need a chocolate cake.\nMary: It is cheap. You can take a chocolate cake Sunday.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want the party.", "translation": "خوبم. من مهمانی می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have the party here in the home.", "translation": "خوب است. ما مهمانی را اینجا در خانه داریم."}, {"speaker": "Jack", "text": "How much is it? I need a chocolate cake.", "translation": "قیمتش چقدر است؟ من به یک کیک شکلاتی نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take a chocolate cake Sunday.", "translation": "ارزان است. می‌توانید یک کیک شکلاتی را یکشنبه بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the party", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the party."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["home", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "home is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a chocolate cake?", "options": ["It is not mentioned", "a chocolate cake", "Mashhad", "Ten days"], "correctIndex": 1, "explanation": "a chocolate cake is mentioned in the dialogue."}]}, {"id": "conv_a1_10", "type": "conversation", "title": "Conversation: Learning a Language", "titleFa": "یادگیری زبان", "level": "A1", "wordCount": 66, "text": "Jack: Hello, Mary! How are you?\nMary: Hi Jack! I am fine, thank you. And you?\nJack: I am fine. I want English.\nMary: Good. We have English here in the the language institute.\nJack: How much is it? I need six months.\nMary: It is cheap. You can take six months every day.\nJack: That is great. Thank you very much!\nMary: You are welcome. Goodbye!", "turns": [{"speaker": "Jack", "text": "Hello, Mary! How are you?", "translation": "سلام Mary! حالت چطور است؟"}, {"speaker": "Mary", "text": "Hi Jack! I am fine, thank you. And you?", "translation": "سلام Jack! خوبم، ممنون. شما چطور؟"}, {"speaker": "Jack", "text": "I am fine. I want English.", "translation": "خوبم. من انگلیسی می‌خواهم."}, {"speaker": "Mary", "text": "Good. We have English here in the the language institute.", "translation": "خوب است. ما انگلیسی را اینجا در آموزشگاه زبان داریم."}, {"speaker": "Jack", "text": "How much is it? I need six months.", "translation": "قیمتش چقدر است؟ من به شش ماه نیاز دارم."}, {"speaker": "Mary", "text": "It is cheap. You can take six months every day.", "translation": "ارزان است. می‌توانید شش ماه را هر روز بردارید."}, {"speaker": "Jack", "text": "That is great. Thank you very much!", "translation": "عالی است. خیلی ممنون!"}, {"speaker": "Mary", "text": "You are welcome. Goodbye!", "translation": "خواهش می‌کنم. خداحافظ!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "English", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about English."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["language institute", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "language institute is mentioned in the conversation."}, {"question": "What amount or time is mentioned: six months?", "options": ["It is not mentioned", "six months", "Ahvaz", "Ten days"], "correctIndex": 1, "explanation": "six months is mentioned in the dialogue."}]}], "A2": [{"id": "conv_a2_01", "type": "conversation", "title": "Conversation: At the Market", "titleFa": "بازار", "level": "A2", "wordCount": 74, "text": "Jack: Hi Mary, do you have time to talk about apples?\nMary: Yes, Jack. I was thinking about it Saturday.\nJack: I need three kilos for apples, but I am not sure.\nMary: Last time we went to the park, everything was ready.\nJack: Can we plan it together Saturday?\nMary: Of course. Bring apples and I will bring the rest.\nJack: Perfect. Let us meet at the the park then.\nMary: See you Saturday, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about apples?", "translation": "سلام Mary، وقت داری درباره سیب صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it Saturday.", "translation": "بله Jack. شنبه به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need three kilos for apples, but I am not sure.", "translation": "برای سیب به سه کیلو نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to the park, everything was ready.", "translation": "دفعه قبل که به پارک رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together Saturday?", "translation": "می‌توانیم شنبه با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring apples and I will bring the rest.", "translation": "حتماً. سیب را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the the park then.", "translation": "عالی. پس در پارک همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you Saturday, Jack!", "translation": "شنبه می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "apples", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about apples."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["park", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "park is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three kilos?", "options": ["It is not mentioned", "three kilos", "Mazandaran", "Ten days"], "correctIndex": 1, "explanation": "three kilos is mentioned in the dialogue."}]}, {"id": "conv_a2_02", "type": "conversation", "title": "Conversation: Booking a Hotel", "titleFa": "رزرو هتل", "level": "A2", "wordCount": 85, "text": "Jack: Hi Mary, do you have time to talk about a single room?\nMary: Yes, Jack. I was thinking about it Friday.\nJack: I need two nights for a single room, but I am not sure.\nMary: Last time we went to the hotel, everything was ready.\nJack: Can we plan it together Friday?\nMary: Of course. Bring a single room and I will bring the rest.\nJack: Perfect. Let us meet at the the hotel then.\nMary: See you Friday, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about a single room?", "translation": "سلام Mary، وقت داری درباره یک اتاق یک‌نفره صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it Friday.", "translation": "بله Jack. جمعه به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need two nights for a single room, but I am not sure.", "translation": "برای یک اتاق یک‌نفره به دو شب نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to the hotel, everything was ready.", "translation": "دفعه قبل که به هتل رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together Friday?", "translation": "می‌توانیم جمعه با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring a single room and I will bring the rest.", "translation": "حتماً. یک اتاق یک‌نفره را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the the hotel then.", "translation": "عالی. پس در هتل همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you Friday, Jack!", "translation": "جمعه می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a single room", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a single room."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["hotel", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "hotel is mentioned in the conversation."}, {"question": "What amount or time is mentioned: two nights?", "options": ["It is not mentioned", "two nights", "Tehran", "Ten days"], "correctIndex": 1, "explanation": "two nights is mentioned in the dialogue."}]}, {"id": "conv_a2_03", "type": "conversation", "title": "Conversation: At the Doctor", "titleFa": "پزشک", "level": "A2", "wordCount": 73, "text": "Jack: Hi Mary, do you have time to talk about a headache?\nMary: Yes, Jack. I was thinking about it today.\nJack: I need a fever for a headache, but I am not sure.\nMary: Last time we went to the clinic, everything was ready.\nJack: Can we plan it together today?\nMary: Of course. Bring a headache and I will bring the rest.\nJack: Perfect. Let us meet at the the clinic then.\nMary: See you today, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about a headache?", "translation": "سلام Mary، وقت داری درباره سردرد صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it today.", "translation": "بله Jack. امروز به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need a fever for a headache, but I am not sure.", "translation": "برای سردرد به تب نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to the clinic, everything was ready.", "translation": "دفعه قبل که به درمانگاه رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together today?", "translation": "می‌توانیم امروز با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring a headache and I will bring the rest.", "translation": "حتماً. سردرد را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the the clinic then.", "translation": "عالی. پس در درمانگاه همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you today, Jack!", "translation": "امروز می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a headache", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a headache."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["clinic", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "clinic is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a fever?", "options": ["It is not mentioned", "a fever", "7 days", "Ten days"], "correctIndex": 1, "explanation": "a fever is mentioned in the dialogue."}]}, {"id": "conv_a2_04", "type": "conversation", "title": "Conversation: Job Interview", "titleFa": "مصاحبه شغلی", "level": "A2", "wordCount": 79, "text": "Jack: Hi Mary, do you have time to talk about this job?\nMary: Yes, Jack. I was thinking about it Monday.\nJack: I need three years for this job, but I am not sure.\nMary: Last time we went to a company, everything was ready.\nJack: Can we plan it together Monday?\nMary: Of course. Bring this job and I will bring the rest.\nJack: Perfect. Let us meet at the a company then.\nMary: See you Monday, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about this job?", "translation": "سلام Mary، وقت داری درباره این شغل صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it Monday.", "translation": "بله Jack. دوشنبه به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need three years for this job, but I am not sure.", "translation": "برای این شغل به سه سال نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to a company, everything was ready.", "translation": "دفعه قبل که به یک شرکت رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together Monday?", "translation": "می‌توانیم دوشنبه با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring this job and I will bring the rest.", "translation": "حتماً. این شغل را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the a company then.", "translation": "عالی. پس در یک شرکت همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you Monday, Jack!", "translation": "دوشنبه می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this job", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this job."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["a company", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "a company is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three years?", "options": ["It is not mentioned", "three years", "Yasuj", "Ten days"], "correctIndex": 1, "explanation": "three years is mentioned in the dialogue."}]}, {"id": "conv_a2_05", "type": "conversation", "title": "Conversation: Planning a Trip", "titleFa": "برنامه‌ریزی سفر", "level": "A2", "wordCount": 77, "text": "Jack: Hi Mary, do you have time to talk about this trip?\nMary: Yes, Jack. I was thinking about it spring.\nJack: I need four days for this trip, but I am not sure.\nMary: Last time we went to Isfahan, everything was ready.\nJack: Can we plan it together spring?\nMary: Of course. Bring this trip and I will bring the rest.\nJack: Perfect. Let us meet at the Isfahan then.\nMary: See you spring, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about this trip?", "translation": "سلام Mary، وقت داری درباره این سفر صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it spring.", "translation": "بله Jack. بهار به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need four days for this trip, but I am not sure.", "translation": "برای این سفر به چهار روز نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to Isfahan, everything was ready.", "translation": "دفعه قبل که به اصفهان رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together spring?", "translation": "می‌توانیم بهار با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring this trip and I will bring the rest.", "translation": "حتماً. این سفر را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the Isfahan then.", "translation": "عالی. پس در اصفهان همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you spring, Jack!", "translation": "بهار می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this trip", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this trip."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["Isfahan", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "Isfahan is mentioned in the conversation."}, {"question": "What amount or time is mentioned: four days?", "options": ["It is not mentioned", "four days", "Shiraz", "Ten days"], "correctIndex": 1, "explanation": "four days is mentioned in the dialogue."}]}, {"id": "conv_a2_06", "type": "conversation", "title": "Conversation: At the University", "titleFa": "دانشگاه", "level": "A2", "wordCount": 80, "text": "Jack: Hi Mary, do you have time to talk about this course?\nMary: Yes, Jack. I was thinking about it next week.\nJack: I need one term for this course, but I am not sure.\nMary: Last time we went to university, everything was ready.\nJack: Can we plan it together next week?\nMary: Of course. Bring this course and I will bring the rest.\nJack: Perfect. Let us meet at the university then.\nMary: See you next week, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about this course?", "translation": "سلام Mary، وقت داری درباره این درس صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it next week.", "translation": "بله Jack. هفته آینده به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need one term for this course, but I am not sure.", "translation": "برای این درس به یک ترم نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to university, everything was ready.", "translation": "دفعه قبل که به دانشگاه رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together next week?", "translation": "می‌توانیم هفته آینده با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring this course and I will bring the rest.", "translation": "حتماً. این درس را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the university then.", "translation": "عالی. پس در دانشگاه همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you next week, Jack!", "translation": "هفته آینده می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this course", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this course."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["university", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "university is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one semester?", "options": ["It is not mentioned", "one semester", "Shiraz University", "Ten days"], "correctIndex": 1, "explanation": "one semester is mentioned in the dialogue."}]}, {"id": "conv_a2_07", "type": "conversation", "title": "Conversation: Buying a Phone", "titleFa": "خرید تلفن", "level": "A2", "wordCount": 77, "text": "Jack: Hi Mary, do you have time to talk about this phone?\nMary: Yes, Jack. I was thinking about it tomorrow.\nJack: I need one year for this phone, but I am not sure.\nMary: Last time we went to the shop, everything was ready.\nJack: Can we plan it together tomorrow?\nMary: Of course. Bring this phone and I will bring the rest.\nJack: Perfect. Let us meet at the the shop then.\nMary: See you tomorrow, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about this phone?", "translation": "سلام Mary، وقت داری درباره این تلفن صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it tomorrow.", "translation": "بله Jack. فردا به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need one year for this phone, but I am not sure.", "translation": "برای این تلفن به یک سال نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to the shop, everything was ready.", "translation": "دفعه قبل که به فروشگاه رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together tomorrow?", "translation": "می‌توانیم فردا با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring this phone and I will bring the rest.", "translation": "حتماً. این تلفن را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the the shop then.", "translation": "عالی. پس در فروشگاه همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you tomorrow, Jack!", "translation": "فردا می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this phone", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this phone."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["shop", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "shop is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one year?", "options": ["It is not mentioned", "one year", "Kerman", "Ten days"], "correctIndex": 1, "explanation": "one year is mentioned in the dialogue."}]}, {"id": "conv_a2_08", "type": "conversation", "title": "Conversation: Lost and Found", "titleFa": "اشیای گمشده", "level": "A2", "wordCount": 74, "text": "Jack: Hi Mary, do you have time to talk about the umbrella?\nMary: Yes, Jack. I was thinking about it yesterday.\nJack: I need this morning for the umbrella, but I am not sure.\nMary: Last time we went to the station, everything was ready.\nJack: Can we plan it together yesterday?\nMary: Of course. Bring the umbrella and I will bring the rest.\nJack: Perfect. Let us meet at the the station then.\nMary: See you yesterday, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about the umbrella?", "translation": "سلام Mary، وقت داری درباره چتر صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it yesterday.", "translation": "بله Jack. دیروز به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need this morning for the umbrella, but I am not sure.", "translation": "برای چتر به امروز صبح نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to the station, everything was ready.", "translation": "دفعه قبل که به ایستگاه رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together yesterday?", "translation": "می‌توانیم دیروز با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring the umbrella and I will bring the rest.", "translation": "حتماً. چتر را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the the station then.", "translation": "عالی. پس در ایستگاه همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you yesterday, Jack!", "translation": "دیروز می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the umbrella", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the umbrella."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["station", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "station is mentioned in the conversation."}, {"question": "What amount or time is mentioned: this morning?", "options": ["It is not mentioned", "this morning", "Tabriz", "Ten days"], "correctIndex": 1, "explanation": "this morning is mentioned in the dialogue."}]}, {"id": "conv_a2_09", "type": "conversation", "title": "Conversation: A Birthday Party", "titleFa": "مهمانی تولد", "level": "A2", "wordCount": 75, "text": "Jack: Hi Mary, do you have time to talk about the party?\nMary: Yes, Jack. I was thinking about it Sunday.\nJack: I need a chocolate cake for the party, but I am not sure.\nMary: Last time we went to home, everything was ready.\nJack: Can we plan it together Sunday?\nMary: Of course. Bring the party and I will bring the rest.\nJack: Perfect. Let us meet at the home then.\nMary: See you Sunday, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about the party?", "translation": "سلام Mary، وقت داری درباره مهمانی صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it Sunday.", "translation": "بله Jack. یکشنبه به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need a chocolate cake for the party, but I am not sure.", "translation": "برای مهمانی به یک کیک شکلاتی نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to home, everything was ready.", "translation": "دفعه قبل که به خانه رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together Sunday?", "translation": "می‌توانیم یکشنبه با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring the party and I will bring the rest.", "translation": "حتماً. مهمانی را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the home then.", "translation": "عالی. پس در خانه همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you Sunday, Jack!", "translation": "یکشنبه می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the party", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the party."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["home", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "home is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a chocolate cake?", "options": ["It is not mentioned", "a chocolate cake", "Mashhad", "Ten days"], "correctIndex": 1, "explanation": "a chocolate cake is mentioned in the dialogue."}]}, {"id": "conv_a2_10", "type": "conversation", "title": "Conversation: Learning a Language", "titleFa": "یادگیری زبان", "level": "A2", "wordCount": 79, "text": "Jack: Hi Mary, do you have time to talk about English?\nMary: Yes, Jack. I was thinking about it every day.\nJack: I need six months for English, but I am not sure.\nMary: Last time we went to the language institute, everything was ready.\nJack: Can we plan it together every day?\nMary: Of course. Bring English and I will bring the rest.\nJack: Perfect. Let us meet at the the language institute then.\nMary: See you every day, Jack!", "turns": [{"speaker": "Jack", "text": "Hi Mary, do you have time to talk about English?", "translation": "سلام Mary، وقت داری درباره انگلیسی صحبت کنیم؟"}, {"speaker": "Mary", "text": "Yes, Jack. I was thinking about it every day.", "translation": "بله Jack. هر روز به آن فکر می‌کردم."}, {"speaker": "Jack", "text": "I need six months for English, but I am not sure.", "translation": "برای انگلیسی به شش ماه نیاز دارم، اما مطمئن نیستم."}, {"speaker": "Mary", "text": "Last time we went to the language institute, everything was ready.", "translation": "دفعه قبل که به آموزشگاه زبان رفتیم، همه چیز آماده بود."}, {"speaker": "Jack", "text": "Can we plan it together every day?", "translation": "می‌توانیم هر روز با هم برنامه‌ریزی کنیم؟"}, {"speaker": "Mary", "text": "Of course. Bring English and I will bring the rest.", "translation": "حتماً. انگلیسی را بیاور و من بقیه را می‌آورم."}, {"speaker": "Jack", "text": "Perfect. Let us meet at the the language institute then.", "translation": "عالی. پس در آموزشگاه زبان همدیگر را ببینیم."}, {"speaker": "Mary", "text": "See you every day, Jack!", "translation": "هر روز می‌بینمت Jack!"}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "English", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about English."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["language institute", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "language institute is mentioned in the conversation."}, {"question": "What amount or time is mentioned: six months?", "options": ["It is not mentioned", "six months", "Ahvaz", "Ten days"], "correctIndex": 1, "explanation": "six months is mentioned in the dialogue."}]}], "B1": [{"id": "conv_b1_01", "type": "conversation", "title": "Conversation: At the Market", "titleFa": "بازار", "level": "B1", "wordCount": 78, "text": "Jack: Mary, have you thought about apples lately?\nMary: Yes, I have. It is important because we need three kilos.\nJack: I agree. When we were in the park, it was easier.\nMary: Right. Maybe we should decide Saturday instead of waiting.\nJack: That sounds reasonable. I will prepare apples before then.\nMary: And I will talk to the others about apples today.\nJack: Good plan. Let us not forget three kilos.\nMary: We will not. See you Saturday.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about apples lately?", "translation": "Mary، اخیراً به سیب فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need three kilos.", "translation": "بله. مهم است چون به سه کیلو نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were in the park, it was easier.", "translation": "موافقم. وقتی در پارک بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide Saturday instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، شنبه تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare apples before then.", "translation": "منطقی است. قبل از آن سیب را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about apples today.", "translation": "و من هم امروز با بقیه درباره سیب صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget three kilos.", "translation": "برنامه خوبی است. سه کیلو را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you Saturday.", "translation": "فراموش نمی‌کنیم. شنبه می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "apples", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about apples."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["park", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "park is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three kilos?", "options": ["It is not mentioned", "three kilos", "Mazandaran", "Ten days"], "correctIndex": 1, "explanation": "three kilos is mentioned in the dialogue."}]}, {"id": "conv_b1_02", "type": "conversation", "title": "Conversation: Booking a Hotel", "titleFa": "رزرو هتل", "level": "B1", "wordCount": 89, "text": "Jack: Mary, have you thought about a single room lately?\nMary: Yes, I have. It is important because we need two nights.\nJack: I agree. When we were at the hotel, it was easier.\nMary: Right. Maybe we should decide Friday instead of waiting.\nJack: That sounds reasonable. I will prepare a single room before then.\nMary: And I will talk to the others about a single room today.\nJack: Good plan. Let us not forget two nights.\nMary: We will not. See you Friday.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about a single room lately?", "translation": "Mary، اخیراً به یک اتاق یک‌نفره فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need two nights.", "translation": "بله. مهم است چون به دو شب نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were at the hotel, it was easier.", "translation": "موافقم. وقتی در هتل بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide Friday instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، جمعه تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare a single room before then.", "translation": "منطقی است. قبل از آن یک اتاق یک‌نفره را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about a single room today.", "translation": "و من هم امروز با بقیه درباره یک اتاق یک‌نفره صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget two nights.", "translation": "برنامه خوبی است. دو شب را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you Friday.", "translation": "فراموش نمی‌کنیم. جمعه می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a single room", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a single room."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["hotel", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "hotel is mentioned in the conversation."}, {"question": "What amount or time is mentioned: two nights?", "options": ["It is not mentioned", "two nights", "Tehran", "Ten days"], "correctIndex": 1, "explanation": "two nights is mentioned in the dialogue."}]}, {"id": "conv_b1_03", "type": "conversation", "title": "Conversation: At the Doctor", "titleFa": "پزشک", "level": "B1", "wordCount": 76, "text": "Jack: Mary, have you thought about a headache lately?\nMary: Yes, I have. It is important because we need a fever.\nJack: I agree. When we were in the clinic, it was easier.\nMary: Right. Maybe we should decide today instead of waiting.\nJack: That sounds reasonable. I will prepare a headache before then.\nMary: And I will talk to the others about a headache today.\nJack: Good plan. Let us not forget a fever.\nMary: We will not. See you today.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about a headache lately?", "translation": "Mary، اخیراً به سردرد فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need a fever.", "translation": "بله. مهم است چون به تب نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were in the clinic, it was easier.", "translation": "موافقم. وقتی در درمانگاه بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide today instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، امروز تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare a headache before then.", "translation": "منطقی است. قبل از آن سردرد را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about a headache today.", "translation": "و من هم امروز با بقیه درباره سردرد صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget a fever.", "translation": "برنامه خوبی است. تب را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you today.", "translation": "فراموش نمی‌کنیم. امروز می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a headache", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a headache."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["clinic", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "clinic is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a fever?", "options": ["It is not mentioned", "a fever", "7 days", "Ten days"], "correctIndex": 1, "explanation": "a fever is mentioned in the dialogue."}]}, {"id": "conv_b1_04", "type": "conversation", "title": "Conversation: Job Interview", "titleFa": "مصاحبه شغلی", "level": "B1", "wordCount": 82, "text": "Jack: Mary, have you thought about this job lately?\nMary: Yes, I have. It is important because we need three years.\nJack: I agree. When we were in a company, it was easier.\nMary: Right. Maybe we should decide Monday instead of waiting.\nJack: That sounds reasonable. I will prepare this job before then.\nMary: And I will talk to the others about this job today.\nJack: Good plan. Let us not forget three years.\nMary: We will not. See you Monday.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about this job lately?", "translation": "Mary، اخیراً به این شغل فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need three years.", "translation": "بله. مهم است چون به سه سال نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were in a company, it was easier.", "translation": "موافقم. وقتی در یک شرکت بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide Monday instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، دوشنبه تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare this job before then.", "translation": "منطقی است. قبل از آن این شغل را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about this job today.", "translation": "و من هم امروز با بقیه درباره این شغل صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget three years.", "translation": "برنامه خوبی است. سه سال را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you Monday.", "translation": "فراموش نمی‌کنیم. دوشنبه می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this job", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this job."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["a company", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "a company is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three years?", "options": ["It is not mentioned", "three years", "Yasuj", "Ten days"], "correctIndex": 1, "explanation": "three years is mentioned in the dialogue."}]}, {"id": "conv_b1_05", "type": "conversation", "title": "Conversation: Planning a Trip", "titleFa": "برنامه‌ریزی سفر", "level": "B1", "wordCount": 81, "text": "Jack: Mary, have you thought about this trip lately?\nMary: Yes, I have. It is important because we need four days.\nJack: I agree. When we were in Isfahan, it was easier.\nMary: Right. Maybe we should decide spring instead of waiting.\nJack: That sounds reasonable. I will prepare this trip before then.\nMary: And I will talk to the others about this trip today.\nJack: Good plan. Let us not forget four days.\nMary: We will not. See you spring.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about this trip lately?", "translation": "Mary، اخیراً به این سفر فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need four days.", "translation": "بله. مهم است چون به چهار روز نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were in Isfahan, it was easier.", "translation": "موافقم. وقتی در اصفهان بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide spring instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، بهار تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare this trip before then.", "translation": "منطقی است. قبل از آن این سفر را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about this trip today.", "translation": "و من هم امروز با بقیه درباره این سفر صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget four days.", "translation": "برنامه خوبی است. چهار روز را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you spring.", "translation": "فراموش نمی‌کنیم. بهار می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this trip", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this trip."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["Isfahan", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "Isfahan is mentioned in the conversation."}, {"question": "What amount or time is mentioned: four days?", "options": ["It is not mentioned", "four days", "Shiraz", "Ten days"], "correctIndex": 1, "explanation": "four days is mentioned in the dialogue."}]}, {"id": "conv_b1_06", "type": "conversation", "title": "Conversation: At the University", "titleFa": "دانشگاه", "level": "B1", "wordCount": 83, "text": "Jack: Mary, have you thought about this course lately?\nMary: Yes, I have. It is important because we need one term.\nJack: I agree. When we were in university, it was easier.\nMary: Right. Maybe we should decide next week instead of waiting.\nJack: That sounds reasonable. I will prepare this course before then.\nMary: And I will talk to the others about this course today.\nJack: Good plan. Let us not forget one term.\nMary: We will not. See you next week.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about this course lately?", "translation": "Mary، اخیراً به این درس فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need one term.", "translation": "بله. مهم است چون به یک ترم نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were in university, it was easier.", "translation": "موافقم. وقتی در دانشگاه بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide next week instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، هفته آینده تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare this course before then.", "translation": "منطقی است. قبل از آن این درس را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about this course today.", "translation": "و من هم امروز با بقیه درباره این درس صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget one term.", "translation": "برنامه خوبی است. یک ترم را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you next week.", "translation": "فراموش نمی‌کنیم. هفته آینده می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this course", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this course."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["university", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "university is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one semester?", "options": ["It is not mentioned", "one semester", "Shiraz University", "Ten days"], "correctIndex": 1, "explanation": "one semester is mentioned in the dialogue."}]}, {"id": "conv_b1_07", "type": "conversation", "title": "Conversation: Buying a Phone", "titleFa": "خرید تلفن", "level": "B1", "wordCount": 81, "text": "Jack: Mary, have you thought about this phone lately?\nMary: Yes, I have. It is important because we need one year.\nJack: I agree. When we were in the shop, it was easier.\nMary: Right. Maybe we should decide tomorrow instead of waiting.\nJack: That sounds reasonable. I will prepare this phone before then.\nMary: And I will talk to the others about this phone today.\nJack: Good plan. Let us not forget one year.\nMary: We will not. See you tomorrow.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about this phone lately?", "translation": "Mary، اخیراً به این تلفن فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need one year.", "translation": "بله. مهم است چون به یک سال نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were in the shop, it was easier.", "translation": "موافقم. وقتی در فروشگاه بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide tomorrow instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، فردا تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare this phone before then.", "translation": "منطقی است. قبل از آن این تلفن را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about this phone today.", "translation": "و من هم امروز با بقیه درباره این تلفن صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget one year.", "translation": "برنامه خوبی است. یک سال را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you tomorrow.", "translation": "فراموش نمی‌کنیم. فردا می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this phone", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this phone."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["shop", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "shop is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one year?", "options": ["It is not mentioned", "one year", "Kerman", "Ten days"], "correctIndex": 1, "explanation": "one year is mentioned in the dialogue."}]}, {"id": "conv_b1_08", "type": "conversation", "title": "Conversation: Lost and Found", "titleFa": "اشیای گمشده", "level": "B1", "wordCount": 78, "text": "Jack: Mary, have you thought about the umbrella lately?\nMary: Yes, I have. It is important because we need this morning.\nJack: I agree. When we were in the station, it was easier.\nMary: Right. Maybe we should decide yesterday instead of waiting.\nJack: That sounds reasonable. I will prepare the umbrella before then.\nMary: And I will talk to the others about the umbrella today.\nJack: Good plan. Let us not forget this morning.\nMary: We will not. See you yesterday.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about the umbrella lately?", "translation": "Mary، اخیراً به چتر فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need this morning.", "translation": "بله. مهم است چون به امروز صبح نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were in the station, it was easier.", "translation": "موافقم. وقتی در ایستگاه بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide yesterday instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، دیروز تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare the umbrella before then.", "translation": "منطقی است. قبل از آن چتر را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about the umbrella today.", "translation": "و من هم امروز با بقیه درباره چتر صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget this morning.", "translation": "برنامه خوبی است. امروز صبح را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you yesterday.", "translation": "فراموش نمی‌کنیم. دیروز می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the umbrella", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the umbrella."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["station", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "station is mentioned in the conversation."}, {"question": "What amount or time is mentioned: this morning?", "options": ["It is not mentioned", "this morning", "Tabriz", "Ten days"], "correctIndex": 1, "explanation": "this morning is mentioned in the dialogue."}]}, {"id": "conv_b1_09", "type": "conversation", "title": "Conversation: A Birthday Party", "titleFa": "مهمانی تولد", "level": "B1", "wordCount": 80, "text": "Jack: Mary, have you thought about the party lately?\nMary: Yes, I have. It is important because we need a chocolate cake.\nJack: I agree. When we were at home, it was easier.\nMary: Right. Maybe we should decide Sunday instead of waiting.\nJack: That sounds reasonable. I will prepare the party before then.\nMary: And I will talk to the others about the party today.\nJack: Good plan. Let us not forget a chocolate cake.\nMary: We will not. See you Sunday.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about the party lately?", "translation": "Mary، اخیراً به مهمانی فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need a chocolate cake.", "translation": "بله. مهم است چون به یک کیک شکلاتی نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were at home, it was easier.", "translation": "موافقم. وقتی در خانه بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide Sunday instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، یکشنبه تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare the party before then.", "translation": "منطقی است. قبل از آن مهمانی را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about the party today.", "translation": "و من هم امروز با بقیه درباره مهمانی صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget a chocolate cake.", "translation": "برنامه خوبی است. یک کیک شکلاتی را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you Sunday.", "translation": "فراموش نمی‌کنیم. یکشنبه می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the party", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the party."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["home", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "home is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a chocolate cake?", "options": ["It is not mentioned", "a chocolate cake", "Mashhad", "Ten days"], "correctIndex": 1, "explanation": "a chocolate cake is mentioned in the dialogue."}]}, {"id": "conv_b1_10", "type": "conversation", "title": "Conversation: Learning a Language", "titleFa": "یادگیری زبان", "level": "B1", "wordCount": 81, "text": "Jack: Mary, have you thought about English lately?\nMary: Yes, I have. It is important because we need six months.\nJack: I agree. When we were in the language institute, it was easier.\nMary: Right. Maybe we should decide every day instead of waiting.\nJack: That sounds reasonable. I will prepare English before then.\nMary: And I will talk to the others about English today.\nJack: Good plan. Let us not forget six months.\nMary: We will not. See you every day.", "turns": [{"speaker": "Jack", "text": "Mary, have you thought about English lately?", "translation": "Mary، اخیراً به انگلیسی فکر کرده‌ای؟"}, {"speaker": "Mary", "text": "Yes, I have. It is important because we need six months.", "translation": "بله. مهم است چون به شش ماه نیاز داریم."}, {"speaker": "Jack", "text": "I agree. When we were in the language institute, it was easier.", "translation": "موافقم. وقتی در آموزشگاه زبان بودیم، آسان‌تر بود."}, {"speaker": "Mary", "text": "Right. Maybe we should decide every day instead of waiting.", "translation": "درست است. شاید به جای صبر کردن، هر روز تصمیم بگیریم."}, {"speaker": "Jack", "text": "That sounds reasonable. I will prepare English before then.", "translation": "منطقی است. قبل از آن انگلیسی را آماده می‌کنم."}, {"speaker": "Mary", "text": "And I will talk to the others about English today.", "translation": "و من هم امروز با بقیه درباره انگلیسی صحبت می‌کنم."}, {"speaker": "Jack", "text": "Good plan. Let us not forget six months.", "translation": "برنامه خوبی است. شش ماه را فراموش نکنیم."}, {"speaker": "Mary", "text": "We will not. See you every day.", "translation": "فراموش نمی‌کنیم. هر روز می‌بینمت."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "English", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about English."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["language institute", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "language institute is mentioned in the conversation."}, {"question": "What amount or time is mentioned: six months?", "options": ["It is not mentioned", "six months", "Ahvaz", "Ten days"], "correctIndex": 1, "explanation": "six months is mentioned in the dialogue."}]}], "B2": [{"id": "conv_b2_01", "type": "conversation", "title": "Conversation: At the Market", "titleFa": "بازار", "level": "B2", "wordCount": 86, "text": "Jack: Mary, I have been considering apples seriously these days.\nMary: That is a good idea, especially if you need three kilos.\nJack: Exactly. Compared with our time in the park, this is more practical.\nMary: However, we should not rush. Let me check everything Saturday.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you Saturday.\nJack: Perfect. That way we can decide about apples calmly.\nMary: Agreed. Talk to you Saturday.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering apples seriously these days.", "translation": "Mary، این روزها سیب را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need three kilos.", "translation": "ایده خوبی است، به‌خصوص اگر به سه کیلو نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time in the park, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در پارک بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything Saturday.", "translation": "با این حال نباید عجله کنیم. بگذار شنبه همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you Saturday.", "translation": "یک فهرست کوتاه آماده می‌کنم و شنبه با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about apples calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره سیب تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you Saturday.", "translation": "موافقم. شنبه صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "apples", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about apples."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["park", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "park is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three kilos?", "options": ["It is not mentioned", "three kilos", "Mazandaran", "Ten days"], "correctIndex": 1, "explanation": "three kilos is mentioned in the dialogue."}]}, {"id": "conv_b2_02", "type": "conversation", "title": "Conversation: Booking a Hotel", "titleFa": "رزرو هتل", "level": "B2", "wordCount": 95, "text": "Jack: Mary, I have been considering a single room seriously these days.\nMary: That is a good idea, especially if you need two nights.\nJack: Exactly. Compared with our time at the hotel, this is more practical.\nMary: However, we should not rush. Let me check everything Friday.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you Friday.\nJack: Perfect. That way we can decide about a single room calmly.\nMary: Agreed. Talk to you Friday.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering a single room seriously these days.", "translation": "Mary، این روزها یک اتاق یک‌نفره را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need two nights.", "translation": "ایده خوبی است، به‌خصوص اگر به دو شب نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time at the hotel, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در هتل بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything Friday.", "translation": "با این حال نباید عجله کنیم. بگذار جمعه همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you Friday.", "translation": "یک فهرست کوتاه آماده می‌کنم و جمعه با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about a single room calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره یک اتاق یک‌نفره تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you Friday.", "translation": "موافقم. جمعه صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a single room", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a single room."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["hotel", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "hotel is mentioned in the conversation."}, {"question": "What amount or time is mentioned: two nights?", "options": ["It is not mentioned", "two nights", "Tehran", "Ten days"], "correctIndex": 1, "explanation": "two nights is mentioned in the dialogue."}]}, {"id": "conv_b2_03", "type": "conversation", "title": "Conversation: At the Doctor", "titleFa": "پزشک", "level": "B2", "wordCount": 85, "text": "Jack: Mary, I have been considering a headache seriously these days.\nMary: That is a good idea, especially if you need a fever.\nJack: Exactly. Compared with our time in the clinic, this is more practical.\nMary: However, we should not rush. Let me check everything today.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you today.\nJack: Perfect. That way we can decide about a headache calmly.\nMary: Agreed. Talk to you today.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering a headache seriously these days.", "translation": "Mary، این روزها سردرد را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need a fever.", "translation": "ایده خوبی است، به‌خصوص اگر به تب نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time in the clinic, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در درمانگاه بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything today.", "translation": "با این حال نباید عجله کنیم. بگذار امروز همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you today.", "translation": "یک فهرست کوتاه آماده می‌کنم و امروز با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about a headache calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره سردرد تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you today.", "translation": "موافقم. امروز صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a headache", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a headache."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["clinic", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "clinic is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a fever?", "options": ["It is not mentioned", "a fever", "7 days", "Ten days"], "correctIndex": 1, "explanation": "a fever is mentioned in the dialogue."}]}, {"id": "conv_b2_04", "type": "conversation", "title": "Conversation: Job Interview", "titleFa": "مصاحبه شغلی", "level": "B2", "wordCount": 89, "text": "Jack: Mary, I have been considering this job seriously these days.\nMary: That is a good idea, especially if you need three years.\nJack: Exactly. Compared with our time in a company, this is more practical.\nMary: However, we should not rush. Let me check everything Monday.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you Monday.\nJack: Perfect. That way we can decide about this job calmly.\nMary: Agreed. Talk to you Monday.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering this job seriously these days.", "translation": "Mary، این روزها این شغل را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need three years.", "translation": "ایده خوبی است، به‌خصوص اگر به سه سال نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time in a company, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در یک شرکت بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything Monday.", "translation": "با این حال نباید عجله کنیم. بگذار دوشنبه همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you Monday.", "translation": "یک فهرست کوتاه آماده می‌کنم و دوشنبه با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about this job calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره این شغل تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you Monday.", "translation": "موافقم. دوشنبه صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this job", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this job."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["a company", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "a company is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three years?", "options": ["It is not mentioned", "three years", "Yasuj", "Ten days"], "correctIndex": 1, "explanation": "three years is mentioned in the dialogue."}]}, {"id": "conv_b2_05", "type": "conversation", "title": "Conversation: Planning a Trip", "titleFa": "برنامه‌ریزی سفر", "level": "B2", "wordCount": 88, "text": "Jack: Mary, I have been considering this trip seriously these days.\nMary: That is a good idea, especially if you need four days.\nJack: Exactly. Compared with our time in Isfahan, this is more practical.\nMary: However, we should not rush. Let me check everything spring.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you spring.\nJack: Perfect. That way we can decide about this trip calmly.\nMary: Agreed. Talk to you spring.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering this trip seriously these days.", "translation": "Mary، این روزها این سفر را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need four days.", "translation": "ایده خوبی است، به‌خصوص اگر به چهار روز نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time in Isfahan, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در اصفهان بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything spring.", "translation": "با این حال نباید عجله کنیم. بگذار بهار همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you spring.", "translation": "یک فهرست کوتاه آماده می‌کنم و بهار با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about this trip calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره این سفر تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you spring.", "translation": "موافقم. بهار صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this trip", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this trip."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["Isfahan", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "Isfahan is mentioned in the conversation."}, {"question": "What amount or time is mentioned: four days?", "options": ["It is not mentioned", "four days", "Shiraz", "Ten days"], "correctIndex": 1, "explanation": "four days is mentioned in the dialogue."}]}, {"id": "conv_b2_06", "type": "conversation", "title": "Conversation: At the University", "titleFa": "دانشگاه", "level": "B2", "wordCount": 91, "text": "Jack: Mary, I have been considering this course seriously these days.\nMary: That is a good idea, especially if you need one term.\nJack: Exactly. Compared with our time in university, this is more practical.\nMary: However, we should not rush. Let me check everything next week.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you next week.\nJack: Perfect. That way we can decide about this course calmly.\nMary: Agreed. Talk to you next week.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering this course seriously these days.", "translation": "Mary، این روزها این درس را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need one term.", "translation": "ایده خوبی است، به‌خصوص اگر به یک ترم نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time in university, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در دانشگاه بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything next week.", "translation": "با این حال نباید عجله کنیم. بگذار هفته آینده همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you next week.", "translation": "یک فهرست کوتاه آماده می‌کنم و هفته آینده با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about this course calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره این درس تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you next week.", "translation": "موافقم. هفته آینده صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this course", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this course."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["university", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "university is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one semester?", "options": ["It is not mentioned", "one semester", "Shiraz University", "Ten days"], "correctIndex": 1, "explanation": "one semester is mentioned in the dialogue."}]}, {"id": "conv_b2_07", "type": "conversation", "title": "Conversation: Buying a Phone", "titleFa": "خرید تلفن", "level": "B2", "wordCount": 88, "text": "Jack: Mary, I have been considering this phone seriously these days.\nMary: That is a good idea, especially if you need one year.\nJack: Exactly. Compared with our time in the shop, this is more practical.\nMary: However, we should not rush. Let me check everything tomorrow.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you tomorrow.\nJack: Perfect. That way we can decide about this phone calmly.\nMary: Agreed. Talk to you tomorrow.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering this phone seriously these days.", "translation": "Mary، این روزها این تلفن را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need one year.", "translation": "ایده خوبی است، به‌خصوص اگر به یک سال نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time in the shop, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در فروشگاه بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything tomorrow.", "translation": "با این حال نباید عجله کنیم. بگذار فردا همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you tomorrow.", "translation": "یک فهرست کوتاه آماده می‌کنم و فردا با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about this phone calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره این تلفن تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you tomorrow.", "translation": "موافقم. فردا صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this phone", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this phone."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["shop", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "shop is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one year?", "options": ["It is not mentioned", "one year", "Kerman", "Ten days"], "correctIndex": 1, "explanation": "one year is mentioned in the dialogue."}]}, {"id": "conv_b2_08", "type": "conversation", "title": "Conversation: Lost and Found", "titleFa": "اشیای گمشده", "level": "B2", "wordCount": 86, "text": "Jack: Mary, I have been considering the umbrella seriously these days.\nMary: That is a good idea, especially if you need this morning.\nJack: Exactly. Compared with our time in the station, this is more practical.\nMary: However, we should not rush. Let me check everything yesterday.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you yesterday.\nJack: Perfect. That way we can decide about the umbrella calmly.\nMary: Agreed. Talk to you yesterday.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering the umbrella seriously these days.", "translation": "Mary، این روزها چتر را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need this morning.", "translation": "ایده خوبی است، به‌خصوص اگر به امروز صبح نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time in the station, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در ایستگاه بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything yesterday.", "translation": "با این حال نباید عجله کنیم. بگذار دیروز همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you yesterday.", "translation": "یک فهرست کوتاه آماده می‌کنم و دیروز با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about the umbrella calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره چتر تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you yesterday.", "translation": "موافقم. دیروز صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the umbrella", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the umbrella."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["station", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "station is mentioned in the conversation."}, {"question": "What amount or time is mentioned: this morning?", "options": ["It is not mentioned", "this morning", "Tabriz", "Ten days"], "correctIndex": 1, "explanation": "this morning is mentioned in the dialogue."}]}, {"id": "conv_b2_09", "type": "conversation", "title": "Conversation: A Birthday Party", "titleFa": "مهمانی تولد", "level": "B2", "wordCount": 87, "text": "Jack: Mary, I have been considering the party seriously these days.\nMary: That is a good idea, especially if you need a chocolate cake.\nJack: Exactly. Compared with our time at home, this is more practical.\nMary: However, we should not rush. Let me check everything Sunday.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you Sunday.\nJack: Perfect. That way we can decide about the party calmly.\nMary: Agreed. Talk to you Sunday.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering the party seriously these days.", "translation": "Mary، این روزها مهمانی را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need a chocolate cake.", "translation": "ایده خوبی است، به‌خصوص اگر به یک کیک شکلاتی نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time at home, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در خانه بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything Sunday.", "translation": "با این حال نباید عجله کنیم. بگذار یکشنبه همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you Sunday.", "translation": "یک فهرست کوتاه آماده می‌کنم و یکشنبه با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about the party calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره مهمانی تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you Sunday.", "translation": "موافقم. یکشنبه صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the party", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the party."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["home", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "home is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a chocolate cake?", "options": ["It is not mentioned", "a chocolate cake", "Mashhad", "Ten days"], "correctIndex": 1, "explanation": "a chocolate cake is mentioned in the dialogue."}]}, {"id": "conv_b2_10", "type": "conversation", "title": "Conversation: Learning a Language", "titleFa": "یادگیری زبان", "level": "B2", "wordCount": 90, "text": "Jack: Mary, I have been considering English seriously these days.\nMary: That is a good idea, especially if you need six months.\nJack: Exactly. Compared with our time in the language institute, this is more practical.\nMary: However, we should not rush. Let me check everything every day.\nJack: You are right. If we plan carefully, we will avoid problems.\nMary: I will prepare a short list and share it with you every day.\nJack: Perfect. That way we can decide about English calmly.\nMary: Agreed. Talk to you every day.", "turns": [{"speaker": "Jack", "text": "Mary, I have been considering English seriously these days.", "translation": "Mary، این روزها انگلیسی را جدی بررسی می‌کنم."}, {"speaker": "Mary", "text": "That is a good idea, especially if you need six months.", "translation": "ایده خوبی است، به‌خصوص اگر به شش ماه نیاز داری."}, {"speaker": "Jack", "text": "Exactly. Compared with our time in the language institute, this is more practical.", "translation": "دقیقاً. در مقایسه با زمانی که در آموزشگاه زبان بودیم، این عملی‌تر است."}, {"speaker": "Mary", "text": "However, we should not rush. Let me check everything every day.", "translation": "با این حال نباید عجله کنیم. بگذار هر روز همه چیز را بررسی کنم."}, {"speaker": "Jack", "text": "You are right. If we plan carefully, we will avoid problems.", "translation": "حق با توست. اگر دقیق برنامه‌ریزی کنیم، از مشکلات دوری می‌کنیم."}, {"speaker": "Mary", "text": "I will prepare a short list and share it with you every day.", "translation": "یک فهرست کوتاه آماده می‌کنم و هر روز با تو در میان می‌گذارم."}, {"speaker": "Jack", "text": "Perfect. That way we can decide about English calmly.", "translation": "عالی. این‌طوری می‌توانیم با آرامش درباره انگلیسی تصمیم بگیریم."}, {"speaker": "Mary", "text": "Agreed. Talk to you every day.", "translation": "موافقم. هر روز صحبت می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "English", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about English."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["language institute", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "language institute is mentioned in the conversation."}, {"question": "What amount or time is mentioned: six months?", "options": ["It is not mentioned", "six months", "Ahvaz", "Ten days"], "correctIndex": 1, "explanation": "six months is mentioned in the dialogue."}]}], "C1": [{"id": "conv_c1_01", "type": "conversation", "title": "Conversation: At the Market", "titleFa": "بازار", "level": "C1", "wordCount": 96, "text": "Jack: Mary, I have been weighing up apples against our previous experience in the park.\nMary: It is worth doing, provided that we can secure three kilos in time.\nJack: Precisely. Moreover, opting for apples Saturday would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding apples and send it to you Saturday.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene Saturday to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up apples against our previous experience in the park.", "translation": "Mary، سیب را در برابر تجربه قبلی‌مان در پارک سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure three kilos in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم سه کیلو را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for apples Saturday would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب سیب در شنبه بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding apples and send it to you Saturday.", "translation": "پیشنهادی درباره سیب تهیه می‌کنم و شنبه برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene Saturday to finalise the details.", "translation": "واقعاً. شنبه دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "apples", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about apples."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["park", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "park is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three kilos?", "options": ["It is not mentioned", "three kilos", "Mazandaran", "Ten days"], "correctIndex": 1, "explanation": "three kilos is mentioned in the dialogue."}]}, {"id": "conv_c1_02", "type": "conversation", "title": "Conversation: Booking a Hotel", "titleFa": "رزرو هتل", "level": "C1", "wordCount": 107, "text": "Jack: Mary, I have been weighing up a single room against our previous experience in the hotel.\nMary: It is worth doing, provided that we can secure two nights in time.\nJack: Precisely. Moreover, opting for a single room Friday would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding a single room and send it to you Friday.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene Friday to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up a single room against our previous experience in the hotel.", "translation": "Mary، یک اتاق یک‌نفره را در برابر تجربه قبلی‌مان در هتل سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure two nights in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم دو شب را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for a single room Friday would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب یک اتاق یک‌نفره در جمعه بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding a single room and send it to you Friday.", "translation": "پیشنهادی درباره یک اتاق یک‌نفره تهیه می‌کنم و جمعه برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene Friday to finalise the details.", "translation": "واقعاً. جمعه دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a single room", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a single room."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["hotel", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "hotel is mentioned in the conversation."}, {"question": "What amount or time is mentioned: two nights?", "options": ["It is not mentioned", "two nights", "Tehran", "Ten days"], "correctIndex": 1, "explanation": "two nights is mentioned in the dialogue."}]}, {"id": "conv_c1_03", "type": "conversation", "title": "Conversation: At the Doctor", "titleFa": "پزشک", "level": "C1", "wordCount": 95, "text": "Jack: Mary, I have been weighing up a headache against our previous experience in the clinic.\nMary: It is worth doing, provided that we can secure a fever in time.\nJack: Precisely. Moreover, opting for a headache today would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding a headache and send it to you today.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene today to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up a headache against our previous experience in the clinic.", "translation": "Mary، سردرد را در برابر تجربه قبلی‌مان در درمانگاه سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure a fever in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم تب را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for a headache today would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب سردرد در امروز بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding a headache and send it to you today.", "translation": "پیشنهادی درباره سردرد تهیه می‌کنم و امروز برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene today to finalise the details.", "translation": "واقعاً. امروز دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a headache", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a headache."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["clinic", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "clinic is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a fever?", "options": ["It is not mentioned", "a fever", "7 days", "Ten days"], "correctIndex": 1, "explanation": "a fever is mentioned in the dialogue."}]}, {"id": "conv_c1_04", "type": "conversation", "title": "Conversation: Job Interview", "titleFa": "مصاحبه شغلی", "level": "C1", "wordCount": 100, "text": "Jack: Mary, I have been weighing up this job against our previous experience in a company.\nMary: It is worth doing, provided that we can secure three years in time.\nJack: Precisely. Moreover, opting for this job Monday would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding this job and send it to you Monday.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene Monday to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up this job against our previous experience in a company.", "translation": "Mary، این شغل را در برابر تجربه قبلی‌مان در یک شرکت سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure three years in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم سه سال را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for this job Monday would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب این شغل در دوشنبه بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding this job and send it to you Monday.", "translation": "پیشنهادی درباره این شغل تهیه می‌کنم و دوشنبه برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene Monday to finalise the details.", "translation": "واقعاً. دوشنبه دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this job", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this job."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["a company", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "a company is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three years?", "options": ["It is not mentioned", "three years", "Yasuj", "Ten days"], "correctIndex": 1, "explanation": "three years is mentioned in the dialogue."}]}, {"id": "conv_c1_05", "type": "conversation", "title": "Conversation: Planning a Trip", "titleFa": "برنامه‌ریزی سفر", "level": "C1", "wordCount": 99, "text": "Jack: Mary, I have been weighing up this trip against our previous experience in Isfahan.\nMary: It is worth doing, provided that we can secure four days in time.\nJack: Precisely. Moreover, opting for this trip spring would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding this trip and send it to you spring.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene spring to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up this trip against our previous experience in Isfahan.", "translation": "Mary، این سفر را در برابر تجربه قبلی‌مان در اصفهان سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure four days in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم چهار روز را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for this trip spring would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب این سفر در بهار بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding this trip and send it to you spring.", "translation": "پیشنهادی درباره این سفر تهیه می‌کنم و بهار برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene spring to finalise the details.", "translation": "واقعاً. بهار دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this trip", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this trip."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["Isfahan", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "Isfahan is mentioned in the conversation."}, {"question": "What amount or time is mentioned: four days?", "options": ["It is not mentioned", "four days", "Shiraz", "Ten days"], "correctIndex": 1, "explanation": "four days is mentioned in the dialogue."}]}, {"id": "conv_c1_06", "type": "conversation", "title": "Conversation: At the University", "titleFa": "دانشگاه", "level": "C1", "wordCount": 102, "text": "Jack: Mary, I have been weighing up this course against our previous experience in university.\nMary: It is worth doing, provided that we can secure one term in time.\nJack: Precisely. Moreover, opting for this course next week would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding this course and send it to you next week.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene next week to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up this course against our previous experience in university.", "translation": "Mary، این درس را در برابر تجربه قبلی‌مان در دانشگاه سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure one term in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم یک ترم را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for this course next week would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب این درس در هفته آینده بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding this course and send it to you next week.", "translation": "پیشنهادی درباره این درس تهیه می‌کنم و هفته آینده برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene next week to finalise the details.", "translation": "واقعاً. هفته آینده دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this course", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this course."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["university", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "university is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one semester?", "options": ["It is not mentioned", "one semester", "Shiraz University", "Ten days"], "correctIndex": 1, "explanation": "one semester is mentioned in the dialogue."}]}, {"id": "conv_c1_07", "type": "conversation", "title": "Conversation: Buying a Phone", "titleFa": "خرید تلفن", "level": "C1", "wordCount": 99, "text": "Jack: Mary, I have been weighing up this phone against our previous experience in the shop.\nMary: It is worth doing, provided that we can secure one year in time.\nJack: Precisely. Moreover, opting for this phone tomorrow would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding this phone and send it to you tomorrow.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene tomorrow to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up this phone against our previous experience in the shop.", "translation": "Mary، این تلفن را در برابر تجربه قبلی‌مان در فروشگاه سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure one year in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم یک سال را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for this phone tomorrow would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب این تلفن در فردا بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding this phone and send it to you tomorrow.", "translation": "پیشنهادی درباره این تلفن تهیه می‌کنم و فردا برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene tomorrow to finalise the details.", "translation": "واقعاً. فردا دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this phone", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this phone."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["shop", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "shop is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one year?", "options": ["It is not mentioned", "one year", "Kerman", "Ten days"], "correctIndex": 1, "explanation": "one year is mentioned in the dialogue."}]}, {"id": "conv_c1_08", "type": "conversation", "title": "Conversation: Lost and Found", "titleFa": "اشیای گمشده", "level": "C1", "wordCount": 96, "text": "Jack: Mary, I have been weighing up the umbrella against our previous experience in the station.\nMary: It is worth doing, provided that we can secure this morning in time.\nJack: Precisely. Moreover, opting for the umbrella yesterday would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding the umbrella and send it to you yesterday.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene yesterday to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up the umbrella against our previous experience in the station.", "translation": "Mary، چتر را در برابر تجربه قبلی‌مان در ایستگاه سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure this morning in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم امروز صبح را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for the umbrella yesterday would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب چتر در دیروز بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding the umbrella and send it to you yesterday.", "translation": "پیشنهادی درباره چتر تهیه می‌کنم و دیروز برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene yesterday to finalise the details.", "translation": "واقعاً. دیروز دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the umbrella", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the umbrella."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["station", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "station is mentioned in the conversation."}, {"question": "What amount or time is mentioned: this morning?", "options": ["It is not mentioned", "this morning", "Tabriz", "Ten days"], "correctIndex": 1, "explanation": "this morning is mentioned in the dialogue."}]}, {"id": "conv_c1_09", "type": "conversation", "title": "Conversation: A Birthday Party", "titleFa": "مهمانی تولد", "level": "C1", "wordCount": 97, "text": "Jack: Mary, I have been weighing up the party against our previous experience in home.\nMary: It is worth doing, provided that we can secure a chocolate cake in time.\nJack: Precisely. Moreover, opting for the party Sunday would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding the party and send it to you Sunday.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene Sunday to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up the party against our previous experience in home.", "translation": "Mary، مهمانی را در برابر تجربه قبلی‌مان در خانه سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure a chocolate cake in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم یک کیک شکلاتی را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for the party Sunday would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب مهمانی در یکشنبه بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding the party and send it to you Sunday.", "translation": "پیشنهادی درباره مهمانی تهیه می‌کنم و یکشنبه برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene Sunday to finalise the details.", "translation": "واقعاً. یکشنبه دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the party", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the party."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["home", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "home is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a chocolate cake?", "options": ["It is not mentioned", "a chocolate cake", "Mashhad", "Ten days"], "correctIndex": 1, "explanation": "a chocolate cake is mentioned in the dialogue."}]}, {"id": "conv_c1_10", "type": "conversation", "title": "Conversation: Learning a Language", "titleFa": "یادگیری زبان", "level": "C1", "wordCount": 100, "text": "Jack: Mary, I have been weighing up English against our previous experience in the language institute.\nMary: It is worth doing, provided that we can secure six months in time.\nJack: Precisely. Moreover, opting for English every day would be far more cost-effective.\nMary: Nevertheless, we should consider the risks before committing ourselves.\nJack: Agreed. If we proceed methodically, the outcome should be satisfactory.\nMary: I will draft a proposal regarding English and send it to you every day.\nJack: Excellent. That will enable us to reach a well-informed decision.\nMary: Indeed. Let us reconvene every day to finalise the details.", "turns": [{"speaker": "Jack", "text": "Mary, I have been weighing up English against our previous experience in the language institute.", "translation": "Mary، انگلیسی را در برابر تجربه قبلی‌مان در آموزشگاه زبان سنجیده‌ام."}, {"speaker": "Mary", "text": "It is worth doing, provided that we can secure six months in time.", "translation": "ارزشش را دارد، به شرطی که بتوانیم شش ماه را سر وقت تأمین کنیم."}, {"speaker": "Jack", "text": "Precisely. Moreover, opting for English every day would be far more cost-effective.", "translation": "دقیقاً. علاوه بر این، انتخاب انگلیسی در هر روز بسیار به‌صرفه‌تر تمام می‌شود."}, {"speaker": "Mary", "text": "Nevertheless, we should consider the risks before committing ourselves.", "translation": "با این حال، پیش از متعهد شدن باید ریسک‌ها را در نظر بگیریم."}, {"speaker": "Jack", "text": "Agreed. If we proceed methodically, the outcome should be satisfactory.", "translation": "موافقم. اگر روشمند پیش برویم، نتیجه رضایت‌بخش خواهد بود."}, {"speaker": "Mary", "text": "I will draft a proposal regarding English and send it to you every day.", "translation": "پیشنهادی درباره انگلیسی تهیه می‌کنم و هر روز برایت می‌فرستم."}, {"speaker": "Jack", "text": "Excellent. That will enable us to reach a well-informed decision.", "translation": "عالی. این کار امکان تصمیمی آگاهانه را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene every day to finalise the details.", "translation": "واقعاً. هر روز دوباره دور هم جمع می‌شویم تا جزئیات را نهایی کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "English", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about English."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["language institute", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "language institute is mentioned in the conversation."}, {"question": "What amount or time is mentioned: six months?", "options": ["It is not mentioned", "six months", "Ahvaz", "Ten days"], "correctIndex": 1, "explanation": "six months is mentioned in the dialogue."}]}], "C2": [{"id": "conv_c2_01", "type": "conversation", "title": "Conversation: At the Market", "titleFa": "بازار", "level": "C2", "wordCount": 117, "text": "Jack: Mary, I have come to the conclusion that apples deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing three kilos Saturday would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in the park was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing apples unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on apples and circulate it Saturday.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene Saturday and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that apples deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که سیب بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing three kilos Saturday would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین سه کیلو در شنبه محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in the park was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در پارک ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing apples unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط سیب همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on apples and circulate it Saturday.", "translation": "گزارش جامعی درباره سیب تهیه می‌کنم و شنبه منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene Saturday and settle the matter once and for all.", "translation": "واقعاً. شنبه گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "apples", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about apples."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["park", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "park is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three kilos?", "options": ["It is not mentioned", "three kilos", "Mazandaran", "Ten days"], "correctIndex": 1, "explanation": "three kilos is mentioned in the dialogue."}]}, {"id": "conv_c2_02", "type": "conversation", "title": "Conversation: Booking a Hotel", "titleFa": "رزرو هتل", "level": "C2", "wordCount": 128, "text": "Jack: Mary, I have come to the conclusion that a single room deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing two nights Friday would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in the hotel was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing a single room unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on a single room and circulate it Friday.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene Friday and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that a single room deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که یک اتاق یک‌نفره بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing two nights Friday would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین دو شب در جمعه محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in the hotel was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در هتل ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing a single room unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط یک اتاق یک‌نفره همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on a single room and circulate it Friday.", "translation": "گزارش جامعی درباره یک اتاق یک‌نفره تهیه می‌کنم و جمعه منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene Friday and settle the matter once and for all.", "translation": "واقعاً. جمعه گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a single room", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a single room."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["hotel", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "hotel is mentioned in the conversation."}, {"question": "What amount or time is mentioned: two nights?", "options": ["It is not mentioned", "two nights", "Tehran", "Ten days"], "correctIndex": 1, "explanation": "two nights is mentioned in the dialogue."}]}, {"id": "conv_c2_03", "type": "conversation", "title": "Conversation: At the Doctor", "titleFa": "پزشک", "level": "C2", "wordCount": 116, "text": "Jack: Mary, I have come to the conclusion that a headache deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing a fever today would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in the clinic was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing a headache unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on a headache and circulate it today.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene today and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that a headache deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که سردرد بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing a fever today would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین تب در امروز محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in the clinic was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در درمانگاه ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing a headache unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط سردرد همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on a headache and circulate it today.", "translation": "گزارش جامعی درباره سردرد تهیه می‌کنم و امروز منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene today and settle the matter once and for all.", "translation": "واقعاً. امروز گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "a headache", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about a headache."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["clinic", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "clinic is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a fever?", "options": ["It is not mentioned", "a fever", "7 days", "Ten days"], "correctIndex": 1, "explanation": "a fever is mentioned in the dialogue."}]}, {"id": "conv_c2_04", "type": "conversation", "title": "Conversation: Job Interview", "titleFa": "مصاحبه شغلی", "level": "C2", "wordCount": 121, "text": "Jack: Mary, I have come to the conclusion that this job deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing three years Monday would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in a company was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing this job unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on this job and circulate it Monday.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene Monday and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that this job deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که این شغل بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing three years Monday would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین سه سال در دوشنبه محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in a company was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در یک شرکت ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing this job unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط این شغل همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on this job and circulate it Monday.", "translation": "گزارش جامعی درباره این شغل تهیه می‌کنم و دوشنبه منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene Monday and settle the matter once and for all.", "translation": "واقعاً. دوشنبه گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this job", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this job."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["a company", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "a company is mentioned in the conversation."}, {"question": "What amount or time is mentioned: three years?", "options": ["It is not mentioned", "three years", "Yasuj", "Ten days"], "correctIndex": 1, "explanation": "three years is mentioned in the dialogue."}]}, {"id": "conv_c2_05", "type": "conversation", "title": "Conversation: Planning a Trip", "titleFa": "برنامه‌ریزی سفر", "level": "C2", "wordCount": 120, "text": "Jack: Mary, I have come to the conclusion that this trip deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing four days spring would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in Isfahan was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing this trip unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on this trip and circulate it spring.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene spring and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that this trip deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که این سفر بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing four days spring would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین چهار روز در بهار محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in Isfahan was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در اصفهان ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing this trip unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط این سفر همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on this trip and circulate it spring.", "translation": "گزارش جامعی درباره این سفر تهیه می‌کنم و بهار منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene spring and settle the matter once and for all.", "translation": "واقعاً. بهار گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this trip", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this trip."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["Isfahan", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "Isfahan is mentioned in the conversation."}, {"question": "What amount or time is mentioned: four days?", "options": ["It is not mentioned", "four days", "Shiraz", "Ten days"], "correctIndex": 1, "explanation": "four days is mentioned in the dialogue."}]}, {"id": "conv_c2_06", "type": "conversation", "title": "Conversation: At the University", "titleFa": "دانشگاه", "level": "C2", "wordCount": 123, "text": "Jack: Mary, I have come to the conclusion that this course deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing one term next week would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in university was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing this course unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on this course and circulate it next week.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene next week and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that this course deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که این درس بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing one term next week would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین یک ترم در هفته آینده محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in university was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در دانشگاه ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing this course unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط این درس همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on this course and circulate it next week.", "translation": "گزارش جامعی درباره این درس تهیه می‌کنم و هفته آینده منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene next week and settle the matter once and for all.", "translation": "واقعاً. هفته آینده گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this course", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this course."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["university", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "university is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one semester?", "options": ["It is not mentioned", "one semester", "Shiraz University", "Ten days"], "correctIndex": 1, "explanation": "one semester is mentioned in the dialogue."}]}, {"id": "conv_c2_07", "type": "conversation", "title": "Conversation: Buying a Phone", "titleFa": "خرید تلفن", "level": "C2", "wordCount": 120, "text": "Jack: Mary, I have come to the conclusion that this phone deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing one year tomorrow would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in the shop was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing this phone unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on this phone and circulate it tomorrow.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene tomorrow and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that this phone deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که این تلفن بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing one year tomorrow would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین یک سال در فردا محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in the shop was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در فروشگاه ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing this phone unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط این تلفن همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on this phone and circulate it tomorrow.", "translation": "گزارش جامعی درباره این تلفن تهیه می‌کنم و فردا منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene tomorrow and settle the matter once and for all.", "translation": "واقعاً. فردا گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "this phone", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about this phone."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["shop", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "shop is mentioned in the conversation."}, {"question": "What amount or time is mentioned: one year?", "options": ["It is not mentioned", "one year", "Kerman", "Ten days"], "correctIndex": 1, "explanation": "one year is mentioned in the dialogue."}]}, {"id": "conv_c2_08", "type": "conversation", "title": "Conversation: Lost and Found", "titleFa": "اشیای گمشده", "level": "C2", "wordCount": 117, "text": "Jack: Mary, I have come to the conclusion that the umbrella deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing this morning yesterday would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in the station was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing the umbrella unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on the umbrella and circulate it yesterday.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene yesterday and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that the umbrella deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که چتر بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing this morning yesterday would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین امروز صبح در دیروز محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in the station was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در ایستگاه ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing the umbrella unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط چتر همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on the umbrella and circulate it yesterday.", "translation": "گزارش جامعی درباره چتر تهیه می‌کنم و دیروز منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene yesterday and settle the matter once and for all.", "translation": "واقعاً. دیروز گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the umbrella", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the umbrella."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["station", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "station is mentioned in the conversation."}, {"question": "What amount or time is mentioned: this morning?", "options": ["It is not mentioned", "this morning", "Tabriz", "Ten days"], "correctIndex": 1, "explanation": "this morning is mentioned in the dialogue."}]}, {"id": "conv_c2_09", "type": "conversation", "title": "Conversation: A Birthday Party", "titleFa": "مهمانی تولد", "level": "C2", "wordCount": 118, "text": "Jack: Mary, I have come to the conclusion that the party deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing a chocolate cake Sunday would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in home was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing the party unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on the party and circulate it Sunday.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene Sunday and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that the party deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که مهمانی بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing a chocolate cake Sunday would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین یک کیک شکلاتی در یکشنبه محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in home was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در خانه ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing the party unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط مهمانی همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on the party and circulate it Sunday.", "translation": "گزارش جامعی درباره مهمانی تهیه می‌کنم و یکشنبه منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene Sunday and settle the matter once and for all.", "translation": "واقعاً. یکشنبه گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "the party", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about the party."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["home", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "home is mentioned in the conversation."}, {"question": "What amount or time is mentioned: a chocolate cake?", "options": ["It is not mentioned", "a chocolate cake", "Mashhad", "Ten days"], "correctIndex": 1, "explanation": "a chocolate cake is mentioned in the dialogue."}]}, {"id": "conv_c2_10", "type": "conversation", "title": "Conversation: Learning a Language", "titleFa": "یادگیری زبان", "level": "C2", "wordCount": 121, "text": "Jack: Mary, I have come to the conclusion that English deserves far more serious consideration than we initially gave it.\nMary: I concur; furthermore, securing six months every day would eliminate our principal constraint.\nJack: Precisely. In retrospect, our approach in the language institute was commendable, yet this situation demands greater precision.\nMary: Undeniably. We must therefore evaluate every implication before endorsing English unreservedly.\nJack: Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.\nMary: I shall prepare a comprehensive brief on English and circulate it every day.\nJack: Splendid. That will afford us the evidence required for a definitive conclusion.\nMary: Indeed. Let us reconvene every day and settle the matter once and for all.", "turns": [{"speaker": "Jack", "text": "Mary, I have come to the conclusion that English deserves far more serious consideration than we initially gave it.", "translation": "به این نتیجه رسیده‌ام که انگلیسی بسیار جدی‌تر از آنچه اول فکر می‌کردیم شایسته بررسی است."}, {"speaker": "Mary", "text": "I concur; furthermore, securing six months every day would eliminate our principal constraint.", "translation": "موافقم؛ افزون بر این، تأمین شش ماه در هر روز محدودیت اصلی ما را برطرف می‌کند."}, {"speaker": "Jack", "text": "Precisely. In retrospect, our approach in the language institute was commendable, yet this situation demands greater precision.", "translation": "دقیقاً. با نگاه به گذشته رویکرد ما در آموزشگاه زبان ستودنی بود، اما این موقعیت دقت بیشتری می‌طلبد."}, {"speaker": "Mary", "text": "Undeniably. We must therefore evaluate every implication before endorsing English unreservedly.", "translation": "بی‌تردید. بنابراین باید پیش از تأیید بی‌قیدوشرط انگلیسی همه پیامدها را ارزیابی کنیم."}, {"speaker": "Jack", "text": "Quite so. Provided we remain methodical, I am confident the result will vindicate our judgement.", "translation": "دقیقاً. به شرط آنکه روشمند بمانیم، مطمئنم نتیجه قضاوت ما را تأیید می‌کند."}, {"speaker": "Mary", "text": "I shall prepare a comprehensive brief on English and circulate it every day.", "translation": "گزارش جامعی درباره انگلیسی تهیه می‌کنم و هر روز منتشر می‌کنم."}, {"speaker": "Jack", "text": "Splendid. That will afford us the evidence required for a definitive conclusion.", "translation": "شکوه‌مند است. این شواهد لازم برای نتیجه‌گیری قطعی را فراهم می‌کند."}, {"speaker": "Mary", "text": "Indeed. Let us reconvene every day and settle the matter once and for all.", "translation": "واقعاً. هر روز گرد هم می‌آییم و مسئله را یک‌بار برای همیشه حل می‌کنیم."}], "questions": [{"question": "Who is talking with Jack?", "options": ["Mary", "A stranger", "A teacher", "Jack"], "correctIndex": 0, "explanation": "Jack and Mary are talking."}, {"question": "What do they talk about?", "options": ["A trip abroad", "English", "A new house", "Their exam"], "correctIndex": 1, "explanation": "The conversation is about English."}, {"question": "Where does the conversation take place / mentioned place?", "options": ["language institute", "At school", "At home", "In a hospital"], "correctIndex": 0, "explanation": "language institute is mentioned in the conversation."}, {"question": "What amount or time is mentioned: six months?", "options": ["It is not mentioned", "six months", "Ahvaz", "Ten days"], "correctIndex": 1, "explanation": "six months is mentioned in the dialogue."}]}]};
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
      if (state.page === 'reading' && state.activePassage && btn.dataset.page !== 'reading') {
        state.lessonReturnId = state.activePassage.id;
        state.lessonReturnTab = state.storyTab;
      }
      if (btn.dataset.page === 'home' && state.lessonReturnId) {
        const rid = state.lessonReturnId; state.lessonReturnId = null;
        openPassage(rid); state.storyTab = state.lessonReturnTab || 'story'; renderReading();
        return;
      }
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
function renderQuizTab(wrap) {
  const p = state.activePassage;
  const q = p.questions[state.quizIndex];
  if (!q) { finishQuiz(wrap); return; }
  const progress = (state.quizIndex / p.questions.length) * 100;
  wrap.innerHTML = `
    <div class="quiz-hero"><div class="quiz-hero-circle">✓</div></div>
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
