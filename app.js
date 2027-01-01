// Draws the sheet, tears it, and fills in everything around it.
{
const $ = id => document.getElementById(id);
const store = { get(k, v) { try { return JSON.parse(localStorage.getItem('tungshing-' + k)) ?? v } catch { return v } }, set(k, v) { try { localStorage.setItem('tungshing-' + k, JSON.stringify(v)) } catch { } } };
const still = matchMedia('(prefers-reduced-motion:reduce)');
const FIRST = { y: 1901, m: 1, d: 1 }, LAST = { y: 2099, m: 12, d: 30 };
const iso = d => `${d.y}-${two(d.m)}-${two(d.d)}`;
const parse = s => { const p = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); if (!p) return null; const d = { y: +p[1], m: +p[2], d: +p[3] }; return serial(d) >= serial(FIRST) && serial(d) <= serial(LAST) ? d : null };
const clamp = d => serial(d) < serial(FIRST) ? FIRST : serial(d) > serial(LAST) ? LAST : d;
const col = (s, cls = '') => `<span class="v ${cls}">${s}</span>`;
const spread = s => [...s].map(c => `<span>${c}</span>`).join('');
const cut = c => `<span class="cut" aria-hidden="true">${c}</span>`;

let lang = store.get('lang', 'zh') === 'en' ? 'en' : 'zh', T = UI[lang];
let day = today(), view = { y: day.y, m: day.m }, shown = 6, sound = store.get('sound', true);
let born = parse(store.get('born', '')), bornHour = store.get('hour', '');

// ---------- the printed sheet ----------
const thisHour = () => Math.floor(mod(new Date().getHours() + 1, 24) / 2);
const HOUR_CELL = ['11pm-1am', '1-3am', '3-5am', '5-7am', '7-9am', '9-11am', '11am-1pm', '1-3pm', '3-5pm', '5-7pm', '7-9pm', '9-11pm'];
function numeral(n, cls, pic, named) {
  const wide = n > 9, en = lang === 'en', x = pic ? (en ? 118 : 127) : 100;
  const size = pic || en && named ? (en ? 108 : 112) : 132, stretch = wide ? (pic ? (en ? 62 : 72) : en ? 80 : 90) : pic && en ? 90 : 112;
  return `<text class="${cls}" x="${x}" y="98" font-size="${size}" style="font-stretch:${stretch}%">${n}</text>`;
}
const digits = (d, tomorrow, a, named) => `<svg viewBox="0 0 200 105" aria-hidden="true">${tomorrow ? numeral(tomorrow.d, 'ghost', a.pic, named) : ''}</svg>${a.pic ? `<span class="cut motif" aria-hidden="true">${a.pic}</span>` : ''}<svg viewBox="0 0 200 105" aria-hidden="true">${numeral(d.d, 'solid', a.pic, named)}</svg>`;

function acts(list, max) {
  if (list[0] === '諸事不宜') return `<div class="acts one">${col('諸事不宜')}</div>`;
  const items = list.slice(0, max);
  return `<div class="acts ${items.length < 3 ? 'one' : ''}">${items.map(s => s.length > 3 ? col(s.slice(0, 2) + '<br>' + s.slice(2), 'q') : col(s, s.length === 3 ? 't' : '')).join('')}</div>`;
}

function compass(a) {
  // South sits at the top, as on a geomancer's compass.
  const dirs = ['正南', '西南', '正西', '西北', '正北', '東北', '正東', '東南'], gods = [['喜', a.joy], ['財', a.wealth], ['貴', a.noble]];
  let s = '<circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="50" cy="50" r="31" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="50" cy="50" r="12" fill="currentColor"/><path d="M50 21l5 29-5 29-5-29zM21 50l29-5 29 5-29 5z" fill="currentColor"/>';
  dirs.forEach((dir, i) => {
    const t = i * Math.PI / 4, x = 50 + 39.5 * Math.sin(t), y = 50 - 39.5 * Math.cos(t), here = gods.filter(g => g[1] === dir).map(g => g[0]).join('');
    if (here) s += `<circle cx="${x}" cy="${y}" r="9.5" fill="currentColor"/><text x="${x}" y="${y}" font-size="${here.length > 1 ? 8.5 : 13}" fill="var(--paper)">${here}</text>`;
    else s += `<text x="${x}" y="${y}" font-size="${dir[0] === '正' ? 11 : 8}" fill="currentColor">${dir[0] === '正' ? dir[1] : dir}</text>`;
  });
  return `<svg viewBox="0 0 100 100">${s}</svg>`;
}

