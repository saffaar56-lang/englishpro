// ============================================================
// EnglishPro — Built-in SVG Covers (No internet needed!)
// هر درس یک عکس SVG اختصاصی و زیبا با موضوع مرتبط دارد
// ============================================================

(function() {
  // Helper: generate a beautiful SVG data URI
  function svgCover({ c1, c2, icon, label, scene }) {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="450" fill="url(#bg)"/>
  <rect width="800" height="450" fill="url(#glow)"/>
  ${scene || ''}
  <text x="400" y="255" font-size="170" text-anchor="middle" dominant-baseline="middle">${icon}</text>
  <text x="400" y="415" font-size="34" font-family="Segoe UI, Tahoma, sans-serif" font-weight="700" fill="#ffffff" fill-opacity="0.92" text-anchor="middle">${label || ''}</text>
</svg>`.trim();
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  // دکورهای پس‌زمینه ساده
  const deco = {
    mountains: `<path d="M0 360 L150 200 L260 310 L380 180 L500 300 L640 170 L800 340 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.12"/>`,
    waves: `<path d="M0 360 Q100 320 200 360 T400 360 T600 360 T800 360 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.14"/><path d="M0 390 Q100 360 200 390 T400 390 T600 390 T800 390 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.10"/>`,
    city: `<rect x="40" y="250" width="60" height="200" fill="#ffffff" fill-opacity="0.12"/><rect x="120" y="180" width="80" height="270" fill="#ffffff" fill-opacity="0.10"/><rect x="220" y="230" width="50" height="220" fill="#ffffff" fill-opacity="0.12"/><rect x="300" y="150" width="70" height="300" fill="#ffffff" fill-opacity="0.09"/><rect x="600" y="220" width="60" height="230" fill="#ffffff" fill-opacity="0.12"/><rect x="680" y="170" width="70" height="280" fill="#ffffff" fill-opacity="0.10"/>`,
    forest: `<circle cx="120" cy="340" r="60" fill="#ffffff" fill-opacity="0.10"/><circle cx="220" cy="310" r="70" fill="#ffffff" fill-opacity="0.09"/><circle cx="640" cy="330" r="65" fill="#ffffff" fill-opacity="0.10"/><circle cx="720" cy="300" r="75" fill="#ffffff" fill-opacity="0.08"/>`,
    stars: `<circle cx="100" cy="80" r="2" fill="#fff"/><circle cx="180" cy="130" r="1.5" fill="#fff"/><circle cx="300" cy="70" r="2" fill="#fff"/><circle cx="500" cy="100" r="1.5" fill="#fff"/><circle cx="620" cy="60" r="2" fill="#fff"/><circle cx="700" cy="140" r="1.5" fill="#fff"/><circle cx="420" cy="45" r="1.5" fill="#fff"/>`,
    clouds: `<ellipse cx="150" cy="120" rx="70" ry="30" fill="#fff" fill-opacity="0.20"/><ellipse cx="620" cy="90" rx="80" ry="34" fill="#fff" fill-opacity="0.18"/><ellipse cx="400" cy="60" rx="55" ry="22" fill="#fff" fill-opacity="0.15"/>`,
    sea: `<path d="M0 330 Q200 300 400 330 T800 330 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.12"/><path d="M0 370 Q200 345 400 370 T800 370 L800 450 L0 450 Z" fill="#ffffff" fill-opacity="0.10"/>`,
    books: `<rect x="60" y="330" width="680" height="40" rx="8" fill="#fff" fill-opacity="0.10"/><rect x="90" y="290" width="120" height="40" rx="6" fill="#fff" fill-opacity="0.14"/><rect x="220" y="290" width="140" height="40" rx="6" fill="#fff" fill-opacity="0.10"/><rect x="370" y="290" width="110" height="40" rx="6" fill="#fff" fill-opacity="0.14"/>`,
    tech: `<rect x="60" y="300" width="140" height="90" rx="10" fill="#fff" fill-opacity="0.10"/><rect x="220" y="330" width="100" height="60" rx="10" fill="#fff" fill-opacity="0.12"/><rect x="600" y="300" width="140" height="90" rx="10" fill="#fff" fill-opacity="0.10"/>`
  };

  // یک استایل گرافیکی برای همه سطح‌ها
  const S = {
    family:    { c1:'#10B981', c2:'#065F46', icon:'👨‍👩‍👧', scene: deco.forest, label:'Family' },
    routine:   { c1:'#3B82F6', c2:'#1E3A8A', icon:'⏰', scene: deco.clouds, label:'Daily Life' },
    school:    { c1:'#F59E0B', c2:'#92400E', icon:'🏫', scene: deco.clouds, label:'School' },
    pet:       { c1:'#EC4899', c2:'#831843', icon:'🐱', scene: deco.forest, label:'Pet' },
    friend:    { c1:'#06B6D4', c2:'#0E7490', icon:'👬', scene: deco.clouds, label:'Friendship' },
    park:      { c1:'#22C55E', c2:'#166534', icon:'🌳', scene: deco.forest, label:'Park' },
    home:      { c1:'#EA580C', c2:'#7C2D12', icon:'🏠', scene: deco.clouds, label:'Home' },
    food:      { c1:'#EF4444', c2:'#991B1B', icon:'🍕', scene: deco.clouds, label:'Food' },
    weather:   { c1:'#38BDF8', c2:'#0369A1', icon:'🌤️', scene: deco.clouds, label:'Weather' },
    clothes:   { c1:'#8B5CF6', c2:'#4C1D95', icon:'👕', scene: deco.clouds, label:'Clothes' },
    shopping:  { c1:'#10B981', c2:'#065F46', icon:'🛒', scene: deco.city,   label:'Shopping' },
    birthday:  { c1:'#F472B6', c2:'#9D174D', icon:'🎂', scene: deco.stars,  label:'Birthday' },
    bus:       { c1:'#FBBF24', c2:'#B45309', icon:'🚌', scene: deco.city,   label:'Transport' },
    room:      { c1:'#6B7280', c2:'#1F2937', icon:'🛏️', scene: deco.clouds, label:'My Room' },
    letter:    { c1:'#14B8A6', c2:'#0F766E', icon:'✉️', scene: deco.clouds, label:'Letter' },
    restaurant:{ c1:'#DC2626', c2:'#7F1D1D', icon:'🍴', scene: deco.clouds, label:'Restaurant' },
    teacher:   { c1:'#60A5FA', c2:'#1E40AF', icon:'👨‍🏫', scene: deco.clouds, label:'Teacher' },
    rain:      { c1:'#64748B', c2:'#334155', icon:'🌧️', scene: deco.clouds, label:'Rainy Day' },
    weekend:   { c1:'#4ADE80', c2:'#15803D', icon:'🎉', scene: deco.forest, label:'Weekend' },
    bicycle:   { c1:'#0284C7', c2:'#0C4A6E', icon:'🚲', scene: deco.clouds, label:'Bicycle' },
    mountain:  { c1:'#38BDF8', c2:'#1E3A8A', icon:'⛰️', scene: deco.mountains, label:'Mountain' },
    wallet:    { c1:'#B45309', c2:'#78350F', icon:'👛', scene: deco.clouds, label:'Lost Wallet' },
    health:    { c1:'#4ADE80', c2:'#166534', icon:'🥗', scene: deco.clouds, label:'Healthy Life' },
    class:     { c1:'#FB923C', c2:'#9A3412', icon:'🎒', scene: deco.clouds, label:'Class' },
    beach:     { c1:'#22D3EE', c2:'#0369A1', icon:'🏖️', scene: deco.sea,    label:'Beach' },
    music:     { c1:'#A78BFA', c2:'#4C1D95', icon:'🎵', scene: deco.stars,  label:'Music' },
    job:       { c1:'#A8A29E', c2:'#57534E', icon:'💼', scene: deco.city,   label:'First Job' },
    book:      { c1:'#3B82F6', c2:'#1E3A8A', icon:'📖', scene: deco.books,  label:'Reading' },
    gift:      { c1:'#F472B6', c2:'#831843', icon:'🧶', scene: deco.clouds, label:'Gift' },
    language:  { c1:'#2DD4BF', c2:'#0F766E', icon:'🗣️', scene: deco.clouds, label:'Language' },
    recycle:   { c1:'#4ADE80', c2:'#166534', icon:'♻️', scene: deco.forest, label:'Recycling' },
    football:  { c1:'#4ADE80', c2:'#15803D', icon:'⚽', scene: deco.clouds, label:'Football' },
    internet:  { c1:'#475569', c2:'#1E293B', icon:'🌐', scene: deco.city,   label:'Internet' },
    doctor:    { c1:'#38BDF8', c2:'#0369A1', icon:'🩺', scene: deco.clouds, label:'Doctor' },
    hometown:  { c1:'#4ADE80', c2:'#166534', icon:'🏡', scene: deco.forest, label:'Hometown' },
    cooking:   { c1:'#EA580C', c2:'#7C2D12', icon:'🍲', scene: deco.clouds, label:'Cooking' },
    library:   { c1:'#60A5FA', c2:'#1E3A8A', icon:'🏫', scene: deco.books,  label:'Library' },
    complaint: { c1:'#EF4444', c2:'#991B1B', icon:'📝', scene: deco.clouds, label:'Letter' },
    museum:    { c1:'#D97706', c2:'#78350F', icon:'🏛️', scene: deco.clouds, label:'Museum' },
    kindness:  { c1:'#F472B6', c2:'#831843', icon:'💗', scene: deco.clouds, label:'Kindness' },
    volunteer: { c1:'#10B981', c2:'#065F46', icon:'🤝', scene: deco.forest, label:'Volunteering' },
    mystery:   { c1:'#64748B', c2:'#1E293B', icon:'👀', scene: deco.stars,  label:'Mystery' },
    tea:       { c1:'#4ADE80', c2:'#166534', icon:'🍵', scene: deco.clouds, label:'Tea' },
    social:    { c1:'#A78BFA', c2:'#4C1D95', icon:'📱', scene: deco.stars,  label:'Social Media' },
    clock:     { c1:'#B45309', c2:'#78350F', icon:'🕰️', scene: deco.clouds, label:'Memory' },
    money:     { c1:'#22C55E', c2:'#166534', icon:'💰', scene: deco.clouds, label:'Money' },
    ocean:     { c1:'#0284C7', c2:'#0C4A6E', icon:'🌊', scene: deco.sea,    label:'Mystery' },
    sleep:     { c1:'#475569', c2:'#1E293B', icon:'😴', scene: deco.stars,  label:'Sleep' },
    traffic:   { c1:'#3B82F6', c2:'#1E3A8A', icon:'📝', scene: deco.city,   label:'City' },
    telephone: { c1:'#D97706', c2:'#78350F', icon:'☎️', scene: deco.clouds, label:'Invention' },
    adventure: { c1:'#38BDF8', c2:'#1E3A8A', icon:'⛰️', scene: deco.mountains, label:'Adventure' },
    dream:     { c1:'#8B5CF6', c2:'#4C1D95', icon:'💭', scene: deco.stars,  label:'Dreams' },
    future:    { c1:'#14B8A6', c2:'#0F766E', icon:'🚗', scene: deco.city,   label:'Future' },
    interview: { c1:'#64748B', c2:'#1E293B', icon:'💼', scene: deco.clouds, label:'Interview' },
    speaking:  { c1:'#EA580C', c2:'#7C2D12', icon:'🎤', scene: deco.clouds, label:'Speaking' },
    earth:     { c1:'#10B981', c2:'#065F46', icon:'🌍', scene: deco.clouds, label:'Climate' },
    refugee:   { c1:'#D97706', c2:'#78350F', icon:'🏃', scene: deco.clouds, label:'Journey' },
    failure:   { c1:'#3B82F6', c2:'#1E3A8A', icon:'💡', scene: deco.stars,  label:'Success' },
    friendship:{ c1:'#EC4899', c2:'#831843', icon:'👫', scene: deco.clouds, label:'Friendship' },
    digital:   { c1:'#475569', c2:'#1E293B', icon:'💻', scene: deco.tech,   label:'Digital' },
    psychology:{ c1:'#8B5CF6', c2:'#4C1D95', icon:'🧠', scene: deco.stars,  label:'Psychology' },
    energy:    { c1:'#4ADE80', c2:'#166534', icon:'⚡', scene: deco.clouds, label:'Energy' },
    ai:        { c1:'#3B82F6', c2:'#1E3A8A', icon:'🤖', scene: deco.tech,   label:'AI' },
    culture:   { c1:'#EA580C', c2:'#7C2D12', icon:'🌐', scene: deco.clouds, label:'Culture' },
    genetics:  { c1:'#2DD4BF', c2:'#0F766E', icon:'🧬', scene: deco.stars,  label:'Genetics' },
    global:    { c1:'#38BDF8', c2:'#0369A1', icon:'🌏', scene: deco.clouds, label:'Globalization' },
    negotiation:{ c1:'#D97706', c2:'#78350F', icon:'🤝', scene: deco.clouds, label:'Negotiation' },
    workfuture:{ c1:'#64748B', c2:'#1E293B', icon:'💼', scene: deco.city,   label:'Future of Work' },
    happiness: { c1:'#F472B6', c2:'#9D174D', icon:'😊', scene: deco.clouds, label:'Happiness' },
    media:     { c1:'#60A5FA', c2:'#1E3A8A', icon:'📰', scene: deco.clouds, label:'Media' },
    history:   { c1:'#D97706', c2:'#78350F', icon:'🕸️', scene: deco.stars,  label:'Internet History' },
    urban:     { c1:'#475569', c2:'#1E293B', icon:'🏙️', scene: deco.city,   label:'Urbanization' },
    habits:    { c1:'#22C55E', c2:'#166534', icon:'🔁', scene: deco.clouds, label:'Habits' },
    plastic:   { c1:'#38BDF8', c2:'#0369A1', icon:'🧴', scene: deco.sea,    label:'Plastic' },
    critical:  { c1:'#A78BFA', c2:'#4C1D95', icon:'🤔', scene: deco.clouds, label:'Critical Thinking' },
    education: { c1:'#3B82F6', c2:'#1E3A8A', icon:'🎓', scene: deco.clouds, label:'Education' },
    medicine:  { c1:'#2DD4BF', c2:'#0F766E', icon:'🩺', scene: deco.clouds, label:'Medicine' },
    advertising:{ c1:'#F472B6', c2:'#9D174D', icon:'📢', scene: deco.clouds, label:'Advertising' },
    eq:        { c1:'#A78BFA', c2:'#4C1D95', icon:'💗', scene: deco.stars,  label:'Emotional IQ' },
    stoicism:  { c1:'#D97706', c2:'#78350F', icon:'🏛️', scene: deco.books,  label:'Stoicism' },
    inequality:{ c1:'#3B82F6', c2:'#1E3A8A', icon:'📊', scene: deco.clouds, label:'Inequality' },
    memory:    { c1:'#8B5CF6', c2:'#4C1D95', icon:'🧠', scene: deco.stars,  label:'Memory' },
    aiethics:  { c1:'#475569', c2:'#1E293B', icon:'🤖', scene: deco.tech,   label:'AI Ethics' },
    existential:{ c1:'#EA580C', c2:'#7C2D12', icon:'📖', scene: deco.books,  label:'Existentialism' },
    climatepolit:{ c1:'#4ADE80', c2:'#166534', icon:'🌍', scene: deco.clouds, label:'Climate Politics' },
    socmedia:  { c1:'#A78BFA', c2:'#4C1D95', icon:'📱', scene: deco.stars,  label:'Social Media' },
    democracy: { c1:'#D97706', c2:'#78350F', icon:'🏛️', scene: deco.clouds, label:'Democracy' },
    decision:  { c1:'#60A5FA', c2:'#1E3A8A', icon:'🤔', scene: deco.clouds, label:'Decision' },
    biotech:   { c1:'#2DD4BF', c2:'#0F766E', icon:'🧬', scene: deco.stars,  label:'Biotech' },
    rhetoric:  { c1:'#EA580C', c2:'#7C2D12', icon:'🎤', scene: deco.clouds, label:'Rhetoric' },
    healthcare:{ c1:'#38BDF8', c2:'#0369A1', icon:'🏥', scene: deco.clouds, label:'Health Care' },
    anthropology:{ c1:'#EF4444', c2:'#991B1B', icon:'🍽️', scene: deco.clouds, label:'Food' },
    climatemodel:{ c1:'#38BDF8', c2:'#0369A1', icon:'🌡️', scene: deco.clouds, label:'Climate' },
    philosophy:{ c1:'#8B5CF6', c2:'#4C1D95', icon:'💭', scene: deco.stars,  label:'Philosophy of Mind' },
    silkroad:  { c1:'#D97706', c2:'#78350F', icon:'🐪', scene: deco.clouds, label:'Silk Road' },
    prejudice: { c1:'#EC4899', c2:'#831843', icon:'🧑‍🤝‍🧑', scene: deco.clouds, label:'Prejudice' },
    urbanplan: { c1:'#64748B', c2:'#1E293B', icon:'🏙️', scene: deco.city,   label:'Urban Planning' },
    journalism:{ c1:'#60A5FA', c2:'#1E3A8A', icon:'📰', scene: deco.clouds, label:'Journalism' },
    neuroscience:{ c1:'#8B5CF6', c2:'#4C1D95', icon:'🧠', scene: deco.stars,  label:'Neuroscience' },
    consciousness:{ c1:'#8B5CF6', c2:'#4C1D95', icon:'🧠', scene: deco.stars,  label:'Consciousness' },
    choice:    { c1:'#3B82F6', c2:'#1E3A8A', icon:'⚖️', scene: deco.clouds, label:'Paradox of Choice' },
    epistemology:{ c1:'#2DD4BF', c2:'#0F766E', icon:'🔬', scene: deco.stars,  label:'Epistemology' },
    innovation:{ c1:'#D97706', c2:'#78350F', icon:'💡', scene: deco.clouds, label:'Innovation' },
    modernart: { c1:'#EC4899', c2:'#831843', icon:'🎨', scene: deco.clouds, label:'Modern Art' },
    euthanasia:{ c1:'#38BDF8', c2:'#0369A1', icon:'⚕️', scene: deco.clouds, label:'Euthanasia' },
    languageDeath:{ c1:'#EA580C', c2:'#7C2D12', icon:'🗣️', scene: deco.clouds, label:'Language Death' },
    geopolitics:{ c1:'#475569', c2:'#1E293B', icon:'🛢️', scene: deco.clouds, label:'Geopolitics' },
    freedom:   { c1:'#8B5CF6', c2:'#4C1D95', icon:'🕊️', scene: deco.stars,  label:'Freedom' },
    ritual:    { c1:'#D97706', c2:'#78350F', icon:'🎭', scene: deco.clouds, label:'Ritual' },
    complex:   { c1:'#2DD4BF', c2:'#0F766E', icon:'🕸️', scene: deco.stars,  label:'Complex Systems' },
    economicthought:{ c1:'#3B82F6', c2:'#1E3A8A', icon:'📈', scene: deco.clouds, label:'Economic Thought' },
    creativity:{ c1:'#EC4899', c2:'#831843', icon:'🎨', scene: deco.stars,  label:'Creativity' },
    war:       { c1:'#EF4444', c2:'#991B1B', icon:'⚔️', scene: deco.clouds, label:'Ethics of War' },
    religion:  { c1:'#D97706', c2:'#78350F', icon:'🕌', scene: deco.clouds, label:'Religion' },
    evolution: { c1:'#2DD4BF', c2:'#0F766E', icon:'🧬', scene: deco.stars,  label:'Human Evolution' },
    languagephil:{ c1:'#A78BFA', c2:'#4C1D95', icon:'💬', scene: deco.clouds, label:'Philosophy of Language' },
    climatelaw:{ c1:'#4ADE80', c2:'#166534', icon:'🌍', scene: deco.clouds, label:'Climate Policy' },
    emotionneuro:{ c1:'#A78BFA', c2:'#4C1D95', icon:'💗', scene: deco.stars,  label:'Neuroscience of Emotion' },
    translation:{ c1:'#60A5FA', c2:'#1E3A8A', icon:'📚', scene: deco.books,  label:'Translation' }
  };

  // نگاشت ID → موضوع برای همه ۱۲۰ درس
  window.LESSON_COVERS = {
    // A1
    comp_a1_01: 'family', comp_a1_02: 'routine', comp_a1_03: 'school', comp_a1_04: 'pet', comp_a1_05: 'friend',
    comp_a1_06: 'park', comp_a1_07: 'home', comp_a1_08: 'food', comp_a1_09: 'weather', comp_a1_10: 'clothes',
    comp_a1_11: 'shopping', comp_a1_12: 'birthday', comp_a1_13: 'bus', comp_a1_14: 'room', comp_a1_15: 'letter',
    comp_a1_16: 'restaurant', comp_a1_17: 'teacher', comp_a1_18: 'rain', comp_a1_19: 'weekend', comp_a1_20: 'bicycle',
    // A2
    comp_a2_01: 'mountain', comp_a2_02: 'wallet', comp_a2_03: 'health', comp_a2_04: 'class', comp_a2_05: 'beach',
    comp_a2_06: 'music', comp_a2_07: 'job', comp_a2_08: 'book', comp_a2_09: 'gift', comp_a2_10: 'language',
    comp_a2_11: 'recycle', comp_a2_12: 'football', comp_a2_13: 'internet', comp_a2_14: 'doctor', comp_a2_15: 'hometown',
    comp_a2_16: 'cooking', comp_a2_17: 'library', comp_a2_18: 'complaint', comp_a2_19: 'museum', comp_a2_20: 'kindness',
    // B1
    comp_b1_01: 'volunteer', comp_b1_02: 'mystery', comp_b1_03: 'tea', comp_b1_04: 'social', comp_b1_05: 'clock',
    comp_b1_06: 'money', comp_b1_07: 'ocean', comp_b1_08: 'sleep', comp_b1_09: 'traffic', comp_b1_10: 'telephone',
    comp_b1_11: 'adventure', comp_b1_12: 'dream', comp_b1_13: 'future', comp_b1_14: 'interview', comp_b1_15: 'speaking',
    comp_b1_16: 'earth', comp_b1_17: 'refugee', comp_b1_18: 'failure', comp_b1_19: 'ocean', comp_b1_20: 'friendship',
    // B2
    comp_b2_01: 'digital', comp_b2_02: 'psychology', comp_b2_03: 'energy', comp_b2_04: 'ai', comp_b2_05: 'culture',
    comp_b2_06: 'genetics', comp_b2_07: 'global', comp_b2_08: 'negotiation', comp_b2_09: 'workfuture', comp_b2_10: 'happiness',
    comp_b2_11: 'media', comp_b2_12: 'history', comp_b2_13: 'urban', comp_b2_14: 'habits', comp_b2_15: 'plastic',
    comp_b2_16: 'critical', comp_b2_17: 'education', comp_b2_18: 'medicine', comp_b2_19: 'advertising', comp_b2_20: 'eq',
    // C1
    comp_c1_01: 'stoicism', comp_c1_02: 'inequality', comp_c1_03: 'memory', comp_c1_04: 'aiethics', comp_c1_05: 'existential',
    comp_c1_06: 'climatepolit', comp_c1_07: 'socmedia', comp_c1_08: 'democracy', comp_c1_09: 'decision', comp_c1_10: 'biotech',
    comp_c1_11: 'rhetoric', comp_c1_12: 'healthcare', comp_c1_13: 'anthropology', comp_c1_14: 'climatemodel', comp_c1_15: 'philosophy',
    comp_c1_16: 'silkroad', comp_c1_17: 'prejudice', comp_c1_18: 'urbanplan', comp_c1_19: 'journalism', comp_c1_20: 'neuroscience',
    // C2
    comp_c2_01: 'consciousness', comp_c2_02: 'choice', comp_c2_03: 'epistemology', comp_c2_04: 'innovation', comp_c2_05: 'modernart',
    comp_c2_06: 'euthanasia', comp_c2_07: 'languageDeath', comp_c2_08: 'geopolitics', comp_c2_09: 'freedom', comp_c2_10: 'ritual',
    comp_c2_11: 'complex', comp_c2_12: 'economicthought', comp_c2_13: 'creativity', comp_c2_14: 'war', comp_c2_15: 'religion',
    comp_c2_16: 'evolution', comp_c2_17: 'languagephil', comp_c2_18: 'climatelaw', comp_c2_19: 'emotionneuro', comp_c2_20: 'translation'
  };

  // Cache created data URIs
  window.getCoverURI = function(passage) {
    const key = window.LESSON_COVERS[passage.id];
    const style = S[key] || S.nature || { c1:'#64748B', c2:'#334155', icon:'📖', scene:'', label:passage.title };
    return svgCover(style);
  };

  window.getCoverInfo = function(passage) {
    const key = window.LESSON_COVERS[passage.id];
    const style = S[key] || S.nature || { c1:'#64748B', c2:'#334155', icon:'📖', label:passage.title };
    return {
      icon: style.icon,
      grad: `linear-gradient(135deg, ${style.c1}, ${style.c2})`,
      label: style.label
    };
  };

  console.log('✅ covers.js loaded — ' + Object.keys(window.LESSON_COVERS).length + ' lessons with covers');
})();
