// Everything the page says, in both languages. Almanac terms themselves live in almanac.js.
// The feedback form's web address. While it is empty, the page shows no feedback links.
const FEEDBACK = 'https://docs.google.com/forms/d/e/1FAIpQLSehJTCX7L_on-qd1wAtxirh9gSjb0iD8R6KMG5WYAU_VvmRkw/viewform';
const EN_ELEMENT = { 甲: 'Wood', 乙: 'Wood', 丙: 'Fire', 丁: 'Fire', 戊: 'Earth', 己: 'Earth', 庚: 'Metal', 辛: 'Metal', 壬: 'Water', 癸: 'Water', 金: 'Metal', 木: 'Wood', 水: 'Water', 火: 'Fire', 土: 'Earth' };
const pillarEn = gz => `${EN_ELEMENT[gz[0]]} ${ANIMAL_EN[ZHI.indexOf(gz[1])]}`;
const stemEn = c => ({ 乾: 'Northwest', 坤: 'Southwest', 艮: 'Northeast', 巽: 'Southeast' })[c] || `${GAN.indexOf(c) % 2 ? 'Yin' : 'Yang'} ${EN_ELEMENT[c]}`;
const DIR_SHORT = { 正北: 'N', 東北: 'NE', 正東: 'E', 東南: 'SE', 正南: 'S', 西南: 'SW', 正西: 'W', 西北: 'NW' };
const SIGN_EN = { 山羊座: 'Capricorn', 水瓶座: 'Aquarius', 雙魚座: 'Pisces', 白羊座: 'Aries', 金牛座: 'Taurus', 雙子座: 'Gemini', 巨蟹座: 'Cancer', 獅子座: 'Leo', 處女座: 'Virgo', 天秤座: 'Libra', 天蠍座: 'Scorpio', 人馬座: 'Sagittarius' };

// The 28 lunar mansions.
const MANSION_EN = { 角: 'Horn', 亢: 'Neck', 氐: 'Root', 房: 'Room', 心: 'Heart', 尾: 'Tail', 箕: 'Basket', 斗: 'Dipper', 牛: 'Ox', 女: 'Girl', 虛: 'Emptiness', 危: 'Rooftop', 室: 'House', 壁: 'Wall', 奎: 'Legs', 婁: 'Bond', 胃: 'Stomach', 昴: 'Pleiades', 畢: 'Net', 觜: 'Beak', 參: 'Three Stars', 井: 'Well', 鬼: 'Ghost', 柳: 'Willow', 星: 'Star', 張: 'Bow', 翼: 'Wings', 軫: 'Chariot' };

// 胎神: where the unborn baby's spirit rests that day.
const TAI_PART = [['占大門', 'main door'], ['占房床', 'bed'], ['占碓磨', 'mill'], ['占門', 'door'], ['房床', 'bed'], ['廚灶', 'stove'], ['倉庫', 'storeroom'], ['碓磨', 'mill'], ['碓', 'pestle'], ['磨', 'mill'], ['床', 'bed'], ['爐', 'burner'], ['棲', 'coop'], ['栖', 'coop'], ['廁', 'toilet'], ['門', 'door']];
function taiEn([what, where]) {
  const parts = [];
  for (let s = what; s;) { const p = TAI_PART.find(k => s.startsWith(k[0])); if (!p) return { what, where }; parts.push(p[1]); s = s.slice(p[0].length) }
  const inside = where.startsWith('房內'), dir = where.replace(/^(外|房內)/, ''), full = DIR_EN[dir] || DIR_EN['正' + dir];
  return { what: [...new Set(parts)].join(' and '), where: inside ? (dir === '中' ? 'middle of the room' : `inside, ${full} side`) : `outside, ${full}` };
}

// English lines for the couplets, one word to a row, in the same order as COUPLETS.
const COUPLETS_EN = ['Be content, and every season is joyful|Be kind, and every road meets spring', 'Heaven adds years, people add life|Spring fills earth, blessings fill home', 'Smooth sailing, each year a good one|All goes well, each step goes higher', 'May trade flow to all four seas|May wealth flow in from three rivers', 'Harmony at home brings a hundred blessings|Peace alone is worth a thousand gold', 'A home facing sunlight always has spring|A family doing good always has plenty', 'Spring reaches earth, a hundred flowers glow|The feast arrives, and all looks new', 'Fortune flows like the great Eastern Sea|Long life like the Southern Hill pines', 'Grinding gives the sword its sharp edge|Bitter cold gives plum blossom its scent', "Diligence is the path up Book Mountain|Effort is the boat on learning's sea", 'Good ground keeps a home thriving forever|Good luck at the door lifts all', 'Five lakes, four seas, all in spring|Ten thousand hills and rivers all shining', 'All year round, spring never goes away|In every colour, flowers never stop blooming', 'Knowing the world is the truest learning|Knowing people well is the finest writing', 'Spring returns, and a thousand hills shine|Sunlight falls, and a hundred trades prosper', 'In good times, every home has plenty|In good years, every face is happy'];
const NY_COUPLET_EN = 'Crackers bang, sending the old year off|Plum blossoms open, greeting the new spring';

