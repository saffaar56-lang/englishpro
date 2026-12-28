// ============================================================
// EnglishPro - Readle-inspired UI
// ============================================================

const app = document.getElementById('app');
const navItems = document.querySelectorAll('.nav-item');

const state = {
  page: 'home',
  levelFilter: 'ALL',
  hideLearned: false,
  passage: null,
  quizIndex: 0,
  quizAnswers: [],
  quizSelected: null,
  xp: parseInt(localStorage.getItem('xp') || '0'),
  completed: JSON.parse(localStorage.getItem('completed') || '[]'),
  data: {},
  loading: true
};

// رنگ‌های بک‌گراند کارت‌ها بر اساس سطح (به جای عکس)
const LEVEL_GRADIENTS = {
  A1: 'linear-gradient(135deg, #065F46, #10B981)',
  A2: 'linear-gradient(135deg, #155E75, #06B6D4)',
  B1: 'linear-gradient(135deg, #92400E, #F59E0B)',
  B2: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
  C1: 'linear-gradient(135deg, #4C1D95, #8B5CF6)',
  C2: 'linear-gradient(135deg, #831843, #EC4899)'
};

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

// Navigation
navItems.forEach(btn => {
  btn.addEventListener('click', () => {
    navItems.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.page = btn.dataset.page;
    render();
  });
});

document.getElementById('profileBtn').addEventListener('click', () => {
  navItems.forEach(b => b.classList.remove('active'));
  document.querySelector('[data-page="profile"]')?.classList.add('active');
  state.page = 'profile';
  render();
});

// Load all data
async function loadAllData() {
  const results = await Promise.all(
    LEVELS.map(async (lvl) => {
      try {
        const res = await fetch(`data/${lvl.toLowerCase()}.json`);
        const data = await res.json();
        return [lvl, data];
      } catch {
        return [lvl, []];
      }
    })
  );
  results.forEach(([lvl, data]) => {
    state.data[lvl] = data;
  });
  state.loading = false;
}

// Helpers
function getAllPassages() {
  const all = [];
  LEVELS.forEach(lvl => {
    (state.data[lvl] || []).forEach(p => {
      all.push({ ...p, level: lvl });
    });
  });
  return all;
}

function getFilteredPassages() {
  let list = getAllPassages();
  if (state.levelFilter !== 'ALL') {
    list = list.filter(p => p.level === state.levelFilter);
  }
  if (state.hideLearned) {
    list = list.filter(p => !state.completed.includes(p.id));
  }
  return list;
}

function save() {
  localStorage.setItem('xp', state.xp);
  localStorage.setItem('completed', JSON.stringify(state.completed));
}

// ============================================================
// RENDER
// ============================================================

function render() {
  window.scrollTo(0, 0);
  if (state.loading) {
    app.innerHTML = `<div style="text-align:center;padding:60px 20px;color:#9CA3AF">در حال بارگذاری...</div>`;
    return;
  }
  switch (state.page) {
    case 'home': return renderHome();
    case 'practice': return renderPractice();
    case 'profile': return renderProfile();
    case 'reading': return renderReading();
    case 'quiz': return renderQuiz();
    case 'result': return renderResult();
  }
}

function renderHome() {
  const all = getAllPassages();
  const featured = all.slice(0, 6);
  const filtered = getFilteredPassages();

  app.innerHTML = `
    <div class="carousel-section">
      <div class="carousel">
        ${featured.map(p => renderHorizontalCard(p)).join('')}
      </div>
    </div>

    <div class="filter-header">
      <div class="filter-title">Explore by level: ${state.levelFilter === 'ALL' ? 'All' : state.levelFilter}</div>
      <button class="hide-learned" id="hideLearnedBtn">
        ${state.hideLearned ? '✓' : '○'} Hide learned
      </button>
    </div>

    <div class="level-filters">
      ${['ALL', ...LEVELS].map(lvl => `
        <button class="filter-chip ${state.levelFilter === lvl ? 'active' : ''}" data-level="${lvl}">
          ${lvl === 'ALL' ? 'All' : lvl}
        </button>
      `).join('')}
    </div>

    <div class="story-list">
      ${filtered.length === 0
        ? `<div style="text-align:center;padding:40px;color:#9CA3AF">متن دیگری نیست.</div>`
        : filtered.map(p => renderVerticalCard(p)).join('')}
    </div>
  `;

  document.getElementById('hideLearnedBtn').addEventListener('click', () => {
    state.hideLearned = !state.hideLearned;
    render();
  });

  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.levelFilter = btn.dataset.level;
      render();
    });
  });
}

