const CATEGORIES = {
  health: { emoji: '💪', label: 'Health' },
  mind: { emoji: '🧠', label: 'Mind' },
  work: { emoji: '💼', label: 'Work' },
  creative: { emoji: '🎨', label: 'Creative' },
  social: { emoji: '🤝', label: 'Social' },
  finance: { emoji: '💰', label: 'Finance' },
  growth: { emoji: '🌱', label: 'Growth' },
  home: { emoji: '🏠', label: 'Home' },
  fun: { emoji: '🎮', label: 'Fun' },
  spirit: { emoji: '✨', label: 'Spirit' },
};

const LEVELS = [
  { level: 1, xp: 0, title: 'Beginner' },
  { level: 2, xp: 10, title: 'Starter' },
  { level: 3, xp: 25, title: 'Doer' },
  { level: 4, xp: 50, title: 'Consistent' },
  { level: 5, xp: 80, title: 'Focused' },
  { level: 6, xp: 120, title: 'Achiever' },
  { level: 7, xp: 170, title: 'Dedicated' },
  { level: 8, xp: 230, title: 'Champion' },
  { level: 9, xp: 300, title: 'Master' },
  { level: 10, xp: 400, title: 'Legend' },
  { level: 11, xp: 520, title: 'Mythic' },
  { level: 12, xp: 660, title: 'Titan' },
  { level: 13, xp: 820, title: 'Immortal' },
  { level: 14, xp: 1000, title: 'Transcendent' },
  { level: 15, xp: 1200, title: '💎 Elite' },
];

const ACHIEVEMENTS = [
  { id: 'first', emoji: '🌟', title: 'First Step', desc: 'Complete your first todo', check: s => s.completed >= 1 },
  { id: 'ten', emoji: '🔥', title: 'Getting Started', desc: 'Complete 10 todos', check: s => s.completed >= 10 },
  { id: 'twentyfive', emoji: '⚡', title: 'Making Moves', desc: 'Complete 25 todos', check: s => s.completed >= 25 },
  { id: 'fifty', emoji: '💫', title: 'Halfway Hero', desc: 'Complete 50 todos', check: s => s.completed >= 50 },
  { id: 'hundred', emoji: '🏆', title: 'Century Club', desc: 'Complete 100 todos', check: s => s.completed >= 100 },
  { id: 'twofifty', emoji: '👑', title: 'Quarter King', desc: 'Complete 250 todos', check: s => s.completed >= 250 },
  { id: 'fivehundred', emoji: '🚀', title: 'Half A Thousand', desc: 'Complete 500 todos', check: s => s.completed >= 500 },
  { id: 'sevenfifty', emoji: '💎', title: 'Almost There', desc: 'Complete 750 todos', check: s => s.completed >= 750 },
  { id: 'thousand', emoji: '🎆', title: 'Legendary', desc: 'Complete ALL 1000 todos!', check: s => s.completed >= 1000 },
  { id: 'streak3', emoji: '📅', title: '3-Day Streak', desc: 'Complete at least 1 todo for 3 days straight', check: s => s.streak >= 3 },
  { id: 'streak7', emoji: '📅', title: 'Week Warrior', desc: '7-day streak', check: s => s.streak >= 7 },
  { id: 'streak30', emoji: '🔥', title: 'Monthly Master', desc: '30-day streak', check: s => s.streak >= 30 },
];

const QUOTES = [
  '"The secret of getting ahead is getting started."',
  '"Small steps lead to big results."',
  '"Done is better than perfect."',
  '"You don\'t have to be extreme, just consistent."',
  '"The best time to start was yesterday. The next best time is now."',
  '"Progress, not perfection."',
  '"Be 1% better every day."',
  '"Your only competition is yourself yesterday."',
  '"Every checkbox is a victory."',
  '"Consistency over intensity."',
  '"The journey of a thousand miles begins with a single step."',
  '"You are what you repeatedly do."',
  '"It does not matter how slowly you go as long as you do not stop."',
  '"Push yourself, because no one else is going to do it for you."',
  '"Great things never come from comfort zones."',
];