function sheetZh(d) {
  const a = almanac(d), L = a.L, tomorrow = serial(d) < serial(LAST) ? shift(d, 1) : null, t = today(), live = same(d, t);
  const hourNow = thisHour();
  const names = [...a.hol.map(h => h[0] === '一月一日' ? '元旦' : h[0]), ...a.fest.map(f => f[0].split('、')).flat()];
  const size = Math.min(4.6, 41 / Math.max(1, ...names.map(n => n.length)));
  const term = a.term ? `<b>今日${a.term.zh}</b>　${two(a.term.h)}時${two(a.term.min)}分交節` : `<b>${a.next.zh}</b>　${NUM[a.next.m]}月${a.next.d}日 ${two(a.next.h)}時${two(a.next.min)}分`;
  const p = a.pillars;
  return `
  <div class="head"><span>${d.y}</span><span>${MONTH_EN[d.m - 1].toUpperCase()}</span><span>${NUM[d.m]}月${daysIn(d.y, d.m) === 31 ? '大' : '小'}</span></div>
  <div class="hero">
    ${digits(d, tomorrow, a)}
    <div class="v couplet r">${spread(a.couplet[0])}</div><div class="v couplet l">${spread(a.couplet[1])}</div>
    ${names.length ? `<div class="v fest" style="font-size:${size}cqw">${names.slice(0, 2).map(n => `<span>${n}</span>`).join('')}</div>` : ''}
    ${a.race ? `<div class="race">${cut('🏇')}${a.race[0]}賽馬</div>` : ''}
  </div>
  <div class="lines"><div><b>沖${ANIMAL[a.chong]}</b>　${a.years.slice(1).join(' ')} 年生人小心</div><div>${term}　　八字　${p.join(' ')}</div></div>
  <div class="box">
    <div class="band">
      <div class="pic"><span class="z">${a.sign[2]}&#xFE0E;</span>${a.sign[1]}</div>
      <div class="big"><small><span>${a.yearGz}年</span><span>${L.leap ? '閏' : ''}${L.month === 1 ? '正' : NUM[L.month]}月${L.big ? '大' : '小'}</span></small><b>${L.dayZh}${L.day > 9 ? '日' : ''}</b></div>
      <div class="big"><small lang="en" class="${a.dow === 3 || a.dow === 6 ? 'lg' : ''}">${WEEK_EN[a.dow].toUpperCase()}</small><b>星期${WEEK[a.dow]}</b></div>
      <div class="pic">${cut(ANIMAL_PIC[a.chong])}${ANIMAL[a.zi]}日沖${ANIMAL[a.chong]}</div>
    </div>
    <div class="hours"><span class="tag v">時辰吉凶</span>${a.times.map((h, i) => `<span class="${h.good ? '' : 'bad'} ${live && i === hourNow ? 'cur' : ''}">${h.z}<small>${h.span}</small>${h.good ? '吉' : '凶'}</span>`).join('')}</div>
    <div class="mid">
      <div class="v dayline">${spread(a.gz + a.element + a.mansion + a.officer + '日')}</div>
      <div class="do"><h3>宜</h3>${acts(a.yi, 8)}</div>
      <div class="do dont"><h3>忌</h3>${acts(a.ji, 6)}</div>
      <div class="side">
        <div><span class="tag">每日<br>胎神</span>${col(a.tai.join('<br>'), 's')}</div>
        <div><span class="tag">每日<br>相煞</span>${col(`沖${ANIMAL[a.chong]}<br>歲煞${a.sha}`)}</div>
      </div>
    </div>
    <div class="stars"><span class="tag v">吉星</span>${a.stars.map(s => `<span>${s[0]}<small>${s[1]}</small></span>`).join('')}</div>
    <div class="low">
      <div class="compass">${compass(a)}</div>
      <div class="pals">${[['三合', a.friends[0]], ['三合', a.friends[1]], ['六合', a.friends[2]], ['相沖', a.chong]].map(([n, i]) => `<span>${cut(ANIMAL_PIC[i])}${n}${ANIMAL[i]}</span>`).join('')}</div>
      <div class="gods"><span class="tag v">吉神方位</span><p>${[['喜神', a.joy], ['財神', a.wealth], ['陽貴', a.noble], ['陰貴', a.noble2]].map(g => col(g[0] + g[1])).join('')}</p></div>
    </div>
  </div>
  <div class="foot inv"><span>日出 ${a.sun[0]}</span><span>香港通勝日曆</span><span>日落 ${a.sun[1]}</span></div>`;
}

