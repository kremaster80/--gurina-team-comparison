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
const track = document.querySelector('#comparison');
const table = el('table', 'plan-table');
table.setAttribute('aria-label', 'Сравнение трёх тарифов');
const head = el('thead');
const headRow = el('tr');
for (const plan of plans) {
  const th = el('th', 'plan-heading');
  th.scope = 'col';
  th.setAttribute('aria-label', plan.title);
  th.append(el('div', 'plan-title', plan.title));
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
body.id = 'plan-conditions';
const detailRows = [];
let homeTrainingCell;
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
function appendRow(cells, detail = false) {
  const tr = el('tr', 'shared-row');
  for (const children of cells) {
    const td = el('td');
    td.append(...children);
    tr.append(td);
  }
  body.append(tr);
  if (detail) detailRows.push(tr);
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
    homeTrainingCell = home;
    home.append(included(2,0));
    tr.append(home);
  }
  body.append(tr);
  if (i > 0) detailRows.push(tr);
}
appendRow([[included(0,3)],[included(1,2)],[included(2,3)]]);
appendRow([[included(0,1)],[included(1,1)],[included(2,1)]], true);
appendRow([[included(0,2)],[feature(diaryParts[2],'note')],[included(2,2)]], true);
for (const row of [[5,4,4],[8,7,5],[9,8,6]]) {
  appendRow(row.map((i,p)=>[included(p,i)]), true);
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
detailRows.push(extraRow);
table.append(body);
track.append(table);

// Original native horizontal table: adjacent columns remain visible.
const comparison = document.querySelector('#comparison');
const tabs = [...document.querySelectorAll('[data-plan]')];
const columns = [...headRow.children];
function columnOffset(index) {
  const max = Math.max(0, comparison.scrollWidth - comparison.clientWidth);
  return Math.min(max, index * columns[0].getBoundingClientRect().width);
}
function currentIndex() {
  let nearest = 0;
  for (let i=1;i<columns.length;i++) {
    if (Math.abs(comparison.scrollLeft-columnOffset(i)) < Math.abs(comparison.scrollLeft-columnOffset(nearest))) nearest=i;
  }
  return nearest;
}
function syncTabs() {
  const active = currentIndex();
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
}
function scrollToPlan(index) {
  comparison.scrollTo({left:columnOffset(index),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
tabs.forEach((b,i)=>b.addEventListener('click',()=>scrollToPlan(i)));
comparison.addEventListener('scroll',syncTabs,{passive:true});
comparison.addEventListener('keydown',event=>{
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  scrollToPlan(Math.max(0,Math.min(2,currentIndex()+(event.key==='ArrowRight'?1:-1))));
});
window.addEventListener('resize',syncTabs,{passive:true});
syncTabs();

// Reveal full conditions for all three tariffs together, so aligned rows
// never become misaligned and the comparison keeps its original structure.
const moreButton = document.querySelector('#toggle-plan-details');
const moreLabel = document.querySelector('#toggle-plan-label');
function setDetailsExpanded(expanded) {
  const horizontalPosition = comparison.scrollLeft;
  // The merged Home cell must span only the visible technique row in preview.
  homeTrainingCell.rowSpan = expanded ? corePairs.length : 1;
  for (const row of detailRows) row.hidden = !expanded;
  moreButton.setAttribute('aria-expanded', String(expanded));
  moreLabel.textContent = expanded ? 'Свернуть условия' : 'Подробнее о тарифах';
  comparison.scrollLeft = horizontalPosition;
  syncTabs();
}
if (moreButton && moreLabel) {
  moreButton.addEventListener('click', () => {
    const expanded = moreButton.getAttribute('aria-expanded') === 'true';
    setDetailsExpanded(!expanded);
    if (expanded) {
      const rect = moreButton.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight) {
        moreButton.scrollIntoView({block:'nearest',behavior:'instant'});
      }
    }
  });
  setDetailsExpanded(false);
}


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

