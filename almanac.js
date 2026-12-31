// The almanac: turns a date into everything printed on that day's page.
// Lunar dates, pillars and the 宜/忌 tables come from lunar.js (lunar-javascript 1.7.9, MIT).
// The rest is worked out here from the traditional rules.

const GAN = [...'甲乙丙丁戊己庚辛壬癸'], ZHI = [...'子丑寅卯辰巳午未申酉戌亥'];
const ANIMAL = [...'鼠牛虎兔龍蛇馬羊猴雞狗豬'];
const ANIMAL_EN = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
const ANIMAL_PIC = ['🐀', '🐂', '🐅', '🐇', '🐉', '🐍', '🐎', '🐐', '🐒', '🐓', '🐕', '🐖'];
const WEEK = [...'日一二三四五六'];
const WEEK_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
const HOUR_SPAN = ['11-1', '1-3', '3-5', '5-7', '7-9', '9-11', '11-1', '1-3', '3-5', '5-7', '7-9', '9-11'];
const HOUR_EN = ['11pm to 1am', '1am to 3am', '3am to 5am', '5am to 7am', '7am to 9am', '9am to 11am', '11am to 1pm', '1pm to 3pm', '3pm to 5pm', '5pm to 7pm', '7pm to 9pm', '9pm to 11pm'];
const DIR_EN = { 正北: 'north', 東北: 'northeast', 正東: 'east', 東南: 'southeast', 正南: 'south', 西南: 'southwest', 正西: 'west', 西北: 'northwest' };

// Solar terms in calendar order, with the Hong Kong Observatory's English names.
const TERMS = [['小寒', 'Moderate Cold'], ['大寒', 'Severe Cold'], ['立春', 'Spring Commences'], ['雨水', 'Spring Showers'], ['驚蟄', 'Insects Waken'], ['春分', 'Vernal Equinox'], ['清明', 'Bright & Clear'], ['穀雨', 'Corn Rain'], ['立夏', 'Summer Commences'], ['小滿', 'Corn Forms'], ['芒種', 'Corn on Ear'], ['夏至', 'Summer Solstice'], ['小暑', 'Moderate Heat'], ['大暑', 'Great Heat'], ['立秋', 'Autumn Commences'], ['處暑', 'End of Heat'], ['白露', 'White Dew'], ['秋分', 'Autumnal Equinox'], ['寒露', 'Cold Dew'], ['霜降', 'Frost'], ['立冬', 'Winter Commences'], ['小雪', 'Light Snow'], ['大雪', 'Heavy Snow'], ['冬至', 'Winter Solstice']];

const SIGNS = [[120, '山羊座', '♑'], [219, '水瓶座', '♒'], [321, '雙魚座', '♓'], [420, '白羊座', '♈'], [521, '金牛座', '♉'], [621, '雙子座', '♊'], [723, '巨蟹座', '♋'], [823, '獅子座', '♌'], [923, '處女座', '♍'], [1023, '天秤座', '♎'], [1122, '天蠍座', '♏'], [1222, '人馬座', '♐'], [1232, '山羊座', '♑']];

// Lunar-calendar festivals kept in Hong Kong: [month, day, Chinese, English, picture]
const LUNAR_FEST = [
  [1, 1, '農曆新年', 'Lunar New Year', '🏮'], [1, 2, '車公誕', 'Che Kung Festival', '🏮'], [1, 3, '赤口', 'Chek Hau, a day to avoid visiting', '🧨'], [1, 7, '人日', "Everyone's birthday", ''],
  [1, 15, '元宵', 'Lantern Festival', '🏮'], [1, 26, '觀音開庫', 'Kwun Yum opens her treasury', '🪷'], [2, 2, '土地誕', 'Birthday of the Earth God', ''], [2, 13, '洪聖誕', 'Hung Shing Festival', '⛵'],
  [2, 19, '觀音誕', 'Birthday of Kwun Yum', '🪷'], [3, 3, '北帝誕', 'Birthday of Pak Tai', ''], [3, 23, '天后誕', 'Tin Hau Festival', '⛵'], [4, 8, '佛誕、譚公誕', 'Birthday of the Buddha and Tam Kung', '🪷'],
  [5, 5, '端午節', 'Tuen Ng, the Dragon Boat Festival', '🐲'], [6, 13, '魯班誕', 'Birthday of Lo Pan', ''], [6, 19, '觀音成道', "Kwun Yum's enlightenment", '🪷'], [6, 24, '關帝誕', 'Birthday of Kwan Tai', ''],
  [7, 7, '七姐誕', 'Festival of the Seven Sisters', ''], [7, 14, '盂蘭節', 'Hungry Ghost Festival', '🕯'], [8, 15, '中秋節', 'Mid-Autumn Festival', '🥮'], [8, 16, '大聖誕', 'Monkey God Festival', '🐒'],
  [8, 27, '孔子誕', 'Birthday of Confucius', ''], [9, 9, '重陽節', 'Chung Yeung Festival', '🪁'], [12, 8, '臘八', 'Laba Festival', ''], [12, 24, '謝灶', 'Send off the Kitchen God', '']];