// The English sheet keeps the same page, with rows laid out for reading across.
const ICON = { joy: '🎈', wealth: '💰', noble: '🤝' };
function compassEn(a) {
  const dirs = ['正南', '西南', '正西', '西北', '正北', '東北', '正東', '東南'], gods = [[ICON.joy, a.joy], [ICON.wealth, a.wealth], [ICON.noble, a.noble]];
  let s = '<circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="50" cy="50" r="29" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="50" cy="50" r="11" fill="currentColor"/><path d="M50 23l5 27-5 27-5-27zM23 50l27-5 27 5-27 5z" fill="currentColor"/>';
  dirs.forEach((dir, i) => {
    const t = i * Math.PI / 4, x = 50 + 38.5 * Math.sin(t), y = 50 - 38.5 * Math.cos(t), here = gods.filter(g => g[1] === dir);
    if (here.length) s += `<circle cx="${x}" cy="${y}" r="9.5" fill="currentColor"/><text class="ic" x="${x}" y="${y}" font-size="${here.length > 1 ? 7.5 : 12.5}" fill="var(--paper)">${here.slice(0, 2).map(g => g[0]).join('')}</text>`;
    else s += `<text x="${x}" y="${y}" font-size="${DIR_SHORT[dir].length > 1 ? 9 : 12}" fill="currentColor">${DIR_SHORT[dir]}</text>`;
  });
  return `<svg viewBox="0 0 100 100">${s}</svg>`;
}

function sheetEn(d) {
  const a = almanac(d), L = a.L, tomorrow = serial(d) < serial(LAST) ? shift(d, 1) : null, live = same(d, today()), now = thisHour();
  const names = [...a.hol.map(holShort), ...a.fest.map(f => f[1])].slice(0, 2).join(', '), named = names.length > 0;
  const words = (s, cls) => `<div class="words ${cls} ${named ? 'under' : ''}">${s.split(' ').map(w => `<span>${w}</span>`).join('')}</div>`;
  const todo = (list, max) => `<ul class="${max > 6 && list.length > 3 ? 'two' : ''} ${list.length < (max > 6 ? 9 : 5) ? 'roomy' : ''}">${list.slice(0, max).map(k => `<li>${doShort(k)}</li>`).join('')}</ul>`;
  const fact = (k, v) => `<span>${k}<small>${v}</small></span>`;
  const branch = z => [...z].map(c => ANIMAL_EN[ZHI.indexOf(c)]).join(', ');
  const star = Object.fromEntries(a.stars), t = taiEn(a.tai);
  return `
  <div class="head"><span>${d.y}</span><span>${MONTH_EN[d.m - 1].toUpperCase()}</span><span>${daysIn(d.y, d.m)} days</span></div>
  <div class="hero">
    ${digits(d, tomorrow, a, named)}
    ${named ? `<div class="banner" style="font-size:${Math.min(4.8, 158 / names.length)}cqw">${names}</div>` : ''}
    ${words(a.coupletEn[0], 'l')}${words(a.coupletEn[1], 'r')}
    ${a.race ? `<div class="race">${cut('🏇')}${a.race[1]}<br>races</div>` : ''}
  </div>
  <div class="lines"><div><b>Take care, ${ANIMAL_EN[a.chong]}</b>&ensp;${a.years.slice(1).join(' ')}</div><div>${a.term ? `<b>${a.term.en}</b>&ensp;begins today at ${T.clock(a.term)}` : `<b>Next season</b>&ensp;${a.next.en}, ${T.shortDate(a.next)}, ${T.clock(a.next)}`}</div><div><b>Pillars</b>&ensp;${a.pillars.map(pillarEn).join(', ')}</div></div>
  <div class="box">
    <div class="band">
      <div class="pic"><span class="z">${a.sign[2]}&#xFE0E;</span>${SIGN_EN[a.sign[1]]}</div>
      <div class="big"><small>${L.leap ? `Leap ${ordinal(L.month)} month` : `${ordinal(L.month)} lunar month`}</small><b>${ordinal(L.day)} day</b></div>
      <div class="big wk"><small>Year of the ${ANIMAL_EN[a.yearIdx]}</small><b>${WEEK_EN[a.dow]}</b></div>
      <div class="pic">${cut(ANIMAL_PIC[a.zi])}${ANIMAL_EN[a.zi]} day</div>
    </div>
    <div class="hours"><span class="tag side-on">Hours</span><div>${a.times.map((h, i) => `<span class="${h.good ? '' : 'bad'} ${live && i === now ? 'cur' : ''}"><small>${HOUR_CELL[i]}</small>${cut(ANIMAL_PIC[i])}${h.good ? 'Good' : 'Bad'}</span>`).join('')}</div></div>
    <div class="mid">
      <div class="do"><h3>Good for</h3>${todo(a.yi, 12)}</div>
      <div class="do dont"><h3>Avoid</h3>${a.ji[0] === '諸事不宜' ? '<ul><li>Everything</li></ul>' : todo(a.ji, 6)}</div>
    </div>
    <div class="stars">${fact('Day type', OFFICER[a.officer][0])}${fact('Star mansion', MANSION_EN[a.mansion])}${fact('Element', EN_ELEMENT[a.element])}${fact('Unlucky side', DIR_EN['正' + a.sha].replace(/^./, c => c.toUpperCase()))}</div>
    <div class="stars">${fact('Wealth star', branch(star['祿神']))}${fact('Helper stars', branch(star['天乙']))}${fact('Heaven’s virtue', stemEn(star['天德']))}${fact('Month’s virtue', stemEn(star['月德']))}</div>
    <div class="spirit">Unborn baby’s spirit: ${t.what}, ${t.where}</div>
    <div class="low">
      <div class="compass">${compassEn(a)}</div>
      <div class="pals">${[['Friend', a.friends[0]], ['Friend', a.friends[1]], ['Ally', a.friends[2]], ['Clash', a.chong]].map(([n, i]) => `<span>${cut(ANIMAL_PIC[i])}${n} ${ANIMAL_EN[i]}</span>`).join('')}</div>
      <div class="gods">${[[ICON.joy, 'Joy', a.joy], [ICON.wealth, 'Wealth', a.wealth], [ICON.noble, 'Help, day', a.noble], ['', 'Help, night', a.noble2]].map(g => `<span>${cut(g[0])}<i>${g[1]}</i><b>${DIR_SHORT[g[2]]}</b></span>`).join('')}</div>
    </div>
  </div>
  <div class="foot inv"><span>Sunrise ${a.sun[0]}</span><span>Hong Kong Tung Shing</span><span>Sunset ${a.sun[1]}</span></div>`;
}

