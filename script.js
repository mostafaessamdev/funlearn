/* FunLearn - Learn Through Play
   Vanilla JS game engine: 6 worlds x 10 levels x 10 questions, 10 question types. */
(function () {
'use strict';

/* ------------------------------------------------------------------ */
/* 1. Text                                                             */
/* ------------------------------------------------------------------ */
var T = {
  ar: {
    tagline: 'Play, Learn & Discover!',
    welcome: 'أهلاً بك في عالم المرح والتعلم!',
    start: 'ابدأ اللعب',
    langBtn: 'English',
    parentLink: 'لوحة ولي الأمر',
    settings: 'الإعدادات',
    setupTitle: 'من يلعب اليوم؟',
    nameLabel: 'اكتب اسمك أو لقبك',
    namePlaceholder: 'مثال: بطل',
    avatarLabel: 'اختر شخصيتك',
    charLabel: 'اختر صديقك المرافق',
    charLocked: 'مغلق',
    charBuy: 'افتح بـ {n} 🪙',
    continueBtn: 'يلا نبدأ',
    needName: 'اكتب اسمًا صغيرًا أولًا',
    hello: 'أهلاً {name}!',
    levelWord: 'المستوى',
    coins: 'عملات',
    stars: 'نجوم',
    hearts: 'قلوب',
    xp: 'خبرة',
    play: 'العب',
    chooseSubject: 'اختر العالم',
    rewards: 'المكافآت',
    achievements: 'الإنجازات',
    progress: 'تقدمك',
    worldsTitle: 'اختر عالمًا وابدأ المغامرة',
    worldsSub: 'كل عالم ١٠ مستويات، وكل مستوى ١٠ أسئلة',
    back: 'رجوع',
    level: 'مستوى',
    levelsDone: 'مستويات مكتملة',
    locked: 'مغلق',
    lockedMsg: 'أكمل المستوى السابق بنسبة ٧٠٪ ليفتح هذا المستوى',
    playLevel: 'العب المستوى',
    question: 'سؤال',
    of: 'من',
    check: 'تحقق',
    next: 'التالي',
    finish: 'إنهاء',
    hint: 'مساعدة',
    hintRemove: 'احذف اختيارين ({n} 🪙)',
    hintFact: 'معلومة تساعدني ({n} 🪙)',
    hintLetter: 'أول حرف ({n} 🪙)',
    noCoins: 'عملاتك لا تكفي، اجمع المزيد من الأسئلة الصحيحة',
    correct: 'أحسنت! إجابة رائعة!',
    correct2: 'ممتاز! أنت بطل!',
    correct3: 'رائع جدًا! استمر!',
    wrong: 'قريب جدًا! حاول مرة أخرى!',
    wrong2: 'لا تستسلم، أنت تستطيع!',
    wrong3: 'محاولة جيدة، ركّز قليلًا!',
    answerWas: 'الإجابة الصحيحة: {a}',
    outOfHearts: 'خلصت القلوب! خد نفسك وحاول تاني',
    retry: 'حاول مرة أخرى',
    backToMap: 'رجوع للمستويات',
    resultsTitle: 'نتيجة المستوى',
    correctCount: 'إجابات صحيحة',
    wrongCount: 'إجابات خاطئة',
    percentage: 'النسبة',
    starsEarned: 'النجوم',
    coinsEarned: 'العملات',
    xpEarned: 'الخبرة',
    unlockedNext: 'فتحت المستوى الجديد! 🎉',
    tryAgain70: 'تحتاج ٧٠٪ لفتح المستوى التالي، جرب تاني',
    perfectMsg: 'مثالي! كل الإجابات صحيحة!',
    greatMsg: 'شغل ممتاز! كمل كده!',
    goodMsg: 'جيد! قربت من الإتقان!',
    keepMsg: 'بداية كويسة، كل محاولة بتعلمك!',
    replay: 'العب تاني',
    rewardsTitle: 'المكافآت',
    dailyReward: 'مكافأة اليوم',
    claim: 'استلم',
    claimed: 'تم الاستلام',
    dailyChallenge: 'تحدي اليوم',
    streak: 'أيام متتالية',
    recoverHearts: 'استرجع القلوب ({n} 🪙)',
    heartsFull: 'قلوبك كاملة',
    myCharacters: 'شخصياتي',
    buy: 'افتح',
    owned: 'مفتوحة',
    achievementsTitle: 'الإنجازات',
    parentTitle: 'لوحة ولي الأمر',
    pinPrompt: 'أدخل الرمز السري',
    pinWrong: 'الرمز غير صحيح',
    enter: 'دخول',
    levelsCompleted: 'مستويات مكتملة',
    successRate: 'نسبة النجاح',
    perSubject: 'الأداء في كل مادة',
    strengths: 'نقاط القوة',
    weaknesses: 'مهارات تحتاج تحسين',
    plays: 'عدد مرات اللعب',
    overall: 'التقدم الكامل',
    noneYet: 'لا يوجد بعد',
    close: 'إغلاق',
    sound: 'الأصوات',
    music: 'الموسيقى',
    language: 'اللغة',
    changePin: 'تغيير الرمز السري',
    newPin: 'الرمز الجديد (٤ أرقام)',
    save: 'حفظ',
    saved: 'تم الحفظ',
    resetProgress: 'إعادة تعيين التقدم',
    resetWarn: 'سيتم حذف كل التقدم والنجوم والعملات. هل أنت متأكد؟',
    confirm: 'تأكيد',
    cancel: 'إلغاء',
    resetDone: 'تمت إعادة التعيين',
    yes: 'صح',
    no: 'خطأ',
    tfTrue: 'صح ✔',
    tfFalse: 'خطأ ✘',
    typeMcq: 'اختيار من متعدد',
    typeTf: 'صح أو خطأ',
    typeFill: 'أكمل الفراغ',
    typeMatch: 'توصيل',
    typePicture: 'سؤال بالصور',
    typeWord: 'ترتيب الحروف',
    typeNumber: 'ترتيب الأرقام',
    typeMemory: 'لعبة الذاكرة',
    typeDrag: 'سحب وترتيب',
    typeOdd: 'الشيء المختلف',
    memoryIntro: 'اقلب بطاقتين وطابق كل صورة مع مثيلتها',
    matchIntro: 'اضغط كلمة من اليمين وكلمة من اليسار لتوصيلهما',
    orderIntro: 'اضغط العناصر بالترتيب الصحيح',
    dragIntro: 'رتّب العناصر بالترتيب الصحيح',
    fillPlaceholder: 'اكتب الإجابة',
    selectAll: 'وصّل كل الأزواج',
    answerFirst: 'أكمل الإجابة أولًا',
    band1: 'مبتدئ', band2: 'سهل', band3: 'متوسط', band4: 'صعب', band5: 'خبير',
    achFirst: 'أول خطوة', achFirstD: 'أكمل أي مستوى',
    achPerfect: 'ثلاث نجوم', achPerfectD: 'احصل على ٣ نجوم في مستوى',
    achCollector: 'جامع العملات', achCollectorD: 'اجمع ٥٠٠ عملة',
    achWorld: 'بطل عالم', achWorldD: 'أكمل كل مستويات عالم واحد',
    achStreak: 'مواظب', achStreakD: 'العب ٣ أيام متتالية',
    achHundred: 'مئة إجابة', achHundredD: 'أجب ١٠٠ سؤال صحيح',
    achAllWorlds: 'رحّالة', achAllWorldsD: 'العب في كل العوالم الستة',
    achExpert: 'خبير', achExpertD: 'أكمل مستوى في المستوى ٩ أو ١٠',
    achDaily: 'تحدي اليوم', achDailyD: 'أكمل تحدي اليوم',
    gotAchievement: 'إنجاز جديد: {n}',
    levelUnlocked: 'فتحت مستوى جديد!',
    dailyDone: 'أكملت تحدي اليوم، خد ٥٠ عملة',
    heartBack: 'رجع لك قلب ❤️',
    welcomeBack: 'كمّل من حيث توقفت',
    practiceTitle: 'أكمل مستوياتك',
    allDone: 'خلصت كل المستويات في العالم ده!',
    soundOff: 'الصوت مكتوم',
    soundOn: 'الصوت شغال',
    heartsWait: 'قلوبك هترجع بعد دقائق، أو استرجعها بعملاتك من المكافآت',
    recoverNow: 'استرجع القلوب ({n} 🪙)'
  },
  en: {
    tagline: 'Play, Learn & Discover!',
    welcome: 'Welcome to the world of fun and learning!',
    start: 'Start playing',
    langBtn: 'العربية',
    parentLink: 'Parent dashboard',
    settings: 'Settings',
    setupTitle: 'Who is playing today?',
    nameLabel: 'Write your name or nickname',
    namePlaceholder: 'e.g. Champion',
    avatarLabel: 'Pick your avatar',
    charLabel: 'Pick your buddy',
    charLocked: 'Locked',
    charBuy: 'Unlock for {n} 🪙',
    continueBtn: "Let's go",
    needName: 'Please write a small name first',
    hello: 'Hello {name}!',
    levelWord: 'Level',
    coins: 'Coins',
    stars: 'Stars',
    hearts: 'Hearts',
    xp: 'XP',
    play: 'Play',
    chooseSubject: 'Choose a world',
    rewards: 'Rewards',
    achievements: 'Achievements',
    progress: 'Your progress',
    worldsTitle: 'Pick a world and start the adventure',
    worldsSub: 'Each world has 10 levels, each level has 10 questions',
    back: 'Back',
    level: 'Level',
    levelsDone: 'levels completed',
    locked: 'Locked',
    lockedMsg: 'Finish the previous level with 70% or more to unlock this one',
    playLevel: 'Play level',
    question: 'Question',
    of: 'of',
    check: 'Check',
    next: 'Next',
    finish: 'Finish',
    hint: 'Hint',
    hintRemove: 'Remove two wrong answers ({n} 🪙)',
    hintFact: 'Helpful fact ({n} 🪙)',
    hintLetter: 'First letter ({n} 🪙)',
    noCoins: 'Not enough coins, answer more questions to earn some',
    correct: 'Well done! Great answer!',
    correct2: 'Excellent! You are a star!',
    correct3: 'Brilliant! Keep going!',
    wrong: 'So close! Try again!',
    wrong2: "Don't give up, you can do it!",
    wrong3: 'Good try, focus a little!',
    answerWas: 'Correct answer: {a}',
    outOfHearts: 'You ran out of hearts! Take a breath and try again',
    retry: 'Try again',
    backToMap: 'Back to levels',
    resultsTitle: 'Level result',
    correctCount: 'Correct',
    wrongCount: 'Wrong',
    percentage: 'Score',
    starsEarned: 'Stars',
    coinsEarned: 'Coins',
    xpEarned: 'XP',
    unlockedNext: 'New level unlocked! 🎉',
    tryAgain70: 'You need 70% to unlock the next level, try again',
    perfectMsg: 'Perfect! Every answer right!',
    greatMsg: 'Great work! Keep it up!',
    goodMsg: 'Good! You are getting there!',
    keepMsg: 'A good start, every try teaches you!',
    replay: 'Play again',
    rewardsTitle: 'Rewards',
    dailyReward: 'Daily reward',
    claim: 'Claim',
    claimed: 'Claimed',
    dailyChallenge: 'Daily challenge',
    streak: 'Day streak',
    recoverHearts: 'Recover hearts ({n} 🪙)',
    heartsFull: 'Your hearts are full',
    myCharacters: 'My characters',
    buy: 'Unlock',
    owned: 'Unlocked',
    achievementsTitle: 'Achievements',
    parentTitle: 'Parent dashboard',
    pinPrompt: 'Enter the PIN',
    pinWrong: 'Wrong PIN',
    enter: 'Enter',
    levelsCompleted: 'Levels completed',
    successRate: 'Success rate',
    perSubject: 'Performance per subject',
    strengths: 'Strengths',
    weaknesses: 'Skills to improve',
    plays: 'Play count',
    overall: 'Overall progress',
    noneYet: 'Nothing yet',
    close: 'Close',
    sound: 'Sound effects',
    music: 'Music',
    language: 'Language',
    changePin: 'Change PIN',
    newPin: 'New PIN (4 digits)',
    save: 'Save',
    saved: 'Saved',
    resetProgress: 'Reset progress',
    resetWarn: 'All progress, stars and coins will be deleted. Are you sure?',
    confirm: 'Confirm',
    cancel: 'Cancel',
    resetDone: 'Progress reset',
    yes: 'True',
    no: 'False',
    tfTrue: 'True ✔',
    tfFalse: 'False ✘',
    typeMcq: 'Multiple choice',
    typeTf: 'True or false',
    typeFill: 'Fill the blank',
    typeMatch: 'Matching',
    typePicture: 'Picture quiz',
    typeWord: 'Word puzzle',
    typeNumber: 'Number puzzle',
    typeMemory: 'Memory game',
    typeDrag: 'Drag and order',
    typeOdd: 'Odd one out',
    memoryIntro: 'Flip two cards and match each picture with its twin',
    matchIntro: 'Tap a word on one side and its pair on the other',
    orderIntro: 'Tap the items in the right order',
    dragIntro: 'Put the items in the right order',
    fillPlaceholder: 'Type your answer',
    selectAll: 'Match every pair',
    answerFirst: 'Finish your answer first',
    band1: 'Beginner', band2: 'Easy', band3: 'Medium', band4: 'Hard', band5: 'Expert',
    achFirst: 'First step', achFirstD: 'Finish any level',
    achPerfect: 'Three stars', achPerfectD: 'Get 3 stars on a level',
    achCollector: 'Coin collector', achCollectorD: 'Collect 500 coins',
    achWorld: 'World champion', achWorldD: 'Finish every level of one world',
    achStreak: 'Steady learner', achStreakD: 'Play 3 days in a row',
    achHundred: 'Hundred answers', achHundredD: 'Answer 100 questions correctly',
    achAllWorlds: 'Explorer', achAllWorldsD: 'Play in all six worlds',
    achExpert: 'Expert', achExpertD: 'Finish a level 9 or 10',
    achDaily: 'Daily challenge', achDailyD: 'Finish the daily challenge',
    gotAchievement: 'New achievement: {n}',
    levelUnlocked: 'New level unlocked!',
    dailyDone: 'Daily challenge done, here are 50 coins',
    heartBack: 'You got a heart back ❤️',
    welcomeBack: 'Continue where you stopped',
    practiceTitle: 'Finish your levels',
    allDone: 'You finished every level in this world!',
    soundOff: 'Sound is off',
    soundOn: 'Sound is on',
    heartsWait: 'Your hearts come back in a few minutes, or recover them with coins in Rewards',
    recoverNow: 'Recover hearts ({n} 🪙)'
  }
};
var lang = 'ar';
function t(key, vars) {
  var s = (T[lang] && T[lang][key]) || (T.ar[key]) || key;
  if (vars) { Object.keys(vars).forEach(function (k) { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); }); }
  return s;
}
function pick(o) { return (o && (o[lang] || o.ar)) || ''; }

/* ------------------------------------------------------------------ */
/* 2. Data                                                             */
/* ------------------------------------------------------------------ */
var WORLDS = [
  { id: 'math',    icon: '🔢', cls: 'w-math',    color: '#2b6fe0', name: { ar: 'عالم الرياضيات', en: 'Math World' },        sub: { ar: 'جمع وطرح وضرب وأنماط', en: 'Add, subtract, multiply, patterns' } },
  { id: 'science', icon: '🔬', cls: 'w-science', color: '#139a63', name: { ar: 'عالم العلوم', en: 'Science World' },        sub: { ar: 'حيوانات ونباتات وجسم الإنسان والفضاء', en: 'Animals, plants, body, space' } },
  { id: 'arabic',  icon: '📖', cls: 'w-arabic',  color: '#e06f00', name: { ar: 'عالم العربية', en: 'Arabic World' },        sub: { ar: 'حروف وكلمات وقواعد', en: 'Letters, words and grammar' } },
  { id: 'english', icon: '🔤', cls: 'w-english', color: '#5b21b6', name: { ar: 'عالم الإنجليزية', en: 'English World' },     sub: { ar: 'مفردات وتهجئة وقواعد', en: 'Vocabulary, spelling, grammar' } },
  { id: 'gk',      icon: '🌍', cls: 'w-gk',      color: '#d6336c', name: { ar: 'معلومات عامة', en: 'General Knowledge' },    sub: { ar: 'جغرافيا وعواصم وعالم', en: 'Geography, capitals, the world' } },
  { id: 'logic',   icon: '🧩', cls: 'w-logic',   color: '#0e7490', name: { ar: 'عالم الذكاء', en: 'Logic World' },          sub: { ar: 'ألغاز وأنماط وتفكير', en: 'Puzzles, patterns, thinking' } }
];
var AVATARS = ['🦊', '🐼', '🐯', '🦄', '🐨', '🐸', '🐙', '🦉', '🐝', '🐬', '🦁', '🐧'];
var CHARACTERS = [
  { id: 'lumo',      name: { ar: 'لومي', en: 'Lumo' },      cost: 0,   img: 'assets/mascot-lumo.svg' },
  { id: 'najm',      name: { ar: 'نجم', en: 'Najm' },       cost: 400, img: 'assets/mascot-najm.svg' },
  { id: 'zaghloul',  name: { ar: 'زغلول', en: 'Zaghloul' }, cost: 900, img: 'assets/mascot-zaghloul.svg' }
];
var TYPE_LABEL = { mcq: 'typeMcq', tf: 'typeTf', fill: 'typeFill', match: 'typeMatch', picture: 'typePicture', word: 'typeWord', number: 'typeNumber', memory: 'typeMemory', drag: 'typeDrag', odd: 'typeOdd' };
var ACHIEVEMENTS = [
  { id: 'first',     icon: '🌟', name: 'achFirst',     desc: 'achFirstD' },
  { id: 'perfect',   icon: '⭐', name: 'achPerfect',   desc: 'achPerfectD' },
  { id: 'collector', icon: '🪙', name: 'achCollector', desc: 'achCollectorD' },
  { id: 'world',     icon: '🏆', name: 'achWorld',     desc: 'achWorldD' },
  { id: 'streak',    icon: '🔥', name: 'achStreak',    desc: 'achStreakD' },
  { id: 'hundred',   icon: '💯', name: 'achHundred',   desc: 'achHundredD' },
  { id: 'allworlds', icon: '🧭', name: 'achAllWorlds', desc: 'achAllWorldsD' },
  { id: 'expert',    icon: '🎓', name: 'achExpert',    desc: 'achExpertD' },
  { id: 'daily',     icon: '📅', name: 'achDaily',     desc: 'achDailyD' }
];
var BANDS = ['band1', 'band1', 'band2', 'band2', 'band3', 'band3', 'band4', 'band4', 'band5', 'band5'];

/* ------------------------------------------------------------------ */
/* 3. State                                                            */
/* ------------------------------------------------------------------ */
var KEY = 'funlearn_state_v1';
var DEFAULT_STATE = {
  v: 1, lang: 'ar', name: '', avatar: '🦊', character: 'lumo',
  coins: 0, xp: 0, hearts: 5, heartsTs: 0,
  unlocked: { math: 1, science: 1, arabic: 1, english: 1, gk: 1, logic: 1 },
  stars: {}, best: {}, completed: {},
  plays: 0, results: [], correctTotal: 0, wrongTotal: 0, worldsTried: [],
  achievements: [], characters: ['lumo'],
  daily: { date: '', claimed: false, world: '', level: 1, done: false },
  streak: { count: 0, last: '' },
  pin: '1234', sound: false, music: false
};
var state = load();

function clone(o) { return JSON.parse(JSON.stringify(o)); }
function load() {
  var s = clone(DEFAULT_STATE);
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var p = JSON.parse(raw);
      Object.keys(p || {}).forEach(function (k) { if (p[k] !== undefined && p[k] !== null) s[k] = p[k]; });
    }
  } catch (e) { /* storage blocked: run in memory */ }
  if (!s.unlocked || typeof s.unlocked !== 'object') s.unlocked = clone(DEFAULT_STATE.unlocked);
  if (!Array.isArray(s.results)) s.results = [];
  if (!Array.isArray(s.achievements)) s.achievements = [];
  if (!Array.isArray(s.characters) || !s.characters.length) s.characters = ['lumo'];
  return s;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}
