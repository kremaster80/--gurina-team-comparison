'use strict';

const config = {
  socials: [],
  managerUrl: '',
  earlyBooking: true // Set false when preliminary booking ends; regular prices remain.
};

const plans = [
  {
    id:'full',
    title:'Полное сопровождение',
    price:'15 000 ₽',
    early:'13 000 ₽',
    items:[
      'индивидуальный протокол под запрос',
      'расчет БЖУ и его корректировка под форму раз в 12-14 дней',
      'ежедневная проверка дневника питания',
      'ежедневная обратная связь',
      'проверка техники с каждой тренировки',
      'онлайн растяжка 1 раз в неделю',
      'видеоматериалы с техникой',
      'корректировка техники и развернутая обратная связь с каждой тренировки',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь'
    ],
    highlight:'всё сопровождение происходит под наблюдением Виктории в одном чате с тренером'
  },
  {
    id:'light',
    title:'Сопровождение Лайт',
    price:'10 000 ₽',
    early:'8 000 ₽',
    items:[
      'индивидуальный протокол под запрос',
      'расчет БЖУ и его корректировка под форму один раз в 14 дней',
      'обратная связь 2 раза в неделю на возникающие вопросы',
      'проверка техники 10-12 видео раз в неделю',
      'онлайн растяжка 1 раз в неделю',
      'видеоматериалы с техникой',
      'корректировка техники и развернутая обратная связь до 10 видео 1 раз в неделю',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь',
      'каждая корректировка БЖУ и рекомендаций проходит через личный отчет Виктории от вашего тренера'
    ],
    no:[
      'проверка и корректировка техники с каждой тренировки',
      'ежедневная обратная связь',
      'ежедневная проверка дневника питания (на данном тарифе дневник питания ведете самостоятельно)',
      'всё сопровождение происходит под наблюдением Виктории в одном чате с тренером'
    ]
  },
  {
    id:'home',
    title:'Я дома',
    price:'12 000 ₽',
    early:'10 000 ₽',
    items:[
      'групповые онлайн тренировки с тренером в живом формате (*при желании Вы можете приобрести за отдельную плату индивидуальные тренировки)',
      'расчет БЖУ и его корректировка под форму раз в 12-14 дней',
      'ежедневная проверка дневника питания',
      'ежедневная обратная связь',
      'онлайн растяжка 1 раз в неделю',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь',
      'каждая корректировка БЖУ и рекомендаций проходит через личный отчет Виктории от вашего тренера'
    ]
  }
];

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

// Full-length original comparison. Important coaching terms first; shared
// extras below. Index 4 of Full is the duplicate intentionally removed by the client.
const track = document.querySelector('#plan-track');
const table = el('table', 'plan-table');
table.setAttribute('aria-label', 'Сравнение трёх тарифов');
const head = el('thead');
const headRow = el('tr');
for (const plan of plans) {
  const th = el('th', 'plan-heading');
  th.scope = 'col';
  th.setAttribute('aria-label', plan.title);
  th.append(el('div', 'plan-column-name', plan.title));
  if (config.earlyBooking && plan.early) {
    const regular = el('div', 'plan-regular');
    regular.append(
      el('span', 'plan-regular-label', 'Основная стоимость'),
      el('s', 'plan-regular-amount', plan.price)
    );
    th.append(regular,
      el('div', 'plan-early-label', 'Предварительная запись'),
      el('div', 'plan-price plan-price-early', plan.early),
      el('p', 'plan-offer-duration', 'Предложение действует всего месяц.'));
  } else {
    th.append(el('div', 'plan-price', plan.price));
  }
  headRow.append(th);
}
head.append(headRow);
table.append(head);
const body = el('tbody');
function feature(text, status = 'included', tag = 'div') {
  const line = el(tag, 'feature' + (status === 'excluded' ? ' excluded' : status === 'note' ? ' note' : ''));
  if (status !== 'note') {
    const mark = el('span', 'mark', status === 'excluded' ? '✕' : '✓');
    mark.setAttribute('aria-label', status === 'excluded' ? 'Не входит' : 'Входит');
    line.append(mark);
  }
  line.append(el('span', 'feature-text', text));
  return line;
}