function renderHorizontalCard(p) {
  const preview = p.text.slice(0, 70) + '...';
  return `
    <div class="story-card-h" style="background: ${LEVEL_GRADIENTS[p.level]};" onclick="openPassage('${p.id}')">
      <span class="level-pill ${p.level}">${p.level}</span>
      <div class="story-overlay">
        <h3>${p.title}</h3>
        <p>${preview}</p>
      </div>
    </div>
  `;
}

function renderVerticalCard(p) {
  const preview = p.text.slice(0, 90) + '...';
  return `
    <div class="story-card-v" onclick="openPassage('${p.id}')">
      <div class="cover" style="background: ${LEVEL_GRADIENTS[p.level]};">
        <span class="level-pill ${p.level}">${p.level}</span>
      </div>
      <div class="body">
        <h3>${p.title}</h3>
        <p>${preview}</p>
      </div>
    </div>
  `;
}

// ============================================================
// PASSAGE / READING
// ============================================================

function openPassage(id) {
  const all = getAllPassages();
  const p = all.find(x => x.id === id);
  if (!p) return;
  state.passage = p;
  state.quizIndex = 0;
  state.quizAnswers = [];
  state.quizSelected = null;
  state.page = 'reading';
  render();
}

function renderReading() {
  const p = state.passage;
  app.innerHTML = `
    <div class="reading-header">
      <button class="back-btn" onclick="goHome()">‹</button>
      <span class="level-pill ${p.level}">${p.level}</span>
    </div>
    <div class="reading-title">${p.title}</div>
    <div class="reading-text">${p.text}</div>
    <button class="cta-btn" onclick="startQuiz()">Start quiz (${p.questions.length} questions)</button>
  `;
}

function goHome() {
  state.page = 'home';
  state.passage = null;
  navItems.forEach(b => b.classList.remove('active'));
  document.querySelector('[data-page="home"]')?.classList.add('active');
  render();
}

// ============================================================
// QUIZ
// ============================================================

function startQuiz() {
  state.quizIndex = 0;
  state.quizAnswers = [];
  state.quizSelected = null;
  state.page = 'quiz';
  render();
}

function renderQuiz() {
  const p = state.passage;
  if (!p) { goHome(); return; }
  const q = p.questions[state.quizIndex];
  const progress = ((state.quizIndex) / p.questions.length) * 100;

  app.innerHTML = `
    <div class="reading-header">
      <button class="back-btn" onclick="goHome()">‹</button>
      <div style="font-size:14px;color:#9CA3AF">Question ${state.quizIndex + 1} / ${p.questions.length}</div>
    </div>
    <div class="quiz-container">
      <div class="quiz-progress"><div style="width:${progress}%"></div></div>
      <div class="question-card">
        <h3>${q.question}</h3>
        ${q.options.map((opt, i) => `
          <button class="option-btn" data-i="${i}" onclick="selectOption(${i})">${opt}</button>
        `).join('')}
      </div>
      <button class="cta-btn" id="nextBtn" disabled>Check answer</button>
    </div>
  `;

  document.getElementById('nextBtn').addEventListener('click', onCheckOrNext);
}

function selectOption(i) {
  state.quizSelected = i;
  document.querySelectorAll('.option-btn').forEach((el, idx) => {
    el.classList.toggle('selected', idx === i);
  });
  document.getElementById('nextBtn').disabled = false;
}

function onCheckOrNext() {
  const btn = document.getElementById('nextBtn');
  if (btn.textContent === 'Check answer' || btn.textContent.includes('بررسی')) {
    checkAnswer();
  } else {
    nextQuestion();
  }
}

