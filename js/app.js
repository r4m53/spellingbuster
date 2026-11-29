import { lessons } from '../data/words.js';

const KEY = 'spelling-buster-progress-v2';
const LESSON_QUESTIONS = 15;
const LESSON_PASS_SCORE = 13;
const WEEKLY_GOAL = 1000;
const DEFAULT_AVATAR = { skin: '#c9855b', hair: '#3b2418', jersey: '#14213d', number: '7', accessory: 'none' };
const app = document.querySelector('#app');
const nav = document.querySelector('#main-nav');
const toggle = document.querySelector('.nav-toggle');
let progress = loadProgress();
let battle = null;
let previousRoute = '';
let previousRouteId = '';

function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data?.version === 2) {
      const defaults = freshProgress();
      const state = { ...defaults, ...data, avatar: { ...DEFAULT_AVATAR, ...data.avatar }, weekly: { ...defaults.weekly, ...(data.weekly || {}) }, certificates: { ...defaults.certificates, ...(data.certificates || {}) } };
      if (state.weekly.weekKey !== weekKey()) {
        const history = [...(state.weekly.history || []), { weekKey: state.weekly.weekKey, points: state.weekly.points || 0, battles: state.weekly.battles || 0 }].slice(-12);
        state.weekly = { weekKey: weekKey(), points: 0, questions: {}, battles: 0, history };
      }
      return state;
    }
  } catch {}
  try {
    const previous = JSON.parse(localStorage.getItem('spelling-buster-progress-v1'));
    if (previous?.version === 1) {
      const migrated = freshProgress();
      migrated.nickname = previous.nickname || migrated.nickname;
      migrated.avatar = { ...DEFAULT_AVATAR, ...(previous.avatar || {}) };
      migrated.words = previous.words || {};
      migrated.answers = previous.answers || 0;
      migrated.correct = previous.correct || 0;
      migrated.weekly = { ...migrated.weekly, ...(previous.weekly || {}) };
      migrated.certificates.weeks = previous.certificates?.weeks || [];
      return migrated;
    }
  } catch {}
  return freshProgress();
}
function weekKey(date = new Date()) {
  const monday = new Date(date); monday.setHours(0,0,0,0); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return `${monday.getFullYear()}-${String(monday.getMonth()+1).padStart(2,'0')}-${String(monday.getDate()).padStart(2,'0')}`;
}
function freshProgress() {
  return { version:2, nickname:'Word Buster', avatar:{ ...DEFAULT_AVATAR }, lessons:{}, words:{}, answers:0, correct:0,
    weekly:{ weekKey:weekKey(), points:0, questions:{}, battles:0, history:[] }, certificates:{ lessons:{}, weeks:[] } };
}
function save() { localStorage.setItem(KEY, JSON.stringify(progress)); }
function esc(value) { return String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function unlocked(index) { return index === 0 || (progress.lessons[lessons[index - 1].id]?.best || 0) >= LESSON_PASS_SCORE; }
function masteredWords() { return Object.values(progress.words).filter((w) => w.correct >= 2).length; }
function avatarSvg(size = 130) {
  const a = progress.avatar;
  return `<svg class="player-avatar" viewBox="0 0 180 180" width="${size}" height="${size}" role="img" aria-label="${esc(progress.nickname)}'s avatar"><circle cx="90" cy="90" r="86" fill="#d9f43b" stroke="#172033" stroke-width="7"/><path d="M39 167c5-36 23-52 51-52s46 16 51 52" fill="${a.jersey}" stroke="#172033" stroke-width="6"/><circle cx="90" cy="76" r="43" fill="${a.skin}" stroke="#172033" stroke-width="6"/><path d="M49 72c0-34 16-49 42-49 25 0 43 17 43 47-12-8-20-18-25-29-14 16-32 25-60 31z" fill="${a.hair}" stroke="#172033" stroke-width="5"/><circle cx="74" cy="78" r="4" fill="#172033"/><circle cx="106" cy="78" r="4" fill="#172033"/><path d="M77 96c8 7 18 7 26 0" fill="none" stroke="#172033" stroke-width="4" stroke-linecap="round"/>${a.accessory === 'glasses' ? '<path d="M59 73h27v17H59zm35 0h27v17H94zM86 79h8" fill="none" stroke="#172033" stroke-width="4"/>' : ''}${a.accessory === 'headband' ? '<path d="M51 56c23-11 52-13 79 0" fill="none" stroke="#ff654d" stroke-width="8"/>' : ''}<text x="90" y="157" text-anchor="middle" fill="#fff" font-family="Arial Black,sans-serif" font-size="25">${esc(a.number)}</text></svg>`;
}
function weeklyPercent() { return Math.min(100, Math.round(progress.weekly.points / WEEKLY_GOAL * 100)); }

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('is-open', !open);
});
window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
app.addEventListener('click', onClick);
app.addEventListener('submit', onSubmit);