const draw = (el, d) => { el.innerHTML = lang === 'en' ? sheetEn(d) : sheetZh(d); el.lang = T.code; el.classList.toggle('en', lang === 'en'); el.classList.toggle('red', almanac(d).red) };

function render() {
  day = clamp(day);
  draw($('sheet'), day);
  $('sheet').setAttribute('aria-label', T.aria(day));
  if (serial(day) < serial(LAST)) draw($('under'), shift(day, 1));
  const left = serial({ y: day.y, m: 12, d: 31 }) - serial(day);
  $('edge').style.height = 3 + Math.round(left / 366 * 13) + 'px';
  $('date').value = iso(day);
  notes(); years(); month(); termList();
}

function go(d, up) {
  if (!d) return;
  day = clamp(d); view = { y: day.y, m: day.m };
  render();
  if (up && innerWidth < 900) scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' });
}

// The buttons sit below the sheet. After a press, if its top is off a phone's screen, go up to show the new page.
// Beside the month list on a wide screen, move only when the day number itself is out of sight.
function lift() {
  const s = $('sheet'), n = s.querySelector('.hero').getBoundingClientRect();
  if (innerWidth < 900 ? s.getBoundingClientRect().top < 0 : n.top + n.height / 2 < 0) scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' });
}

// ---------- tearing ----------
let audio;
function rip() {
  if (!sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    const n = audio.sampleRate * .42 | 0, buf = audio.createBuffer(1, n, audio.sampleRate), c = buf.getChannelData(0);
    let grain = 1;
    for (let i = 0; i < n; i++) {
      if (i % 90 === 0) grain = Math.random() ** 2.2;
      const t = i / n;
      c[i] = (Math.random() * 2 - 1) * grain * Math.min(1, t * 14) * (1 - t) ** .7;
    }
    const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
    src.buffer = buf; f.type = 'bandpass'; f.Q.value = .7; g.gain.value = .5;
    f.frequency.setValueAtTime(1700, audio.currentTime); f.frequency.exponentialRampToValueAtTime(4800, audio.currentTime + .4);
    src.connect(f).connect(g).connect(audio.destination); src.start();
  } catch { }
}