const SOLAR_FEST = [[214, '情人節', "Valentine's Day"], [1031, '萬聖節前夕', 'Halloween'], [1224, '平安夜', 'Christmas Eve']];
const HOL_PIC = [[/^一月一日$/, '🧨'], [/農曆年/, '🏮'], [/復活節|耶穌受難/, '🐣'], [/清明/, '🌿'], [/佛誕/, '🪷'], [/端午/, '🐲'], [/中秋/, '🥮'], [/重陽/, '🪁'], [/聖誕/, '🎄'], [/英女/, '👑'], [/查理斯/, '💒'], [/重光|抗日|和平/, '🕊'], [/成立紀念日|國慶/, '🎆']];

const OFFICER = {
  建: ['Establish', 'steady beginnings, but leave the ground undug'], 除: ['Remove', 'clearing out, cleaning and shaking off bad luck'], 滿: ['Full', 'gathering and celebrating'], 平: ['Level', 'ordinary things, kept even'],
  定: ['Settle', 'agreements and arrangements meant to last'], 執: ['Grasp', 'holding on and seeing things through'], 破: ['Break', 'taking things down, and little else'], 危: ['Danger', 'care, especially at heights'],
  成: ['Accomplish', 'starting things you want to succeed'], 收: ['Harvest', 'collecting what is due'], 開: ['Open', 'openings and new ventures'], 閉: ['Close', 'finishing and sealing up']
};

// Couplets for the two sides of the sheet: first line on the right, second on the left.
const COUPLETS = ['知足四時居樂境|寬懷到處遇春風', '天增歲月人增壽|春滿乾坤福滿門', '一帆風順年年好|萬事如意步步高', '生意興隆通四海|財源茂盛達三江', '和順一門有百福|平安二字值千金', '向陽門第春常在|積善人家慶有餘', '春臨大地百花艷|節至人間萬象新', '福如東海長流水|壽比南山不老松', '寶劍鋒從磨礪出|梅花香自苦寒來', '書山有路勤為徑|學海無涯苦作舟', '喜居寶地千年旺|福照家門萬事興', '五湖四海皆春色|萬水千山盡得輝', '一年四季春常在|萬紫千紅永開花', '世事洞明皆學問|人情練達即文章', '大地回春千山秀|日照神州百業興', '歲通盛世家家富|人遇年華個個歡'];
const NY_COUPLET = '爆竹聲聲辭舊歲|紅梅朵朵迎新春';