function todayKey() {
  var d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function key(world, level) { return world + '-' + level; }
function starsFor(world, level) { return state.stars[key(world, level)] || 0; }
function isUnlocked(world, level) { return level <= (state.unlocked[world] || 1); }
function completedCount(world) {
  var n = 0;
  for (var i = 1; i <= 10; i++) if (state.completed[key(world, i)]) n++;
  return n;
}
function totalStars() { return Object.keys(state.stars).reduce(function (a, k) { return a + state.stars[k]; }, 0); }
function totalCompleted() {
  var n = 0;
  for (var i = 1; i <= 10; i++) WORLDS.forEach(function (w) { if (state.completed[key(w.id, i)]) n++; });
  return n;
}

/* ------------------------------------------------------------------ */
/* 4. Small helpers                                                    */
/* ------------------------------------------------------------------ */
function $(sel, root) { return (root || document).querySelector(sel); }
function el(tag, cls, html) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
}
function shuffle(a) {
  var arr = a.slice();
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}
function norm(s) {
  return String(s == null ? '' : s)
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
    .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}
function toast(msg) {
  var box = $('#toast');
  box.textContent = msg;
  box.classList.add('show');
  clearTimeout(box._tm);
  box._tm = setTimeout(function () { box.classList.remove('show'); }, 2600);
}
function bump(node) {
  if (!node) return;
  node.classList.remove('pop');
  void node.offsetWidth;
  node.classList.add('pop');
}