function loose(node) {
  const r = $('sheet').parentNode.getBoundingClientRect(), layer = document.createElement('div'), box = document.createElement('div');
  layer.className = 'fall';
  box.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px`;
  node.removeAttribute('id'); node.removeAttribute('tabindex'); node.setAttribute('aria-hidden', 'true');
  box.append(node); layer.append(box); document.body.append(layer);
  return layer;
}

function tear(dir = -1, from = 0) {
  if (serial(day) >= serial(LAST)) return;
  hint(false);
  rip();
  const sheet = $('sheet');
  if (!still.matches) {
    const old = sheet.cloneNode(true), layer = loose(old);
    old.classList.add('torn');
    old.style.transformOrigin = dir < 0 ? '0 0' : '100% 0';
    const s = -dir;
    old.animate([
      { transform: `rotate(${s * from}deg)`, offset: 0 },
      { transform: `translate(${dir * 4}%,2%) rotate(${s * Math.max(from + 8, 16)}deg)`, offset: .3, easing: 'ease-in' },
      { transform: `translate(${dir * 46}%,${Math.max(130, innerHeight / 5)}%) rotate(${s * 58}deg)`, offset: 1 }
    ], { duration: 820, fill: 'forwards' }).onfinish = () => layer.remove();
  }
  sheet.style.transform = '';
  go(shift(day, 1));
}

function putBack(done) {
  if (serial(day) <= serial(FIRST)) return;
  const prev = shift(day, -1);
  if (still.matches) { go(prev); return done?.() }
  const ghost = $('sheet').cloneNode(false), layer = loose(ghost);
  draw(ghost, prev); ghost.classList.add('torn');
  ghost.style.transformOrigin = '0 0';
  ghost.animate([{ transform: 'translate(-30%,90%) rotate(34deg)', opacity: 0 }, { transform: 'translate(-4%,12%) rotate(9deg)', opacity: 1, offset: .6 }, { transform: 'none' }], { duration: 380, easing: 'ease-out', fill: 'forwards' }).onfinish = () => { go(prev); layer.remove(); done?.() };
}

{
  const sheet = $('sheet');
  let start = null, dx = 0;
  const angle = () => Math.min(28, Math.abs(dx) / sheet.offsetHeight * 57);
  sheet.addEventListener('pointerdown', e => { if (e.button) return; start = { x: e.clientX, t: performance.now(), id: e.pointerId }; dx = 0 });
  sheet.addEventListener('pointermove', e => {
    if (!start || e.pointerId !== start.id) return;
    dx = e.clientX - start.x;
    if (Math.abs(dx) < 6) return;
    if (!sheet.hasPointerCapture(e.pointerId)) sheet.setPointerCapture(e.pointerId);
    sheet.style.cursor = 'grabbing';
    sheet.style.transformOrigin = dx < 0 ? '0 0' : '100% 0';
    sheet.style.transform = `rotate(${(dx < 0 ? 1 : -1) * angle()}deg)`;
    sheet.style.boxShadow = '0 10px 24px #0005';
  });
  const end = e => {
    if (!start) return;
    const quick = Math.abs(dx) / (performance.now() - start.t) > .55 && Math.abs(dx) > 30, far = Math.abs(dx) > sheet.offsetWidth * .27, a = angle(), dir = Math.sign(dx);
    start = null; sheet.style.cursor = ''; sheet.style.boxShadow = '';
    if (e.type === 'pointerup' && (far || quick)) return tear(dir, a);
    if (sheet.style.transform && !still.matches) sheet.animate([{ transform: sheet.style.transform }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.3,1.6,.6,1)' });
    sheet.style.transform = '';
  };
  sheet.addEventListener('pointerup', end); sheet.addEventListener('pointercancel', end);
  sheet.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowDown' && e.shiftKey) { e.preventDefault(); tear() } if (e.key === 'ArrowLeft') { e.preventDefault(); putBack() } });
}

// Shown until the first page is torn.
let tip;
function hint(on) {
  if (!on) { tip?.remove(); tip = null; return store.set('torn', true) }
  if (store.get('torn', false)) return;
  tip = document.createElement('button');
  tip.className = 'hint'; tip.textContent = T.hint;
  tip.onclick = () => tear(); document.body.append(tip);
  setTimeout(() => { tip?.remove(); tip = null }, 9000);
  if (!still.matches) { $('sheet').style.transformOrigin = '0 0'; $('sheet').animate([{ transform: 'none' }, { transform: 'rotate(5deg)', offset: .4, easing: 'ease-in-out' }, { transform: 'none' }], { duration: 1100, delay: 700, easing: 'ease-out' }) }
}

// ---------- plain notes ----------
const mySign = () => born ? mod(lunarDate(born).year - 4, 12) : null;

function notes() {
  const a = almanac(day), L = a.L, me = mySign();
  const items = x => `<ul>${x.map(k => `<li><b lang="zh-Hant-HK">${k}</b> ${T.gloss(k)}</li>`).join('')}</ul>`;
  const list = x => x.length < 13 ? items(x) : items(x.slice(0, 10)) + `<details><summary>${T.moreItems(x.length - 10)}</summary>${items(x.slice(10))}</details>`;
  const events = [...a.hol.map(h => T.holiday(T.hol(h))), ...a.fest.map(T.fest), ...(a.term ? [T.termToday(a.term, T.clock(a.term))] : [])];
  const flags = me === a.chong ? `<div class="flag">${T.clash(me)}</div>` : me !== null && a.friends.includes(me) ? `<div class="flag g">${T.friendly(me)}</div>` : '';
  $('today').innerHTML = `<h2>${T.longDate(day)}</h2><p class="lunar">${T.lunar(L, a)}</p>${events.length ? `<div class="flag ${a.red ? '' : 'g'}">${events.join('<br>')}</div>` : ''}${flags}<dl>${T.rows(a, L, me, { list }).map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;
}

// ---------- 1980s ----------
function years() {
  $('years').innerHTML = Array.from({ length: 10 }, (_, i) => {
    const y = 1980 + i, d = { y, m: day.m, d: Math.min(day.d, daysIn(y, day.m)) }, a = mod(y - 4, 12);
    return `<button data-y="${y}" aria-pressed="${day.y === y}" aria-label="${T.longDate(d)}"><b>${y}</b>${cut(ANIMAL_PIC[a])}${T.weekShort(weekday(d))}</button>`;
  }).join('');
}
$('years').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const y = +b.dataset.y; go({ y, m: day.m, d: Math.min(day.d, daysIn(y, day.m)) }, true) } });