// 宜 / 忌 activities in plain English, roughly in the order a household would look for them.
const DO = {
  諸事不宜: 'nothing is favoured today', 嫁娶: 'weddings', 祭祀: 'worship and offerings', 祈福: 'praying for blessings', 入宅: 'moving into a new home', 移徙: 'moving house', 開市: 'opening for business', 出行: 'travel', 動土: 'breaking ground', 會親友: 'seeing family and friends', 訂盟: 'engagements', 納采: 'betrothal gifts', 交易: 'trading', 立券: 'signing contracts', 納財: 'collecting money', 理髮: 'haircuts', 沐浴: 'ritual bathing', 掃舍: 'cleaning house', 安床: 'placing a bed', 修造: 'renovation', 求醫: 'seeing a doctor', 治病: 'medical treatment', 入學: 'starting school', 赴任: 'starting a new job', 置產: 'buying property', 安門: 'fitting doors', 作灶: 'installing a stove', 開光: 'consecrating a statue', 求嗣: 'praying for children', 裁衣: 'making clothes', 栽種: 'planting', 上梁: 'raising roof beams', 安葬: 'burial', 破土: 'opening a grave', 解除: 'cleansing rites', 出火: 'moving the household altar', 安香: 'setting up an altar', 進人口: 'adding to the household', 冠笄: 'coming-of-age rites', 起基: 'laying foundations', 蓋屋: 'roofing a house', 拆卸: 'demolition', 伐木: 'felling trees', 掘井: 'digging a well', 納畜: 'buying livestock', 牧養: 'rearing animals', 入殮: 'placing the dead in the coffin', 移柩: 'moving a coffin', 除服: 'ending mourning', 成服: 'putting on mourning clothes', 啟鑽: 'reburial', 行喪: 'funerals', 修墳: 'repairing graves', 立碑: 'putting up a headstone', 謝土: 'thanking the earth god', 齋醮: 'Taoist rites', 酬神: 'thanking the gods', 掛匾: 'hanging a signboard', 塑繪: 'painting and sculpting statues', 豎柱: 'raising pillars', 作梁: 'making beams', 結網: 'making nets', 壞垣: 'knocking down walls', 破屋: 'tearing down a house', 造畜稠: 'building animal pens', 安機械: 'installing machinery', 塞穴: 'blocking up holes', 捕捉: 'pest control', 開池: 'digging a pond', 畋獵: 'hunting', 平治道塗: 'repairing paths', 經絡: 'setting up a loom', 開倉: 'opening the storehouse', 造廟: 'building a temple', 合帳: 'making bed curtains', 放水: 'channelling water', 探病: 'visiting the sick', 造船: 'building boats', 修飾垣牆: 'decorating walls', 補垣: 'repairing walls', 造橋: 'building bridges', 定磉: 'setting pillar bases', 詞訟: 'lawsuits', 開生墳: 'preparing your own grave', 教牛馬: 'training animals', 合壽木: 'making a coffin', 出貨財: 'paying out money or goods', 造倉: 'building a storehouse', 架馬: 'setting up carpentry', 造車器: 'building vehicles', 取漁: 'fishing', 開廁: 'building a toilet', 整手足甲: 'trimming nails', 開渠: 'digging drains', 針灸: 'acupuncture', 開柱眼: 'cutting pillar joints', 安碓磑: 'installing a mill', 築堤: 'building embankments', 合脊: 'closing the roof ridge', 雕刻: 'carving', 普渡: 'rites for wandering spirits', 納婿: 'taking in a son-in-law', 習藝: 'learning a craft', 斷蟻: 'termite treatment', 問名: 'matching birth charts', 分居: 'dividing the household', 割蜜: 'harvesting honey', 歸岫: 'returning to retreat', 乘船: 'boat trips', 僱傭: 'hiring', 歸寧: "a bride's visit home", 修門: 'repairing doors', 餘事勿取: 'leave everything else', 無: 'nothing in particular'
};
const DO_ORDER = Object.fromEntries(Object.keys(DO).map((k, i) => [k, i]));

const TABOO = {
  甲: 'do not open the storehouse, or wealth scatters', 乙: 'do not plant, for nothing will grow tall', 丙: 'do not repair the stove, or trouble follows', 丁: 'do not cut your hair, or sores will come', 戊: 'do not take on land, for it brings the owner no luck', 己: 'do not tear up contracts, for both sides lose', 庚: 'do not set up the loom, for the threads tangle', 辛: 'do not make soy paste, for the host never tastes it', 壬: 'do not divert water, for it is hard to hold back', 癸: 'do not go to court, for your case is weak',
  子: 'do not ask a fortune teller, or you invite trouble', 丑: 'do not hold a coming-of-age, or the host stays away from home', 寅: 'do not make offerings, for the spirits will not taste them', 卯: 'do not dig a well, for the water will not be sweet', 辰: 'do not weep, or mourning doubles', 巳: 'do not travel far, or money goes missing', 午: 'do not thatch the roof, or the house changes hands', 未: 'do not take medicine, or poison enters the body', 申: 'do not set up a bed, or spirits enter the room', 酉: 'do not host guests, or drink takes over', 戌: 'do not eat dog, or strange things climb into bed', 亥: 'do not hold a wedding, for it is unlucky for the groom'
};

