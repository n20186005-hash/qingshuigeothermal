export const analyticsConsent = {
  key: 'qingshui-analytics-consent',
  changeEvent: 'qingshui-analytics-consent-change',
};

export const site = {
  domain: 'QingshuiGeothermal.com',
  url: 'https://qingshuigeothermal.com',
  title: '清水地熱公園旅遊指南',
  shortTitle: '清水地熱',
  description:
    '宜蘭清水地熱公園旅遊指南：整理最新開放時間、免費入園資訊、地熱煮蛋時間、竹簍租借、停車費用、泡腳設施與交通方式，出發前快速掌握實用資訊。',
  phone: '03-989-4500',
  address: '宜蘭縣大同鄉三星路八段501巷150號',
  coordinates: {
    lat: 24.6118089,
    lng: 121.6365653,
  },
  lastVerified: '2026-11-18',
  ga4: 'G-HXM22WWPKP',
  mapsUrl: 'https://maps.app.goo.gl/FPUaiRQjNG8B9pUf6',
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3627.3444930501378!2d121.63656530000002!3d24.6118089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3468711555555555%3A0x515691ccf0d8cd0d!2z5riF5rC05Zyw54Ot5YWs5Zut!5e0!3m2!1szh-TW!2stw!4v1785383449050!5m2!1szh-TW!2stw',
};

// 最新景點評分與評價（同步自 Google 地圖使用者評價）
export const rating = {
  score: 4.5,
  count: 24959,
  source: 'Google 地圖',
  syncMonth: '2026 年 11 月',
  mapsUrl: site.mapsUrl,
  // 頁面展示用的評價概述（非逐條引用，僅歸納常見主題並標示來源）
  summary:
    '遊客多讚賞天然地熱煮食的新鮮體驗、免費足湯與山林蒸氣景觀，也常提到園區適合親子與半日散步；部分評論提醒假日人潮與停車需要提早規劃。',
};

export const navigation = [
  { label: '行前資訊', href: '#quick-info' },
  { label: '即時天氣', href: '#weather' },
  { label: '煮食攻略', href: '#cooking' },
  { label: '煮食計時器', href: '#timer' },
  { label: '交通停車', href: '#transport' },
  { label: '季節策略', href: '#season' },
  { label: '常見問題', href: '#faq' },
  { label: '周邊景點', href: '/nearby-attractions' },
];

// 專題頁（與首頁互鏈，擴大收錄面；slug 即路徑）
export const topicLinks = [
  { slug: 'opening-hours', label: '開放時間', desc: '每日 09:00–17:00 與休園說明' },
  { slug: 'geothermal-cooking', label: '地熱煮食', desc: '煮蛋時間、竹簍租借與安全' },
  { slug: 'transportation', label: '交通停車', desc: '自駕、綠 17 公車與停車費' },
  { slug: 'tickets-and-facilities', label: '門票與設施', desc: '免費入園、足湯與泡湯' },
  { slug: 'itinerary', label: '一日遊路線', desc: '半日／全日行程與周邊順遊' },
  { slug: 'visitor-center', label: '遊客服務中心', desc: '買食材、租竹簍、設施與入園順序' },
  { slug: 'nearby-attractions', label: '周邊景點', desc: '長埤湖、天送埤與三星順遊規劃' },
  { slug: 'guides/geothermal-education', label: '地熱教育與發電史', desc: '教育館、地熱資源與能源故事' },
  { slug: 'guides/food-prices-basket-rental', label: '食材價格與竹簍', desc: '看懂收費項目與租借流程' },
  { slug: 'guides/family-guide', label: '清水地熱親子遊', desc: '煮蛋、泡腳與兒童安全規劃' },
  { slug: 'guides/changpi-lake', label: '長埤湖風景區', desc: '湖岸步道、賞鳥與順遊交通' },
  { slug: 'guides/tiansongpi-station', label: '天送埤車站', desc: '日式木造站房與林業鐵道歷史' },
  { slug: 'guides/sanxing-day-trip-food', label: '三星一日遊與美食', desc: '三星蔥料理、卜肉與農村行程' },
  { slug: 'guides/rainy-winter-holiday-guide', label: '雨天冬季假日攻略', desc: '天氣、人潮與安全備案' },
];

