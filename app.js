const app = document.getElementById('app');
const navItems = document.querySelectorAll('.nav-item');

let state = {
  page: 'home',
  level: 'A1',
  passage: null,
  currentQuestion: 0,
  answers: [],
  selectedOption: null,
  xp: parseInt(localStorage.getItem('xp') || '0'),
  completed: JSON.parse(localStorage.getItem('completed') || '[]'),
  streak: parseInt(localStorage.getItem('streak') || '0'),
  theme: localStorage.getItem('theme') || 'light',
  data: {}
};

document.documentElement.setAttribute('data-theme', state.theme);
document.getElementById('themeToggle').textContent = state.theme === 'dark' ? '☀️' : '🌙';
document.getElementById('themeToggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('theme', state.theme);
  document.getElementById('themeToggle').textContent = state.theme === 'dark' ? '☀️' : '🌙';
});

navItems.forEach(btn => {
  btn.addEventListener('click', () => {
    navItems.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.page = btn.dataset.page;
    render();
  });
});

function save() {
  localStorage.setItem('xp', state.xp);
  localStorage.setItem('completed', JSON.stringify(state.completed));
  localStorage.setItem('streak', state.streak);
}

async function loadLevel(level) {
  if (state.data[level]) return state.data[level];
  try {
    const res = await fetch(`data/${level.toLowerCase()}.json`);
    if (!res.ok) throw new Error('not found');
    const json = await res.json();
    state.data[level] = json;
    return json;
  } catch (e) {
    state.data[level] = [];
    return [];
  }
}

function levelName(l) {
  return { A1: 'مبتدی', A2: 'مقدماتی', B1: 'متوسط', B2: 'متوسط بالا', C1: 'پیشرفته', C2: 'عالی' }[l] || l;
}

function render() {
  window.scrollTo(0, 0);
  switch (state.page) {
    case 'home': return renderHome();
    case 'courses': return renderCourses();
    case 'comprehension': return renderComprehension();
    case 'profile': return renderProfile();
    case 'reading': return renderReading();
    case 'quiz': return renderQuiz();
    case 'result': return renderResult();
  }
}

function renderHome() {
  app.innerHTML = `
    <div class="welcome-banner">
      <h1>سلام! 👋</h1>
      <p>به EnglishPro خوش آمدی</p>
    </div>
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-value">${state.xp}</div><div class="stat-label">XP</div></div>
      <div class="stat-card"><div class="stat-value">${state.streak}</div><div class="stat-label">🔥 استریک</div></div>
      <div class="stat-card"><div class="stat-value">${state.completed.length}</div><div class="stat-label">تکمیل‌شده</div></div>
      <div class="stat-card"><div class="stat-value">۶</div><div class="stat-label">سطح</div></div>
    </div>
    <h2 class="page-title">سطح خود را انتخاب کن</h2>
    ${['A1','A2','B1','B2','C1','C2'].map(l => `
      <div class="card" onclick="selectLevel('${l}')">
        <span class="level-badge level-${l}">${l}</span>
        <div class="card-title">${levelName(l)}</div>
        <div class="card-subtitle">دروس و تمرین‌های سطح ${l}</div>
      </div>
    `).join('')}
  `;
}

function selectLevel(l) {
  state.level = l;
  state.page = 'courses';
  navItems.forEach(b => b.classList.remove('active'));
  document.querySelector('[data-page="courses"]')?.classList.add('active');
  render();
}

async function renderCourses() {
  app.innerHTML = `<div class="page-title">دروس سطح ${state.level}</div><p>در حال بارگذاری...</p>`;
  const passages = await loadLevel(state.level);
  if (passages.length === 0) {
    app.innerHTML = `<div class="page-title">دروس سطح ${state.level}</div><p>محتوایی برای این سطح اضافه نشده.</p>`;
    return;
  }
  app.innerHTML = `
    <div class="page-title">دروس سطح ${state.level} — ${levelName(state.level)}</div>
    ${passages.map(p => `
      <div class="card" onclick="openPassage('${p.id}')">
        <span class="level-badge level-${p.level}">${p.level}</span>
        <div class="card-title">${p.title}</div>
        <div class="card-subtitle">${p.wordCount || 0} کلمه • ${p.questions.length} سؤال</div>
      </div>
    `).join('')}
  `;
}

async function renderComprehension() {
  app.innerHTML = `<div class="page-title">درک مطلب</div><p>سطح را انتخاب کن:</p>`;
  for (const l of ['A1','A2','B1','B2','C1','C2']) {
    const passages = await loadLevel(l);
    if (passages.length === 0) continue;
    const div = document.createElement('div');
    div.className = 'card';
    div.onclick = () => selectLevel(l);
    div.innerHTML = `
      <span class="level-badge level-${l}">${l}</span>
      <div class="card-title">${levelName(l)}</div>
      <div class="card-subtitle">${passages.length} متن درک مطلب</div>
    `;
    app.appendChild(div);
  }
}