const trad = s => [...s].map(c => S2T[c] || c).join('');
const two = n => String(n).padStart(2, '0');
const mod = (n, k) => ((n % k) + k) % k;
const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const serial = d => Date.UTC(d.y, d.m - 1, d.d) / 864e5;
const fromSerial = n => { const t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() } };
const shift = (d, n) => fromSerial(serial(d) + n);
const weekday = d => mod(serial(d) + 4, 7);
const today = () => { const t = new Date(); return { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() } };
const same = (a, b) => a.y === b.y && a.m === b.m && a.d === b.d;

// The year's 24 solar terms in Hong Kong time, rounded to the minute.
const termCache = {};
function terms(y) {
  if (termCache[y]) return termCache[y];
  const seen = new Map();
  for (const [m, d] of [[1, 15], [6, 15], [12, 28]]) {
    const table = Solar.fromYmd(y, m, d).getLunar().getJieQiTable();
    for (const s of Object.values(table)) {
      if (Math.abs(s.getYear() - y) > 1) continue;
      const t = Math.round(Date.UTC(s.getYear(), s.getMonth() - 1, s.getDay(), s.getHour(), s.getMinute(), s.getSecond()) / 6e4);
      const u = new Date(t * 6e4);
      if (u.getUTCFullYear() === y) seen.set(t, { y, m: u.getUTCMonth() + 1, d: u.getUTCDate(), h: u.getUTCHours(), min: u.getUTCMinutes(), t });
    }
  }
  const list = [...seen.values()].sort((a, b) => a.t - b.t);
  return termCache[y] = list.map((x, i) => ({ ...x, zh: TERMS[i][0], en: TERMS[i][1], i }));
}

const holCache = {};
function holiday(d) {
  const table = holCache[d.y] ??= Object.fromEntries((HOL[d.y] || '').split(' ').filter(Boolean).map(s => s.split(':')));
  return (table[two(d.m) + two(d.d)] || '').split('+').filter(Boolean).map(i => HOL_NAMES[i]);
}

const raceCache = {};
function race(d) {
  const table = raceCache[d.y] ??= Object.fromEntries((RACES[d.y] || '').split(' ').filter(Boolean).map(s => [s.slice(0, 4), s[4]]));
  const v = table[two(d.m) + two(d.d)];
  return v && (v === 'S' ? ['沙田', 'Sha Tin'] : ['跑馬地', 'Happy Valley']);
}

// Sunrise and sunset at the Hong Kong Observatory (22.302 N, 114.174 E), standard time.
function sun(d) {
  const rad = Math.PI / 180, lat = 22.302 * rad;
  const at = rise => {
    let min = rise ? 390 : 1080;
    for (let k = 0; k < 3; k++) {
      const T = (serial(d) + (min / 60 - 8) / 24 - 10957.5) / 36525;
      const L = mod(280.46646 + T * 36000.76983, 360), M = (357.52911 + T * 35999.05029) * rad;
      const C = (1.914602 - .004817 * T) * Math.sin(M) + .019993 * Math.sin(2 * M) + .000289 * Math.sin(3 * M);
      const om = (125.04 - 1934.136 * T) * rad, lam = (L + C - .00569 - .00478 * Math.sin(om)) * rad;
      const eps = (23.439291 - .0130042 * T + .00256 * Math.cos(om)) * rad, dec = Math.asin(Math.sin(eps) * Math.sin(lam));
      const v = Math.tan(eps / 2) ** 2, e = .016708634 - .000042037 * T, l = L * rad;
      const eot = 4 / rad * (v * Math.sin(2 * l) - 2 * e * Math.sin(M) + 4 * e * v * Math.sin(M) * Math.cos(2 * l) - .5 * v * v * Math.sin(4 * l) - 1.25 * e * e * Math.sin(2 * M));
      const H = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat) * Math.cos(dec)) - Math.tan(lat) * Math.tan(dec)) / rad;
      min = 720 - 4 * (114.174 + (rise ? H : -H)) - eot + 480;
    }
    min = Math.round(min);
    return two(Math.floor(min / 60)) + ':' + two(min % 60);
  };
  return [at(true), at(false)];
}