/* ------------------------------------------------------------------ */
/* 5. Sound (all generated, nothing downloaded)                        */
/* ------------------------------------------------------------------ */
var Audio_ = { ctx: null, musicTimer: null };
function actx() {
  if (!Audio_.ctx) {
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    Audio_.ctx = new C();
  }
  if (Audio_.ctx.state === 'suspended') Audio_.ctx.resume();
  return Audio_.ctx;
}
function tone(freq, start, dur, type, gain) {
  var c = actx(); if (!c) return;
  var o = c.createOscillator(), g = c.createGain();
  o.type = type || 'sine';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, c.currentTime + start);
  g.gain.exponentialRampToValueAtTime(gain || 0.16, c.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  o.connect(g); g.connect(c.destination);
  o.start(c.currentTime + start); o.stop(c.currentTime + start + dur + 0.02);
}
function sfx(name) {
  if (!state.sound) return;
  switch (name) {
    case 'correct': tone(660, 0, .12, 'triangle'); tone(880, .1, .16, 'triangle'); break;
    case 'wrong': tone(300, 0, .16, 'sawtooth', .1); tone(220, .12, .2, 'sawtooth', .1); break;
    case 'coin': tone(1046, 0, .08, 'square', .1); tone(1318, .07, .12, 'square', .1); break;
    case 'unlock': tone(523, 0, .12); tone(659, .1, .12); tone(784, .2, .18); break;
    case 'win': [523, 659, 784, 1046].forEach(function (f, i) { tone(f, i * .12, .22, 'triangle'); }); break;
    case 'tap': tone(440, 0, .05, 'sine', .06); break;
  }
}
function musicOn() {
  if (!state.music || Audio_.musicTimer) return;
  var notes = [523, 587, 659, 784, 659, 587, 523, 440];
  var i = 0;
  Audio_.musicTimer = setInterval(function () {
    if (!state.music) { musicOff(); return; }
    tone(notes[i % notes.length], 0, .28, 'sine', .05);
    if (i % 4 === 0) tone(notes[i % notes.length] / 2, 0, .5, 'sine', .04);
    i++;
  }, 420);
}
function musicOff() {
  if (Audio_.musicTimer) { clearInterval(Audio_.musicTimer); Audio_.musicTimer = null; }
}

/* ------------------------------------------------------------------ */
/* 6. Router + top bar                                                 */
/* ------------------------------------------------------------------ */
var current = { screen: 'start', world: null, level: 1 };
function show(id) {
  Array.prototype.forEach.call(document.querySelectorAll('.screen'), function (s) { s.classList.remove('active'); });
  var s = document.getElementById('screen-' + id);
  if (s) s.classList.add('active');
  current.screen = id;
  $('#topbar').classList.toggle('hidden', id === 'start' || id === 'setup');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderHud();
}
function renderHud() {
  $('#hud-coins').innerHTML = '🪙<b>' + state.coins + '</b>';
  $('#hud-stars').innerHTML = '⭐<b>' + totalStars() + '</b>';
  $('#hud-hearts').innerHTML = '❤️<b>' + state.hearts + '</b>';
  $('#btn-sound').textContent = state.sound ? '🔊' : '🔈';
  $('#btn-lang').textContent = lang === 'ar' ? 'EN' : 'ع';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}
function setLang(next) {
  lang = next;
  state.lang = next; save();
  renderHud();
  var id = current.screen;
  if (id === 'start') renderStart();
  else if (id === 'setup') renderSetup();
  else if (id === 'dash') renderDash();
  else if (id === 'worlds') renderWorlds();
  else if (id === 'map') renderMap(current.world);
  else if (id === 'rewards') renderRewards();
  else if (id === 'parent') renderParent();
  else if (id === 'settings') renderSettings();
}
function mascotImg(cls) {
  var c = CHARACTERS.filter(function (x) { return x.id === state.character; })[0] || CHARACTERS[0];
  return '<img src="' + c.img + '" alt="' + pick(c.name) + '"' + (cls ? ' class="' + cls + '"' : '') + '>';
}

/* ------------------------------------------------------------------ */
/* 7. Start screen                                                     */
/* ------------------------------------------------------------------ */
function renderStart() {
  var s = $('#screen-start');
  s.innerHTML =
    '<div class="start-wrap">' +
      '<div class="logo"><span class="logo-mark">🎈</span><span class="logo-text">FunLearn</span></div>' +
      '<div class="tagline" dir="ltr">' + t('tagline') + '</div>' +
      '<div class="mascot-stage"><span class="mascot-halo"></span>' + mascotImg() + '</div>' +
      '<div class="welcome-line">' + t('welcome') + '</div>' +
      '<div class="start-actions">' +
        '<button class="btn btn-lg btn-green" id="btn-start-now">🎮 ' + t('start') + '</button>' +
        '<button class="btn btn-ghost" id="btn-lang-start">🌐 ' + t('langBtn') + '</button>' +
      '</div>' +
      '<div class="start-foot">' +
        '<button class="btn btn-sm btn-ghost" id="btn-parent-start">👨‍👩‍👧 ' + t('parentLink') + '</button>' +
        '<button class="btn btn-sm btn-ghost" id="btn-settings-start">⚙️ ' + t('settings') + '</button>' +
      '</div>' +
    '</div>';
  $('#btn-start-now').onclick = function () {
    actx(); sfx('tap');
    if (state.name) { renderDash(); show('dash'); } else { renderSetup(); show('setup'); }
  };
  $('#btn-lang-start').onclick = function () { setLang(lang === 'ar' ? 'en' : 'ar'); };
  $('#btn-parent-start').onclick = function () { renderParent(); show('parent'); };
  $('#btn-settings-start').onclick = function () { renderSettings(); show('settings'); };
}

/* ------------------------------------------------------------------ */
/* 8. Player setup                                                     */
/* ------------------------------------------------------------------ */
function renderSetup() {
  var s = $('#screen-setup');
  var avatars = AVATARS.map(function (a) {
    return '<button type="button" class="avatar-btn' + (a === state.avatar ? ' selected' : '') + '" data-av="' + a + '">' + a + '</button>';
  }).join('');
  var chars = CHARACTERS.map(function (c) {
    var owned = state.characters.indexOf(c.id) >= 0;
    var sel = state.character === c.id;
    return '<div class="char-card' + (sel ? ' selected' : '') + (owned ? '' : ' locked') + '" data-char="' + c.id + '">' +
      (owned ? '' : '<span class="lock">🔒</span>') +
      '<img src="' + c.img + '" alt="' + pick(c.name) + '">' +
      '<div class="char-name">' + pick(c.name) + '</div>' +
      '<div class="char-cost">' + (owned ? (sel ? '✓' : '') : t('charBuy', { n: c.cost })) + '</div>' +
    '</div>';
  }).join('');
  s.innerHTML =
    '<div class="card" style="margin-top:22px">' +
      '<h2>' + t('setupTitle') + '</h2>' +
      '<div class="setup-grid">' +
        '<div class="field"><label for="inp-name">' + t('nameLabel') + '</label>' +
          '<input id="inp-name" class="text-input" maxlength="14" placeholder="' + t('namePlaceholder') + '" value="' + (state.name || '') + '"></div>' +
        '<div class="field"><label>' + t('avatarLabel') + '</label><div class="avatar-grid">' + avatars + '</div></div>' +
        '<div class="field"><label>' + t('charLabel') + '</label><div class="char-grid">' + chars + '</div></div>' +
      '</div>' +
      '<div class="btn-row" style="margin-top:22px">' +
        '<button class="btn btn-lg btn-green" id="btn-setup-go">' + t('continueBtn') + ' 🚀</button>' +
      '</div>' +
    '</div>';
  Array.prototype.forEach.call(s.querySelectorAll('.avatar-btn'), function (b) {
    b.onclick = function () {
      state.avatar = b.getAttribute('data-av'); save(); sfx('tap');
      Array.prototype.forEach.call(s.querySelectorAll('.avatar-btn'), function (x) { x.classList.remove('selected'); });
      b.classList.add('selected');
    };
  });
  Array.prototype.forEach.call(s.querySelectorAll('.char-card'), function (b) {
    b.onclick = function () {
      var id = b.getAttribute('data-char');
      var c = CHARACTERS.filter(function (x) { return x.id === id; })[0];
      if (state.characters.indexOf(id) < 0) {
        if (state.coins < c.cost) { toast(t('noCoins')); return; }
        state.coins -= c.cost; state.characters.push(id); sfx('unlock');
      }
      state.character = id; save(); sfx('tap'); renderSetup();
    };
  });
  $('#btn-setup-go').onclick = function () {
    var v = ($('#inp-name').value || '').trim();
    if (!v) { toast(t('needName')); $('#inp-name').focus(); return; }
    state.name = v; save(); sfx('unlock');
    renderDash(); show('dash');
  };
}