const TODO_TEMPLATES = [
  // Health (100)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Drink 8 glasses of water 💧`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Walk for 15 minutes 🚶`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Do ${i + 1} push-ups 💪`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Stretch for 5 minutes 🧘`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Eat a piece of fruit 🍎`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Sleep before midnight 🌙`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Deep breath for 2 min 🌬️`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Take vitamins 💊`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `No sugar today 🚫🍬`, cat: 'health' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Stand up every hour 🪑`, cat: 'health' })),

  // Mind (100)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Read 5 pages 📖`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Write a journal entry 📝`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Meditate for 5 minutes 🧘`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Learn a new word 📚`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Solve a puzzle 🧩`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Listen to a podcast 🎧`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Practice gratitude 🙏`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Brainstorm 3 ideas 💡`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Focus for 25 min (Pomodoro) ⏱️`, cat: 'mind' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Do a brain game 🧠`, cat: 'mind' })),

  // Work (100)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Check & reply to emails 📧`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Update project tracker 📊`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Review yesterday's work 🔍`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Plan today's priorities 📋`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Complete a small task ✅`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Clean up workspace 🧹`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Organize files 📁`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Learn a new skill 🔧`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Network with someone 🤝`, cat: 'work' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Write down 3 wins 🏆`, cat: 'work' })),

  // Creative (100)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Doodle for 5 mins ✏️`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Write 50 words 📝`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Take a photo 📸`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Listen to a new song 🎵`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Make a short video 🎥`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Try a new recipe 🍳`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Rearrange your room 🪴`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Create a mood board 🎨`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Learn a chord 🎸`, cat: 'creative' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Build something tiny 🛠️`, cat: 'creative' })),

  // Social (100)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Call a friend 📞`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Send a thoughtful text 💬`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Compliment someone 🌟`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Catch up with family 👨‍👩‍👧‍👦`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Help someone out 🤲`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Attend a meetup 🎪`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Reply to that text 📨`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Ask someone how they are ❤️`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Share something useful 📤`, cat: 'social' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Do a random act of kindness 🕊️`, cat: 'social' })),

  // Finance (100)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Log today's expenses 📒`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Save $5 today 💵`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Review budget 📊`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Skip one unnecessary buy 🚫`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Check bank balance 🏦`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Read about investing 📈`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Declutter old subscriptions 📑`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Cook at home 🍲`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Sell unused items 🏷️`, cat: 'finance' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Set a money goal 🎯`, cat: 'finance' })),

  // Growth (100)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Read a blog post 📄`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Watch an educational video 🎓`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Reflect on a mistake 🔄`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Set an intention for the day 🎯`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Step out of comfort zone 🚀`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Practice a skill 🔨`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Write down a goal 📝`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Visualize success 🧿`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Read a biography 👤`, cat: 'growth' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Take an online course 💻`, cat: 'growth' })),

  // Home (70)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Make the bed 🛏️`, cat: 'home' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Wash dishes 🍽️`, cat: 'home' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Clean a room 🧹`, cat: 'home' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Do laundry 👕`, cat: 'home' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Take out trash 🗑️`, cat: 'home' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Water plants 🌱`, cat: 'home' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Organize a drawer 📦`, cat: 'home' })),

  // Fun (80)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Watch an episode of your fav show 📺`, cat: 'fun' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Play a game for 15 min 🎮`, cat: 'fun' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Listen to your fav album 🎶`, cat: 'fun' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Do something silly for a laugh 😂`, cat: 'fun' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Watch a funny video 🤣`, cat: 'fun' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Explore a new hobby 🎯`, cat: 'fun' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Dance to one song 💃`, cat: 'fun' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Look at the stars 🌟`, cat: 'fun' })),

  // Spirit (50)
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Practice deep breathing 🌬️`, cat: 'spirit' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Repeat positive affirmations 🗣️`, cat: 'spirit' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Write a gratitude list ✍️`, cat: 'spirit' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Spend time in nature 🌳`, cat: 'spirit' })),
  ...Array.from({ length: 10 }, (_, i) => ({ text: `Do a kindness meditation ☮️`, cat: 'spirit' })),
];

// ===== STATE =====
const STORE_KEY = 'todos1000_data';
const STATE_KEY = 'todos1000_state';

let todos = [];
let state = {
  xp: 0,
  completed: 0,
  streak: 0,
  lastActiveDate: null,
  unlockedAchievements: [],
  level: 1,
};

let currentView = 'today';
let currentFilter = 'all';
let currentSearch = '';
let editingTodoId = null;

function getDayKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function getTodayKey() {
  return getDayKey(new Date());
}