function render() {
  nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false');
  const [route = 'home', id] = (location.hash.slice(1) || 'home').split('/');
  const enteringChallenge = ['battle','personal','review'].includes(route) && (previousRoute !== route || previousRouteId !== id);
  document.querySelectorAll('[data-route-link]').forEach((a) => a.classList.toggle('active', a.dataset.routeLink === route || (route === 'lesson' && a.dataset.routeLink === 'lessons') || (route === 'certificate' && a.dataset.routeLink === 'trophy')));
  if (route === 'lessons') app.innerHTML = lessonsView();
  else if (route === 'lesson') {
    const index = lessons.findIndex((lesson) => lesson.id === id);
    app.innerHTML = index >= 0 && unlocked(index) ? lessonView(lessons[index]) : homeView();
  } else if (route === 'review' && !hasMissedWords()) app.innerHTML = reviewEmptyView();
  else if (route === 'battle' || route === 'review' || route === 'personal') {
    const mode = route === 'battle' ? 'battle' : 'personal';
    if (!battle || enteringChallenge || battle.route !== mode || battle.lessonId !== id) battle = createBattle(mode, id);
    app.innerHTML = battleView();
  } else if (route === 'progress') app.innerHTML = progressView() + weeklyHistoryView();
  else if (route === 'trophy') app.innerHTML = trophyView();
  else if (route === 'certificate') app.innerHTML = certificateView(id);
  else if (route === 'player') app.innerHTML = playerView();
  else app.innerHTML = homeView();
  if (['battle','personal','review'].includes(route) && battle && !battle.done) {
    const current = battle.questions[battle.index]?.entry;
    const guide = current?.hero || lessons.find((lesson) => lesson.id === battle.lessonId)?.hero || lessons[0].hero;
    const header = app.querySelector('.battle-header');
    const label = header?.querySelector('.season-tag');
    const exit = header?.querySelector('.exit-link');
    if (route === 'personal' || route === 'review') {
      if (label) label.textContent = 'Personal training';
      if (exit) exit.href = '#progress';
    }
    if (header && guide) {
      const companion = document.createElement('div'); companion.className = 'battle-guide';
      companion.innerHTML = `<img src="${guide.image}" alt=""><span>With ${esc(guide.name)}</span>`;
      header.insertBefore(companion, exit || null);
    }
  }
  document.title = `${['battle','personal','review'].includes(route) ? 'Spelling Challenge' : route === 'trophy' ? 'Trophy Room' : route === 'player' ? 'Player Profile' : 'Spelling Buster'} · Word League`;
  app.focus({ preventScroll: true });
  app.querySelector('#answer-input')?.focus({ preventScroll: true });
  previousRoute = route; previousRouteId = id;
}