// Exact phrases from the current approved tariff data.
const diaryExclusion = plans[1].no[2];
const diaryParts = diaryExclusion.match(/^(.+?) \((.+)\)$/);
if (!diaryParts) throw Error('Unexpected Light diary wording');
function included(plan, index) { return feature(plans[plan].items[index]); }
function appendRow(cells) {
  const tr = el('tr', 'shared-row');
  for (const children of cells) {
    const td = el('td');
    td.append(...children);
    tr.append(td);
  }
  body.append(tr);
}
appendRow([[feature(plans[0].highlight)], [included(1,10)], [included(2,8)]]);
// Match the full/light technique and protocol conditions without introducing
// nonexistent Home benefits. Home's long live-training description spans these rows.
const corePairs = [[[7],[3,6]], [[0],[0]], [[6],[5]]];
for (const [i, pair] of corePairs.entries()) {
  const tr = el('tr','shared-row');
  for (const [p, indices] of pair.entries()) {
    const td = el('td');
    td.append(...indices.map(index=>included(p,index)));
    tr.append(td);
  }
  if (i===0) {
    const home = el('td','home-training-cell');
    home.rowSpan = corePairs.length;
    home.append(included(2,0));
    tr.append(home);
  }
  body.append(tr);
}
appendRow([[included(0,3)],[included(1,2)],[included(2,3)]]);
appendRow([[included(0,1)],[included(1,1)],[included(2,1)]]);
appendRow([[included(0,2)],[feature(diaryParts[2],'note')],[included(2,2)]]);
for (const row of [[5,4,4],[8,7,5],[9,8,6]]) {
  appendRow(row.map((i,p)=>[included(p,i)]));
}
// Last shared benefit starts all three lists at exactly the same height.
// Only Light continues with its four explicitly excluded conditions.
const extraRow = el('tr','extras-row');
for (const [p, plan] of plans.entries()) {
  const td = el('td');
  const list = el('ul','plan-features');
  list.append(feature(plan.items[[10,9,7][p]],'included','li'));
  for (const [i,text] of (plan.no || []).entries()) {
    list.append(feature(i===2 ? diaryParts[1] : text,'excluded','li'));
  }
  td.append(list);
  extraRow.append(td);
}
body.append(extraRow);
table.append(body);
track.append(table);