/* ------------------------------------------------------------------ */
/* 9. Dashboard                                                        */
/* ------------------------------------------------------------------ */
function overallPercent() { return Math.round(totalCompleted() / 60 * 100); }
function renderDash() {
  var s = $('#screen-dash');
  var done = totalCompleted();
  s.innerHTML =
    '<div class="hero-card" style="margin-top:16px">' +
      '<div class="hero-avatar">' + state.avatar + '</div>' +
      '<div class="hero-info" style="flex:1">' +
        '<h2>' + t('hello', { name: state.name || '👋' }) + '</h2>' +
        '<div class="sub">' + (done ? t('welcomeBack') : t('welcome')) + '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + overallPercent() + '%"></div></div>' +
        '<div class="sub" style="margin-top:6px">' + overallPercent() + '% · ' + done + '/' + 60 + ' ' + t('levelsDone') + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="stat-row">' +
      '<div class="stat"><b>' + state.coins + '</b><span>🪙 ' + t('coins') + '</span></div>' +
      '<div class="stat"><b>' + totalStars() + '</b><span>⭐ ' + t('stars') + '</span></div>' +
      '<div class="stat"><b>' + state.hearts + '</b><span>❤️ ' + t('hearts') + '</span></div>' +
      '<div class="stat"><b>' + state.xp + '</b><span>⚡ ' + t('xp') + '</span></div>' +
    '</div>' +
    '<div class="action-grid">' +
      '<button class="action-tile" id="tile-play"><span class="ico">🎮</span>' + t('play') + '</button>' +
      '<button class="action-tile" id="tile-worlds"><span class="ico">🌐</span>' + t('chooseSubject') + '</button>' +
      '<button class="action-tile" id="tile-rewards"><span class="ico">🎁</span>' + t('rewards') + '</button>' +
      '<button class="action-tile" id="tile-ach"><span class="ico">🏅</span>' + t('achievements') + '</button>' +
    '</div>';
  $('#tile-play').onclick = function () { resumePlay(); };
  $('#tile-worlds').onclick = function () { renderWorlds(); show('worlds'); };
  $('#tile-rewards').onclick = function () { renderRewards(); show('rewards'); };
  $('#tile-ach').onclick = function () { renderAchievements(); show('rewards'); };
}
function resumePlay() {
  var w = null, lvl = 1;
  WORLDS.forEach(function (x) {
    if (w) return;
    var u = state.unlocked[x.id] || 1;
    if (u <= 10) { w = x.id; lvl = u; }
  });
  if (!w) { renderWorlds(); show('worlds'); return; }
  startLevel(w, lvl);
}

/* ------------------------------------------------------------------ */
/* 10. Worlds                                                          */
/* ------------------------------------------------------------------ */
function renderWorlds() {
  var s = $('#screen-worlds');
  var cards = WORLDS.map(function (w) {
    var done = completedCount(w.id);
    return '<button class="world-card ' + w.cls + '" data-world="' + w.id + '">' +
      '<span class="world-ico">' + w.icon + '</span>' +
      '<span class="world-name">' + pick(w.name) + '</span>' +
      '<span class="world-sub">' + pick(w.sub) + '</span>' +
      '<span class="world-prog"><i style="width:' + (done / 10 * 100) + '%"></i></span>' +
      '<span class="world-sub" style="display:block;margin-top:8px">' + done + '/10 · ⭐ ' + WORLDS.filter(function (x) { return x.id === w.id; }).length * 0 + starsInWorld(w.id) + '</span>' +
    '</button>';
  }).join('');
  s.innerHTML =
    '<div class="map-head"><button class="btn btn-sm btn-ghost" id="btn-back-dash">↩ ' + t('back') + '</button></div>' +
    '<h1>' + t('worldsTitle') + '</h1><p class="muted">' + t('worldsSub') + '</p>' +
    '<div class="worlds-grid">' + cards + '</div>';
  $('#btn-back-dash').onclick = function () { renderDash(); show('dash'); };
  Array.prototype.forEach.call(s.querySelectorAll('.world-card'), function (b) {
    b.onclick = function () { sfx('tap'); renderMap(b.getAttribute('data-world')); show('map'); };
  });
}
function starsInWorld(id) {
  var n = 0;
  for (var i = 1; i <= 10; i++) n += starsFor(id, i);
  return n;
}

/* ------------------------------------------------------------------ */
/* 11. Stage map                                                       */
/* ------------------------------------------------------------------ */
function renderMap(worldId) {
  var w = WORLDS.filter(function (x) { return x.id === worldId; })[0];
  if (!w) { renderWorlds(); show('worlds'); return; }
  current.world = worldId;
  var nodes = '';
  for (var i = 1; i <= 10; i++) {
    var unlocked = isUnlocked(worldId, i);
    var st = starsFor(worldId, i);
    var cls = !unlocked ? 'locked' : (st > 0 ? 'done' : (i === (state.unlocked[worldId] || 1) ? 'current' : ''));
    nodes += '<div class="map-node">' +
      '<button class="node-btn ' + cls + '" data-level="' + i + '"' + (unlocked ? '' : ' disabled') + '>' +
        '<span class="node-label">' + t(BANDS[i - 1]) + '</span>' +
        (unlocked ? i : '🔒') +
        '<span class="node-stars">' + (st ? '★★★'.slice(0, st) : '') + '</span>' +
      '</button></div>';
  }
  $('#screen-map').innerHTML =
    '<div class="map-head"><button class="btn btn-sm btn-ghost" id="btn-back-worlds">↩ ' + t('back') + '</button>' +
      '<span class="pill">' + w.icon + ' ' + pick(w.name) + '</span>' +
      '<span class="pill">⭐ ' + starsInWorld(worldId) + '/30</span></div>' +
    '<h1 style="font-size:clamp(22px,4.4vw,30px)">' + pick(w.name) + '</h1>' +
    '<p class="muted">' + t('worldsSub') + '</p>' +
    '<div class="map-path">' + nodes + '</div>';
  $('#btn-back-worlds').onclick = function () { renderWorlds(); show('worlds'); };
  Array.prototype.forEach.call($('#screen-map').querySelectorAll('.node-btn'), function (b) {
    b.onclick = function () {
      var lv = parseInt(b.getAttribute('data-level'), 10);
      if (!isUnlocked(worldId, lv)) { toast(t('lockedMsg')); return; }
      startLevel(worldId, lv);
    };
  });
}

/* ------------------------------------------------------------------ */
/* 12. Hearts                                                          */
/* ------------------------------------------------------------------ */
var HEART_MS = 150 * 1000; /* one heart back every 2.5 minutes */
function regenHearts() {
  if (state.hearts >= 5) { state.heartsTs = Date.now(); return false; }
  if (!state.heartsTs) { state.heartsTs = Date.now(); return false; }
  var gained = Math.floor((Date.now() - state.heartsTs) / HEART_MS);
  if (gained > 0) {
    var before = state.hearts;
    state.hearts = Math.min(5, state.hearts + gained);
    state.heartsTs = Date.now();
    save();
    if (state.hearts > before) { toast(t('heartBack')); return true; }
  }
  return false;
}

/* ------------------------------------------------------------------ */
/* 13. Game engine                                                     */
/* ------------------------------------------------------------------ */
var game = null;
var BANK = window.FUNLEARN_QUESTIONS || {};

function startLevel(world, level) {
  if (!isUnlocked(world, level)) { toast(t('lockedMsg')); return; }
  regenHearts();
  if (state.hearts <= 0) { toast(t('outOfHearts')); renderRewards(); show('rewards'); return; }
  var pool = (BANK[world] && BANK[world][level - 1]) || [];
  if (!pool.length) { toast('No questions'); return; }
  game = {
    world: world, level: level, qs: shuffle(pool), idx: 0,
    correct: 0, wrong: 0, locked: false, penalized: false,
    hintRemoveUsed: false, hintFactUsed: false, hintLetterUsed: false,
    coins: 0, xp: 0
  };
  if (state.worldsTried.indexOf(world) < 0) { state.worldsTried.push(world); save(); }
  renderGame(); show('game');
}

function heartsHtml() {
  var out = '';
  for (var i = 0; i < 5; i++) out += '<span class="' + (i < state.hearts ? '' : 'lost') + '">❤️</span>';
  return out;
}

function renderGame() {
  var g = game;
  if (!g) return;
  var q = g.qs[g.idx];
  g.locked = false; g.penalized = false;
  g.hintRemoveUsed = false; g.hintFactUsed = false; g.hintLetterUsed = false;

  var prompt = lang === 'ar' ? q.ar : q.en;
  var s = $('#screen-game');
  s.innerHTML =
    '<div class="game-wrap">' +
      '<div class="q-head">' +
        '<div class="hearts" id="g-hearts">' + heartsHtml() + '</div>' +
        '<div class="q-progress"><i style="width:' + (g.idx / 10 * 100) + '%"></i></div>' +
        '<div class="q-count">' + (g.idx + 1) + '/' + 10 + '</div>' +
      '</div>' +
      '<div class="q-card">' +
        '<div class="q-type">' + t(TYPE_LABEL[q.t] || 'typeMcq') + '</div>' +
        '<div class="q-prompt">' + prompt + '</div>' +
        '<div class="q-body" id="g-body"></div>' +
        '<div class="hint-bar" id="g-hints"></div>' +
        '<div id="g-hinttext"></div>' +
        '<div id="g-feedback"></div>' +
        '<div class="game-actions" id="g-actions"></div>' +
      '</div>' +
    '</div>';

  var body = $('#g-body');
  if (q.t === 'mcq' || q.t === 'odd' || q.t === 'picture') renderChoice(q, body);
  else if (q.t === 'tf') renderTF(q, body);
  else if (q.t === 'fill') renderFill(q, body);
  else if (q.t === 'match') renderMatch(q, body);
  else if (q.t === 'word') renderWord(q, body);
  else if (q.t === 'number') renderNumber(q, body);
  else if (q.t === 'drag') renderDrag(q, body);
  else if (q.t === 'memory') renderMemory(q, body);
  else renderChoice(q, body);

  renderHints(q);
}

