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
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|fa`;
    const res = await fetch(url);
    const data = await res.json();
    const tr = data?.responseData?.translatedText;
    if (tr && tr.toLowerCase() !== key) { transCache[key] = tr; return tr; }
  } catch (e) {}
  return null;
}

async function getWordMeaning(word) {
  const local = localWordMeaning(word);
  if (local) return local;
  const online = await onlineTranslate(word);
  return online || '—';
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
      <div><h1>Discover English</h1><p>New stories</p></div>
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
    <div class="story-tabs">
      <button class="story-tab ${state.storyTab === 'story' ? 'active' : ''}" data-tab="story">Story</button>
      <button class="story-tab ${state.storyTab === 'quiz' ? 'active' : ''}" data-tab="quiz">Quiz</button>
      <button class="story-tab ${state.storyTab === 'keywords' ? 'active' : ''}" data-tab="keywords">Keywords</button>
    </div>
    <div id="tabContent"></div>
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
    if (isConv) {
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

  for (let i = 0; i < sentences.length; i++) {
    const el = document.querySelector(`[data-tr-idx="${i}"]`);
    if (!el) continue;
    if (p.type === 'conversation' && p.turns && p.turns[i]) { el.textContent = p.turns[i].translation || ''; continue; }
    const trimmed = sentences[i].trim();

    if (dict[trimmed]) {
      el.textContent = dict[trimmed];
      continue;
    }
    const local = localSentenceMeaning(trimmed);
    if (local) {
      el.textContent = local;
      continue;
    }
    const meaning = await getSentenceMeaning(trimmed);
    el.textContent = meaning;
  }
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
      <div class="wp-meaning" id="wpMeaningEl">در حال یافتن معنی...</div>
      <div class="wp-pack-row">
        <button class="wp-pack-btn easy ${currentPack === 'easy' ? 'selected-pack' : ''}" data-pack="easy">Easy</button>
        <button class="wp-pack-btn okay ${currentPack === 'okay' ? 'selected-pack' : ''}" data-pack="okay">Okay</button>
        <button class="wp-pack-btn hard ${currentPack === 'hard' ? 'selected-pack' : ''}" data-pack="hard">Hard</button>
      </div>
      ${currentPack ? `<div class="wp-added-note">در بسته «${packName(currentPack)}» ذخیره شده</div>` : ''}
    </div>
  `;
  document.getElementById('wpCloseBtn').addEventListener('click', closeWordPopup);
  const meaning = await getWordMeaning(word);
  const el2 = document.getElementById('wpMeaningEl');
  if (el2) el2.textContent = meaning;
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
      <div class="screen-title"><span>Favorites</span><button class="back-circle" id="backLib" style="background:var(--surface-2);color:var(--text);">‹</button></div>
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
      <div class="screen-title"><span>Learned stories</span><button class="back-circle" id="backLib" style="background:var(--surface-2);color:var(--text);">‹</button></div>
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