// ---------- month ----------
function month() {
  const { y, m } = view, t = today(), first = weekday({ y, m, d: 1 });
  $('month-name').textContent = T.monthName(y, m);
  let h = WEEK.map((w, i) => `<span>${lang === 'en' ? WEEK_EN[i].slice(0, 3) : w}</span>`).join('') + '<i></i>'.repeat(first);
  for (let d = 1; d <= daysIn(y, m); d++) {
    const x = { y, m, d }, L = lunarDate(x), hol = holiday(x), f = festivals(x, L), term = terms(y).find(k => k.m === m && k.d === d), r = race(x);
    let s;
    if (lang === 'en') s = [...hol, ...f, term && [term.zh]].map(n => n && CELL_EN[n[0]]).find(Boolean) || (L.day === 1 ? `${ordinal(L.month)} month` : ordinal(L.day));
    else {
      const label = hol[0]?.[0].replace('農曆', '') || term?.zh || f[0]?.[0].split('、')[0];
      s = label && label.length < 4 ? label : L.day === 1 ? lunarMonthZh(L) : L.dayZh;
    }
    h += `<button data-d="${d}" class="${hol.length || weekday(x) === 0 ? 'r' : ''} ${same(x, t) ? 't' : ''}" ${same(x, day) ? 'aria-current="date"' : ''} aria-label="${T.longDate(x)}${hol.map(n => (lang === 'en' ? ', ' : '，') + T.hol(n)).join('')}${r ? T.raceAria(r) : ''}">${r ? cut('🏇') : ''}<b>${d}</b><small>${s}</small></button>`;
  }
  $('grid').classList.toggle('en', lang === 'en');
  $('grid').innerHTML = h + '<i></i>'.repeat((42 - first - daysIn(y, m)) % 7);
  $('prev-month').disabled = y === 1901 && m === 1; $('next-month').disabled = y === 2099 && m === 12;
}
$('grid').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go({ ...view, d: +b.dataset.d }, true) });
const turn = n => { const k = view.y * 12 + view.m - 1 + n; view = { y: Math.floor(k / 12), m: k % 12 + 1 }; month() };
$('prev-month').onclick = () => turn(-1); $('next-month').onclick = () => turn(1);

// ---------- good days ----------
const WANTS = ['嫁娶', '入宅 移徙', '開市', '立券 交易', '訂盟 納采', '出行', '修造 動土', '理髮', '求醫 治病', '赴任', '入學', '置產', '安床', '祭祀 祈福', '會親友', '安葬'];
function find() {
  const start = parse($('from').value); if (!start) return;
  const keys = WANTS[+$('want').value].split(' '), me = mySign(), out = [];
  $('safe').closest('label').style.opacity = me === null ? .6 : 1;
  for (let n = 0, d = start; n < 730 && out.length < shown && serial(d) <= serial(LAST); n++, d = shift(d, 1)) {
    const red = weekday(d) === 0 || holiday(d).length > 0;
    if ($('free').checked && !red && weekday(d) !== 6) continue;
    const l = lunarOf(d), zi = ZHI.indexOf(l.getDayInGanZhi()[1]);
    if ($('safe').checked && me !== null && mod(zi + 6, 12) === me) continue;
    const yi = clean(l.getDayYi()), ji = clean(l.getDayJi());
    if (yi[0] === '諸事不宜' || ji[0] === '諸事不宜' || !keys.some(k => yi.includes(k)) || keys.some(k => ji.includes(k))) continue;
    out.push({ d, red, clash: mod(zi + 6, 12), hol: holiday(d) });
  }
  $('found').innerHTML = out.length ? out.map(x => `<li><button data-d="${iso(x.d)}"><span class="d ${x.red ? 'r' : ''}">${x.d.d}</span><span><strong>${T.longDate(x.d)}</strong><br>${T.foundNote(x, x.hol.length ? T.hol(x.hol[0]) : '')}</span></button></li>`).join('') : `<li>${T.none}</li>`;
}
for (const id of ['want', 'from', 'free', 'safe']) $(id).addEventListener('change', () => { shown = 6; find() });
$('more').onclick = () => { shown += 6; find() };
$('found').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(parse(b.dataset.d), true) });