export const quickFacts = [
  { icon: 'thermometer', label: '地熱泉溫', value: '約 95°C', note: '高溫區請保持距離' },
  { icon: 'ticket', label: '入園門票', value: '免費', note: '食材與部分設施另計' },
  { icon: 'clock', label: '建議停留', value: '2–3 小時', note: '含煮食、用餐與泡腳' },
  { icon: 'calendar', label: '一般時段', value: '09:00–17:00', note: '特殊日期以現場公告為準' },
];

export const cookingSteps = [
  {
    number: '01',
    title: '準備食材',
    text: '可在園區選購，也可自備適合水煮、容易熟透的食材。',
  },
  {
    number: '02',
    title: '租借竹簍',
    text: '依現場規定租借竹簍並記下編號，不使用塑膠籃具。',
  },
  {
    number: '03',
    title: '分類入簍',
    text: '不同熟成時間分開擺放，包裝食材確認耐熱且密封。',
  },
  {
    number: '04',
    title: '放入地熱池',
    text: '由成人操作竹簍，避免接觸高溫泉水、蒸氣與濕滑區域。',
  },
  {
    number: '05',
    title: '計時享用',
    text: '使用本站計時器輔助，取出後先瀝水、降溫，再慢慢享用。',
  },
];

export const foods = [
  { id: 'egg', name: '雞蛋', minutes: 12, label: '人氣首選', hint: '想吃全熟可視蛋量與池溫增加時間。', emoji: '🥚' },
  { id: 'corn', name: '玉米', minutes: 20, label: '親子推薦', hint: '較粗的玉米可切段，受熱更均勻。', emoji: '🌽' },
  { id: 'bamboo', name: '茭白筍', minutes: 18, label: '宜蘭風味', hint: '保留外殼烹煮，口感通常更清甜。', emoji: '🎋' },
  { id: 'sweet-potato', name: '地瓜', minutes: 30, label: '飽足感高', hint: '大小差異影響明顯，建議選小條。', emoji: '🍠' },
  { id: 'taro', name: '芋頭', minutes: 35, label: '需要耐心', hint: '切成適當大小，食用前確認中心熟透。', emoji: '🟣' },
  { id: 'peanut', name: '花生', minutes: 30, label: '分享小食', hint: '使用耐熱袋或依園區現場包裝方式烹煮。', emoji: '🥜' },
];

export const experiences = [
  {
    kicker: 'FREE FOOTBATH',
    title: '免費足湯',
    text: '等待食材熟成時，最適合到降溫後的足浴區休息。建議自備小毛巾，泡腳前先測試水溫。',
    image: '/images/geothermal-pool.webp',
    alt: '清水地熱公園山谷與地熱水池實景',
  },
  {
    kicker: 'HOT SPRING',
    title: '公共泡湯',
    text: '園區另有收費泡湯設施，通常需準備泳衣、泳帽與毛巾；票價與開放狀況以當日現場為準。',
    image: '/images/geothermal-zone.webp',
    alt: '清水地熱公園地熱設施與周邊山林',
  },
  {
    kicker: 'GEOTHERMAL STORY',
    title: '地熱教育',
    text: '從高溫泉水到地熱發電，清水地熱不只可以煮蛋，也是一處理解臺灣再生能源的自然教室。',
    image: '/images/geothermal-steam.webp',
    alt: '清水地熱區冒出蒸氣的實景',
  },
];