function renderHints(q) {
  var box = $('#g-hints');
  if (!box) return;
  box.innerHTML = '';
  var canRemove = (q.t === 'mcq' || q.t === 'odd' || q.t === 'picture');
  var canLetter = (q.t === 'fill' || q.t === 'word');
  if (canRemove) {
    var b1 = el('button', 'hint-btn', '✂️ ' + t('hintRemove', { n: 10 }));
    b1.onclick = function () { useHint('remove', q, b1); };
    box.appendChild(b1);
  }
  var b2 = el('button', 'hint-btn', '💡 ' + t('hintFact', { n: 5 }));
  b2.onclick = function () { useHint('fact', q, b2); };
  box.appendChild(b2);
  if (canLetter) {
    var b3 = el('button', 'hint-btn', '🔤 ' + t('hintLetter', { n: 8 }));
    b3.onclick = function () { useHint('letter', q, b3); };
    box.appendChild(b3);
  }
}

function useHint(kind, q, btn) {
  if (!game || game.locked) return;
  var cost = kind === 'remove' ? 10 : (kind === 'fact' ? 5 : 8);
  if (state.coins < cost) { toast(t('noCoins')); return; }
  if (kind === 'remove' && game.hintRemoveUsed) return;
  if (kind === 'fact' && game.hintFactUsed) return;
  if (kind === 'letter' && game.hintLetterUsed) return;
  state.coins -= cost;
  if (kind === 'remove') game.hintRemoveUsed = true;
  if (kind === 'fact') game.hintFactUsed = true;
  if (kind === 'letter') game.hintLetterUsed = true;
  save(); renderHud(); sfx('coin');
  var box = $('#g-hinttext');
  if (kind === 'remove') {
    var wrongs = [];
    q.o.forEach(function (_, i) { if (i !== q.ai) wrongs.push(i); });
    shuffle(wrongs).slice(0, 2).forEach(function (i) {
      var node = $('#g-body .options').children[i];
      if (node) { node.classList.add('dimmed'); node.disabled = true; }
    });
    box.innerHTML = '<div class="hint-text">✂️ ' + (lang === 'ar' ? 'شيلنا اختيارين غلط، باقي اختيارين!' : 'Two wrong answers removed, two left!') + '</div>';
  } else if (kind === 'fact') {
    box.innerHTML = '<div class="hint-text">💡 ' + (q.ea || '') + '</div>';
  } else {
    var word = q.t === 'fill' ? (q.answers && q.answers[0] || '') : q.word;
    var first = String(word).charAt(0);
    box.innerHTML = '<div class="hint-text">🔤 ' + (lang === 'ar' ? 'الإجابة تبدأ بحرف: ' : 'The answer starts with: ') + '<b>' + first + '</b></div>';
  }
  btn.disabled = true;
}

/* ---- answer handling ---- */
function answer(isCorrect, chosen) {
  var g = game; if (!g || g.locked) return;
  g.locked = true;
  var q = g.qs[g.idx];
  if (isCorrect) {
    g.correct++; state.coins += 10; state.xp += 10; g.coins += 10; g.xp += 10;
    state.correctTotal = (state.correctTotal || 0) + 1;
    sfx('correct');
  } else {
    g.wrong++; state.wrongTotal = (state.wrongTotal || 0) + 1;
    state.hearts = Math.max(0, state.hearts - 1);
    if (!state.heartsTs) state.heartsTs = Date.now();
    sfx('wrong');
  }
  save(); renderHud();
  var hEl = $('#g-hearts'); if (hEl) hEl.innerHTML = heartsHtml();
  showFeedback(isCorrect, q);
  var acts = $('#g-actions');
  acts.innerHTML = '';
  var next = el('button', 'btn ' + (isCorrect ? 'btn-green' : 'btn-orange'), (g.idx === 9 || state.hearts <= 0) ? t('finish') + ' 🏁' : t('next') + ' ➡');
  next.onclick = function () { advance(); };
  acts.appendChild(next);
  Array.prototype.forEach.call(document.querySelectorAll('#g-body button, #g-body input'), function (b) { b.disabled = true; });
  Array.prototype.forEach.call(document.querySelectorAll('.hint-btn'), function (b) { b.disabled = true; });
}

function penalize() {
  var g = game; if (!g || g.penalized || g.locked) return;
  g.penalized = true;
  g.wrong++; state.wrongTotal = (state.wrongTotal || 0) + 1;
  state.hearts = Math.max(0, state.hearts - 1);
  if (!state.heartsTs) state.heartsTs = Date.now();
  save(); renderHud(); sfx('wrong');
  var hEl = $('#g-hearts'); if (hEl) hEl.innerHTML = heartsHtml();
  if (state.hearts <= 0) {
    game.locked = true;
    showFeedback(false, game.qs[game.idx]);
    var acts = $('#g-actions'); acts.innerHTML = '';
    var b = el('button', 'btn btn-orange', t('finish') + ' 🏁');
    b.onclick = function () { advance(); };
    acts.appendChild(b);
  }
}

function correctAnswerText(q) {
  if (q.t === 'mcq' || q.t === 'odd' || q.t === 'picture') return q.o[q.ai];
  if (q.t === 'tf') return q.ai === 0 ? t('tfTrue') : t('tfFalse');
  if (q.t === 'fill') return (q.answers && q.answers[0]) || '';
  if (q.t === 'word') return q.word;
  if (q.t === 'match') return q.pairs.map(function (p) { return p[0] + ' = ' + p[1]; }).join(' · ');
  if (q.t === 'number') return q.nums.slice().sort(function (a, b) { return parseFloat(a) - parseFloat(b); })[q.dir === 'desc' ? 'reverse' : 'slice']().join(' → ');
  if (q.t === 'drag') return q.items.join(' → ');
  if (q.t === 'memory') return '✔';
  return '';
}

function showFeedback(isCorrect, q) {
  var box = $('#g-feedback');
  if (!box) return;
  var msgs = isCorrect ? ['correct', 'correct2', 'correct3'] : ['wrong', 'wrong2', 'wrong3'];
  var msg = t(msgs[Math.floor(Math.random() * msgs.length)]);
  var extra = '';
  if (!isCorrect) {
    var ca = correctAnswerText(q);
    if (ca && q.t !== 'memory') extra = '<div class="fb-exp"><b>' + t('answerWas', { a: ca }) + '</b></div>';
  }
  box.innerHTML = '<div class="feedback ' + (isCorrect ? 'good' : 'bad') + '">' +
    '<div class="fb-ico">' + (isCorrect ? '🎉' : '💛') + '</div>' +
    '<div><div class="fb-msg">' + msg + '</div>' +
    (q.ea ? '<div class="fb-exp">' + (lang === 'ar' ? q.ea : (q.ee || q.ea)) + '</div>' : '') +
    extra + '</div></div>';
}

function advance() {
  var g = game; if (!g) return;
  if (state.hearts <= 0) { finishLevel(true); return; }
  g.idx++;
  if (g.idx >= g.qs.length) { finishLevel(false); return; }
  renderGame();
}

/* ---- question renderers ---- */
function renderChoice(q, body) {
  var wrap = el('div', 'options');
  q.o.forEach(function (opt, i) {
    var b = el('button', 'opt');
    b.type = 'button';
    b.innerHTML = (q.t === 'picture') ? '<span class="opt-emoji">' + opt + '</span>' : String(opt);
    b.onclick = function () {
      if (game.locked) return;
      Array.prototype.forEach.call(wrap.children, function (x) { x.disabled = true; });
      b.classList.add('picked');
      if (i === q.ai) { b.classList.add('right'); }
      else {
        b.classList.add('wrong');
        if (wrap.children[q.ai]) wrap.children[q.ai].classList.add('right');
      }
      answer(i === q.ai, opt);
    };
    wrap.appendChild(b);
  });
  body.appendChild(wrap);
}

function renderTF(q, body) {
  var row = el('div', 'tf-row');
  [t('tfTrue'), t('tfFalse')].forEach(function (label, i) {
    var b = el('button', 'btn tf-btn ' + (i === 0 ? 'btn-green' : 'btn-orange'), label);
    b.type = 'button';
    b.onclick = function () {
      if (game.locked) return;
      var ok = (i === q.ai);
      b.style.outline = ok ? '4px solid #39d98a' : '4px solid #ff5d5d';
      answer(ok, label);
    };
    row.appendChild(b);
  });
  body.appendChild(row);
}

function renderFill(q, body) {
  var row = el('div', 'fill-row');
  var inp = document.createElement('input');
  inp.className = 'text-input'; inp.type = 'text'; inp.placeholder = t('fillPlaceholder');
  inp.setAttribute('autocomplete', 'off');
  var btn = el('button', 'btn btn-green', t('check'));
  btn.type = 'button';
  function check() {
    if (game.locked) return;
    var v = norm(inp.value);
    if (!v) { toast(t('answerFirst')); return; }
    var ok = (q.answers || []).some(function (a) { return norm(a) === v; });
    inp.style.borderColor = ok ? '#39d98a' : '#ff5d5d';
    answer(ok, inp.value);
  }
  btn.onclick = check;
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  row.appendChild(inp); row.appendChild(btn);
  body.appendChild(row);
  setTimeout(function () { if (window.innerWidth > 720) inp.focus(); }, 80);
}