// Traditional look-up rules, by day stem, day branch or month branch.
const LUSHEN = { 甲: '寅', 乙: '卯', 丙: '巳', 丁: '午', 戊: '巳', 己: '午', 庚: '申', 辛: '酉', 壬: '亥', 癸: '子' };
const TIANYI = { 甲: '丑未', 戊: '丑未', 庚: '丑未', 乙: '子申', 己: '子申', 丙: '亥酉', 丁: '亥酉', 壬: '卯巳', 癸: '卯巳', 辛: '午寅' };
const TIANDE = { 寅: '丁', 卯: '坤', 辰: '壬', 巳: '辛', 午: '乾', 未: '甲', 申: '癸', 酉: '艮', 戌: '丙', 亥: '乙', 子: '巽', 丑: '庚' };
const YUEDE = z => '壬庚丙甲'[ZHI.indexOf(z) % 4];
const SANHE = z => { const i = ZHI.indexOf(z); return [(i + 4) % 12, (i + 8) % 12] };
const LIUHE = z => mod(1 - ZHI.indexOf(z), 12);

// How each sign stands with the year's branch: 太歲.
const XING = { 子: '卯', 卯: '子', 寅: '巳', 巳: '申', 申: '寅', 丑: '戌', 戌: '未', 未: '丑', 辰: '辰', 午: '午', 酉: '酉', 亥: '亥' };
const PO = { 子: '酉', 酉: '子', 卯: '午', 午: '卯', 辰: '丑', 丑: '辰', 未: '戌', 戌: '未', 寅: '亥', 亥: '寅', 巳: '申', 申: '巳' };
function taisui(signIdx, yearIdx) {
  const s = ZHI[signIdx], y = ZHI[yearIdx], out = [];
  if (signIdx === yearIdx) out.push(['值太歲', 'it is your own zodiac year']);
  if (mod(signIdx + 6, 12) === yearIdx) out.push(['沖太歲', 'your sign is directly opposite the year']);
  if (signIdx !== yearIdx && (XING[s] === y || XING[y] === s)) out.push(['刑太歲', 'your sign and the year punish each other']);
  if (mod(7 - signIdx, 12) === yearIdx) out.push(['害太歲', 'your sign and the year undermine each other']);
  if (PO[s] === y) out.push(['破太歲', 'your sign and the year break each other']);
  return out;
}

// 稱骨 weights in 錢: year (甲子 onward), lunar month, lunar day, double-hour.
const BONE_Y = [12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 15, 9, 16, 8, 8, 19, 12, 6, 8, 7, 5, 15, 6, 16, 15, 8, 9, 12, 10, 7, 15, 6, 5, 14, 14, 9, 7, 7, 9, 12, 8, 7, 13, 5, 14, 5, 9, 17, 5, 7, 12, 8, 8, 6, 19, 6, 8, 16, 10, 7];
const BONE_M = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5];
const BONE_D = [5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16, 6];
const BONE_H = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6];
const gzIndex = gz => { for (let i = 0; i < 60; i++) if (GAN[i % 10] + ZHI[i % 12] === gz) return i };

// 宜 and 忌 only, for scanning many days quickly.
const clean = list => list.map(trad).sort((a, b) => (DO_ORDER[a] ?? 999) - (DO_ORDER[b] ?? 999));
const lunarOf = d => Solar.fromYmd(d.y, d.m, d.d).getLunar();

function lunarDate(d) {
  const l = lunarOf(d), m = l.getMonth(), day = l.getDay();
  return { l, year: l.getYear(), month: Math.abs(m), leap: m < 0, day, big: LunarMonth.fromYm(l.getYear(), m).getDayCount() === 30, dayZh: trad(l.getDayInChinese()) };
}