export const gallery = [
  { src: '/images/geothermal-cooking.webp', alt: '竹簍放入清水地熱煮食池的近景', caption: '地熱煮食是園區最具代表性的體驗。' },
  { src: '/images/geothermal-basket.webp', alt: '遊客在清水地熱公園使用竹簍煮食', caption: '假日上午早點抵達，操作與找座位都更從容。' },
  { src: '/images/geothermal-pool.webp', alt: '清水地熱公園地熱池與山林景觀', caption: '清水溪谷把溫泉蒸氣與山林景觀留在同一個畫面。' },
  { src: '/images/geothermal-steam.webp', alt: '清水地熱區白色蒸氣與溪谷', caption: '天氣較涼時，白色蒸氣的層次更明顯。' },
  { src: '/images/geothermal-zone.webp', alt: '清水地熱公園地熱冷卻設施', caption: '園區可看見地熱利用與降溫設施。' },
];

export const routes = [
  { time: '09:00', title: '清水地熱公園', meta: '煮食、早餐、泡腳｜約 2.5 小時' },
  { time: '11:30', title: '長埤湖', meta: '環湖散步與山景｜約 1 小時' },
  { time: '13:00', title: '三星市區', meta: '午餐與三星蔥料理｜約 1.5 小時' },
  { time: '14:30', title: '天送埤車站', meta: '老車站、街區散步｜約 45 分鐘' },
  { time: '16:00', title: '返回羅東', meta: '傍晚可接羅東夜市' },
];

// 半日路線（精簡版，適合時間有限或體力有限者）
export const routesHalfDay = [
  { time: '09:00', title: '清水地熱公園', meta: '煮食、足湯｜約 2 小時' },
  { time: '11:00', title: '三星市區', meta: '午餐與三星蔥採買｜約 1.5 小時' },
  { time: '13:00', title: '返回羅東', meta: '可接羅東夜市或返程' },
];

export const faqs = [
  {
    question: '清水地熱公園需要門票嗎？',
    answer: '公園目前免費入園；停車、食材、竹簍租借與部分泡湯體驗可能另外收費，實際金額以園區當日公告為準。',
  },
  {
    question: '清水地熱公園幾點開放？',
    answer: '一般時段為每日 09:00–17:00。2026 年暑期（7/20–8/31）曾延長為 08:00–18:00，目前已結束；颱風、豪雨或維護期間可能臨時休園，出發當日仍以園區與宜蘭縣政府公告為準。',
  },
  {
    question: '可以自己帶雞蛋、玉米嗎？',
    answer: '通常可以自備適合水煮的食材，但容器、包裝與可否下池仍須遵守現場規定。容易散開或不易熟透的食材不建議攜帶。',
  },
  {
    question: '雞蛋到底要煮幾分鐘？',
    answer: '本站以 12 分鐘作為全熟參考值；實際會受池溫、蛋量與尺寸影響，請優先遵循現場標示，兒童食用建議確認完全熟透。',
  },
  {
    question: '一定要租竹簍嗎？',
    answer: '地熱池需使用符合園區規範的煮食器具，不應使用塑膠網或不耐高溫容器。租借方式、押金與消費門檻可能調整，請看當日櫃檯資訊。',
  },
  {
    question: '沒有開車也能去嗎？',
    answer: '可查詢羅東方向的宜蘭縣公車綠 17，但班次有限、部分班次可能需預約。規劃時務必先確認去回程時刻，尤其是回程末班車。',
  },
  {
    question: '適合帶幼兒或長輩嗎？',
    answer: '整體適合親子與長輩，但高溫煮食區必須由成人操作。建議平日上午抵達，避開人潮，並留意濕滑地面、曝曬與泡腳時間。',
  },
  {
    question: '下雨天還適合前往嗎？',
    answer: '小雨時蒸氣景觀別有氣氛，部分區域也有遮蔽；但山區道路與園區地面可能濕滑。豪雨、颱風或溪水暴漲風險期間不要前往。',
  },
  {
    question: '園區附近有廁所、停车與餐飲嗎？',
    answer: '園區內設有公共廁所，週邊有小吃、簡餐與農特產攤商；停車空間以現場公告收費為準。山區選擇有限，建議上山前在三星市區先補給。',
  },
  {
    question: '哪個季節去最舒服？',
    answer: '通常以秋季（9–11 月）最舒適，氣候穩定、東北季風尚未增強；春季回暖偶有陣雨；夏季炎熱多午後雷陣雨且人潮多；冬季濕冷多雨但遊客較少、足湯特別舒服。',
  },
];