function renderMatch(q, body) {
  var left = shuffle(q.pairs.map(function (p, i) { return { text: p[0], i: i }; }));
  var right = shuffle(q.pairs.map(function (p, i) { return { text: p[1], i: i }; }));
  var wrap = el('div', 'match-cols');
  var colA = el('div', 'match-col'), colB = el('div', 'match-col');
  var sel = null, done = 0;
  function mk(item, side) {
    var b = el('button', 'match-item', item.text);
    b.type = 'button';
    b.onclick = function () {
      if (game.locked || b.classList.contains('done')) return;
      if (side === 'a') {
        Array.prototype.forEach.call(colA.children, function (x) { x.classList.remove('sel'); });
        b.classList.add('sel'); sel = { i: item.i, node: b }; sfx('tap');
        return;
      }
      if (!sel) { toast(t('matchIntro')); return; }
      if (sel.i === item.i) {
        sel.node.classList.remove('sel'); sel.node.classList.add('done');
        b.classList.add('done'); sel = null; done++; sfx('correct');
        if (done === q.pairs.length) answer(true);
      } else {
        b.classList.add('err'); var sn = sel.node; sel = null;
        setTimeout(function () { b.classList.remove('err'); if (sn) sn.classList.remove('sel'); }, 500);
        penalize();
      }
    };
    return b;
  }
  left.forEach(function (x) { colA.appendChild(mk(x, 'a')); });
  right.forEach(function (x) { colB.appendChild(mk(x, 'b')); });
  wrap.appendChild(colA); wrap.appendChild(colB);
  body.appendChild(wrap);
  var hint = el('p', 'muted', t('matchIntro'));
  hint.style.marginTop = '10px';
  body.appendChild(hint);
}

function renderWord(q, body) {
  var letters = shuffle(q.letters);
  var built = [];
  var bank = el('div', 'tile-bank');
  var slots = el('div', 'slots');
  function paint() {
    slots.innerHTML = '';
    for (var i = 0; i < q.letters.length; i++) {
      var s = el('div', 'slot' + (built[i] ? ' filled' : ''), built[i] ? built[i].ch : '');
      s.onclick = function (idx) { return function () { if (game.locked) return; var it = built[idx]; if (!it) return; it.node.classList.remove('used'); built.splice(idx, 1); paint(); }; }(i);
      slots.appendChild(s);
    }
  }
  letters.forEach(function (ch) {
    var b = el('button', 'tile', ch); b.type = 'button';
    b.onclick = function () {
      if (game.locked || b.classList.contains('used') || built.length >= q.letters.length) return;
      b.classList.add('used'); built.push({ ch: ch, node: b }); sfx('tap'); paint();
    };
    bank.appendChild(b);
  });
  paint();
  var btn = el('button', 'btn btn-green', t('check')); btn.type = 'button';
  btn.onclick = function () {
    if (game.locked) return;
    if (built.length < q.letters.length) { toast(t('answerFirst')); return; }
    var word = built.map(function (x) { return x.ch; }).join('');
    var ok = norm(word) === norm(q.word);
    Array.prototype.forEach.call(slots.children, function (s) { s.classList.add(ok ? 'ok' : 'bad'); });
    answer(ok, word);
  };
  body.appendChild(bank); body.appendChild(slots);
  var row = el('div', 'btn-row'); row.style.marginTop = '12px'; row.appendChild(btn);
  body.appendChild(row);
}

function renderOrder(q, items, correctOrder, intro) {
  var body = $('#g-body');
  var chosen = [];
  var bank = el('div', 'chip-bank');
  var slots = el('div', 'slots');
  function paint() {
    slots.innerHTML = '';
    for (var i = 0; i < items.length; i++) {
      var c = chosen[i];
      var s = el('div', 'slot' + (c ? ' filled' : ''), c ? c.text : '');
      s.onclick = function (idx) { return function () {
        if (game.locked) return;
        var it = chosen[idx]; if (!it) return;
        it.node.classList.remove('used', 'selected'); it.node.style.display = '';
        chosen.splice(idx, 1); paint();
      }; }(i);
      slots.appendChild(s);
    }
  }
  items.forEach(function (text) {
    var b = el('button', 'chip', text); b.type = 'button';
    b.onclick = function () {
      if (game.locked || chosen.length >= items.length || b.classList.contains('used')) return;
      b.classList.add('used'); b.style.display = 'none';
      chosen.push({ text: text, node: b }); sfx('tap'); paint();
    };
    bank.appendChild(b);
  });
  paint();
  var btn = el('button', 'btn btn-green', t('check')); btn.type = 'button';
  btn.onclick = function () {
    if (game.locked) return;
    if (chosen.length < items.length) { toast(t('answerFirst')); return; }
    var ok = chosen.every(function (c, i) { return norm(c.text) === norm(correctOrder[i]); });
    Array.prototype.forEach.call(slots.children, function (s, i) { s.classList.add(norm(chosen[i].text) === norm(correctOrder[i]) ? 'ok' : 'bad'); });
    answer(ok, chosen.map(function (c) { return c.text; }).join(' → '));
  };
  body.appendChild(el('p', 'muted', intro));
  body.appendChild(bank); body.appendChild(slots);
  var row = el('div', 'btn-row'); row.style.marginTop = '12px'; row.appendChild(btn);
  body.appendChild(row);
}

function renderNumber(q, body) {
  var nums = q.nums.slice();
  var ordered = nums.slice().sort(function (a, b) { return parseFloat(a) - parseFloat(b); });
  if (q.dir === 'desc') ordered.reverse();
  renderOrder(q, shuffle(nums), ordered, t('orderIntro'));
}

function renderDrag(q, body) {
  renderOrder(q, shuffle(q.items), q.items, t('dragIntro'));
}

function renderMemory(q, body) {
  var deck = shuffle(q.em.concat(q.em));
  var grid = el('div', 'memory-grid');
  var cols = deck.length <= 6 ? 3 : (deck.length <= 8 ? 4 : 5);
  grid.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';
  var first = null, matched = 0, busy = false;
  deck.forEach(function (emo) {
    var b = el('button', 'mem-card', '<span>' + emo + '</span>');
    b.type = 'button';
    b.setAttribute('data-emo', emo);
    b.onclick = function () {
      if (game.locked || busy || b.classList.contains('flipped') || b.classList.contains('matched')) return;
      b.classList.add('flipped'); sfx('tap');
      if (!first) { first = b; return; }
      if (first === b) return;
      if (first.getAttribute('data-emo') === emo) {
        first.classList.add('matched'); b.classList.add('matched');
        first = null; matched++; sfx('correct');
        if (matched === q.em.length) answer(true);
      } else {
        busy = true;
        var a = first; first = null;
        setTimeout(function () {
          a.classList.remove('flipped'); b.classList.remove('flipped'); busy = false;
        }, 700);
        penalize();
      }
    };
    grid.appendChild(b);
  });
  body.appendChild(el('p', 'muted', t('memoryIntro')));
  body.appendChild(grid);
}

/* ------------------------------------------------------------------ */
/* 14. Results                                                         */
/* ------------------------------------------------------------------ */
function finishLevel(failed) {
  var g = game;
  if (!g) return;
  var pct = Math.round(g.correct / g.qs.length * 100);
  var stars = failed ? 0 : (pct >= 90 ? 3 : (pct >= 70 ? 2 : (pct >= 50 ? 1 : 0)));
  var passed = pct >= 70 && !failed;
  var bonusCoins = (passed ? 20 : 0) + stars * 10;
  var bonusXp = passed ? 30 : 10;
  var unlockedNext = false;
  if (passed) {
    state.completed[key(g.world, g.level)] = true;
    if (g.level < 10) {
      var cur = state.unlocked[g.world] || 1;
      if (g.level + 1 > cur) { state.unlocked[g.world] = g.level + 1; unlockedNext = true; }
    }
  }
  var prevStars = state.stars[key(g.world, g.level)] || 0;
  if (stars > prevStars) state.stars[key(g.world, g.level)] = stars;
  if (pct > (state.best[key(g.world, g.level)] || 0)) state.best[key(g.world, g.level)] = pct;
  state.coins += bonusCoins;
  state.xp += bonusXp;
  state.plays++;
  state.results.push({ w: g.world, l: g.level, correct: g.correct, wrong: g.wrong, pct: pct, stars: stars, coins: g.coins + bonusCoins, xp: g.xp + bonusXp, ts: Date.now() });
  if (state.results.length > 200) state.results = state.results.slice(-200);

  var dailyCoins = 0;
  if (passed && state.daily && state.daily.world === g.world && state.daily.level === g.level && !state.daily.done) {
    state.daily.done = true; state.coins += 50; dailyCoins = 50;
    toast(t('dailyDone'));
  }
  checkAchievements();
  save();
  renderHud();
  if (unlockedNext) sfx('unlock');
  renderResults({ pct: pct, stars: stars, correct: g.correct, wrong: g.wrong, coins: bonusCoins, xp: bonusXp, unlockedNext: unlockedNext, failed: failed, world: g.world, level: g.level, dailyCoins: dailyCoins });
  show('results');
}