// Shorter names for the printed sheet, where the full ones do not fit.
const DO_SHORT = { 諸事不宜: 'Nothing today', 祭祀: 'Worship', 祈福: 'Prayers', 入宅: 'New home', 開市: 'Opening shop', 會親友: 'Seeing family', 立券: 'Contracts', 納財: 'Taking payment', 治病: 'Treatment', 赴任: 'New job', 作灶: 'Fitting a stove', 開光: 'Blessing statues', 求嗣: 'Wish for a baby', 上梁: 'Roof beams', 出火: 'Moving an altar', 安香: 'Placing an altar', 進人口: 'Adding family', 冠笄: 'Coming of age', 起基: 'Foundations', 蓋屋: 'Roofing', 納畜: 'Buying animals', 入殮: 'Encoffining', 成服: 'Mourning dress', 修墳: 'Grave repairs', 立碑: 'Headstones', 謝土: 'Thank earth god', 酬神: 'Thanking gods', 掛匾: 'Shop signs', 塑繪: 'Making statues', 壞垣: 'Breaking walls', 破屋: 'Razing a house', 造畜稠: 'Animal pens', 安機械: 'New machinery', 塞穴: 'Filling holes', 經絡: 'Weaving', 開倉: 'Opening stores', 造廟: 'Temple building', 合帳: 'Bed curtains', 放水: 'Water channels', 探病: 'Sick visits', 修飾垣牆: 'Wall finishing', 造橋: 'Bridges', 定磉: 'Pillar bases', 開生墳: 'Own grave plot', 教牛馬: 'Training horses', 出貨財: 'Paying out', 造倉: 'Storehouses', 架馬: 'Carpentry', 造車器: 'Making carts', 開廁: 'Toilets', 開柱眼: 'Pillar joints', 安碓磑: 'Fitting a mill', 築堤: 'Embankments', 合脊: 'Roof ridge', 普渡: 'Ghost rites', 納婿: 'Son-in-law joins', 斷蟻: 'Termite control', 問名: 'Matchmaking', 分居: 'Living apart', 割蜜: 'Taking honey', 歸岫: 'Retreat', 歸寧: "Bride's visit", 餘事勿取: 'Nothing else', 無: 'Nothing special' };
const doShort = k => { const s = DO_SHORT[k] || DO[k] || k; return s[0].toUpperCase() + s.slice(1) };

const HOL_SHORT = { 聖誕節後第一個周日: 'Christmas holiday', 聖誕節後第二個周日: 'Christmas holiday', 一月一日: "New Year's Day", 農曆年初一: 'Lunar New Year', 農曆年初二: 'Second day of Lunar New Year', 農曆年初三: 'Third day of Lunar New Year', 農曆年初四: 'Fourth day of Lunar New Year', 中秋節: 'Mid-Autumn Festival', 重光紀念日: 'Liberation Day', 中華民國國慶日: 'Double Tenth', 英國王儲查理斯王子與戴安娜婚禮: 'Wedding of Charles and Diana', 英女王伊利沙伯二世伉儷訪港的第二天: 'The Queen visits Hong Kong', 中秋節翌日: 'Day after Mid-Autumn Festival', 中秋節後第二日: 'Two days after Mid-Autumn Festival', 香港特別行政區成立紀念日: 'HKSAR Establishment Day', 香港特別行政區成立紀念日翌日: 'Day after HKSAR Establishment Day', 抗日戰爭勝利紀念日: 'Sino-Japanese War Victory Day', 中國人民抗日戰爭勝利70周年紀念日: '70th anniversary of war victory', 佛誕: "Buddha's Birthday", 佛誕翌日: "Day after Buddha's Birthday" };
const holShort = h => HOL_SHORT[h[0]] || h[1].replace(/^The day following /, 'Day after ').replace(/^The /, '');
// Names small enough for one square of the month view.
const CELL_EN = { 一月一日: 'New Year', 農曆年初一: 'Lunar NY', 農曆年初二: 'Lunar NY', 農曆年初三: 'Lunar NY', 農曆年初四: 'Lunar NY', 耶穌受難節: 'Good Friday', 復活節星期一: 'Easter', 清明節: 'Ching Ming', 佛誕: 'Buddha', 勞動節: 'Labour Day', 端午節: 'Tuen Ng', 香港特別行政區成立紀念日: 'HKSAR Day', 中秋節: 'Moon Fest', 中秋節翌日: 'Moon Fest', 國慶日: 'Nat’l Day', 重陽節: 'Chung Yeung', 聖誕節: 'Xmas', 聖誕節後第一個周日: 'Xmas', 聖誕節後第二個周日: 'Xmas', 英女皇壽辰: 'Queen’s Bday', 除夕: 'NY Eve', 元宵: 'Lantern', 冬至: 'Winter Solstice', 盂蘭節: 'Ghosts', 七姐誕: '7 Sisters', 天后誕: 'Tin Hau', 母親節: 'Mum’s Day', 父親節: 'Dad’s Day', 平安夜: 'Xmas Eve' };