function homeView() {
  const nextIndex = Math.min(lessons.length - 1, lessons.findIndex((_, i) => !unlocked(i)) < 0 ? lessons.length - 1 : lessons.findIndex((_, i) => !unlocked(i)));
  const next = lessons[nextIndex];
  const accuracy = progress.answers ? Math.round(progress.correct / progress.answers * 100) : 0;
  const weeklyAward = progress.certificates.weeks.some((award) => award.weekKey === progress.weekly.weekKey);
  return `<section class="hero shell"><div class="hero-copy"><span class="season-tag">Season 01 - Spelling Bee Camp</span><p class="greeting">Ready to train, ${esc(progress.nickname)}?</p><h1>Spell it.<br><em>Own it.</em></h1><p>Learn fifteen words at a time, then prove what you know in a 15-question spelling challenge.</p><div class="button-row"><a class="button button-primary" href="#lesson/${next.id}">Start lesson ${next.number}</a><a class="text-link" href="#lessons">Browse all lessons</a></div></div><aside class="hero-board"><span class="score-top"><b>YOUR PLAYER</b><b>${lessons.length} LESSONS</b></span>${avatarSvg(150)}<div class="hero-player-copy"><strong>${esc(progress.nickname)}</strong><span>Training with ${esc(next.hero.name)}</span><a href="#player">Customize avatar</a></div><img class="hero-companion" src="${next.hero.image}" alt="${esc(next.hero.name)}"></aside></section>
  <section class="weekly-mission shell"><div><span class="eyebrow">Weekly spelling mission</span><h2>${weeklyAward ? 'Weekly certificate earned!' : `${progress.weekly.points} / ${WEEKLY_GOAL} points`}</h2><p>Earn points by answering challenge questions correctly. Your mission resets every Monday.</p><div class="mission-track"><span style="width:${weeklyPercent()}%"></span></div></div><a class="button button-secondary" href="#trophy">${weeklyAward ? 'View trophy room' : 'See certificates'}</a></section>
  <section class="stats-row shell"><article><strong>${masteredWords()}</strong><span>words mastered</span></article><article><strong>${accuracy}%</strong><span>overall accuracy</span></article><article><strong>${Object.values(progress.lessons).filter((l) => l.best >= LESSON_PASS_SCORE).length}/${lessons.length}</strong><span>lessons passed</span></article></section>
  <section class="home-grid shell"><div><span class="eyebrow">Your path</span><h2>Spelling season</h2><div class="lesson-list">${lessons.slice(0, 5).map((lesson, i) => lessonCard(lesson, i)).join('')}</div><a class="text-link" href="#lessons">See all ${lessons.length} lessons</a></div><aside class="coach-note"><span class="coach-icon">?</span><span class="eyebrow">Coach's note</span><h2>Errors are clues.</h2><p>Personal Training selects words that need more practice, plus a few you have not seen yet.</p><a class="button button-primary" href="#personal">Start my challenge</a></aside></section>`;
}
function lessonsView() { return `<section class="page-banner"><div class="shell"><span class="season-tag dark">Training zone</span><h1>Choose a lesson</h1><p>Pass with ${LESSON_PASS_SCORE}/${LESSON_QUESTIONS} to unlock the next lesson. Certificates are grouped by universe.</p></div></section><section class="shell lesson-hub"><div class="lesson-list">${lessons.map(lessonCard).join('')}</div></section>`; }
function lessonCard(lesson, index) {
  const open = unlocked(index); const best = progress.lessons[lesson.id]?.best || 0;
  const earned = Boolean(progress.certificates.lessons[lesson.id]);
  return `<article class="lesson-card ${open ? '' : 'locked'}"><div class="lesson-number">${String(lesson.number).padStart(2,'0')}<img src="${lesson.hero.image}" alt=""></div><div><span class="eyebrow">${esc(lesson.hero.universe)} - ${earned ? 'Certificate earned' : open ? (best >= LESSON_PASS_SCORE ? `Best score ${best}/${LESSON_QUESTIONS}` : 'Ready to learn') : 'Locked - pass the previous lesson'}</span><h3>${esc(lesson.title)}</h3><p>${esc(lesson.description)}</p><div class="mini-roster">${lesson.words.slice(0,5).map((w) => `<span>${esc(w.word)}</span>`).join('')}<span>+10</span></div></div><a class="round-link" href="${open ? `#lesson/${lesson.id}` : '#lessons'}" aria-label="${open ? 'Open' : 'Locked'} ${esc(lesson.title)}">${open ? '>' : '?'}</a></article>`;
}
function lessonView(lesson) {
  return `<section class="page-banner"><div class="shell banner-inner"><div><span class="season-tag dark">Lesson ${String(lesson.number).padStart(2,'0')} - ${esc(lesson.hero.universe)}</span><h1>${esc(lesson.title)}</h1><p>${esc(lesson.description)}</p></div><div class="lesson-hero"><img src="${lesson.hero.image}" alt="${esc(lesson.hero.name)}"><strong>${esc(lesson.hero.name)}</strong><span>Your spelling partner</span></div></div></section><section class="shell training-content"><header class="section-heading"><div><span class="eyebrow">Meet the words</span><h2>Read, listen, remember</h2></div><p>Tap the speaker to hear each word, then read it in a sentence.</p></header><div class="word-grid">${lesson.words.map((entry, i) => `<article class="word-card"><span class="jersey">${String(i+1).padStart(2,'0')}</span><button class="speaker" type="button" data-speak="${esc(entry.word)}" aria-label="Hear ${esc(entry.word)}">?</button><h3>${esc(entry.word)}</h3><blockquote>${esc(entry.sentence)}</blockquote></article>`).join('')}</div><section class="coming-next"><span class="eyebrow">Ready to test yourself?</span><h2>15 questions. One spelling bee.</h2><p>${esc(lesson.hero.name)} will be with you. Each word appears once; pass with ${LESSON_PASS_SCORE}/${LESSON_QUESTIONS} to earn a certificate and unlock the next lesson.</p><div class="button-row"><a class="button button-primary" href="#battle/${lesson.id}">Start lesson challenge</a><a class="button button-secondary" href="#personal">Try personal challenge</a></div></section></section>`;
}