function renderResults(r) {
  var w = WORLDS.filter(function (x) { return x.id === r.world; })[0];
  var msg = r.failed ? t('outOfHearts')
    : (r.pct >= 90 ? t('perfectMsg') : (r.pct >= 70 ? t('greatMsg') : (r.pct >= 50 ? t('goodMsg') : t('keepMsg'))));
  var starsHtml = '';
  for (var i = 0; i < 3; i++) starsHtml += '<span class="' + (i < r.stars ? 'on' : '') + '">★</span>';
  $('#screen-results').innerHTML =
    '<div class="result-wrap">' +
      '<div class="result-card">' +
        '<div class="pill">' + w.icon + ' ' + pick(w.name) + ' · ' + t('level') + ' ' + r.level + '</div>' +
        '<h1 style="margin-top:10px">' + t('resultsTitle') + '</h1>' +
        '<div class="stars-earned" id="r-stars">' + starsHtml + '</div>' +
        '<div class="result-score">' + r.pct + '%</div>' +
        '<div class="encourage">' + msg + '</div>' +
        (r.unlockedNext ? '<div class="pill" style="background:#e8fbf1;color:#137a4c;margin-top:8px">🎉 ' + t('unlockedNext') + '</div>' : '') +
        (!r.failed && r.pct < 70 ? '<div class="muted" style="margin-top:8px">' + t('tryAgain70') + '</div>' : '') +
        '<div class="result-grid">' +
          '<div class="result-cell"><b>' + r.correct + '</b><span>' + t('correctCount') + '</span></div>' +
          '<div class="result-cell"><b>' + r.wrong + '</b><span>' + t('wrongCount') + '</span></div>' +
          '<div class="result-cell"><b>' + r.stars + '</b><span>⭐ ' + t('starsEarned') + '</span></div>' +
          '<div class="result-cell"><b>+' + r.coins + '</b><span>🪙 ' + t('coinsEarned') + '</span></div>' +
          '<div class="result-cell"><b>+' + r.xp + '</b><span>⚡ ' + t('xpEarned') + '</span></div>' +
        '</div>' +
        (state.hearts <= 0
          ? (state.coins >= 60
              ? '<div class="btn-row"><button class="btn btn-orange" id="r-hearts">❤️ ' + t('recoverNow', { n: 60 }) + '</button>' +
                '<button class="btn btn-ghost" id="r-map">🗺 ' + t('backToMap') + '</button></div>'
              : '<p class="muted">' + t('heartsWait') + '</p>' +
                '<div class="btn-row"><button class="btn btn-ghost" id="r-map">🗺 ' + t('backToMap') + '</button></div>')
          : '<div class="btn-row">' +
              '<button class="btn btn-green" id="r-replay">🔄 ' + t('replay') + '</button>' +
              '<button class="btn btn-ghost" id="r-map">🗺 ' + t('backToMap') + '</button>' +
            '</div>') +
      '</div>' +
    '</div>';
  var rep = $('#r-replay');
  if (rep) rep.onclick = function () { startLevel(r.world, r.level); };
  var rb = $('#r-hearts');
  if (rb) rb.onclick = function () {
    if (state.coins < 60) { toast(t('noCoins')); return; }
    state.coins -= 60; state.hearts = 5; save(); renderHud(); sfx('unlock');
    startLevel(r.world, r.level);
  };
  $('#r-map').onclick = function () { renderMap(r.world); show('map'); };
  if (r.stars === 3) { sfx('win'); confettiBurst(90); }
}

/* ------------------------------------------------------------------ */
/* 15. Achievements                                                    */
/* ------------------------------------------------------------------ */
function grant(id) {
  if (state.achievements.indexOf(id) >= 0) return false;
  state.achievements.push(id);
  var a = ACHIEVEMENTS.filter(function (x) { return x.id === id; })[0];
  if (a) toast(t('gotAchievement', { n: t(a.name) }));
  sfx('unlock');
  return true;
}
function checkAchievements() {
  if (state.plays > 0) grant('first');
  if (Object.keys(state.stars).some(function (k) { return state.stars[k] === 3; })) grant('perfect');
  if (state.coins >= 500) grant('collector');
  if (WORLDS.some(function (w) { return completedCount(w.id) >= 10; })) grant('world');
  if ((state.streak && state.streak.count >= 3) || (state.daily && state.daily.streakCount >= 3)) grant('streak');
  if ((state.correctTotal || 0) >= 100) grant('hundred');
  if ((state.worldsTried || []).length >= 6) grant('allworlds');
  if (state.results.some(function (r) { return r.pct >= 70 && r.l >= 9; })) grant('expert');
  if (state.daily && state.daily.done) grant('daily');
  save();
}

/* ------------------------------------------------------------------ */
/* 16. Rewards screen                                                  */
/* ------------------------------------------------------------------ */
function ensureDaily() {
  var today = todayKey();
  if (!state.daily || state.daily.date !== today) {
    var seed = 0;
    for (var i = 0; i < today.length; i++) seed = (seed * 31 + today.charCodeAt(i)) % 9973;
    var w = WORLDS[seed % WORLDS.length].id;
    var maxLv = state.unlocked[w] || 1;
    var lv = 1 + (seed % Math.min(5, maxLv));
    state.daily = { date: today, claimed: false, world: w, level: lv, done: false };
    save();
  }
  return state.daily;
}
function renderRewards() {
  ensureDaily();
  regenHearts();
  var d = state.daily;
  var dw = WORLDS.filter(function (x) { return x.id === d.world; })[0] || WORLDS[0];
  var chars = CHARACTERS.map(function (c) {
    var owned = state.characters.indexOf(c.id) >= 0;
    return '<div class="reward-card"><img src="' + c.img + '" alt="' + pick(c.name) + '" style="width:76px;height:76px">' +
      '<div class="char-name">' + pick(c.name) + '</div>' +
      (owned ? '<div class="pill" style="margin-top:6px">✓ ' + t('owned') + '</div>'
             : '<button class="btn btn-sm btn-yellow" data-buy="' + c.id + '" style="margin-top:8px">' + t('buy') + ' ' + c.cost + ' 🪙</button>') +
    '</div>';
  }).join('');
  var achCount = state.achievements.length;
  $('#screen-rewards').innerHTML =
    '<div class="map-head"><button class="btn btn-sm btn-ghost" id="btn-back-from-rewards">↩ ' + t('back') + '</button></div>' +
    '<h1>' + t('rewardsTitle') + '</h1>' +
    '<div class="stat-row">' +
      '<div class="stat"><b>' + state.coins + '</b><span>🪙 ' + t('coins') + '</span></div>' +
      '<div class="stat"><b>' + totalStars() + '</b><span>⭐ ' + t('stars') + '</span></div>' +
      '<div class="stat"><b>' + state.xp + '</b><span>⚡ ' + t('xp') + '</span></div>' +
      '<div class="stat"><b>' + state.hearts + '/5</b><span>❤️ ' + t('hearts') + '</span></div>' +
    '</div>' +
    '<div class="card"><h2>🎁 ' + t('dailyReward') + '</h2>' +
      '<p class="muted">' + t('streak') + ': ' + (state.streak.count || 0) + ' 🔥</p>' +
      (d.claimed
        ? '<span class="pill">✓ ' + t('claimed') + '</span>'
        : '<button class="btn btn-yellow" id="btn-claim">' + t('claim') + ' 30 🪙</button>') +
    '</div>' +
    '<div class="card"><h2>📅 ' + t('dailyChallenge') + '</h2>' +
      '<p class="muted">' + dw.icon + ' ' + pick(dw.name) + ' · ' + t('level') + ' ' + d.level + '</p>' +
      (d.done ? '<span class="pill">✓ ' + t('claimed') + '</span>'
              : '<button class="btn btn-purple" id="btn-daily">▶ ' + t('playLevel') + '</button>') +
    '</div>' +
    '<div class="card"><h2>❤️ ' + t('hearts') + '</h2>' +
      (state.hearts >= 5 ? '<span class="pill">' + t('heartsFull') + '</span>'
        : '<button class="btn btn-orange" id="btn-hearts">' + t('recoverHearts', { n: 60 }) + '</button>') +
    '</div>' +
    '<div class="card"><h2>🧸 ' + t('myCharacters') + '</h2><div class="rewards-grid">' + chars + '</div></div>' +
    '<div class="card"><h2>🏅 ' + t('achievementsTitle') + ' (' + achCount + '/' + ACHIEVEMENTS.length + ')</h2>' +
      '<div class="badge-list">' + ACHIEVEMENTS.map(function (a) {
        var got = state.achievements.indexOf(a.id) >= 0;
        return '<div class="badge' + (got ? ' got' : '') + '"><span class="b-ico">' + a.icon + '</span>' +
          '<div><b>' + t(a.name) + '</b><small>' + t(a.desc) + '</small></div></div>';
      }).join('') + '</div>' +
    '</div>';
  $('#btn-back-from-rewards').onclick = function () { renderDash(); show('dash'); };
  var claim = $('#btn-claim');
  if (claim) claim.onclick = function () {
    state.coins += 30;
    var last = state.streak.last, y = new Date(); y.setDate(y.getDate() - 1);
    var yKey = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
    state.streak.count = (last === yKey) ? (state.streak.count + 1) : 1;
    state.streak.last = todayKey();
    state.daily.claimed = true;
    checkAchievements(); save(); renderHud(); sfx('coin'); renderRewards();
  };
  var daily = $('#btn-daily');
  if (daily) daily.onclick = function () { startLevel(d.world, Math.min(d.level, state.unlocked[d.world] || 1)); };
  var hb = $('#btn-hearts');
  if (hb) hb.onclick = function () {
    if (state.coins < 60) { toast(t('noCoins')); return; }
    state.coins -= 60; state.hearts = 5; save(); renderHud(); sfx('unlock'); renderRewards();
  };
  Array.prototype.forEach.call($('#screen-rewards').querySelectorAll('[data-buy]'), function (b) {
    b.onclick = function () {
      var id = b.getAttribute('data-buy');
      var c = CHARACTERS.filter(function (x) { return x.id === id; })[0];
      if (state.coins < c.cost) { toast(t('noCoins')); return; }
      state.coins -= c.cost; state.characters.push(id); state.character = id;
      save(); renderHud(); sfx('unlock'); renderRewards();
    };
  });
}
function renderAchievements() { renderRewards(); }