// Plain Chinese for the older 宜 / 忌 terms.
const DO_ZH = { 諸事不宜: '今日不宜辦大事', 嫁娶: '結婚、辦喜事', 祭祀: '拜神、拜祖先', 祈福: '求神許願', 入宅: '搬入新居', 移徙: '搬屋', 開市: '開張做生意', 出行: '出門旅行', 動土: '動工、掘地', 會親友: '探親會友', 訂盟: '訂婚、過文定', 納采: '提親、送聘禮', 交易: '買賣', 立券: '簽合約', 納財: '收錢、收租', 理髮: '剪頭髮', 沐浴: '齋戒沐浴', 掃舍: '大掃除', 安床: '擺放新床', 修造: '裝修、修葺', 求醫: '看醫生', 治病: '接受治療', 入學: '開學、拜師', 赴任: '上任新工', 置產: '買樓置業', 安門: '安裝大門', 作灶: '安裝爐灶', 開光: '神像開光', 求嗣: '求子女', 裁衣: '做新衣', 栽種: '種植', 上梁: '安裝屋頂橫樑', 安葬: '下葬', 破土: '開墓穴', 解除: '驅邪除穢', 出火: '移動神位', 安香: '安放神位', 進人口: '收養、添家庭成員', 冠笄: '男女成年禮', 起基: '打地基', 蓋屋: '蓋屋頂', 拆卸: '拆除建築', 伐木: '斬樹', 掘井: '開井', 納畜: '買入牲口', 牧養: '飼養牲口', 入殮: '遺體放入棺木', 移柩: '移動靈柩', 除服: '脫下孝服', 成服: '穿上孝服', 啟鑽: '執骨遷葬', 行喪: '辦喪事', 修墳: '修葺墳墓', 立碑: '豎立墓碑', 謝土: '完工後拜謝土地', 齋醮: '打醮、做法事', 酬神: '還神', 掛匾: '掛招牌', 塑繪: '塑造、彩繪神像', 豎柱: '豎立屋柱', 作梁: '製作屋樑', 結網: '織網', 壞垣: '拆牆', 破屋: '拆屋', 造畜稠: '搭建牲口棚', 安機械: '安裝機器', 塞穴: '堵塞洞穴', 捕捉: '除蟲滅鼠', 開池: '挖池塘', 畋獵: '打獵', 平治道塗: '鋪平道路', 經絡: '織布', 開倉: '打開貨倉', 造廟: '興建廟宇', 合帳: '縫製蚊帳', 放水: '引水、注水', 探病: '探望病人', 造船: '建造船隻', 修飾垣牆: '粉飾牆身', 補垣: '修補牆身', 造橋: '建橋', 定磉: '安放柱腳石', 詞訟: '打官司', 開生墳: '預先建墓', 教牛馬: '訓練牲口', 合壽木: '製作棺木', 出貨財: '付款、出貨', 造倉: '建造貨倉', 架馬: '木工開工', 造車器: '製造車輛', 取漁: '捕魚', 開廁: '建造廁所', 整手足甲: '剪指甲', 開渠: '挖水渠', 針灸: '針灸治療', 開柱眼: '在屋柱開榫眼', 安碓磑: '安裝石磨', 築堤: '修築堤壩', 合脊: '封屋脊', 雕刻: '刻印、雕像', 普渡: '超度孤魂', 納婿: '招女婿', 習藝: '學手藝', 斷蟻: '滅白蟻', 問名: '合八字', 分居: '分家', 割蜜: '採蜜', 歸岫: '歸隱', 乘船: '坐船', 僱傭: '請人', 歸寧: '新娘回門', 修門: '修理門戶', 餘事勿取: '其他事都不宜做', 無: '沒有特別事項' };