async function openPassage(id) {
  const passages = await loadLevel(state.level);
  const p = passages.find(x => x.id === id);
  if (!p) return;
  state.passage = p;
  state.currentQuestion = 0;
  state.answers = [];
  state.page = 'reading';
  render();
}

function renderReading() {
  const p = state.passage;
  app.innerHTML = `
    <button class="back-btn" onclick="goBack()">‹ بازگشت</button>
    <div class="page-title">${p.title}</div>
    <span class="level-badge level-${p.level}">${p.level}</span>
    <div class="passage-text">${p.text}</div>
    <button class="btn" onclick="startQuiz()">شروع آزمون (${p.questions.length} سؤال)</button>
  `;
}

function goBack() {
  state.page = 'courses';
  state.passage = null;
  render();
}

function startQuiz() {
  state.currentQuestion = 0;
  state.answers = [];
  state.selectedOption = null;
  state.page = 'quiz';
  render();
}

function renderQuiz() {
  const p = state.passage;
  if (!p) { state.page = 'home'; render(); return; }
  if (state.currentQuestion >= p.questions.length) { finishQuiz(); return; }
  const q = p.questions[state.currentQuestion];
  app.innerHTML = `
    <div class="page-title">سؤال ${state.currentQuestion + 1} از ${p.questions.length}</div>
    <div class="question">
      <div class="question-text">${q.question}</div>
      ${q.options.map((opt, i) => `
        <button class="option" data-i="${i}" onclick="selectOption(${i})">${opt}</button>
      `).join('')}
    </div>
    <button class="btn" id="checkBtn" disabled onclick="checkAnswer()">بررسی</button>
  `;
}

function selectOption(i) {
  state.selectedOption = i;
  document.querySelectorAll('.option').forEach((el, idx) => {
    el.classList.remove('selected');
    if (idx === i) el.classList.add('selected');
  });
  document.getElementById('checkBtn').disabled = false;
}

function checkAnswer() {
  const q = state.passage.questions[state.currentQuestion];
  const opts = document.querySelectorAll('.option');
  opts.forEach((el, i) => {
    el.disabled = true;
    el.style.cursor = 'default';
    if (i === q.correctIndex) el.classList.add('correct');
    else if (i === state.selectedOption) el.classList.add('wrong');
  });
  state.answers.push(state.selectedOption);
  const expl = document.createElement('div');
  expl.className = 'explanation';
  expl.textContent = '💡 ' + q.explanation;
  document.querySelector('.question').appendChild(expl);
  const btn = document.getElementById('checkBtn');
  btn.textContent = state.currentQuestion < state.passage.questions.length - 1 ? 'سؤال بعدی' : 'دیدن نتیجه';
  btn.onclick = () => {
    state.currentQuestion++;
    state.selectedOption = null;
    render();
  };
}

function finishQuiz() {
  const p = state.passage;
  const correct = state.answers.filter((a, i) => a === p.questions[i].correctIndex).length;
  const total = p.questions.length;
  const percent = Math.round((correct / total) * 100);
  const xp = correct * 10 + (percent >= 80 ? 20 : 0);
  state.xp += xp;
  if (!state.completed.includes(p.id)) state.completed.push(p.id);
  state.streak = Math.max(state.streak, 1);
  save();
  state.page = 'result';
  state.result = { correct, total, percent, xp };
  render();
}

function renderResult() {
  const r = state.result;
  app.innerHTML = `
    <div class="welcome-banner">
      <h1>${r.percent >= 80 ? '🎉 عالی!' : r.percent >= 50 ? '👍 خوب بود' : '💪 دوباره تلاش کن'}</h1>
      <p>${r.correct} از ${r.total} (${r.percent}%)</p>
    </div>
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-value">${r.correct}/${r.total}</div><div class="stat-label">صحیح</div></div>
      <div class="stat-card"><div class="stat-value">+${r.xp}</div><div class="stat-label">XP</div></div>
    </div>
    <button class="btn" onclick="goBack()">بازگشت به دروس</button>
  `;
}

function renderProfile() {
  app.innerHTML = `
    <div class="page-title">پروفایل</div>
    <div class="welcome-banner">
      <h1>👤 کاربر</h1>
      <p>در حال یادگیری</p>
    </div>
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-value">${state.xp}</div><div class="stat-label">XP</div></div>
      <div class="stat-card"><div class="stat-value">${state.streak}</div><div class="stat-label">🔥 استریک</div></div>
      <div class="stat-card"><div class="stat-value">${state.completed.length}</div><div class="stat-label">درس‌ها</div></div>
      <div class="stat-card"><div class="stat-value">۶</div><div class="stat-label">سطوح</div></div>
    </div>
    <button class="btn btn-outline" onclick="if(confirm('همه پیشرفت پاک شود؟')){localStorage.clear();location.reload()}">پاک کردن پیشرفت</button>
  `;
}

render();