// ── 關於清水地熱：地質、開發史與地方記憶 ──────────────────────────
export const about = {
  lead: '清水地熱不是一座人造溫泉，而是臺灣東北角板塊交界處，地下水被地底餘熱加溫後自然湧出的地熱露頭。幾十年來，它從地質探勘對象，慢慢變成宜蘭人記憶裡「會煮東西的溪」。',
  blocks: [
    {
      icon: 'map',
      title: '地名與位置',
      text: '清水地熱公園位於宜蘭縣大同鄉天山村，鄰近三星，屬清水溪流域。大同鄉一帶為泰雅族（Atayal）傳統領域，山林與溪谷承載著原住民族的狩獵、採集與遷徙記憶，也是理解這片土地時不可忽略的文化背景。',
    },
    {
      icon: 'thermometer',
      title: '地熱從哪來',
      text: '臺灣坐落在菲律賓海板塊與歐亞板塊的碰撞帶附近，地殼淺處仍有火山活動留下的餘熱。雨水沿岩層裂隙向下滲透，被加熱後再沿斷層與裂隙上升，於溪谷低處以高溫泉水與蒸氣的形式自然出露，形成可觀的地熱梯度。',
    },
    {
      icon: 'clock',
      title: '開發簡史',
      text: '1960–70 年代的地質探勘發現此處高地熱梯度；1981 年設置清水地熱發電廠，曾為亞洲少數商業運轉的地熱電廠之一。後因管線結垢與經濟因素停機。2000 年代後，地方與研究單位推動轉型，將地熱用於觀光煮食、足湯與環境教育，讓這份地底熱能重新被看見。',
    },
    {
      icon: 'sparkles',
      title: '地方的稱呼',
      text: '這裡並沒有廣為流傳的大型神話傳說；在在地人口中，它更常被親切地稱作「會煮東西的溪」。清水溪的命名取自水質清淨之意，而「把食材放進溪裡就能熟」的奇景，正是這座公園最樸實也最難忘的招牌。',
    },
  ],
};

// ── 地熱科普與訪客責任 ─────────────────────────────────────────────
export const science = {
  lead: '地熱是來自地球內部的再生能源。認識它如何形成、又該如何與它共處，能讓一趟煮食小旅行更有意義。',
  points: [
    {
      icon: 'thermometer',
      title: '什麼是地熱',
      text: '地熱是地球內部因放射性衰變與板塊活動持續產生的熱能。淺層地熱常被地下水帶到地表，形成溫泉、噴氣與間歇泉；深層地熱則可用於發電與供暖。',
    },
    {
      icon: 'sparkles',
      title: '為什麼這裡會這麼燙',
      text: '清水地熱處於板塊碰撞帶，地溫梯度高，地下水在相對淺處就被加熱。部分露頭水溫接近沸點，因此能直接拿來煮蛋、煮玉米，也被視為潛在的地熱發電資源。',
    },
    {
      icon: 'shield',
      title: '訪客責任',
      text: '請落實無痕山林：垃圾不落地、廚餘與包裝不投入池水、不進入管制與警示區域；珍惜地熱與水資源，並尊重當地原住民族傳統領域與社群。',
    },
  ],
  responsibilities: [
    '垃圾與廚餘自行帶走，不丟入煮食池或溪流',
    '遵守現場動線與管制標示，不翻越護欄',
    '高溫操作由成人執行，兒童保持安全距離',
    '泡腳前測試水溫，身體不適者避免入水',
    '尊重在地文化與自然環境，不採集、不破壞',
  ],
};