function daysBetween(a, b) {
  const ms = new Date(a) - new Date(b);
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

// ===== INIT =====
function init() {
  loadState();
  loadTodos();
  render();
  updateUI();
  checkStreak();
  setInterval(checkStreak, 60000);
  bindEvents();
}

function generateTodos() {
  const stored = localStorage.getItem(STORE_KEY);
  if (stored) {
    try {
      todos = JSON.parse(stored);
      return;
    } catch(e) {}
  }

  todos = TODO_TEMPLATES.map((t, i) => ({
    id: `todo_${i}`,
    text: t.text,
    category: t.cat,
    completed: false,
    completedAt: null,
    note: '',
    createdAt: new Date().toISOString(),
  }));

  saveTodos();
}

function loadTodos() {
  const stored = localStorage.getItem(STORE_KEY);
  if (stored) {
    try {
      todos = JSON.parse(stored);
      if (todos.length === 0) generateTodos();
      return;
    } catch(e) {}
  }
  generateTodos();
}

function saveTodos() {
  localStorage.setItem(STORE_KEY, JSON.stringify(todos));
}

function loadState() {
  const stored = localStorage.getItem(STATE_KEY);
  if (stored) {
    try {
      state = { ...state, ...JSON.parse(stored) };
      return;
    } catch(e) {}
  }
  saveState();
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function checkStreak() {
  const today = getTodayKey();
  if (state.lastActiveDate === today) return;

  if (!state.lastActiveDate) {
    state.lastActiveDate = today;
    saveState();
    return;
  }

  const diff = daysBetween(today, state.lastActiveDate);
  if (diff === 1) {
    // consecutive day, streak stays
  } else if (diff > 1) {
    state.streak = 0;
  }

  state.lastActiveDate = today;
  saveState();
  updateUI();
}

// ===== GAMIFICATION =====
function addXP(amount) {
  state.xp += amount;
  state.completed += 1;
  state.streak += 1;
  state.lastActiveDate = getTodayKey();

  const oldLevel = state.level;
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (state.xp >= LEVELS[i].xp) {
      state.level = LEVELS[i].level;
      break;
    }
  }

  saveState();
  updateUI();

  if (state.level > oldLevel) {
    celebrateLevelUp();
  }

  checkAchievements();
}

function checkAchievements() {
  for (const ach of ACHIEVEMENTS) {
    if (!state.unlockedAchievements.includes(ach.id) && ach.check(state)) {
      state.unlockedAchievements.push(ach.id);
      saveState();
      showCelebration(ach);
    }
  }
}

function showCelebration(ach) {
  const overlay = document.getElementById('celebrationOverlay');
  document.getElementById('celebrationEmoji').textContent = ach.emoji;
  document.getElementById('celebrationTitle').textContent = `🏅 ${ach.title}`;
  document.getElementById('celebrationDesc').textContent = ach.desc;
  overlay.classList.add('show');
  launchConfetti();
  setTimeout(() => overlay.classList.remove('show'), 3000);
}

function celebrateLevelUp() {
  const lvl = LEVELS.find(l => l.level === state.level);
  showCelebration({
    emoji: '⬆️',
    title: `Level ${state.level}: ${lvl?.title || 'Elite'}`,
    desc: `You reached level ${state.level}! Keep going!`,
  });
}

function celebrateMilestone(count) {
  const emojis = ['🎉', '🎊', '✨', '🌟', '💫', '🔥', '⚡'];
  showCelebration({
    emoji: emojis[Math.floor(Math.random() * emojis.length)],
    title: `${count} Todos Done!`,
    desc: count === 1000 ? 'You completed everything! Legendary! 🏆' : 'Keep the momentum going!',
  });
}

function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  const colors = ['#6c5ce7', '#00b894', '#fdcb6e', '#e17055', '#a29bfe', '#55efc4', '#fd79a8', '#74b9ff'];
  const shapes = ['■', '●', '▲', '★', '◆'];

  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.fontSize = (Math.random() * 12 + 8) + 'px';
    el.style.animationDuration = (Math.random() * 2 + 2) + 's';
    el.style.animationDelay = Math.random() * 0.5 + 's';
    el.style.opacity = Math.random() * 0.8 + 0.2;
    container.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

// ===== RENDER =====
function getFilteredTodos() {
  let filtered = [...todos];

  if (currentView === 'today') {
    // Show a subset each day based on the day of year
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const startIdx = (dayOfYear * 10) % filtered.length;
    filtered = filtered.slice(startIdx, startIdx + 33);
    if (filtered.length < 20) {
      filtered = [...filtered, ...todos.slice(0, 33 - filtered.length)];
    }
  } else if (currentView === 'week') {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const weekStart = Math.floor(dayOfYear / 7) * 7;
    const startIdx = (weekStart * 5) % filtered.length;
    filtered = filtered.slice(startIdx, startIdx + 77);
    if (filtered.length < 50) {
      filtered = [...filtered, ...todos.slice(0, 77 - filtered.length)];
    }
  }

  if (currentFilter === 'active') {
    filtered = filtered.filter(t => !t.completed);
  } else if (currentFilter === 'done') {
    filtered = filtered.filter(t => t.completed);
  }

  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    filtered = filtered.filter(t => t.text.toLowerCase().includes(q));
  }

  return filtered;
}