function makeDistractors(word) {
  const forms = new Set();
  const add = (value) => { if (value && value.toLowerCase() !== word.toLowerCase()) forms.add(value); };
  add(word.replace(/([a-z])\1/i, '$1'));
  add(word.replace(/ie/i, 'ei')); add(word.replace(/ei/i, 'ie'));
  add(word.replace(/([aeiou])/i, (m) => ({a:'e',e:'i',i:'e',o:'a',u:'o'}[m.toLowerCase()] || m)));
  add(word.replace(/([bcdfghjklmnpqrstvwxyz])([aeiou])([bcdfghjklmnpqrstvwxyz])$/i, '$1$2$3$3'));
  add(word.replace(/e$/i, '')); add(`${word}e`); add(word.slice(0, -1));
  let n = 0; while (forms.size < 3 && n < word.length) { add(word.slice(0,n) + word.slice(n+1)); n++; }
  return [...forms].slice(0,3);
}
function hasMissedWords() {
  return lessons.some((l) => l.words.some((w) => (progress.words[w.word]?.attempts || 0) && (progress.words[w.word]?.streak || 0) < 2));
}
function createBattle(route, lessonId) {
  const eligibleLessons = lessons.filter((lesson, index) => unlocked(index));
  const candidates = eligibleLessons.flatMap((lesson) => lesson.words.map((entry) => ({ ...entry, lessonId:lesson.id, hero:lesson.hero })));
  const selected = route === 'personal'
    ? [...candidates].sort((a,b) => {
        const x = progress.words[a.word], y = progress.words[b.word];
        const rank = (record) => !record?.attempts ? 1 : record.streak < 2 ? 0 : 2;
        return rank(x) - rank(y) || ((x?.correct || 0) / (x?.attempts || 1)) - ((y?.correct || 0) / (y?.attempts || 1)) || (x?.last || 0) - (y?.last || 0);
      }).slice(0,10)
    : (lessons.find((l) => l.id === lessonId)?.words || lessons[0].words).map((entry) => ({ ...entry, lessonId, hero:lessons.find((l) => l.id === lessonId)?.hero }));
  const words = selected.length ? selected : lessons[0].words;
  const questions = route === 'personal'
    ? words.flatMap((entry) => [
        { id:`${entry.word.toLowerCase()}-write`, kind:'write', entry }, { id:`${entry.word.toLowerCase()}-choice`, kind:'choice', entry, options:shuffle([entry.word, ...makeDistractors(entry.word)]) }
      ])
    : words.map((entry) => Math.random() < 0.5
      ? { id:`${entry.word.toLowerCase()}-write`, kind:'write', entry }
      : { id:`${entry.word.toLowerCase()}-choice`, kind:'choice', entry, options:shuffle([entry.word, ...makeDistractors(entry.word)]) });
  return { route, lessonId, title: route === 'personal' ? 'Your Personal Challenge' : lessons.find((l) => l.id === lessonId)?.title || 'Spelling Challenge', questions:shuffle(questions).slice(0, route === 'personal' ? 20 : LESSON_QUESTIONS), index:0, correct:0, feedback:null, done:false, recorded:false };
}
function shuffle(items) { const a = [...items]; for (let i=a.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function speak(word) { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(word); utterance.lang = 'en-US'; speechSynthesis.speak(utterance); }
function battleView() {
  if (battle.done) return resultsView();
  const q = battle.questions[battle.index]; const entry = q.entry; const n = battle.index + 1;
  return `<section class="battle-page"><div class="battle-shell"><header class="battle-header"><div><span class="season-tag">${battle.route === 'review' ? 'Personal training' : 'Lesson challenge'}</span><h1>${esc(battle.title)}</h1></div><a class="exit-link" href="#${battle.route === 'review' ? 'progress' : `lesson/${battle.lessonId}`}">Exit</a></header><div class="battle-progress"><div class="progress-copy"><span>Question ${n} of ${battle.questions.length}</span><span>${battle.correct} correct</span></div><div class="progress-track"><span style="width:${n/battle.questions.length*100}%"></span></div></div><article class="question-card">${battle.feedback ? feedbackView(q) : questionView(q)}</article></div></section>`;
}
function questionView(q) {
  if (q.kind === 'write') return `<span class="eyebrow">Listen and spell</span><h2>Type the word you hear.</h2><button class="listen-button" type="button" data-speak="${esc(q.entry.word)}">🔊 Hear the word</button><p class="question-context">${esc(q.entry.sentence.replace(new RegExp(q.entry.word,'i'),'________'))}</p><form class="write-answer"><label for="answer-input">Your spelling</label><div><input id="answer-input" name="answer" autocomplete="off" autocapitalize="none" spellcheck="false" required autofocus><button class="button button-primary" type="submit">Check</button></div></form></div>`;
  return `<span class="eyebrow">Choose the correct spelling</span><h2>Which word completes the sentence?</h2><p class="question-context">${esc(q.entry.sentence.replace(new RegExp(q.entry.word,'i'),'________'))}</p><div class="answer-options">${q.options.map((option,i)=>`<button class="answer-option" type="button" data-answer="${esc(option)}"><span>${String.fromCharCode(65+i)}</span>${esc(option)}</button>`).join('')}</div>`;
}
function feedbackView(q) {
  const { correct, value } = battle.feedback; const word = q.entry.word;
  return `<div class="feedback ${correct ? 'is-correct' : 'is-wrong'}"><span class="feedback-icon">${correct ? '✓' : '✎'}</span><div><span class="eyebrow">${correct ? 'That’s right!' : 'Let’s learn from it'}</span><h2>${correct ? 'Correct spelling' : `The word is ${esc(word)}`}</h2>${!correct ? `<p>You entered <strong>${esc(value)}</strong>. Look closely at the word, then say it aloud.</p>` : ''}<p class="question-context">${esc(q.entry.sentence)}</p><button class="listen-button" type="button" data-speak="${esc(word)}">🔊 Hear it again</button></div><button class="button button-primary" type="button" data-next>Continue →</button></div>`;
}
function recordAnswer(q, value) {
  const correct = value.trim().toLocaleLowerCase('en-US') === q.entry.word.toLocaleLowerCase('en-US');
  battle.feedback = { correct, value }; battle.correct += Number(correct);
  progress.answers++; if (correct) progress.correct++;
  const rec = progress.words[q.entry.word] ||= { attempts:0, correct:0, streak:0, last:0 };
  rec.attempts++; rec.last = Date.now(); rec.streak = correct ? (rec.streak || 0) + 1 : 0; if (correct) rec.correct++;
  if (correct) {
    const weekly = progress.weekly.questions[q.id] ||= { firstCorrect:false, reinforcement:false };
    if (!weekly.firstCorrect) { progress.weekly.points += 10; weekly.firstCorrect = true; }
    else if (!weekly.reinforcement) { progress.weekly.points += 3; weekly.reinforcement = true; }
  }
  save(); render();
}
function completeBattle() {
  if (battle.recorded) return;
  battle.recorded = true;
  progress.weekly.battles++;
  if (battle.route === 'battle') {
    const result = progress.lessons[battle.lessonId] ||= { attempts:0, best:0 };
    result.attempts++; result.best = Math.max(result.best, battle.correct); result.completedAt = new Date().toISOString();
    if (battle.correct >= LESSON_PASS_SCORE && !progress.certificates.lessons[battle.lessonId]) {
      progress.certificates.lessons[battle.lessonId] = { lessonId:battle.lessonId, earnedAt:new Date().toISOString(), score:battle.correct, nickname:progress.nickname };
    }
  }
  if (progress.weekly.points >= WEEKLY_GOAL && !progress.certificates.weeks.some((award) => award.weekKey === progress.weekly.weekKey)) {
    progress.certificates.weeks.push({ weekKey:progress.weekly.weekKey, earnedAt:new Date().toISOString(), points:progress.weekly.points, nickname:progress.nickname });
  }
  save();
}
function onClick(event) {
  if (event.target.closest('[data-print]')) { window.print(); return; }
  if (event.target.closest('.exit-link') && battle?.route === 'personal') { event.preventDefault(); location.hash = '#progress'; return; }
  if (event.target.closest('[data-restart-personal]')) { battle = createBattle('personal'); render(); return; }
  if (event.target.closest('[data-restart-lesson]')) { battle = createBattle('battle', event.target.closest('[data-restart-lesson]').dataset.restartLesson); render(); return; }
  const speaker = event.target.closest('[data-speak]'); if (speaker) { speak(speaker.dataset.speak); return; }
  const option = event.target.closest('[data-answer]'); if (option && !battle.feedback) { recordAnswer(battle.questions[battle.index], option.dataset.answer); return; }
  if (event.target.closest('[data-next]')) {
    battle.index++; battle.feedback = null;
    if (battle.index >= battle.questions.length) {
      battle.done = true;
      completeBattle();
    }
    render();
  }
}
function onSubmit(event) {
  if (event.target.matches('.player-profile')) {
    event.preventDefault();
    const form = new FormData(event.target);
    progress.nickname = String(form.get('nickname') || 'Word Buster').trim().slice(0,24) || 'Word Buster';
    progress.avatar = {
      skin:String(form.get('skin') || DEFAULT_AVATAR.skin), hair:String(form.get('hair') || DEFAULT_AVATAR.hair),
      jersey:String(form.get('jersey') || DEFAULT_AVATAR.jersey),
      number:String(form.get('number') || '7').replace(/\D/g,'').slice(0,2) || '7',
      accessory:['none','glasses','headband'].includes(form.get('accessory')) ? form.get('accessory') : 'none'
    };
    save(); render(); return;
  }
  if (!event.target.matches('.write-answer')) return;
  event.preventDefault(); if (battle.feedback) return;
  recordAnswer(battle.questions[battle.index], new FormData(event.target).get('answer') || '');
}
function resultsView() {
  const passed = battle.correct >= LESSON_PASS_SCORE;
  const lesson = lessons.find((l) => l.id === battle.lessonId);
  const next = lesson ? lessons[lesson.number] : null;
  if (battle.route === 'personal') return `<section class="results shell"><span class="season-tag">Personal challenge complete</span><div class="result-score">${battle.correct}<small>/${battle.questions.length}</small></div><h1>Good training!</h1><p>Your challenge focused on words that need more practice and words that are new to you. You earned ${progress.weekly.points} weekly points.</p><div class="button-row"><button class="button button-primary" type="button" data-restart-personal>Build another challenge</button><a class="button button-secondary" href="#progress">See progress</a></div></section>`;
  if (!passed && lesson) return `<section class="results shell"><span class="season-tag">Challenge complete</span><div class="result-score">${battle.correct}<small>/${battle.questions.length}</small></div><h1>Good practice!</h1><p>You need ${LESSON_PASS_SCORE} correct answers to unlock the next lesson. Review the words and give it another try.</p><div class="button-row"><button class="button button-primary" type="button" data-restart-lesson="${lesson.id}">Try again</button><a class="button button-secondary" href="#lesson/${lesson.id}">Review lesson</a></div></section>`;
  return `<section class="results shell"><span class="season-tag">${battle.route === 'review' ? 'Personal training complete' : 'Challenge complete'}</span><div class="result-score">${battle.correct}<small>/${battle.questions.length}</small></div><h1>${passed ? 'You nailed it!' : 'Good practice!'}</h1><p>${battle.route === 'review' ? 'Every tricky word you practice makes the next round easier.' : passed ? 'You passed this lesson. Keep your streak going!' : `You need ${LESSON_PASS_SCORE} correct answers to unlock the next lesson. Review the words and give it another try.`}</p><div class="button-row"><a class="button button-primary" href="${!passed && lesson ? `#battle/${lesson.id}` : next ? `#lesson/${next.id}` : '#lessons'}">${!passed && lesson ? 'Try again' : next ? 'Next lesson →' : 'View lessons'}</a><a class="button button-secondary" href="#progress">See progress</a></div></section>`;
}
function progressView() {
  const missed = lessons.flatMap((l) => l.words).filter((w) => (progress.words[w.word]?.attempts || 0) && (progress.words[w.word]?.streak || 0) < 2);
  return `<section class="page-banner"><div class="shell"><span class="season-tag dark">Your scoreboard</span><h1>Progress</h1><p>Your spelling practice is saved in this browser.</p></div></section><section class="shell progress-page"><div class="stats-row"><article><strong>${masteredWords()}</strong><span>words mastered</span></article><article><strong>${progress.answers ? Math.round(progress.correct/progress.answers*100) : 0}%</strong><span>accuracy</span></article><article><strong>${Object.values(progress.lessons).filter((l)=>l.best>=LESSON_PASS_SCORE).length}</strong><span>lessons passed</span></article></div><div class="progress-columns"><section><h2>Lesson scores</h2><div class="score-list">${lessons.map((l,i)=>`<div class="score-row"><span>${String(l.number).padStart(2,'0')}</span><strong>${esc(l.title)}</strong><span>${progress.lessons[l.id]?.best != null ? `${progress.lessons[l.id].best}/${LESSON_QUESTIONS}` : unlocked(i) ? 'Ready' : 'Locked'}</span></div>`).join('')}</div></section><aside class="coach-note"><span class="eyebrow">Next practice</span><h2>${missed.length ? `${missed.length} words to revisit` : 'Keep building your streak'}</h2><p>${missed.length ? 'Personal training will bring back words you have missed.' : 'Your missed words will show up here after your first challenge.'}</p><a class="button button-primary" href="#review">Review tricky words →</a><button class="reset-button" type="button" data-reset>Reset all progress</button></aside></div></section>`;
}
function reviewEmptyView() {
  return `<section class="results shell"><span class="season-tag">Personal training</span><div class="result-score">✓</div><h1>No tricky words yet</h1><p>Complete a lesson challenge first. Any words you miss will appear here for extra practice.</p><div class="button-row"><a class="button button-primary" href="#lesson/${lessons[0].id}">Start lesson 1 →</a><a class="button button-secondary" href="#progress">See progress</a></div></section>`;
}
function weeklyHistoryView() {
  const rows = [...progress.weekly.history].reverse();
  return `<section class="shell weekly-history"><header class="section-heading"><div><span class="eyebrow">Weekly mission</span><h2>${progress.weekly.points} / ${WEEKLY_GOAL} points this week</h2></div><a class="text-link" href="#trophy">Open Trophy Room →</a></header><div class="mission-track"><span style="width:${weeklyPercent()}%"></span></div><p>${progress.weekly.battles} challenge${progress.weekly.battles === 1 ? '' : 's'} completed this week. A certificate is awarded at ${WEEKLY_GOAL} points.</p><h3>Past weeks</h3>${rows.length ? `<div class="score-list">${rows.map((week) => `<div class="score-row"><span>★</span><strong>Week of ${esc(week.weekKey)}</strong><span>${week.points} pts · ${week.battles} challenges</span></div>`).join('')}</div>` : '<p>Your weekly history will appear here after the first Monday reset.</p>'}</section>`;
}
function trophyView() {
  for (const lesson of lessons) {
    if ((progress.lessons[lesson.id]?.best || 0) >= LESSON_PASS_SCORE && !progress.certificates.lessons[lesson.id]) {
      progress.certificates.lessons[lesson.id] = { lessonId:lesson.id, earnedAt:progress.lessons[lesson.id].completedAt || new Date().toISOString(), score:progress.lessons[lesson.id].best, nickname:progress.nickname };
    }
  }
  const earnedCount = Object.keys(progress.certificates.lessons).length + progress.certificates.weeks.length;
  save();
  const universeGroups = lessons.reduce((groups, lesson) => {
    const group = groups.find((item) => item.name === lesson.hero.universe);
    if (group) group.lessons.push(lesson); else groups.push({ name:lesson.hero.universe, lessons:[lesson] });
    return groups;
  }, []);
  return `<section class="page-banner"><div class="shell"><span class="season-tag dark">Your achievements</span><h1>Trophy Room</h1><p>${earnedCount} certificate${earnedCount === 1 ? '' : 's'} earned. Pass a lesson with ${LESSON_PASS_SCORE}/${LESSON_QUESTIONS}, or complete the weekly 1,000-point mission.</p></div></section><section class="shell trophy-page"><h2>Lesson certificates</h2>${universeGroups.map((group) => `<section class="certificate-universe"><h3>${esc(group.name)}</h3><div class="trophy-grid">${group.lessons.map((lesson) => {
    const award = progress.certificates.lessons[lesson.id];
    return `<article class="trophy-card ${award ? 'earned' : 'locked'}"><img src="${lesson.hero.image}" alt="${esc(lesson.hero.name)}"><div><span class="eyebrow">${award ? `Earned - ${award.score}/${LESSON_QUESTIONS}` : 'Earn by passing this lesson'}</span><h3>${esc(lesson.title)}</h3><p>With ${esc(lesson.hero.name)} and ${esc(lesson.mathematician.name)}</p>${award ? `<a class="text-link" href="#certificate/${lesson.id}">View certificate</a>` : '<span class="locked-label">Not earned yet</span>'}</div></article>`;
  }).join('')}</div></section>`).join('')}<h2>Weekly certificates</h2><div class="trophy-grid">${progress.certificates.weeks.length ? progress.certificates.weeks.map((award) => `<article class="trophy-card earned"><div class="trophy-medal">?</div><div><span class="eyebrow">Week of ${esc(award.weekKey)}</span><h3>Weekly Spelling Bee</h3><a class="text-link" href="#certificate/week-${esc(award.weekKey)}">View certificate</a></div></article>`).join('') : '<p>Complete the weekly 1,000-point mission to earn your first weekly certificate.</p>'}</div></section>`;
}
function certificateView(id) {
  let title, subtitle, earnedAt, score, hero, mathematician, recipient;
  if (id?.startsWith('week-')) {
    const award = progress.certificates.weeks.find((item) => item.weekKey === id.slice(5));
    if (!award) return trophyView();
    title = 'Weekly Spelling Bee Champion'; subtitle = `Completed the ${WEEKLY_GOAL}-point weekly mission - ${award.points} points`;
    earnedAt = award.earnedAt; score = 'Weekly Mission'; hero = lessons[0].hero; mathematician = lessons[0].mathematician; recipient = award.nickname;
  } else {
    const lesson = lessons.find((item) => item.id === id); const award = progress.certificates.lessons[id];
    if (!lesson || !award) return trophyView();
    title = `Spelling Buster - Lesson ${lesson.number}`; subtitle = lesson.title; earnedAt = award.earnedAt; score = `Challenge score: ${award.score}/${LESSON_QUESTIONS}`; hero = lesson.hero; mathematician = lesson.mathematician; recipient = award.nickname;
  }
  return `<section class="certificate-page shell"><div class="certificate-actions"><a class="text-link" href="#trophy">Trophy Room</a><button class="button button-primary" type="button" data-print>Print / Save as PDF</button></div><article class="certificate"><span class="certificate-kicker">SPELLING BUSTER WORD LEAGUE</span><div class="certificate-presenters"><img class="certificate-hero" src="${hero.image}" alt="${esc(hero.name)}"><div class="mathematician-note"><span class="eyebrow">${esc(hero.universe)} - Guest mathematician</span><strong>${esc(mathematician.name)}</strong><p>${esc(mathematician.message)}</p></div></div><h1>Certificate of Achievement</h1><p class="certificate-awarded">This certificate is proudly awarded to</p><h2>${esc(recipient || progress.nickname)}</h2><p>for mastering the spelling challenge</p><h3>${esc(title)}</h3><p>${esc(subtitle)}</p><div class="certificate-footer"><span>${new Date(earnedAt).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</span><strong>${esc(score)}</strong></div><span class="certificate-stamp">?</span></article></section>`;
}
function playerView() {
  const a = progress.avatar;
  return `<section class="page-banner"><div class="shell"><span class="season-tag dark">Player card</span><h1>Make it yours</h1><p>Your name and avatar are saved separately from Verb Buster.</p></div></section><section class="shell player-page"><aside class="player-preview">${avatarSvg(170)}<h2>${esc(progress.nickname)}</h2><p>Your spelling bee player</p></aside><form class="player-profile"><label>Player name<input name="nickname" maxlength="24" value="${esc(progress.nickname)}" required></label><label>Jersey number<input name="number" inputmode="numeric" maxlength="2" value="${esc(a.number)}"></label><label>Skin tone<input name="skin" type="color" value="${esc(a.skin)}"></label><label>Hair color<input name="hair" type="color" value="${esc(a.hair)}"></label><label>Jersey color<input name="jersey" type="color" value="${esc(a.jersey)}"></label><label>Accessory<select name="accessory"><option value="none" ${a.accessory === 'none' ? 'selected' : ''}>None</option><option value="glasses" ${a.accessory === 'glasses' ? 'selected' : ''}>Glasses</option><option value="headband" ${a.accessory === 'headband' ? 'selected' : ''}>Headband</option></select></label><button class="button button-primary" type="submit">Save player</button></form></section>`;
}
app.addEventListener('click', (event) => {
  if (!event.target.closest('[data-reset]')) return;
  if (confirm('Reset all Spelling Buster progress on this device?')) { localStorage.removeItem(KEY); progress = loadProgress(); battle = null; render(); }
});