// ── 訪客服務與周邊設施（類型中立，不推薦特定店家） ──────────────────
export const services = [
  {
    icon: 'restroom',
    title: '洗手間／廁所',
    summary: '園區內設有公共廁所，多集中於入口與煮食區附近。',
    note: '假日人流較多，尖峰時段可能需排隊；建議入園後先留意位置。',
  },
  {
    icon: 'car',
    title: '停車',
    summary: '園區設有汽、機車停車空間，收費依週邊現場公告為準（常見小客車每次約 NT$50）。',
    note: '假日與晴日容易客滿，早點抵達較易停車；並排臨停會影響動線。',
  },
  {
    icon: 'utensils',
    title: '餐飲',
    summary: '園區周邊以小吃店、簡餐與在地農特產攤商為主，亦可自備食材現場煮食。',
    note: '山區選擇有限且營業時間不一，規劃行程時預留用餐彈性。',
  },
  {
    icon: 'bed',
    title: '住宿',
    summary: '大同、三星一帶有民宿、渡假村與溫泉旅館等多種類型可供選擇。',
    note: '連假與暑期熱門，建議提早確認房型與可訂狀態。',
  },
  {
    icon: 'shop',
    title: '商超與採買',
    summary: '週邊市鎮有便利商店、農會與傳統市場，可補給飲水、零食與日用品。',
    note: '上山前在三星市區採買較齊全；園區內選擇有限。',
  },
  {
    icon: 'fuel',
    title: '加油與充電',
    summary: '大同、三星沿線設有加油站與部分電動車充電樁，可依車況與路線規劃。',
    note: '山區樁位與營運狀態變動較大，出發前用地圖確認最近據點。',
  },
];

// ── 季節遊覽策略（依據臺灣中央氣象署近 30 年氣候平均值與常年觀測整理） ──
export const seasons = [
  {
    season: '春季',
    months: '3–5 月',
    weather: '氣溫回暖，偶有鋒面帶來短暫陣雨；整體舒適，適合戶外活動。',
    geothermal: '泉溫穩定，煮食與足湯體驗不受季節影響。',
    nature: '山區新綠萌發、溪流量增加，景觀清新。',
    advice: '帶一件薄外套與折疊雨具，留意午後天氣變化。',
  },
  {
    season: '夏季',
    months: '6–8 月',
    weather: '炎熱潮濕，午後易有雷陣雨；也是暑期人潮高峰，需提早規劃。',
    geothermal: '高溫煮食區更悶熱，注意補水與防曬，兒童操作需謹慎。',
    nature: '綠意最盛，蒸氣與山林對比強烈，但午後易遇雷陣雨。',
    advice: '平日早抵、避開中午；隨身帶水與防曬，留意天氣警特報。',
  },
  {
    season: '秋季',
    months: '9–11 月',
    weather: '秋高氣爽，東北季風尚未明顯增強，通常被視為最舒適的季節。',
    geothermal: '氣候穩定，煮食與散步體驗佳；偶有颱風尾影響。',
    nature: '水質與能見度通常較佳，山景層次豐富。',
    advice: '多數日子都適合前往；出發前仍留意颱風與降雨資訊。',
  },
  {
    season: '冬季',
    months: '12–2 月',
    weather: '東北季風帶來濕冷多雨，山區溫度更低、易起霧，遊客相對較少。',
    geothermal: '低溫時足湯特別舒服，煮食時更要注意防滑與保暖。',
    nature: '霧氣與蒸氣交織，景致靜謐；能見度與路況需留意。',
    advice: '穿防滑鞋、帶雨具與保暖衣物；濃霧時放慢車速。',
  },
];