function checkAnswer() {
  const p = state.passage;
  const q = p.questions[state.quizIndex];
  state.quizAnswers.push(state.quizSelected);

  document.querySelectorAll('.option-btn').forEach((el, i) => {
    el.disabled = true;
    el.style.cursor = 'default';
    if (i === q.correctIndex) el.classList.add('correct');
    else if (i === state.quizSelected) el.classList.add('wrong');
  });

  const expl = document.createElement('div');
  expl.className = 'explanation';
  expl.textContent = '💡 ' + q.explanation;
  document.querySelector('.question-card').appendChild(expl);

  const btn = document.getElementById('nextBtn');
  btn.disabled = false;
  btn.textContent = state.quizIndex < p.questions.length - 1 ? 'Next question' : 'See result';
}

function nextQuestion() {
  const p = state.passage;
  if (state.quizIndex < p.questions.length - 1) {
    state.quizIndex++;
    state.quizSelected = null;
    render();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  const p = state.passage;
  const correct = state.quizAnswers.filter((a, i) => a === p.questions[i].correctIndex).length;
  const total = p.questions.length;
  const percent = Math.round((correct / total) * 100);
  const xpGained = correct * 10 + (percent >= 80 ? 20 : 0);
  state.xp += xpGained;
  if (!state.completed.includes(p.id)) state.completed.push(p.id);
  save();
  state.result = { correct, total, percent, xpGained };
  state.page = 'result';
  render();
}

function renderResult() {
  const r = state.result;
  app.innerHTML = `
    <div style="padding:40px 24px;text-align:center;">
      <div style="font-size:64px;margin-bottom:16px;">${r.percent >= 80 ? '🎉' : r.percent >= 50 ? '👍' : '💪'}</div>
      <h2 style="font-size:26px;margin-bottom:8px;">${r.percent >= 80 ? 'Excellent!' : r.percent >= 50 ? 'Good job!' : 'Keep trying!'}</h2>
      <p style="color:#9CA3AF;margin-bottom:24px;">You got ${r.correct} of ${r.total} correct</p>

      <div class="stat-grid">
        <div class="stat-card"><div class="stat-value">${r.percent}%</div><div class="stat-label">Score</div></div>
        <div class="stat-card"><div class="stat-value">+${r.xpGained}</div><div class="stat-label">XP earned</div></div>
      </div>

      <button class="cta-btn" style="margin-top:24px;" onclick="goHome()">Back to stories</button>
    </div>
  `;
}

// ============================================================
// PRACTICE
// ============================================================

function renderPractice() {
  app.innerHTML = `
    <div class="section-title">Training</div>
    <div style="padding:0 18px;color:#9CA3AF;font-size:15px;line-height:1.7;">
      بخش تمرین‌های تعاملی (واژگان، گرامر، گفتار) به‌زودی اضافه می‌شود.
      <br><br>
      فعلاً می‌توانی از بخش <b style="color:#10B981">Stories</b> متن‌ها را بخوانی و آزمون بدهی.
    </div>
  `;
}

// ============================================================
// PROFILE
// ============================================================

function renderProfile() {
  app.innerHTML = `
    <div class="section-title">My Library</div>

    <div class="stat-grid">
      <div class="stat-card"><div class="stat-value">${state.xp}</div><div class="stat-label">XP</div></div>
      <div class="stat-card"><div class="stat-value">${state.completed.length}</div><div class="stat-label">Completed</div></div>
      <div class="stat-card"><div class="stat-value">${getAllPassages().length}</div><div class="stat-label">Total stories</div></div>
      <div class="stat-card"><div class="stat-value">6</div><div class="stat-label">Levels</div></div>
    </div>

    <div class="section-title">Completed stories</div>
    <div class="story-list">
      ${state.completed.length === 0
        ? `<div style="color:#9CA3AF;padding:20px 0;">هنوز متنی را کامل نکرده‌ای.</div>`
        : state.completed.map(id => {
            const p = getAllPassages().find(x => x.id === id);
            if (!p) return '';
            return renderVerticalCard(p);
          }).join('')}
    </div>

    <div style="padding:24px 18px;">
      <button class="cta-btn" style="background:#374151;" onclick="if(confirm('پاک کردن همه پیشرفت؟')){localStorage.clear();location.reload()}">
        Reset progress
      </button>
    </div>
  `;
}

// ============================================================
// INIT
// ============================================================

(async function init() {
  render();
  await loadAllData();
  render();
})();