function render() {
  const container = document.getElementById('todoList');
  const filtered = getFilteredTodos();

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="big-emoji">${currentFilter === 'done' ? '🎯' : currentFilter === 'active' ? '✨' : '📋'}</div>
        <p>${currentSearch ? 'No matching todos found.' : currentFilter === 'done' ? 'No completed todos yet. Start checking!' : currentFilter === 'active' ? 'All todos complete! Amazing! 🎉' : 'Nothing here yet.'}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(todo => {
    const cat = CATEGORIES[todo.category] || { emoji: '📌', label: 'General' };
    const notePreview = todo.note ? getNotePreview(todo.note) : '';

    return `
      <div class="todo-item" data-id="${todo.id}">
        <input type="checkbox" class="todo-check" ${todo.completed ? 'checked' : ''} />
        <div class="todo-body">
          <div class="todo-text">${cat.emoji} ${escapeHtml(todo.text)}</div>
          <div class="todo-meta">
            <span class="todo-badge category">${cat.label}</span>
            ${!todo.completed ? '<span class="todo-badge">+1 XP</span>' : ''}
          </div>
          ${notePreview ? `<div class="note-preview">📝 ${notePreview}</div>` : ''}
        </div>
        <div class="todo-actions">
          <button class="todo-action-btn note-btn" title="Add note">📝</button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.todo-check').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const id = e.target.closest('.todo-item').dataset.id;
      toggleTodo(id, e.target.checked);
    });
  });

  container.querySelectorAll('.note-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.closest('.todo-item').dataset.id;
      openNoteModal(id);
    });
  });

  container.querySelectorAll('.note-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const url = link.dataset.href;
      if (url) window.open(url, '_blank');
    });
  });
}

function getNotePreview(note) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  let result = note;
  let hasLink = false;

  result = result.replace(urlRegex, (url) => {
    hasLink = true;
    return `<a href="#" class="note-link" data-href="${url}">${url.length > 50 ? url.slice(0, 50) + '…' : url}</a>`;
  });

  if (!hasLink && result.length > 80) {
    result = result.slice(0, 80) + '…';
  }

  return result;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ===== ACTIONS =====
function toggleTodo(id, checked) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return;

  if (checked && !todo.completed) {
    todo.completed = true;
    todo.completedAt = new Date().toISOString();
    addXP(1);

    const completedCount = todos.filter(t => t.completed).length;
    if (completedCount % 10 === 0) {
      setTimeout(() => celebrateMilestone(completedCount), 600);
    } else {
      launchConfetti();
    }
  } else if (!checked && todo.completed) {
    todo.completed = false;
    todo.completedAt = null;
    state.xp = Math.max(0, state.xp - 1);
    state.completed = Math.max(0, state.completed - 1);
    saveState();
  }

  saveTodos();
  updateUI();
  render();
}

function openNoteModal(id) {
  editingTodoId = id;
  const todo = todos.find(t => t.id === id);
  const textarea = document.getElementById('noteTextarea');
  textarea.value = todo ? todo.note : '';
  document.getElementById('noteModal').classList.add('show');
  textarea.focus();
}

function saveNote() {
  const textarea = document.getElementById('noteTextarea');
  const note = textarea.value.trim();
  const todo = todos.find(t => t.id === editingTodoId);
  if (todo) {
    todo.note = note;
    saveTodos();
    render();
  }
  document.getElementById('noteModal').classList.remove('show');
  editingTodoId = null;
}

// ===== UI UPDATES =====
function updateUI() {
  const completed = todos.filter(t => t.completed).length;
  const total = todos.length;
  const pct = total > 0 ? (completed / total) * 100 : 0;

  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = `${completed} / ${total}`;

  document.getElementById('statStreak').textContent = `🔥 ${state.streak}`;
  document.getElementById('statLevel').textContent = `⭐ Lv.${state.level}`;
  document.getElementById('statPoints').textContent = `💎 ${state.xp}`;

  document.getElementById('footerQuote').textContent = QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

// ===== EVENTS =====
function bindEvents() {
  document.getElementById('themeToggle').addEventListener('click', () => {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    document.getElementById('themeToggle').textContent = next === 'dark' ? '🌙' : '☀️';
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentView = tab.dataset.view;
      render();
    });
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      render();
    });
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    currentSearch = e.target.value;
    render();
  });

  document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('noteModal').classList.remove('show');
    editingTodoId = null;
  });

  document.getElementById('saveNote').addEventListener('click', saveNote);

  document.getElementById('noteModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      document.getElementById('noteModal').classList.remove('show');
      editingTodoId = null;
    }
  });

  document.getElementById('celebrationOverlay').addEventListener('click', () => {
    document.getElementById('celebrationOverlay').classList.remove('show');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('noteModal').classList.remove('show');
      document.getElementById('celebrationOverlay').classList.remove('show');
      editingTodoId = null;
    }
  });
}

init();