// ── 按人群定制的遊覽方案 ───────────────────────────────────────────
export const groupRoutes = [
  {
    type: '親子家庭',
    pace: '半天・輕鬆',
    icon: 'family',
    summary: '以煮食、足湯與平地動線為主，避開長距離步行與高溫操作風險。',
    steps: [
      '入口處租借竹簍與選購食材',
      '煮食區完成溫泉蛋與玉米',
      '降溫足湯區休息與戲水',
      '步道平緩段散步賞景後返程',
    ],
    tip: '兒童由成人操作竹簍；避開中午最悶熱的時段。',
  },
  {
    type: '攝影自然',
    pace: '晨昏・慢遊',
    icon: 'camera',
    summary: '鎖定蒸氣、晨光與山林層次，保留充足停留與構圖時間。',
    steps: [
      '清晨抵達捕捉蒸氣與光線',
      '煮食池邊拍攝人與地熱互動',
      '溪谷與山林多點構圖',
      '黃昏前返回補拍夕色',
    ],
    tip: '山區濕氣重，注意鏡頭起霧與器材防潮。',
  },
  {
    type: '低體力・無障礙',
    pace: '平緩・省力',
    icon: 'accessible',
    summary: '以入口、煮食區與足湯等平緩區域為主，減少爬坡與久站。',
    steps: [
      '停車後就近停車空間入園',
      '入口平坦動線至煮食區',
      '足湯與休憩區停留放鬆',
      '適度即返，避免久站久走',
    ],
    tip: '雨天地面濕滑，請穿防滑鞋並留意無障礙動線。',
  },
];

// ── 泡湯與湯屋專題（收費設施以現場公告為準） ─────────────────────
export const onsen = {
  lead: '除了免費足湯，園區另有收費的泡湯設施，適合想慢慢泡、或在煮食後放鬆的遊客；雨天或濕冷時也能轉為室內行程。',
  notes: [
    { icon: 'restroom', title: '需自備什麼', text: '通常需準備泳衣、泳帽與毛巾；是否提供租借或販售，以當日現場為準。' },
    { icon: 'ticket', title: '收費方式', text: '泡湯為收費設施，票價與開放時段會隨季節與維護調整，請看現場櫃檯公告。' },
    { icon: 'thermometer', title: '免費足湯', text: '煮食等待最適合到降溫後的足湯區休息，免費使用，建議自備小毛巾。' },
    { icon: 'info', title: '雨天備案', text: '午後雷陣雨或濕冷時，有遮蔽的泡湯與室內休息比戶外煮食更舒服，可列入備案。' },
  ],
};

// ── 竹簍租借與食材（現場收費細節，價格以現場公告為準） ───────────
export const rental = {
  lead: '煮食用的竹簍在園區現場租借，食材可現場選購或自備；押金與消費門檻會調整，請看當日櫃檯。',
  notes: [
    { icon: 'ticket', title: '竹簍租借', text: '現場租借並記下編號，操作與取放都以它為單位；不使用塑膠網籃或不耐高溫容器。' },
    { icon: 'utensils', title: '現場食材', text: '園區設有販售處，販售價格依現場標示；也可自備適合水煮、容易熟透的食材。' },
    { icon: 'info', title: '押金與容器', text: '是否收押金、是否消費滿額免租金，以及包裝是否耐熱可密封，都以當日現場公告為準。' },
  ],
};

// ── 綠 17 公車／大眾運輸（時刻與預約以官方公告為準） ─────────────
export const bus = {
  lead: '沒開車也能到，但班次有限且部分需預約，規劃時要把去回程都算好，尤其留意回程末班車。',
  points: [
    '綠 17 從羅東轉運站出發，經三星青蔥文化館、長埤湖，終點為清水地熱。出發前請查當日停靠站與去回程時刻。',
    '部分班次可能需要預約，請查看官方時刻表的「預約班次」與行駛日期。',
    '回程末班車時間是規劃重點，錯過需另行安排交通工具；山區夜間行車也要預留緩衝。',
    '宜蘭縣政府與客運業者會不定期調整班次，最準確的時刻表請查詢官方公車資訊或客運官網。',
  ],
  officialLabel: '公路局綠 17 路線與時刻',
  officialUrl: 'https://www.taiwanbus.tw/eBUSPage/Query/QueryResult.aspx?lan=C&rno=00170',
};