const comparison = document.querySelector('#comparison');
const nav = document.querySelector('.plan-nav');
const tabs = [...document.querySelectorAll('[data-plan]')];
const columns = [...headRow.children];
const lists = [...extraRow.children].map(cell => cell.firstElementChild);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 900px)');
let activePlan = 0;
let gesture = null;
let heightTimer = 0;
let moving = false;
let lastWidth = comparison.clientWidth;
const clampPlan = i => Math.max(0, Math.min(columns.length - 1, i));
const pageTransform = i => 'translate3d(' + (-100 * i / columns.length) + '%,0,0)';
function planHeight(index) {
  return Math.ceil(lists[index].getBoundingClientRect().bottom - table.getBoundingClientRect().top + 1);
}
function fitHeight() {
  if (desktop.matches) { comparison.style.height = ''; return; }
  if (gesture?.axis === 'x' || moving) return;
  const height = planHeight(activePlan);
  if (height > 0) comparison.style.height = height + 'px';
}
function paintTabs() {
  nav.style.setProperty('--active-plan', String(activePlan));
  tabs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === activePlan)));
}
function finishTransition() {
  clearTimeout(heightTimer);
  moving = false;
  fitHeight();
}
function selectPlan(index, animate = true) {
  index = clampPlan(index);
  gesture = null;
  clearTimeout(heightTimer);
  if (desktop.matches) {
    activePlan = index;
    paintTabs();
    moving = false;
    track.style.transition = 'none';
    track.style.transform = 'none';
    comparison.style.height = '';
    return;
  }
  moving = animate && !reducedMotion.matches;
  if (moving) {
    comparison.style.height = Math.max(planHeight(activePlan), planHeight(index), comparison.clientHeight) + 'px';
  }
  activePlan = index;
  paintTabs();
  track.style.transition = moving ? 'transform 260ms cubic-bezier(.22,.75,.22,1)' : 'none';
  track.style.transform = pageTransform(index);
  if (moving) heightTimer = setTimeout(finishTransition, 320);
  else finishTransition();
}
function beginGesture(x, y, id, type) {
  if (desktop.matches) return;
  gesture = {x, y, id, type, axis:null, index:activePlan, time:performance.now(), offset:0};
}
function moveGesture(x, y, event) {
  const g = gesture;
  if (!g) return;
  const dx = x - g.x, dy = y - g.y;
  if (!g.axis) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 7) return;
    if (Math.abs(dy) >= Math.abs(dx)) { gesture = null; return; }
    g.axis = 'x';
    g.offset = track.getBoundingClientRect().left - comparison.getBoundingClientRect().left;
    clearTimeout(heightTimer);
    moving = false;
    track.style.transition = 'none';
  }
  if (event.cancelable) event.preventDefault();
  const width = comparison.clientWidth;
  const min = -clampPlan(g.index + 1) * width;
  const max = -clampPlan(g.index - 1) * width;
  const offset = Math.max(min, Math.min(max, g.offset + dx));
  track.style.transform = 'translate3d(' + offset + 'px,0,0)';
}
function endGesture(x, cancelled = false) {
  const g = gesture;
  gesture = null;
  if (!g || g.axis !== 'x') return;
  const dx = x - g.x;
  const elapsed = Math.max(1, performance.now() - g.time);
  const threshold = Math.min(60, comparison.clientWidth * .17);
  const advance = Math.abs(dx) >= threshold || (Math.abs(dx) >= 25 && Math.abs(dx) / elapsed >= .35);
  // Flush the drag position before enabling the release transition.
  track.getBoundingClientRect();
  selectPlan(cancelled || !advance ? g.index : g.index + (dx < 0 ? 1 : -1));
}
// Touch Events explicitly cancel only horizontal drags. This avoids iOS
// pointer cancellation and leaves vertical scrolling and pinch zoom native.
comparison.addEventListener('touchstart', event => {
  if (event.touches.length !== 1) { if (gesture) endGesture(gesture.x, true); return; }
  const t = event.touches[0];
  beginGesture(t.clientX, t.clientY, t.identifier, 'touch');
}, {passive:true});
comparison.addEventListener('touchmove', event => {
  if (gesture?.type !== 'touch') return;
  if (event.touches.length !== 1) { endGesture(gesture.x, true); return; }
  const t = [...event.touches].find(t => t.identifier === gesture.id);
  if (t) moveGesture(t.clientX, t.clientY, event);
}, {passive:false});
comparison.addEventListener('touchend', event => {
  if (gesture?.type !== 'touch') return;
  const t = [...event.changedTouches].find(t => t.identifier === gesture.id);
  if (t) endGesture(t.clientX);
}, {passive:true});
comparison.addEventListener('touchcancel', () => {
  if (gesture?.type === 'touch') endGesture(gesture.x, true);
}, {passive:true});
// Mouse drag uses a separate path; touch is never handled twice.
comparison.addEventListener('mousedown', event => {
  if (event.button !== 0 || event.sourceCapabilities?.firesTouchEvents) return;
  beginGesture(event.clientX, event.clientY, 0, 'mouse');
});
window.addEventListener('mousemove', event => {
  if (gesture?.type === 'mouse') moveGesture(event.clientX, event.clientY, event);
});
window.addEventListener('mouseup', event => {
  if (gesture?.type === 'mouse') endGesture(event.clientX);
});
window.addEventListener('blur', () => { if (gesture?.type === 'mouse') endGesture(gesture.x, true); });
tabs.forEach((button, index) => button.addEventListener('click', () => selectPlan(index)));
track.addEventListener('transitionend', event => {
  if (event.target === track && event.propertyName === 'transform' && !gesture) finishTransition();
});
function onArrow(event) {
  if (desktop.matches) return;
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  selectPlan(activePlan + (event.key === 'ArrowRight' ? 1 : -1));
}
comparison.addEventListener('keydown', onArrow);
nav.addEventListener('keydown', onArrow);
window.addEventListener('resize', () => {
  const width = comparison.clientWidth;
  if (width !== lastWidth) { lastWidth = width; selectPlan(activePlan, false); }
  else fitHeight();
}, {passive:true});
if ('ResizeObserver' in window) new ResizeObserver(fitHeight).observe(table);
document.fonts?.ready.then(fitHeight);
selectPlan(0, false);

const managerLink = document.querySelector('#manager-link');
if (managerLink && config.managerUrl.startsWith('https://')) {
  managerLink.href = config.managerUrl;
  managerLink.target = '_blank';
  managerLink.rel = 'noopener noreferrer';
  managerLink.removeAttribute('aria-disabled');
}

const socials = document.querySelector('#socials');
for (const social of config.socials) {
  if (!social.url?.startsWith('https://')) continue;
  const a = el('a', '', social.label);
  a.href = social.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  socials.append(a);
}
socials.hidden = !socials.childElementCount;

const cookie = document.querySelector('#cookie-banner');
const cookieKey = 'gurina-cookie-choice-v1';
function getStoredChoice() {
  try { return localStorage.getItem(cookieKey); } catch { return null; }
}
function saveChoice(choice) {
  try { localStorage.setItem(cookieKey, JSON.stringify({ choice, at: new Date().toISOString() })); } catch {}
  cookie.hidden = true;
}
cookie.hidden = !!getStoredChoice();
document.querySelector('#cookie-all').addEventListener('click', () => saveChoice('all'));
document.querySelector('#cookie-essential').addEventListener('click', () => saveChoice('essential'));
document.querySelector('#cookie-settings').addEventListener('click', () => {
  cookie.hidden = false;
  document.querySelector('#cookie-essential').focus();
});