/* ------------------------------------------------------------------ */
/* 17. Parent dashboard                                                */
/* ------------------------------------------------------------------ */
var parentOK = false;
function renderParent() {
  var s = $('#screen-parent');
  if (!parentOK) {
    s.innerHTML =
      '<div class="pin-box card">' +
        '<h2>👨‍👩‍👧 ' + t('parentTitle') + '</h2>' +
        '<p class="muted">' + t('pinPrompt') + '</p>' +
        '<input id="pin-in" class="text-input pin-input" type="password" inputmode="numeric" maxlength="4" autocomplete="off">' +
        '<div class="btn-row" style="margin-top:14px">' +
          '<button class="btn btn-green" id="pin-go">' + t('enter') + '</button>' +
          '<button class="btn btn-ghost" id="pin-cancel">' + t('cancel') + '</button>' +
        '</div>' +
      '</div>';
    var go = function () {
      var v = ($('#pin-in').value || '').trim();
      if (v === String(state.pin)) { parentOK = true; renderParent(); }
      else { toast(t('pinWrong')); $('#pin-in').value = ''; }
    };
    $('#pin-go').onclick = go;
    $('#pin-in').addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    $('#pin-cancel').onclick = function () { renderDash(); show('dash'); };
    return;
  }
  var answers = (state.correctTotal || 0) + (state.wrongTotal || 0);
  var rate = answers ? Math.round((state.correctTotal || 0) / answers * 100) : 0;
  var rows = WORLDS.map(function (w) {
    var rs = state.results.filter(function (r) { return r.w === w.id; });
    var c = rs.reduce(function (a, r) { return a + r.correct; }, 0);
    var wr = rs.reduce(function (a, r) { return a + r.wrong; }, 0);
    var tot = c + wr;
    var acc = tot ? Math.round(c / tot * 100) : 0;
    return { w: w, acc: acc, tot: tot, done: completedCount(w.id) };
  });
  var rated = rows.filter(function (r) { return r.tot >= 5; });
  var sorted = rated.slice().sort(function (a, b) { return b.acc - a.acc; });
  var strengths = sorted.slice(0, 2), weak = sorted.slice(-2).reverse();
  s.innerHTML =
    '<div class="map-head"><button class="btn btn-sm btn-ghost" id="btn-parent-back">↩ ' + t('back') + '</button>' +
      '<span class="pill">👨‍👩‍👧 ' + t('parentTitle') + '</span></div>' +
    '<div class="stat-row">' +
      '<div class="stat"><b>' + totalCompleted() + '/60</b><span>' + t('levelsCompleted') + '</span></div>' +
      '<div class="stat"><b>' + rate + '%</b><span>' + t('successRate') + '</span></div>' +
      '<div class="stat"><b>' + state.plays + '</b><span>' + t('plays') + '</span></div>' +
      '<div class="stat"><b>' + overallPercent() + '%</b><span>' + t('overall') + '</span></div>' +
    '</div>' +
    '<div class="card"><h2>📊 ' + t('perSubject') + '</h2>' +
      rows.map(function (r) {
        var col = r.acc >= 80 ? '#39d98a' : (r.acc >= 60 ? '#ffd93d' : '#ff9f1c');
        return '<div class="subject-row"><b>' + r.w.icon + ' ' + pick(r.w.name) + '</b>' +
          '<span class="val">' + (r.tot ? r.acc + '%' : '—') + '</span>' +
          '<div class="bar"><i style="width:' + (r.tot ? r.acc : 0) + '%;background:' + col + '"></i></div>' +
          '<span class="muted" style="grid-column:1/-1;font-size:12px">' + r.done + '/10 ' + t('levelsDone') + '</span></div>';
      }).join('') +
    '</div>' +
    '<div class="card"><h2>💪 ' + t('strengths') + ' / 🎯 ' + t('weaknesses') + '</h2>' +
      '<div class="strength-list">' +
        '<div class="mini-card"><h4>💪 ' + t('strengths') + '</h4><ul>' +
          (strengths.length ? strengths.map(function (r) { return '<li>' + pick(r.w.name) + ' — ' + r.acc + '%</li>'; }).join('') : '<li>' + t('noneYet') + '</li>') +
        '</ul></div>' +
        '<div class="mini-card"><h4>🎯 ' + t('weaknesses') + '</h4><ul>' +
          (weak.length ? weak.map(function (r) { return '<li>' + pick(r.w.name) + ' — ' + r.acc + '%</li>'; }).join('') : '<li>' + t('noneYet') + '</li>') +
        '</ul></div>' +
      '</div>' +
    '</div>';
  $('#btn-parent-back').onclick = function () { parentOK = false; renderDash(); show('dash'); };
}

/* ------------------------------------------------------------------ */
/* 18. Settings                                                        */
/* ------------------------------------------------------------------ */
function renderSettings() {
  var s = $('#screen-settings');
  s.innerHTML =
    '<div class="map-head"><button class="btn btn-sm btn-ghost" id="btn-set-back">↩ ' + t('back') + '</button></div>' +
    '<div class="card">' +
      '<h2>⚙️ ' + t('settings') + '</h2>' +
      '<div class="setting-row"><span>' + t('sound') + '</span>' +
        '<label class="switch"><input type="checkbox" id="sw-sound"' + (state.sound ? ' checked' : '') + '><span></span></label></div>' +
      '<div class="setting-row"><span>' + t('music') + '</span>' +
        '<label class="switch"><input type="checkbox" id="sw-music"' + (state.music ? ' checked' : '') + '><span></span></label></div>' +
      '<div class="setting-row"><span>' + t('language') + '</span>' +
        '<button class="btn btn-sm btn-ghost" id="sw-lang">' + (lang === 'ar' ? 'العربية' : 'English') + '</button></div>' +
      '<div class="setting-row"><span>👨‍👩‍👧 ' + t('parentTitle') + '</span>' +
        '<button class="btn btn-sm btn-ghost" id="sw-parent">' + t('enter') + '</button></div>' +
    '</div>' +
    '<div class="card">' +
      '<h3>🔒 ' + t('changePin') + '</h3>' +
      '<div class="fill-row" style="margin-top:8px">' +
        '<input id="new-pin" class="text-input" type="tel" inputmode="numeric" maxlength="4" placeholder="' + t('newPin') + '">' +
        '<button class="btn btn-green" id="save-pin">' + t('save') + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="card">' +
      '<h3>🧹 ' + t('resetProgress') + '</h3>' +
      '<p class="muted">' + t('resetWarn') + '</p>' +
      '<button class="btn btn-orange" id="btn-reset">' + t('resetProgress') + '</button>' +
    '</div>';
  $('#btn-set-back').onclick = function () { renderDash(); show('dash'); };
  $('#sw-sound').onchange = function (e) {
    state.sound = e.target.checked; save(); renderHud();
    if (state.sound) sfx('coin');
    toast(state.sound ? t('soundOn') : t('soundOff'));
  };
  $('#sw-music').onchange = function (e) {
    state.music = e.target.checked; save();
    if (state.music) { actx(); musicOn(); } else musicOff();
  };
  $('#sw-lang').onclick = function () { setLang(lang === 'ar' ? 'en' : 'ar'); };
  $('#sw-parent').onclick = function () { renderParent(); show('parent'); };
  $('#save-pin').onclick = function () {
    var v = ($('#new-pin').value || '').trim();
    if (!/^\d{4}$/.test(v)) { toast(t('newPin')); return; }
    state.pin = v; save(); toast(t('saved')); $('#new-pin').value = '';
  };
  $('#btn-reset').onclick = function () {
    if (this.getAttribute('data-armed') !== '1') {
      this.setAttribute('data-armed', '1');
      this.textContent = t('confirm') + ' ⚠️';
      return;
    }
    var keep = { lang: state.lang, pin: state.pin, sound: state.sound, music: state.music };
    state = clone(DEFAULT_STATE);
    Object.keys(keep).forEach(function (k) { state[k] = keep[k]; });
    save(); renderHud(); toast(t('resetDone'));
    renderStart(); show('start');
  };
}

/* ------------------------------------------------------------------ */
/* 19. Confetti                                                        */
/* ------------------------------------------------------------------ */
function confettiBurst(n) {
  var cv = $('#confetti'); if (!cv) return;
  var ctx = cv.getContext('2d');
  var W = cv.width = window.innerWidth, H = cv.height = window.innerHeight;
  var colors = ['#ffd93d', '#4aa8ff', '#39d98a', '#8b5cf6', '#ff7aa2', '#ff9f1c'];
  var parts = [];
  for (var i = 0; i < (n || 60); i++) {
    parts.push({
      x: W / 2 + (Math.random() - .5) * W * .5, y: H * .28 + (Math.random() - .5) * 80,
      vx: (Math.random() - .5) * 9, vy: -Math.random() * 9 - 3,
      s: 6 + Math.random() * 8, c: colors[Math.floor(Math.random() * colors.length)],
      r: Math.random() * Math.PI, vr: (Math.random() - .5) * .3, life: 120
    });
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    var alive = 0;
    parts.forEach(function (p) {
      if (p.life <= 0) return;
      alive++;
      p.vy += .28; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, p.life / 120);
      ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6);
      ctx.restore();
    });
    if (alive) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, W, H);
  }
  frame();
}

/* ------------------------------------------------------------------ */
/* 20. Boot                                                            */
/* ------------------------------------------------------------------ */
function boot() {
  lang = state.lang === 'en' ? 'en' : 'ar';
  regenHearts();
  renderHud();
  renderStart();
  show('start');
  ensureDaily();

  $('#btn-home').onclick = function () {
    if (game && current.screen === 'game') { if (!window.confirm(lang === 'ar' ? 'تخرج من المستوى؟ تقدمك في المستوى هيضيع.' : 'Leave this level? Your level progress will be lost.')) return; }
    if (state.name) { renderDash(); show('dash'); } else { renderStart(); show('start'); }
  };
  $('#btn-sound').onclick = function () {
    state.sound = !state.sound; save(); renderHud();
    if (state.sound) { actx(); sfx('coin'); toast(t('soundOn')); } else toast(t('soundOff'));
  };
  $('#btn-lang').onclick = function () { setLang(lang === 'ar' ? 'en' : 'ar'); };
  $('#btn-settings').onclick = function () { renderSettings(); show('settings'); };

  setInterval(function () { if (regenHearts()) { renderHud(); if (current.screen === 'rewards') renderRewards(); } }, 60000);
  window.addEventListener('resize', function () {
    var cv = $('#confetti'); if (cv) { cv.width = window.innerWidth; cv.height = window.innerHeight; }
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

})();