const OFFICER_ZH = { 建: '萬物始生，適合開展計劃，但忌動土', 除: '除舊迎新，適合打掃、去霉氣', 滿: '豐盛圓滿，適合慶祝聚會', 平: '平平穩穩，適合處理日常事務', 定: '安定，適合訂約和長遠安排', 執: '把握執行，適合完成手上的工作', 破: '破敗，只適合拆卸', 危: '小心謹慎，尤其忌登高', 成: '有成就，適合開始想成功的事', 收: '收成，適合收賬', 開: '開通，適合開張和新嘗試', 閉: '收藏，適合收尾和封存' };
// 彭祖百忌
const TABOO_ZH = { 甲: '甲不開倉，財物耗散', 乙: '乙不栽植，千株不長', 丙: '丙不修灶，必見災殃', 丁: '丁不剃頭，頭必生瘡', 戊: '戊不受田，田主不祥', 己: '己不破券，二比並亡', 庚: '庚不經絡，織機虛張', 辛: '辛不合醬，主人不嘗', 壬: '壬不泱水，更難提防', 癸: '癸不詞訟，理弱敵強', 子: '子不問卜，自惹禍殃', 丑: '丑不冠帶，主不還鄉', 寅: '寅不祭祀，神鬼不嘗', 卯: '卯不穿井，水泉不香', 辰: '辰不哭泣，必主重喪', 巳: '巳不遠行，財物伏藏', 午: '午不苫蓋，屋主更張', 未: '未不服藥，毒氣入腸', 申: '申不安床，鬼祟入房', 酉: '酉不會客，醉坐顛狂', 戌: '戌不吃犬，作怪上床', 亥: '亥不嫁娶，不利新郎' };
const TAISUI_ZH = { 值太歲: '正值本命年', 沖太歲: '生肖與流年正面相沖', 刑太歲: '生肖與流年相刑', 害太歲: '生肖與流年相害', 破太歲: '生肖與流年相破' };
const HOUR_ZH = ['子時（夜晚11時至1時）', '丑時（凌晨1時至3時）', '寅時（凌晨3時至5時）', '卯時（早上5時至7時）', '辰時（早上7時至9時）', '巳時（早上9時至11時）', '午時（中午11時至1時）', '未時（下午1時至3時）', '申時（下午3時至5時）', '酉時（下午5時至7時）', '戌時（晚上7時至9時）', '亥時（晚上9時至11時）'];

const ordinal = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const lunarMonthZh = L => `${L.leap ? '閏' : ''}${L.month === 1 ? '正' : NUM[L.month]}月`;
const moonAt = day => day === 1 ? 0 : day < 7 ? 1 : day < 9 ? 2 : day < 14 ? 3 : day < 18 ? 4 : day < 22 ? 5 : day < 24 ? 6 : 7;

// Where the history in the About section comes from.
const SOURCES = [
  ['香港教育大學', 'Education University of Hong Kong', 'https://www.eduhk.hk/chineseculture/content/hkculture/tm/custom/custom03.pdf'],
  ['中大《大學線》', 'U-Beat, CUHK', 'https://ubeat.com.cuhk.edu.hk/ubeat_past/091293/tungshing.pdf'],
  ['香港01', 'HK01', 'https://www.hk01.com/sns/article/858582'],
  ['立法會文件', 'Legislative Council paper', 'https://www.legco.gov.hk/yr13-14/english/panels/ha/papers/ha0617cb2-1719-4-e.pdf'],
  ['Obscura', 'Obscura', 'https://www.obscura-magazine.com/all/stories/object/daily-wall-calendar/'],
  ['TheCollector', 'TheCollector', 'https://www.thecollector.com/yuefenpai-facts-chinese-calendar-advertisements/']
];