// ---------- my sign ----------
function me() {
  if (!born) { $('me').innerHTML = `<p>${T.noBirth}</p>`; return }
  const L = lunarDate(born), s = mod(L.year - 4, 12), ly = lunarDate(today()).year, gz = L.l.getYearInGanZhi();
  let bone = T.addHour;
  if (bornHour !== '') {
    const q = BONE_Y[gzIndex(gz)] + BONE_M[L.month - 1] + BONE_D[L.day - 1] + BONE_H[+bornHour];
    bone = `<p>${T.bone(q)}</p><div class="scale"><i style="width:${Math.max(4, (q - 21) / 51 * 100)}%"></i></div><div class="ends"><span>${T.ends[0]}</span><span>${T.ends[1]}</span></div>`;
  }
  const tai = [ly, ly + 1].map(y => { const i = mod(y - 4, 12), x = taisui(s, i); return `<p><b>${T.yearName(y, i)}</b>${x.length ? T.tai(x) : T.noTai}</p>` }).join('');
  $('me').innerHTML = `<div class="who">${cut(ANIMAL_PIC[s])}<div><h3>${T.sign(s)}</h3><span>${T.bornLine(born, L, gz)}</span></div></div>${tai}${bone}<button id="birth-page">${T.birthPage}</button>`;
  $('birth-page').onclick = () => go(born, true);
}
$('born').addEventListener('change', () => { born = parse($('born').value); store.set('born', born ? iso(born) : ''); me(); notes(); find() });
$('hour').addEventListener('change', () => { bornHour = $('hour').value; store.set('hour', bornHour); me() });

// ---------- solar terms ----------
let termKey;
function termList() {
  const a = almanac(day), cur = a.term || a.next;
  if (termKey !== day.y + lang) {
    termKey = day.y + lang;
    $('terms-name').textContent = T.termsTitle(day.y);
    $('term-list').innerHTML = terms(day.y).map(t => `<button data-d="${iso(t)}">${T.term(t)}</button>`).join('');
  }
  for (const b of $('term-list').children) b.classList.toggle('on', b.dataset.d === iso(cur));
}
$('term-list').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(parse(b.dataset.d), true) });

// ---------- controls ----------
$('tear').onclick = () => { tear(); lift() }; $('back').onclick = () => putBack(lift); $('now').onclick = () => { go(today()); lift() };
$('date').addEventListener('change', () => go(parse($('date').value)));
const soundLabel = () => { $('sound').textContent = T.sound[+sound]; $('sound').setAttribute('aria-pressed', sound) };
$('sound').onclick = () => { sound = !sound; store.set('sound', sound); soundLabel() };
// The shop name is kept per language. A name typed in one is used for the other until that one has its own.
const shopName = () => store.get('shop-' + lang, '') || store.get('shop-' + (lang === 'en' ? 'zh' : 'en'), '') || T.shop;
const fitShop = () => { const n = [...$('shop').value].reduce((w, c) => w + (c > '\u2e7f' ? 1.16 : .66), 0); $('shop').style.width = Math.max(3, n + .6) + 'em' };
$('shop').addEventListener('input', () => { store.set('shop-' + lang, $('shop').value); fitShop() });