function festivals(d, L) {
  const out = [];
  if (!L.leap) for (const [m, day, zh, en, pic] of LUNAR_FEST) if (L.month === m && L.day === day) out.push([zh, en, pic]);
  if (lunarDate(shift(d, 1)).month === 1 && lunarDate(shift(d, 1)).day === 1) out.push(['除夕', "Lunar New Year's Eve", '🏮']);
  const md = d.m * 100 + d.d, dow = weekday(d);
  for (const [k, zh, en] of SOLAR_FEST) if (k === md) out.push([zh, en, '']);
  if (d.m === 5 && dow === 0 && d.d > 7 && d.d < 15) out.push(['母親節', "Mother's Day", '']);
  if (d.m === 6 && dow === 0 && d.d > 14 && d.d < 22) out.push(['父親節', "Father's Day", '']);
  return out;
}

const cache = new Map();
function almanac(d) {
  const key = d.y * 1e4 + d.m * 100 + d.d;
  if (cache.has(key)) return cache.get(key);
  const L = lunarDate(d), l = L.l;
  const gz = l.getDayInGanZhi(), g = gz[0], z = gz[1], zi = ZHI.indexOf(z), monthGz = l.getMonthInGanZhi();
  const list = terms(d.y), term = list.find(t => t.m === d.m && t.d === d.d);
  const next = [...list, terms(d.y + 1)[0]].find(t => Date.UTC(t.y, t.m - 1, t.d) / 864e5 > serial(d));
  const hol = holiday(d), fest = festivals(d, L).filter(f => !hol.some(h => h[0].startsWith(f[0].slice(0, 2)) && f[0] !== '農曆新年'));
  if (hol.some(h => h[0] === '農曆年初一')) fest.splice(0, 1);
  if (term && ['驚蟄', '冬至'].includes(term.zh)) fest.push(term.zh === '冬至' ? ['冬至', 'Winter Solstice, a family dinner night', '🥣'] : ['驚蟄', 'Insects Waken, the day for petty-person beating', '🐅']);
  const pic = hol.map(h => HOL_PIC.find(p => p[0].test(h[0]))?.[1]).find(Boolean) || fest.map(f => f[2]).find(Boolean) || '';
  const times = l.getTimes().slice(0, 12).map((t, i) => ({ z: ZHI[i], span: HOUR_SPAN[i], en: HOUR_EN[i], good: t.getTianShenLuck() === '吉' }));
  const chong = mod(zi + 6, 12), years = [];
  for (let y = d.y; years.length < 8; y--) if (mod(y - 4, 12) === chong) years.unshift(y);
  const tai = trad(l.getDayPositionTai()).split(' ');
  const dow = weekday(d), md = d.m * 100 + d.d, newYear = L.month === 1 && L.day <= 15 || hol.some(h => h[0] === '一月一日');
  const out = {
    d, L, key, dow, red: dow === 0 || hol.length > 0, hol, fest, pic, race: race(d), term, next,
    yearGz: l.getYearInGanZhi(), yearIdx: mod(L.year - 4, 12), gz, g, z, zi,
    pillars: [l.getYearInGanZhiByLiChun(), monthGz, gz],
    element: trad(l.getDayNaYin()).slice(-1), nayin: trad(l.getDayNaYin()), mansion: trad(l.getXiu()), officer: trad(l.getZhiXing()),
    yi: clean(l.getDayYi()), ji: clean(l.getDayJi()), times, chong, years, sha: l.getDaySha() === '东' ? '東' : l.getDaySha(),
    tai, joy: trad(l.getDayPositionXiDesc()), wealth: trad(l.getDayPositionCaiDesc()), noble: trad(l.getDayPositionYangGuiDesc()), noble2: trad(l.getDayPositionYinGuiDesc()),
    stars: [['祿神', LUSHEN[g]], ['天乙', TIANYI[g]], ['天德', TIANDE[monthGz[1]]], ['月德', YUEDE(monthGz[1])], ['三合', SANHE(z).map(i => ZHI[i]).join('')], ['六合', ZHI[LIUHE(z)]]],
    friends: [...SANHE(z), LIUHE(z)], sign: SIGNS.find(s => md < s[0] || s[0] === 1232), sun: sun(d),
    couplet: (newYear ? NY_COUPLET : COUPLETS[mod(serial(d), COUPLETS.length)]).split('|'),
    coupletEn: (newYear ? NY_COUPLET_EN : COUPLETS_EN[mod(serial(d), COUPLETS.length)]).split('|')
  };
  if (cache.size > 400) cache.clear();
  cache.set(key, out);
  return out;
}