const UI = {
  zh: {
    code: 'zh-Hant-HK', ribbon: ['丁財兩旺', '出入平安'], wish: [...'恭喜發財'].map(c => `<span>${c}</span>`).join(''),
    shop: '福興茶樓', gift: '敬贈', shopLabel: '印在日曆上的店名', langLabel: '語言',
    controls: '日曆控制', back: '貼返', tear: '撕一張', now: '今日', jump: '揀日子', sound: ['聲音：關', '聲音：開'], sections: '頁內導覽',
    toMonth: '月曆', toDays: '擇日', toSign: '生肖', toTerms: '節氣', toSay: '意見',
    h80: '八十年代的今日', p80: '揀一個年份，把那年的日曆掛上牆。', prev: '上個月', next: '下個月',
    hDays: '擇好日子', want: '我想', from: '由哪天開始', free: '只看星期六、日和假期', safe: '避開與我生肖相沖的日子', more: '再看多幾日', none: '未來兩年沒有合適的日子。試試包括平日。',
    hSign: '我的生肖', born: '出生日期', hour: '出生時辰', unsure: '不清楚', hint: '向左右掃一下，撕走這張',
    noBirth: '輸入出生日期，看看你的生肖、有沒有犯太歲、骨重多少，還有你出生那天牆上掛的那張日曆。資料只留在這部機。',
    hSay: '你記得的日曆是怎樣的？', pSay: '有甚麼寫錯了，或者跟你家裏那本不同，請告訴我們。按鈕會打開一份簡短的Google表格。',
    // The "for fun only" notice: the strip above the calendar, the sheet shown on the first visit, and the box in the About section.
    fun: '只供懷舊和娛樂，不是真的', funMore: '詳情', pDays: '只供娛樂，請勿用來揀真正的日子。', pSign: '只供娛樂，不能預知你的將來。',
    notice: ['這本日曆重現八十年代香港的手撕日曆，只為好玩。宜忌、吉時、沖煞和命理都不是真正的預測或建議，內容亦可能有錯。', '請勿用來決定婚嫁、搬屋、健康、金錢、法律或其他重要事情。如當真使用，後果自負，我們概不負責。'],
    what: '這是甚麼？', hAbout: '關於這本日曆', hUse: '使用方法', hHistory: '通勝和日曆的歷史', hNote: '聲明', hWorked: '這本日曆怎樣計出來', sources: '資料來源：',
    intro: ['這是從前香港家庭、店舖和茶樓牆上掛的手撕日曆，在手機上重現。每張紙印有新曆和農曆日期，還有通勝的每日資料：宜做甚麼、忌做甚麼、吉時和吉神方位。綠色是平日，紅色是星期日和公眾假期。'],
    use: ['向左右掃一下，或按「撕一張」，就可以撕走當日那張。按「貼返」可以貼回上一張。', '看看當日的「宜」和「忌」，就知道從前的人怎樣揀日子結婚、搬屋或開張，再看有沒有沖自己的生肖。', '「擇好日子」會列出老通勝認為合適的日子，只供娛樂。', '在「我的生肖」輸入出生日期，可以看有沒有犯太歲和骨重多少，還可以翻到出生那天的日曆。', '「揀日子」可以翻到1901至2099年的任何一日。', '按日曆底的店名，可以改成你記得的舖頭。頁頂的按鈕可以轉換中文和英文。'],
    history: ['通勝源自朝廷頒行的曆書。清朝乾隆年間，民間獲准自行印製，但須經官方核准，稱為《通書》。廣東話「書」與「輸」同音，為求好意頭，便改稱「通勝」。', '蔡真步堂在晚清創立，蔡家於二戰時期由廣州來港，至今已傳到第四代，仍然編製通勝。2014年，通勝列入香港首份非物質文化遺產清單。', '印有每日宜忌的手撕日曆，大約在二十世紀中期出現。香港商號送月份牌給客人的做法更早，已知最早的一張由屈臣氏在1884年印製。'],
    note: ['這不是官方曆書，與任何通勝出版商、商號或香港天文台無關。日曆上的店名只是例子。', '公眾假期以政府公布為準，賽馬日以香港賽馬會公布為準。你輸入的生日只會存在這部機。'],
    worked: ['農曆日期、干支和節氣按香港時間計算，與香港天文台1970、1979、1983和1986年的曆表相符。日柱和沖煞也與四張香港印刷日曆的照片核對過，其中一張是1982年的。', '宜忌取自一份公開的通書資料。香港各家通勝的宜忌各有不同，所以與印刷版會有出入。時辰吉凶按黃道黑道計算，只分吉凶；印刷日曆多數另有「中」。', '公眾假期由1946年起。2027年以後的假期按現行法例推算。賽馬日只有2026/27年度馬季。日出日落以尖沙咀天文台計算。'],
    longDate: d => `${d.y}年${d.m}月${d.d}日 星期${WEEK[weekday(d)]}`, shortDate: d => `${d.m}月${d.d}日`, monthName: (y, m) => `${y}年${m}月`,
    clock: t => `${t.h < 5 ? '凌晨' : t.h < 12 ? '上午' : t.h < 18 ? '下午' : '晚上'}${t.h % 12 || 12}時${two(t.min)}分`,
    weekShort: w => '星期' + WEEK[w], hours: HOUR_ZH, wants: ['結婚', '搬屋', '開張做生意', '簽合約', '訂婚', '出門旅行', '裝修', '剪頭髮', '看醫生', '上任新工', '入學', '買樓置業', '安放新床', '拜神祈福', '探親會友', '安葬'],
    hol: h => h[0] === '一月一日' ? '元旦' : h[0], fest: f => f[0], gloss: k => DO_ZH[k] || '',
    lunar: (L, a) => `農曆${a.yearGz}年（${ANIMAL[a.yearIdx]}年）${lunarMonthZh(L)}${L.dayZh}`, moreItems: n => `還有${n}項`,
    holiday: n => `${n}（公眾假期）`, termToday: (t, c) => `${t.zh}，${c}交節`,
    clash: s => `今日沖你的生肖（${ANIMAL[s]}），宜靜不宜動。`, friendly: s => `今日與你的生肖（${ANIMAL[s]}）相合。`,
    rows(a, L, me, u) {
      return [
        ['宜', `<div class="good">${u.list(a.yi)}</div>`], ['忌', `<div class="bad">${u.list(a.ji)}</div>`],
        ['吉時', a.times.map((t, i) => t.good ? HOUR_ZH[i] : '').filter(Boolean).map(h => `<span class="nb">${h}</span>`).join('、')],
        ['沖煞', `${ANIMAL[a.zi]}日沖${ANIMAL[a.chong]}，${a.years.slice(1).join('、')}年出生的人要小心。煞${a.sha}。`],
        ['吉神方位', `喜神${a.joy}，財神${a.wealth}，陽貴人${a.noble}，陰貴人${a.noble2}。`],
        ['建除', `<b>${a.officer}日</b> ${OFFICER_ZH[a.officer]}。`],
        ['干支', `${a.pillars[0]}年、${a.pillars[1]}月、${a.pillars[2]}日，納音${a.nayin}，${a.mansion}宿。`],
        ['胎神', `${a.tai.join('，')}。家有孕婦，避免在該處敲打或搬動。`],
        ['彭祖百忌', `${TABOO_ZH[a.g]}。${TABOO_ZH[a.z]}。`],
        ...(a.race ? [['賽馬', `今日${a.race[0]}賽馬。`]] : []),
        ['日月', `日出${a.sun[0]}，日落${a.sun[1]}。月相：${['新月', '蛾眉月', '上弦月', '漸盈凸月', '滿月', '漸虧凸月', '下弦月', '殘月'][moonAt(L.day)]}。`],
        ...(a.term ? [] : [['下個節氣', `<b>${a.next.zh}</b> ${this.shortDate(a.next)}${this.clock(a.next)}。`]])
      ];
    },
    raceAria: r => `，${r[0]}賽馬`, foundNote: (x, h) => `${h ? h + '。' : ''}沖${ANIMAL[x.clash]}。`,
    sign: s => `屬${ANIMAL[s]}`,
    yearName: (y, i) => `${y} ${ANIMAL[i]}年：`, tai: x => `${x.map(k => `${k[0]}，${TAISUI_ZH[k[0]]}`).join('；')}。不少人會在年初到廟宇攝太歲。`, noTai: '不犯太歲。',
    addHour: '<p>加上出生時辰，就可以稱骨。</p>', bone: q => `<b>你的骨重${NUM[Math.floor(q / 10)]}両${q % 10 ? NUM[q % 10] + '錢' : ''}</b>（稱骨）。通勝說，骨愈重，命愈好。`, ends: ['二両一錢', '七両二錢'], birthPage: '看看那天的日曆',
    termsTitle: y => `${y}年二十四節氣`, term: t => `<b>${t.zh}</b>${t.m}月${t.d}日<br>${UI.zh.clock(t)}`,
    aria: d => `${UI.zh.longDate(d)}的日曆紙。按右箭嘴撕走，按左箭嘴貼返上一張。`
  },
  en: {
    code: 'en', ribbon: ['Family and fortune', 'Safe journeys'], wish: 'Kung Hei Fat Choy',
    shop: 'Fook Hing Tea House', gift: 'With compliments from', shopLabel: 'Name printed on the calendar', langLabel: 'Language',
    controls: 'Calendar controls', back: 'Put back', tear: 'Tear off', now: 'Today', jump: 'Go to date', sound: ['Sound off', 'Sound on'], sections: 'Sections',
    toMonth: 'Month', toDays: 'Good days', toSign: 'My sign', toTerms: 'Solar terms', toSay: 'Feedback',
    h80: 'This day in the 80s', p80: 'Pick a year to hang that calendar on the wall instead.', prev: 'Previous month', next: 'Next month',
    hDays: 'Find a good day', want: 'I want to', from: 'Starting from', free: 'Sundays, Saturdays and holidays only', safe: 'Skip days that clash with my sign', more: 'Show more days', none: 'No day in the next two years fits. Try including weekdays.',
    hSign: 'My sign', born: 'Date of birth', hour: 'Hour of birth', unsure: 'Not sure', hint: 'Swipe the page sideways to tear it off',
    noBirth: 'Enter your date of birth to see your zodiac sign, how you stand with the year, your bone weight, and the page that hung on the wall the day you were born. It stays on this device.',
    hSay: 'How do you remember it?', pSay: 'If something is wrong, or differs from the calendar in your home, please tell us. The button opens a short Google Form.',
    fun: 'For nostalgia and fun only. It’s not real.', funMore: 'More', pDays: 'Just for fun. Please don’t use it to pick a real date.', pSign: 'Just for fun. It can’t tell your future.',
    notice: ['This calendar brings back the tear-off calendars of 1980s Hong Kong, just for fun. The good and bad days, lucky hours, clashes and fortunes are not real predictions or advice, and there may be mistakes.', 'Please don’t use it to decide on a wedding, a move, your health, money, legal matters or anything else important. If you use it for real, it is at your own risk, and we take no responsibility.'],
    what: 'What is this?', hAbout: 'About this calendar', hUse: 'How to use it', hHistory: 'A short history', hNote: 'Please note', hWorked: 'How the pages are worked out', sources: 'Sources: ',
    intro: ['This is the tear-off wall calendar that used to hang in Hong Kong homes, shops and tea houses, remade for your phone. Each page gives the Western and lunar dates, with the day’s advice from the Tung Shing (<span lang="zh-Hant-HK">通勝</span>), the Chinese almanac: what the day is good for, what to avoid, and the lucky hours and directions. Green pages are ordinary days. Red pages are Sundays and public holidays.'],
    use: ['Swipe the page left or right to tear it off, or press Tear off. Put back returns the last page.', 'Read what the day is good for and what to avoid, and see how people used to pick a day for a wedding, a move or a shop opening. Then see if it clashes with your sign.', 'Find a good day lists the days the old almanac would have picked, just for fun.', 'Enter your date of birth under My sign to see how you stand with the year, your bone weight, and the page from the day you were born.', 'Go to date opens any day from 1901 to 2099.', 'Tap the shop name at the foot of the calendar to change it to one you remember. The buttons at the top switch between Chinese and English.'],
    history: ['The almanac grew out of the calendar issued by China’s imperial court. In the reign of the Qianlong emperor (1735 to 1796), private printers were allowed to publish their own, with official approval, under the name <span lang="zh-Hant-HK">通書</span>. In Cantonese <span lang="zh-Hant-HK">書</span>, book, sounds like <span lang="zh-Hant-HK">輸</span>, to lose. For better luck people changed it to <span lang="zh-Hant-HK">勝</span>, to win, which gives Tung Shing.', 'The almanac house Choi Gen Po Tong (<span lang="zh-Hant-HK">蔡真步堂</span>) began in the late Qing dynasty. The Choi family came from Guangzhou to Hong Kong during the Second World War and still compiles the almanac, now in its fourth generation. In 2014 the almanac was listed in Hong Kong’s first intangible cultural heritage inventory.', 'Tear-off wall calendars printed with the day’s advice date from around the middle of the 20th century. Hong Kong companies were giving customers calendar posters well before that. The earliest one known was made by A.S. Watson in 1884.'],
    note: ['This is not an official calendar, and it has no connection with any almanac publisher, any shop or the Hong Kong Observatory. The shop name on it is only an example.', 'For public holidays, go by the government’s announcements, and for race days, the Hong Kong Jockey Club’s. The birthday you enter is kept only on this device.'],
    worked: ["Lunar dates, day pillars and solar terms are calculated for Hong Kong time, and match the Hong Kong Observatory's tables for 1970, 1979, 1983 and 1986. The day pillar and clashing sign also agree with photos of four printed Hong Kong calendar pages, one of them from 1982.", "The good-for and avoid lists come from a published almanac table. Hong Kong's almanac makers each keep their own, so a printed Tung Shing can differ on some activities. Lucky hours use the yellow-path and black-path rule, which gives only lucky or unlucky. Printed calendars often add a middle grade from their own tables.", "Public holidays run from 1946. Those after 2027 follow today's law and are projections. Racing days cover the 2026/27 season only. Sunrise and sunset are calculated for the Observatory in Tsim Sha Tsui.", 'The English on the page is a plain translation made for this calendar, not taken from a printed one.'],
    longDate: d => `${WEEK_EN[weekday(d)]} ${d.d} ${MONTH_EN[d.m - 1]} ${d.y}`, shortDate: d => `${d.d} ${MONTH_EN[d.m - 1]}`, monthName: (y, m) => `${MONTH_EN[m - 1]} ${y}`,
    clock: t => `${t.h % 12 || 12}:${two(t.min)}${t.h < 12 ? 'am' : 'pm'}`,
    weekShort: w => WEEK_EN[w].slice(0, 3), hours: HOUR_EN, wants: ['Get married', 'Move house', 'Open a business', 'Sign a contract', 'Get engaged', 'Travel', 'Renovate', 'Get a haircut', 'See a doctor', 'Start a new job', 'Start school', 'Buy property', 'Place a new bed', 'Pray and make offerings', 'See family and friends', 'Hold a burial'],
    hol: h => h[0] === '一月一日' ? "New Year's Day" : h[1], fest: f => f[1], gloss: k => DO[k] || '',
    lunar: (L, a) => `${ordinal(L.day)} day of the ${L.leap ? 'leap ' : ''}${ordinal(L.month)} lunar month, Year of the ${ANIMAL_EN[a.yearIdx]}`, moreItems: n => `${n} more`,
    holiday: n => `${n} (public holiday)`, termToday: (t, c) => `${t.en}, a solar term, begins at ${c}`,
    clash: s => `Today clashes with your sign, the ${ANIMAL_EN[s]}. Keep it a quiet day.`, friendly: s => `A friendly day for your sign, the ${ANIMAL_EN[s]}.`,
    rows(a, L, me, u) {
      const b = s => `<b lang="zh-Hant-HK">${s}</b>`, t = taiEn(a.tai);
      return [
        ['Good for', `<div class="good">${u.list(a.yi)}</div>`], ['Avoid', `<div class="bad">${u.list(a.ji)}</div>`],
        ['Lucky hours', a.times.filter(t => t.good).map(t => `<span class="nb">${t.en}</span>`).join(', ')],
        ['Clash', `This is a ${ANIMAL_EN[a.zi]} day, so people born in ${ANIMAL_EN[a.chong]} years (${a.years.slice(1).join(', ')}) should take care. The unlucky direction is ${DIR_EN['正' + a.sha]}.`],
        ['Lucky directions', `Joy ${DIR_EN[a.joy]}, wealth ${DIR_EN[a.wealth]}, helpful people ${DIR_EN[a.noble]} by day and ${DIR_EN[a.noble2]} by night.`],
        ['Day type', `${b(a.officer)} ${OFFICER[a.officer][0]}. A day for ${OFFICER[a.officer][1]}.`],
        ['Pillars', `${b(a.pillars[0])} ${pillarEn(a.pillars[0])} year, ${b(a.pillars[1])} ${pillarEn(a.pillars[1])} month, ${b(a.pillars[2])} ${pillarEn(a.pillars[2])} day. The moon is in the ${b(a.mansion)} ${MANSION_EN[a.mansion]} mansion.`],
        ["Baby's spirit", `${b('胎神')} rests at the ${t.what}, ${t.where}. Homes expecting a baby avoid hammering or moving things there.`],
        ['Old taboos', `On a ${b(a.g)} day, ${TABOO[a.g]}. On a ${b(a.z)} day, ${TABOO[a.z]}.`],
        ['Couplet', `<span lang="zh-Hant-HK">${a.couplet.join('，')}</span><br>${a.coupletEn[0]}. ${a.coupletEn[1]}.`],
        ...(a.race ? [['Racing', `Races at ${a.race[1]} today.`]] : []),
        ['Sun and moon', `Sunrise ${a.sun[0]}, sunset ${a.sun[1]}. The moon is ${L.day} ${L.day === 1 ? 'day' : 'days'} into its month: ${['new moon', 'waxing crescent', 'first quarter', 'waxing, nearly full', 'full moon', 'waning, just past full', 'last quarter', 'waning crescent'][moonAt(L.day)]}.`],
        ...(a.term ? [] : [['Next season', `${b(a.next.zh)} ${a.next.en}, ${this.shortDate(a.next)} at ${this.clock(a.next)}.`]])
      ];
    },
    raceAria: r => `, racing at ${r[1]}`, foundNote: (x, h) => `${h ? h + '. ' : ''}Clashes with the ${ANIMAL_EN[x.clash]}.`,
    sign: s => `Year of the ${ANIMAL_EN[s]}`,
    yearName: (y, i) => `${y}, Year of the ${ANIMAL_EN[i]}: `, tai: x => `${x.map(k => `<span lang="zh-Hant-HK">${k[0]}</span>, ${k[1]}`).join('; ')}. Many people visit a temple early in the year to appease Tai Sui.`, noTai: 'no conflict with Tai Sui.',
    addHour: '<p>Add your hour of birth to weigh your bones.</p>', bone: q => `<b>Your bones weigh ${Math.floor(q / 10)} taels ${q % 10} mace</b> (<span lang="zh-Hant-HK">稱骨</span>). The heavier, the easier the life, the almanac says.`, ends: ['2 taels 1', '7 taels 2'], birthPage: 'Show the page from that day',
    termsTitle: y => `Solar terms in ${y}`, term: t => `<b lang="zh-Hant-HK">${t.zh}</b>${t.d} ${MONTH_EN[t.m - 1].slice(0, 3)}, ${UI.en.clock(t)}<br>${t.en}`,
    aria: d => `Calendar page for ${UI.en.longDate(d)}. Press the right arrow key to tear it off, the left arrow key to put the last one back.`
  }
};
UI.zh.bornLine = (d, L, gz) => `生於${UI.zh.longDate(d)}，農曆${gz}年${lunarMonthZh(L)}${L.dayZh}`;
UI.en.bornLine = (d, L, gz) => `Born ${UI.en.longDate(d)}, the ${ordinal(L.day)} day of the ${L.leap ? 'leap ' : ''}${ordinal(L.month)} lunar month (<span lang="zh-Hant-HK">${gz}年</span>)`;