// ---------- language ----------
function words() {
  const pick = (id, list, first = '') => { const v = $(id).value; $(id).innerHTML = first + list.map((w, i) => `<option value="${i}">${w}</option>`).join(''); $(id).value = v || (first ? '' : '0') };
  document.documentElement.lang = T.code;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = T[e.dataset.t]);
  document.querySelectorAll('[data-a]').forEach(e => e.setAttribute('aria-label', T[e.dataset.a]));
  document.querySelectorAll('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('lang').setAttribute('aria-label', T.langLabel);
  $('card').classList.toggle('en', lang === 'en');
  $('ribbon').innerHTML = `<b>${T.ribbon[0]}</b><i></i><b>${T.ribbon[1]}</b>`;
  $('wish').innerHTML = T.wish;
  $('shop').maxLength = lang === 'en' ? 28 : 12; $('shop').value = shopName(); fitShop();
  pick('want', T.wants); pick('hour', T.hours, `<option value="">${T.unsure}</option>`);
  const paras = list => list.map(p => `<p>${p}</p>`).join('');
  $('about').innerHTML = `<h2>${T.hAbout}</h2>${paras(T.intro)}
    <div class="warn"><h3>${T.fun}</h3>${paras(T.notice)}</div>
    <h3>${T.hUse}</h3><ul>${T.use.map(p => `<li>${p}</li>`).join('')}</ul>
    <h3>${T.hNote}</h3>${paras(T.note)}
    <h3>${T.hHistory}</h3>${paras(T.history)}<p class="src">${T.sources}${SOURCES.map(s => `<a href="${s[2]}" target="_blank" rel="noopener">${s[lang === 'en' ? 1 : 0]}</a>`).join(lang === 'en' ? ', ' : '、')}</p>
    <details><summary>${T.hWorked}</summary>${paras(T.worked)}</details>`;
  // The notice is always in both languages, because the page may open in one the reader does not know.
  $('tell').innerHTML = [T, lang === 'en' ? UI.zh : UI.en].map((t, i) => `<div lang="${t.code}"><h2${i ? '' : ' id="tell-first"'}>${t.fun}</h2>${paras(t.notice)}</div>`).join('');
  document.querySelectorAll('[data-feedback]').forEach(e => { e.hidden = !FEEDBACK; if (FEEDBACK && e.tagName === 'A') { e.href = FEEDBACK; e.target = '_blank'; e.rel = 'noopener' } });
  if (tip) tip.textContent = T.hint;
  soundLabel();
}
// ---------- the "for fun only" notice ----------
// Covers the calendar until the reader has pressed the button once on this device. The strip above the calendar opens it again.
const agreed = () => store.get('fun', false);
let then;
function tell(next) {
  const d = $('notice');
  then = next; d.showModal ? d.showModal() : d.setAttribute('open', '');
  $('tell').scrollTop = 0;
}
$('fun').onclick = () => tell();
$('ok').onclick = () => { const d = $('notice'); store.set('fun', true); d.close ? d.close() : d.removeAttribute('open'); then?.(); then = null };
$('notice').addEventListener('cancel', e => { if (then) e.preventDefault() });

let asked = null;
function speak(to) {
  if (asked) { asked = to; return }
  if (to === lang) return;
  asked = to;
  const swap = () => { lang = asked; asked = null; T = UI[lang]; store.set('lang', lang); words(); render(); me(); find() };
  if (still.matches || !$('card').animate) return swap();
  // Turn the calendar over, and change the words while it is edge-on.
  $('card').animate([{ transform: 'none' }, { transform: 'scaleX(.02)' }], { duration: 130, easing: 'ease-in' }).onfinish = () => { swap(); $('card').animate([{ transform: 'scaleX(.02)' }, { transform: 'none' }], { duration: 190, easing: 'ease-out' }) };
}
$('lang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) speak(b.dataset.lang) });

// On a wide screen the calendar stays in view. If it is taller than the window, let it scroll to its foot first.
{ const wall = $('top'), set = () => wall.style.setProperty('--top', Math.min(0, innerHeight - wall.offsetHeight) + 'px'); new ResizeObserver(set).observe(wall); addEventListener('resize', set) }

// Links inside the page scroll without changing the address, so an icon saved from here never opens half way down.
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'), to = a && $(a.getAttribute('href').slice(1));
  if (!to || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  to.tabIndex = -1; to.focus({ preventScroll: true });
  to.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' });
});

// Phones keep the page asleep between visits. When it is opened on a new day, turn to that day's page.
// If midnight passes while someone is looking at another date, leave them there.
let current = iso(today()), hourShown = thisHour(), slept = false;
function wake() {
  if (document.hidden) { slept = true; return }
  const back = slept, was = current, now = today();
  slept = false; current = iso(now);
  if (current !== was) {
    if ($('from').value === was) { $('from').value = current; find() }
    if (back || iso(day) === was) return go(now, back);
    render();
  } else if (hourShown !== thisHour() && same(day, now)) draw($('sheet'), day);
  hourShown = thisHour();
}
document.addEventListener('visibilitychange', wake);
addEventListener('pageshow', e => { if (e.persisted) { slept = true; wake() } });
setInterval(wake, 20000);

function start(saved = {}) {
  if (saved?.on !== current) delete saved?.day;
  if (saved?.lang) { lang = saved.lang; T = UI[lang] }
  words();
  if (saved?.day) { day = clamp(saved.day); view = { y: day.y, m: day.m } }
  $('from').value = iso(today()); $('born').value = born ? iso(born) : ''; $('hour').value = bornHour;
  if (saved?.want) { $('want').value = saved.want; $('from').value = saved.from === saved.on ? current : saved.from; $('free').checked = saved.free; $('safe').checked = saved.safe }
  render(); me(); find();
  const swipe = () => { if (!saved?.day) hint(true) };
  if (agreed()) swipe(); else tell(swipe);
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ day, on: current, lang, want: $('want').value, from: $('from').value, free: $('free').checked, safe: $('safe').checked }));
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
}
