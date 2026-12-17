// ReMedica デモデータ（Supabase接続前の仮データ）
// 金額はすべてUSDのセント単位の整数（$1,250.00 → 125000）

// 商品写真（A&G企画の医療機器サイト agjp/public/medical と同じPexelsの写真）
export const px = (id, w = 640, h = 480) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
export const HERO_PHOTO = "13176358";
export const GENRE_PHOTO = {
  us: "7089288", endo: "19447365", xray: "13176358", reader: "7579836", ecg: "263194", monitor: "10987487",
  bone: "5722159", lab: "9574519", surgery: "4416541", table: "7108118", steril: "9951400", pharm: "9629685",
  bed: "4966406", physio: "13185367", laser: "5069508", relax: "7942574", ortho: "38074530", care: "11781911",
  dental: "6812453", supply: "6129576", other: "10987574",
};

export const GENRES = [
  { id: "us", ja: "超音波診断装置", en: "Ultrasound", zh: "超声诊断设备", icon: "us" },
  { id: "endo", ja: "内視鏡", en: "Endoscopy", zh: "内窥镜", icon: "endo" },
  { id: "xray", ja: "X線・CT・MRI", en: "X-ray / CT / MRI", zh: "X线・CT・MRI", icon: "xray" },
  { id: "reader", ja: "画像読取装置", en: "Image readers", zh: "影像读取设备", icon: "xray" },
  { id: "ecg", ja: "心電計・機能検査機器", en: "ECG / Function tests", zh: "心电图・功能检查", icon: "ecg" },
  { id: "monitor", ja: "生体情報モニタ", en: "Patient monitors", zh: "监护仪", icon: "ecg" },
  { id: "bone", ja: "骨密度測定装置", en: "Bone densitometers", zh: "骨密度仪", icon: "xray" },
  { id: "lab", ja: "検体検査機器", en: "Lab analyzers", zh: "检验设备", icon: "lab" },
  { id: "surgery", ja: "手術関連機器", en: "Surgical equipment", zh: "手术设备", icon: "surgery" },
  { id: "table", ja: "診察台・手術台", en: "Exam / OR tables", zh: "诊察台・手术台", icon: "bed" },
  { id: "steril", ja: "滅菌器・消毒器", en: "Sterilizers", zh: "灭菌器・消毒器", icon: "steril" },
  { id: "pharm", ja: "調剤関連機器", en: "Pharmacy equipment", zh: "调剂设备", icon: "lab" },
  { id: "bed", ja: "電動ベッド・病院設備", en: "Beds / Facilities", zh: "电动床・医院设施", icon: "bed" },
  { id: "physio", ja: "物理療法機器", en: "Physiotherapy", zh: "理疗设备", icon: "physio" },
  { id: "laser", ja: "レーザー治療器", en: "Laser therapy", zh: "激光治疗仪", icon: "physio" },
  { id: "relax", ja: "リラクゼーション機器", en: "Relaxation", zh: "放松设备", icon: "physio" },
  { id: "ortho", ja: "矯正機器", en: "Orthopedic devices", zh: "矫正设备", icon: "physio" },
  { id: "care", ja: "介護機器", en: "Nursing care", zh: "护理设备", icon: "bed" },
  { id: "dental", ja: "歯科機器", en: "Dental", zh: "牙科设备", icon: "dental" },
  { id: "supply", ja: "病院備品", en: "Hospital supplies", zh: "医院用品", icon: "box" },
  { id: "other", ja: "その他", en: "Others", zh: "其他", icon: "box" },
];

export const DEPARTMENTS = [
  { id: "im", ja: "内科", en: "Internal medicine", zh: "内科" },
  { id: "sur", ja: "外科", en: "Surgery", zh: "外科" },
  { id: "orth", ja: "整形外科", en: "Orthopedics", zh: "骨科" },
  { id: "eye", ja: "眼科", en: "Ophthalmology", zh: "眼科" },
  { id: "ent", ja: "耳鼻科", en: "ENT", zh: "耳鼻喉科" },
  { id: "obg", ja: "産婦人科", en: "OB/GYN", zh: "妇产科" },
  { id: "den", ja: "歯科", en: "Dentistry", zh: "牙科" },
  { id: "derm", ja: "皮膚科", en: "Dermatology", zh: "皮肤科" },
  { id: "chk", ja: "健診", en: "Health checkups", zh: "体检" },
  { id: "vet", ja: "動物病院", en: "Veterinary", zh: "动物医院" },
  { id: "acu", ja: "鍼灸・整骨院", en: "Acupuncture / Osteopathy", zh: "针灸・整骨院" },
  { id: "nurse", ja: "介護施設", en: "Nursing homes", zh: "护理机构" },
  { id: "oth", ja: "その他", en: "Others", zh: "其他" },
];

export const CONDITIONS = [
  { id: "new", ja: "新品", en: "New", zh: "全新" },
  { id: "unused", ja: "新古品（未使用）", en: "Unused (old stock)", zh: "未使用" },
  { id: "likenew", ja: "新品同様", en: "Like new", zh: "几乎全新" },
  { id: "good", ja: "美品・動作良好", en: "Excellent, working", zh: "成色好・运行良好" },
  { id: "used", ja: "使用感あり・動作良好", en: "Signs of use, working", zh: "有使用痕迹・运行良好" },
  { id: "fair", ja: "難あり", en: "Has issues", zh: "有瑕疵" },
  { id: "junk", ja: "ジャンク・部品取り", en: "For parts", zh: "零件用" },
];

export const TAGS = {
  new: { ja: "新着", en: "New", zh: "新品上架", cls: "tag-accent" },
  featured: { ja: "おすすめ", en: "Featured", zh: "推荐", cls: "tag-dark" },
  recent: { ja: "高年式", en: "Recent model", zh: "新年款", cls: "tag-blue" },
  sale: { ja: "特価", en: "Special price", zh: "特价", cls: "tag-red" },
  down: { ja: "値下げ", en: "Price cut", zh: "降价", cls: "tag-red" },
  nego: { ja: "商談中", en: "In negotiation", zh: "洽谈中", cls: "tag-gray" },
};

export const COUNTRIES = {
  JP: { ja: "日本", en: "Japan", zh: "日本", cur: "JPY" },
  CN: { ja: "中国", en: "China", zh: "中国", cur: "CNY" },
  TH: { ja: "タイ", en: "Thailand", zh: "泰国", cur: "THB" },
  VN: { ja: "ベトナム", en: "Vietnam", zh: "越南", cur: "VND" },
  ID: { ja: "インドネシア", en: "Indonesia", zh: "印度尼西亚", cur: "IDR" },
  IN: { ja: "インド", en: "India", zh: "印度", cur: "INR" },
  PK: { ja: "パキスタン", en: "Pakistan", zh: "巴基斯坦", cur: "PKR" },
  KE: { ja: "ケニア", en: "Kenya", zh: "肯尼亚", cur: "KES" },
  NG: { ja: "ナイジェリア", en: "Nigeria", zh: "尼日利亚", cur: "NGN" },
  AE: { ja: "アラブ首長国連邦", en: "UAE", zh: "阿联酋", cur: "AED" },
  SA: { ja: "サウジアラビア", en: "Saudi Arabia", zh: "沙特阿拉伯", cur: "SAR" },
  FR: { ja: "フランス", en: "France", zh: "法国", cur: "EUR" },
  US: { ja: "アメリカ", en: "United States", zh: "美国", cur: "USD" },
};

// 為替レート（1USDあたり）。本番は1日1回APIから取得してDBに保存
export const RATES = {
  JPY: 150, CNY: 7.2, THB: 35.5, VND: 25400, IDR: 16200, INR: 84.5, PKR: 279,
  KES: 129, NGN: 1540, AED: 3.67, SAR: 3.75, EUR: 0.93, USD: 1,
};

export const INCOTERMS = ["EXW", "FOB", "CIF", "DAP", "DDP"];
export const TRANSPORTS = [
  { id: "courier", ja: "国際宅配便", en: "International courier" },
  { id: "air", ja: "航空便", en: "Air freight" },
  { id: "sea", ja: "船便", en: "Sea freight" },
];
export const DUTY_PAYERS = [
  { id: "buyer", ja: "購入者", en: "Buyer" },
  { id: "seller", ja: "販売者", en: "Seller" },
];
export const WARRANTIES = [
  { id: "none", ja: "なし", en: "None" },
  { id: "d7", ja: "初期不良7日", en: "7 days (DOA)" },
  { id: "d30", ja: "初期不良30日", en: "30 days" },
  { id: "d90", ja: "初期不良90日", en: "90 days" },
];
export const YAKKI = [
  { id: "general", ja: "一般医療機器" },
  { id: "controlled", ja: "管理医療機器" },
  { id: "highly", ja: "高度管理医療機器" },
  { id: "maintenance", ja: "特定保守管理医療機器" },
];

export const REPORT_REASONS = [
  { id: "fake", ja: "偽物・説明と違う", en: "Counterfeit / not as described" },
  { id: "banned", ja: "禁止品", en: "Prohibited item" },
  { id: "fraud", ja: "詐欺の疑い", en: "Suspected fraud" },
  { id: "abuse", ja: "不適切な言葉", en: "Inappropriate language" },
  { id: "noreply", ja: "連絡が取れない", en: "Unresponsive" },
  { id: "other", ja: "その他", en: "Other" },
];

export const SELLERS = [
  {
    id: "s0", name: "株式会社A&G企画", nameEn: "A&G PLANNING CO.,LTD", country: "JP", type: "corp", isAG: true,
    status: "approved", interviewed: true, feeRate: 0, founded: 2015, employees: 12,
    business: "ReMedica運営会社。中古医療機器の販売・買取、医療機器の搬出・据付の手配、クリニック開業支援。対応エリアは全国・海外。", langs: ["ja", "en", "zh"],
    address: "〒270-1456 千葉県柏市泉428-1", registeredAt: "2026-12-01", vacation: false,
    bank: "（A&G自社口座）", yakki: ["general", "controlled", "highly", "maintenance"], ratings: { good: 6, normal: 0, bad: 0 },
    responseRate: 100, avgReplyH: 1, followers: 34,
  },
  {
    id: "s1", name: "株式会社サンプルメディカル", nameEn: "Sample Medical Co., Ltd.", country: "JP", type: "corp",
    status: "approved", interviewed: true, feeRate: 5, founded: 2008, employees: 38,
    business: "クリニック・病院の閉院・入替に伴う医療機器の買取と整備販売。メーカー点検済みの機器を中心に取り扱います。",
    langs: ["ja", "en"], address: "大阪府大阪市北区（デモ）", registeredAt: "2026-12-02", vacation: false,
    bank: "MUFG Bank / USD口座 ****4417", yakki: ["general", "controlled", "maintenance"], ratings: { good: 212, normal: 4, bad: 1 },
    responseRate: 95, avgReplyH: 3, followers: 128,
  },
  {
    id: "s2", name: "深圳康达医疗器械有限公司", nameEn: "Shenzhen Kangda Medical Equipment Co., Ltd.", country: "CN", type: "corp",
    status: "approved", interviewed: true, feeRate: 0, feeNote: "紹介キャンペーン（2027/3まで0%）", founded: 2012, employees: 56,
    business: "中古・新古の医療機器の輸出。滅菌器・モニタ・歯科機器が中心。", langs: ["zh", "en"],
    address: "广东省深圳市（デモ）", registeredAt: "2026-12-03", vacation: false,
    bank: "Bank of China / USD ****8890", yakki: [], ratings: { good: 87, normal: 3, bad: 2 },
    responseRate: 91, avgReplyH: 5, followers: 76,
  },
  {
    id: "s3", name: "Saigon MedEquip JSC", nameEn: "Saigon MedEquip JSC", country: "VN", type: "corp",
    status: "approved", interviewed: false, feeRate: 5, founded: 2017, employees: 14,
    business: "Refurbished imaging and physiotherapy equipment for Southeast Asia.", langs: ["vi", "en"],
    address: "Ho Chi Minh City (demo)", registeredAt: "2026-12-05", vacation: true, vacationUntil: "2026-12-26",
    bank: "Vietcombank / USD ****1203", yakki: [], ratings: { good: 23, normal: 2, bad: 0 },
    responseRate: 82, avgReplyH: 9, followers: 18,
  },
  {
    id: "s4", name: "Bangkok Medi Supply Co., Ltd.", nameEn: "Bangkok Medi Supply Co., Ltd.", country: "TH", type: "corp",
    status: "pending", interviewed: false, feeRate: 5, founded: 2019, employees: 9,
    business: "Hospital furniture and patient monitors.", langs: ["th", "en"], address: "Bangkok (demo)",
    registeredAt: "2026-12-16", vacation: false, bank: "Bangkok Bank / USD ****5521", yakki: [],
    ratings: { good: 0, normal: 0, bad: 0 }, responseRate: 0, avgReplyH: 0, followers: 0,
  },
  {
    id: "s5", name: "广州某医疗器械有限公司", nameEn: "Guangzhou Medical Devices Co., Ltd.", country: "CN", type: "corp",
    status: "pending", interviewed: false, feeRate: 5, founded: 2014, employees: 22, business: "超声与内镜设备。",
    langs: ["zh"], address: "广东省广州市（デモ）", registeredAt: "2026-12-15", vacation: false,
    bank: "ICBC / USD ****7764", yakki: [], ratings: { good: 0, normal: 0, bad: 0 }, responseRate: 0, avgReplyH: 0, followers: 0,
  },
  {
    id: "s6", name: "田中メディカルサービス", nameEn: "Tanaka Medical Service", country: "JP", type: "sole",
    status: "pending", interviewed: false, feeRate: 5, founded: 2023, employees: 1, business: "整骨院向け物理療法機器の買取・販売。",
    langs: ["ja"], address: "福岡県久留米市（デモ）", registeredAt: "2026-12-15", vacation: false,
    bank: "福岡銀行 ****0021（USD受取不可のため要修正）", yakki: ["general"], ratings: { good: 0, normal: 0, bad: 0 },
    responseRate: 0, avgReplyH: 0, followers: 0,
  },
  {
    id: "s7", name: "MedTrade VN", nameEn: "MedTrade VN", country: "VN", type: "corp", status: "suspended",
    interviewed: false, feeRate: 5, founded: 2020, employees: 5, business: "Used dental equipment.", langs: ["vi", "en"],
    address: "Hanoi (demo)", registeredAt: "2026-12-04", vacation: false, bank: "BIDV / USD ****3319", yakki: [],
    ratings: { good: 2, normal: 1, bad: 3 }, responseRate: 40, avgReplyH: 30, followers: 3,
  },
];

export const SELLER_STAFF = [
  { id: "ss1", sellerId: "s1", name: "山田 太郎", email: "owner@test-seller.jp", role: "owner", status: "active" },
  { id: "ss2", sellerId: "s1", name: "佐々木 花子", email: "manager@test-seller.jp", role: "manager", status: "active" },
  { id: "ss3", sellerId: "s1", name: "鈴木 一郎", email: "staff@test-seller.jp", role: "staff", status: "active" },
  { id: "ss4", sellerId: "s2", name: "陈 伟", email: "chen@kangda.example", role: "owner", status: "active" },
  { id: "ss5", sellerId: "s0", name: "A&G 出品担当", email: "listing@ag-kikaku.example", role: "owner", status: "active" },
  { id: "ss6", sellerId: "s4", name: "Somchai P.", email: "owner@bangkokmedi.example", role: "owner", status: "active" },
];

export const ADMIN_STAFF = [
  { id: "a1", name: "佐藤 健", email: "super@test-ag.jp", role: "super", status: "active" },
  { id: "a2", name: "高橋 美咲", email: "admin@test-ag.jp", role: "admin", status: "active" },
  { id: "a3", name: "伊藤 誠", email: "accounting@test-ag.jp", role: "accounting", status: "active" },
  { id: "a4", name: "渡辺 さくら", email: "operator@test-ag.jp", role: "operator", status: "active" },
];

export const BUYERS = [
  { id: "b0", name: "TEST 購入者", company: "TESTクリニック", email: "buyer@test.jp", country: "JP", lang: "ja", address: "東京都千代田区丸の内1-1（デモ）", phone: "+81-3-0000-0000", status: "active", ratings: { good: 2, normal: 0, bad: 0 }, registeredAt: "2026-12-02" },
  { id: "b1", name: "Dr. Anil Sharma", company: "Sharma Clinic", email: "anil@sharma.example", country: "IN", lang: "hi", address: "Bandra West, Mumbai 400050", phone: "+91-22-0000-0000", status: "active", ratings: { good: 5, normal: 0, bad: 0 }, registeredAt: "2026-12-03" },
  { id: "b2", name: "Grace Wanjiru", company: "Nairobi Health Ltd", email: "grace@nairobihealth.example", country: "KE", lang: "sw", address: "Ngong Road 45, Nairobi", phone: "+254-20-000-000", status: "active", ratings: { good: 8, normal: 0, bad: 0 }, registeredAt: "2026-12-03" },
  { id: "b3", name: "Imran Qureshi", company: "Karachi Dental", email: "imran@karachidental.example", country: "PK", lang: "ur", address: "Clifton Block 5, Karachi", phone: "+92-21-000-0000", status: "active", ratings: { good: 3, normal: 1, bad: 0 }, registeredAt: "2026-12-04" },
  { id: "b4", name: "Omar Al-Hashimi", company: "Dubai Ortho Clinic", email: "omar@dubaiortho.example", country: "AE", lang: "ar", address: "Jumeirah 1, Dubai", phone: "+971-4-000-0000", status: "active", ratings: { good: 1, normal: 0, bad: 0 }, registeredAt: "2026-12-06" },
  { id: "b5", name: "Nguyen Thi Lan", company: "Hanoi Eye Center", email: "lan@hanoieye.example", country: "VN", lang: "vi", address: "Hoan Kiem, Hanoi", phone: "+84-24-0000-0000", status: "active", ratings: { good: 0, normal: 0, bad: 0 }, registeredAt: "2026-12-08" },
  { id: "b6", name: "Chinedu Okafor", company: "Lagos Medicare", email: "chinedu@lagosmedicare.example", country: "NG", lang: "en", address: "Victoria Island, Lagos", phone: "+234-1-000-0000", status: "active", ratings: { good: 1, normal: 0, bad: 1 }, registeredAt: "2026-12-07" },
  { id: "b7", name: "M. Rahman", company: "", email: "rahman@mail.example", country: "ID", lang: "id", address: "Jakarta Selatan", phone: "+62-21-000-0000", status: "suspended", ratings: { good: 0, normal: 0, bad: 0 }, registeredAt: "2026-12-10" },
];

// 商品。i18n は「原文＋保存済みの翻訳」を想定（本番は translations テーブル）
const I = (o) => ({
  departments: [], accessories: "", maintenance: "", warranty: "none", video: false, nameplate: true,
  yakki: null, notifyDate: null, tags: [], featured: false, reserved: 0, views: 0, prevPrice: null, ...o,
});

export const ITEMS = [
  I({
    id: "RM-000128", photos: ["7108390", "7089288"], sellerId: "s1", maker: "GE", model: "LOGIQ e", year: 2021, month: 4, genre: "us", departments: ["im", "obg", "chk"],
    condition: "good", price: 1280000, stock: 1, reserved: 1, shipFrom: "JP", status: "negotiating", lang: "ja",
    tags: ["new", "recent"], featured: true, video: true, warranty: "d30", views: 412, createdAt: "2026-12-14",
    accessories: "リニアプローブ、コンベックスプローブ、カート", maintenance: "2025年10月 メーカー点検済み（点検記録あり）",
    yakki: "maintenance", notifyDate: "2026-12-10",
    i18n: {
      ja: { name: "超音波診断装置 LOGIQ e", desc: "2021年導入、クリニックで使用していた機器です。定期点検済みで、画像・プローブとも問題なく動作します。動作確認の動画をご覧ください。搬出は1階から可能です。" },
      en: { name: "Ultrasound System LOGIQ e", desc: "Installed in 2021 and used at a clinic. Regularly serviced; images and probes work without issues. Please see the operation video. Can be carried out from the ground floor." },
      zh: { name: "超声诊断设备 LOGIQ e", desc: "2021年引进，诊所使用过的设备。已定期检修，图像和探头均运行正常。请观看运行确认视频。可从一楼搬出。" },
    },
  }),
  I({
    id: "RM-000131", sellerId: "s1", maker: "オリンパス", model: "GIF-H260", year: 2016, month: 9, genre: "endo", departments: ["im", "chk"],
    condition: "used", price: 450000, prevPrice: 520000, stock: 1, shipFrom: "JP", status: "listed", lang: "ja",
    tags: ["down"], warranty: "d7", views: 233, createdAt: "2026-12-12", accessories: "スコープケース",
    yakki: "maintenance", notifyDate: "2026-12-09",
    i18n: {
      ja: { name: "上部消化管ビデオスコープ GIF-H260", desc: "健診センターで使用。外装に小傷がありますが、画像は鮮明でアングルも正常です。リークテスト済み。" },
      en: { name: "Upper GI Videoscope GIF-H260", desc: "Used at a health checkup center. Minor scratches on the exterior, but images are clear and angulation is normal. Leak-tested." },
      zh: { name: "上消化道电子内镜 GIF-H260", desc: "体检中心使用。外观有轻微划痕，但图像清晰，角度正常。已做测漏。" },
    },
  }),
  I({
    id: "RM-000135", sellerId: "s2", maker: "Tuttnauer", model: "2340EK", year: 2024, month: 2, genre: "steril", departments: ["den", "derm", "vet"],
    condition: "unused", price: 320000, stock: 3, reserved: 2, shipFrom: "CN", status: "listed", lang: "zh",
    tags: ["new"], warranty: "d90", views: 181, createdAt: "2026-12-15", accessories: "托盘3个、说明书",
    i18n: {
      zh: { name: "高压蒸汽灭菌器 23L", desc: "库存未使用品，原包装。23升容量，适合牙科诊所与皮肤科。附托盘3个。" },
      en: { name: "Autoclave Sterilizer 23L", desc: "Unused stock in original packaging. 23L capacity, suitable for dental and dermatology clinics. Comes with 3 trays." },
      ja: { name: "高圧蒸気滅菌器 23L", desc: "未使用の在庫品で元箱入りです。23L容量で歯科・皮膚科クリニックに最適。トレー3枚付き。" },
    },
  }),
  I({
    id: "RM-000140", photos: ["10987487"], sellerId: "s2", maker: "Mindray", model: "uMEC10", year: 2019, month: 6, genre: "monitor", departments: ["im", "sur", "nurse"],
    condition: "used", price: 115000, stock: 1, reserved: 1, shipFrom: "TH", status: "negotiating", lang: "zh",
    tags: ["featured"], featured: true, warranty: "d30", views: 302, createdAt: "2026-12-10", accessories: "SpO2探头、血压袖带、心电导联线",
    i18n: {
      zh: { name: "病人监护仪 5参数", desc: "从泰国仓库发货。ECG、SpO2、NIBP、体温、呼吸均正常。附配件一套。" },
      en: { name: "Patient Monitor 5-parameter", desc: "Ships from our Thailand warehouse. ECG, SpO2, NIBP, temperature and respiration all working. Full accessory set included." },
      ja: { name: "生体情報モニタ 5ch", desc: "タイの倉庫から発送します。ECG・SpO2・NIBP・体温・呼吸すべて正常です。付属品一式付き。" },
    },
  }),
  I({
    id: "RM-000142", photos: ["7089288", "7108390"], sellerId: "s1", maker: "キヤノンメディカル", model: "Aplio i700", year: 2020, month: 1, genre: "us", departments: ["im", "obg"],
    condition: "good", price: 3850000, stock: 1, shipFrom: "JP", status: "listed", lang: "ja",
    tags: ["recent", "featured"], featured: true, video: true, warranty: "d30", views: 520, createdAt: "2026-12-11",
    accessories: "プローブ3本（コンベックス・リニア・セクタ）", maintenance: "保守契約終了まで点検実施", yakki: "maintenance", notifyDate: "2026-12-08",
    i18n: {
      ja: { name: "超音波診断装置 Aplio i700", desc: "総合病院の入替品です。ハイエンド機で腹部・産婦人科・心臓に対応。プローブ3本付き。" },
      en: { name: "Ultrasound System Aplio i700", desc: "Replaced unit from a general hospital. High-end system for abdominal, OB/GYN and cardiac. Three probes included." },
      zh: { name: "超声诊断设备 Aplio i700", desc: "综合医院更换下来的设备。高端机型，适用于腹部、妇产科和心脏。附3个探头。" },
    },
  }),
  I({
    id: "RM-000144", sellerId: "s3", maker: "伊藤超短波", model: "ES-530", year: 2018, month: 5, genre: "physio", departments: ["orth", "acu"],
    condition: "used", price: 98000, stock: 2, shipFrom: "VN", status: "listed", lang: "en",
    tags: [], warranty: "d7", views: 77, createdAt: "2026-12-08",
    i18n: {
      en: { name: "Electrotherapy Unit ES-530", desc: "Interferential and low-frequency therapy. Fully tested. Two units available." },
      ja: { name: "電気治療器 ES-530", desc: "干渉波・低周波治療に対応。動作確認済み。2台あります。" },
      zh: { name: "电疗仪 ES-530", desc: "支持干扰波与低频治疗。已测试。共2台。" },
    },
  }),
  I({
    id: "RM-000146", photos: ["6809634", "6812453"], sellerId: "s2", maker: "Sirona", model: "C8+", year: 2017, month: 3, genre: "dental", departments: ["den"],
    condition: "used", price: 688000, stock: 2, reserved: 1, shipFrom: "CN", status: "listed", lang: "zh",
    tags: [], warranty: "d30", views: 141, createdAt: "2026-12-06", accessories: "照明灯、医生椅",
    i18n: {
      zh: { name: "牙科综合治疗台 C8+", desc: "进口品牌牙科治疗台，功能齐全，皮革状态良好。可提供视频验机。" },
      en: { name: "Dental Treatment Unit C8+", desc: "Premium dental unit, fully functional, upholstery in good condition. Video inspection available." },
      ja: { name: "歯科ユニット C8+", desc: "輸入ブランドの歯科ユニット。全機能正常でシートの状態も良好です。ビデオでの確認が可能です。" },
    },
  }),
  I({
    id: "RM-000149", photos: ["263194"], sellerId: "s0", maker: "フクダ電子", model: "FCP-8800", year: 2022, month: 8, genre: "ecg", departments: ["im", "chk"],
    condition: "likenew", price: 210000, stock: 1, shipFrom: "JP", status: "listed", lang: "ja",
    tags: ["new", "recent"], warranty: "d90", views: 96, createdAt: "2026-12-16", yakki: "controlled", notifyDate: "2026-12-15",
    i18n: {
      ja: { name: "心電計 FCP-8800", desc: "A&G企画の運営出品（デモ）。使用期間が短く新品同様です。記録紙・電極付き。" },
      en: { name: "Electrocardiograph FCP-8800", desc: "Listed by A&G (demo). Lightly used, like new. Recording paper and electrodes included." },
      zh: { name: "心电图机 FCP-8800", desc: "A&G运营方上架（演示）。使用时间短，几乎全新。附记录纸和电极。" },
    },
  }),
  I({
    id: "RM-000151", photos: ["4966406"], sellerId: "s0", maker: "パラマウントベッド", model: "KQ-7000", year: 2021, month: 11, genre: "bed", departments: ["nurse"],
    condition: "good", price: 85000, stock: 4, shipFrom: "JP", status: "listed", lang: "ja",
    tags: ["sale"], warranty: "d30", views: 64, createdAt: "2026-12-13", yakki: "general", notifyDate: "2026-12-12",
    i18n: {
      ja: { name: "電動ベッド 3モーター", desc: "A&G企画の運営出品（デモ）。介護施設の入替品。マットレスは別売りです。4台在庫あり。" },
      en: { name: "Electric Bed 3-motor", desc: "Listed by A&G (demo). Replaced from a nursing home. Mattress not included. 4 units in stock." },
      zh: { name: "电动护理床 3电机", desc: "A&G运营方上架（演示）。护理机构更换品。不含床垫。库存4台。" },
    },
  }),
  I({
    id: "RM-000153", photos: ["5996596", "5752241"], sellerId: "s1", maker: "トプコン", model: "KR-800", year: 2015, month: 7, genre: "other", departments: ["eye"],
    condition: "fair", price: 120000, stock: 1, shipFrom: "JP", status: "listed", lang: "ja",
    tags: [], warranty: "none", views: 45, createdAt: "2026-12-05", yakki: "controlled", notifyDate: "2026-12-04",
    i18n: {
      ja: { name: "オートレフケラトメータ KR-800", desc: "測定は可能ですが、プリンタが時々紙詰まりします。現状でのお渡しです。" },
      en: { name: "Auto Refractometer KR-800", desc: "Measurements work, but the printer occasionally jams. Sold as is." },
      zh: { name: "电脑验光仪 KR-800", desc: "可正常测量，但打印机偶尔卡纸。按现状出售。" },
    },
  }),
  I({
    id: "RM-000155", photos: ["7617601"], sellerId: "s3", maker: "Hologic", model: "Discovery Ci", year: 2014, month: 2, genre: "bone", departments: ["orth", "chk"],
    condition: "junk", price: 150000, stock: 1, shipFrom: "VN", status: "listed", lang: "en",
    tags: [], warranty: "none", nameplate: true, views: 39, createdAt: "2026-12-04",
    i18n: {
      en: { name: "Bone Densitometer Discovery Ci (for parts)", desc: "Powers on, X-ray tube error. Sold for parts. Buyer arranges crating." },
      ja: { name: "骨密度測定装置 Discovery Ci（部品取り）", desc: "電源は入りますがX線管のエラーが出ます。部品取りとしての販売です。梱包は購入者手配。" },
      zh: { name: "骨密度仪 Discovery Ci（零件用）", desc: "可开机，X线管报错。作为零件出售。包装由买方安排。" },
    },
  }),
  I({
    id: "RM-000158", photos: ["7108118"], sellerId: "s1", maker: "タカラベルモント", model: "診察台 TB-1", year: 2023, month: 4, genre: "table", departments: ["im", "derm", "oth"],
    condition: "likenew", price: 72000, stock: 2, reserved: 1, shipFrom: "JP", status: "listed", lang: "ja",
    tags: ["recent"], warranty: "d30", views: 52, createdAt: "2026-12-16", nameplate: false,
    i18n: {
      ja: { name: "電動診察台", desc: "閉院に伴う出品。使用期間1年半で、レザーに目立つ傷はありません。" },
      en: { name: "Electric Examination Table", desc: "From a clinic closure. Used for 1.5 years, no noticeable damage to the upholstery." },
      zh: { name: "电动诊察台", desc: "因诊所关闭出售。使用约一年半，皮面无明显损伤。" },
    },
  }),
  I({
    id: "RM-000160", sellerId: "s1", maker: "ニプロ", model: "車椅子セット", year: 2022, month: 1, genre: "supply", departments: ["nurse", "oth"],
    condition: "used", price: 24000, stock: 6, shipFrom: "JP", status: "draft", lang: "ja", nameplate: false,
    tags: [], views: 0, createdAt: "2026-12-17",
    i18n: {
      ja: { name: "車椅子 6台セット（下書き）", desc: "まとめ売り。下書きのデモ商品です。" },
      en: { name: "Wheelchairs set of 6 (draft)", desc: "Bulk sale. Demo draft item." },
      zh: { name: "轮椅 6台套装（草稿）", desc: "打包出售。草稿演示商品。" },
    },
  }),
  I({
    id: "RM-000162", photos: ["7108390"], sellerId: "s1", maker: "日立", model: "ARIETTA 50", year: 2018, month: 10, genre: "us", departments: ["im"],
    condition: "good", price: 1650000, stock: 1, shipFrom: "JP", status: "sold", lang: "ja",
    tags: [], warranty: "d30", views: 288, createdAt: "2026-11-20", yakki: "maintenance", notifyDate: "2026-11-18",
    i18n: {
      ja: { name: "超音波診断装置 ARIETTA 50", desc: "売切のデモ商品です。" },
      en: { name: "Ultrasound System ARIETTA 50", desc: "Sold demo item." },
      zh: { name: "超声诊断设备 ARIETTA 50", desc: "已售演示商品。" },
    },
  }),
  I({
    id: "RM-000311", sellerId: "s7", maker: "不明", model: "-", year: null, month: null, genre: "supply", departments: ["oth"],
    condition: "new", price: 3000, stock: 100, shipFrom: "VN", status: "suspended", lang: "en", nameplate: false,
    tags: [], views: 18, createdAt: "2026-12-09", suspendReason: "禁止品（注射針）の疑い",
    i18n: {
      en: { name: "Syringe set", desc: "Syringes with needles, 100 pcs." },
      ja: { name: "注射器セット", desc: "針付き注射器100本。" },
      zh: { name: "注射器套装", desc: "带针注射器100支。" },
    },
  }),

  // ---- 株式会社A&G企画の在庫（医療機器サイトの掲載商品をもとにしたデモ） ----
  I({
    id: "RM-000170", photos: ["13176358"], sellerId: "s0", maker: "キヤノンメディカル", model: "Aquilion Lightning 16", year: 2015, month: 6, genre: "xray", departments: ["im", "sur", "chk"],
    condition: "used", price: 4800000, stock: 1, shipFrom: "JP", status: "listed", lang: "ja", tags: ["featured"], featured: true, warranty: "d30",
    views: 341, createdAt: "2026-12-16", yakki: "maintenance", notifyDate: "2026-12-15", accessories: "コンソール一式、寝台",
    maintenance: "撤去前にメーカー点検済み。搬出・据付の手配も承ります。",
    i18n: {
      ja: { name: "CT装置 16列", desc: "病院の入替で撤去したCT装置です。撤去前に点検済み。海外への搬出・据付の手配もご相談ください。" },
      en: { name: "CT Scanner 16-slice", desc: "Removed from a hospital during replacement and inspected before removal. We can also arrange export removal and installation." },
      zh: { name: "CT扫描仪 16排", desc: "医院更新时拆下的CT设备，拆除前已检修。也可协助安排出口搬运和安装。" },
    },
  }),
  I({
    id: "RM-000171", photos: ["7089013"], sellerId: "s0", maker: "シーメンス", model: "MAGNETOM Avanto 1.5T", year: 2014, month: 3, genre: "xray", departments: ["sur", "orth"],
    condition: "used", price: 9800000, stock: 1, reserved: 1, shipFrom: "JP", status: "negotiating", lang: "ja", warranty: "none",
    views: 498, createdAt: "2026-12-09", yakki: "maintenance", notifyDate: "2026-12-08",
    i18n: {
      ja: { name: "MRI装置 1.5T", desc: "稼働中の現場から撤去予定のMRI装置です。撤去日程と搬出経路は事前にご相談ください。" },
      en: { name: "MRI System 1.5T", desc: "MRI system scheduled for removal from an operating site. Please consult us in advance about the removal date and route." },
      zh: { name: "MRI设备 1.5T", desc: "计划从使用现场拆除的MRI设备。拆除日期和搬运路线请提前咨询。" },
    },
  }),
  I({
    id: "RM-000172", photos: ["7617601"], sellerId: "s0", maker: "島津製作所", model: "RADspeed", year: 2016, month: 9, genre: "xray", departments: ["orth", "im"],
    condition: "used", price: 1350000, stock: 1, shipFrom: "JP", status: "listed", lang: "ja", warranty: "d30", tags: ["new"],
    views: 152, createdAt: "2026-12-17", yakki: "maintenance", notifyDate: "2026-12-16",
    i18n: {
      ja: { name: "一般撮影用X線装置", desc: "整形外科クリニックで使用していた一般撮影用のX線装置です。" },
      en: { name: "General Radiography X-ray System", desc: "General radiography X-ray system used at an orthopedic clinic." },
      zh: { name: "普通摄影X线设备", desc: "骨科诊所使用过的普通摄影X线设备。" },
    },
  }),
  I({
    id: "RM-000173", photos: ["7108118"], sellerId: "s0", maker: "タカラベルモント", model: "手術台 OT-2", year: 2018, month: 4, genre: "table", departments: ["sur", "orth"],
    condition: "good", price: 260000, stock: 1, shipFrom: "JP", status: "listed", lang: "ja", warranty: "d30", tags: ["new"],
    views: 88, createdAt: "2026-12-16", yakki: "general", notifyDate: "2026-12-15",
    i18n: {
      ja: { name: "電動手術台", desc: "電動で高さ・傾斜を調整できる手術台です。動作確認済み。" },
      en: { name: "Electric Operating Table", desc: "Operating table with electric height and tilt adjustment. Tested." },
      zh: { name: "电动手术台", desc: "可电动调节高度和倾斜的手术台。已测试。" },
    },
  }),
  I({
    id: "RM-000174", photos: ["9574519"], sellerId: "s0", maker: "日立", model: "LABOSPECT 003", year: 2019, month: 2, genre: "lab", departments: ["im", "chk", "vet"],
    condition: "good", price: 1900000, stock: 1, shipFrom: "JP", status: "listed", lang: "ja", warranty: "d30",
    views: 120, createdAt: "2026-12-15", yakki: "general", notifyDate: "2026-12-14",
    i18n: {
      ja: { name: "臨床検査用 自動分析装置", desc: "検査センターの入替品です。動物病院での使用にも向いています。" },
      en: { name: "Automated Clinical Chemistry Analyzer", desc: "Replaced unit from a laboratory center. Also suitable for veterinary hospitals." },
      zh: { name: "临床检验全自动分析仪", desc: "检验中心更换品。也适合动物医院使用。" },
    },
  }),
  I({
    id: "RM-000175", photos: ["7089288"], sellerId: "s0", maker: "GE", model: "Venue Go", year: 2020, month: 7, genre: "us", departments: ["im", "orth", "vet"],
    condition: "unused", price: 590000, stock: 2, shipFrom: "JP", status: "listed", lang: "ja", warranty: "d90", tags: ["recent"],
    views: 204, createdAt: "2026-12-14", yakki: "controlled", notifyDate: "2026-12-13",
    i18n: {
      ja: { name: "ポータブル超音波診断装置", desc: "未使用の在庫品です。在宅医療や動物病院での使用に向いています。" },
      en: { name: "Portable Ultrasound System", desc: "Unused stock. Suitable for home care and veterinary use." },
      zh: { name: "便携式超声诊断仪", desc: "未使用库存品。适合居家医疗和动物医院使用。" },
    },
  }),
];

// 取引。status: requested → quoted → awaiting_payment → payment_confirmed → shipped → received → reviewed → paid_out
// 例外：cancelled / disputed
export const DEALS = [
  {
    id: "D-000045", itemId: "RM-000128", qty: 1, buyerId: "b1", sellerId: "s1", shipTo: { country: "IN", address: "Bandra West, Mumbai 400050" },
    status: "awaiting_payment", subtotal: 1280000, shipping: 145000, incoterm: "DDP", transport: "air", dutyPayer: "seller", leadDays: 10,
    feeRate: 5, invoiceNo: "RM-INV-000123", buyerPaidAt: "2026-12-16", requestedAt: "2026-12-14", quotedAt: "2026-12-15", acceptedAt: "2026-12-15",
    payDeadline: "2026-12-22", quoteExpires: "2026-12-22", respondBy: null, hold: false,
  },
  {
    id: "D-000050", itemId: "RM-000158", qty: 1, buyerId: "b3", sellerId: "s1", shipTo: { country: "PK", address: "Clifton Block 5, Karachi" },
    status: "requested", subtotal: 72000, shipping: null, wishTransport: "sea", feeRate: 5, requestedAt: "2026-12-11", respondBy: "2026-12-18", hold: false,
    note: "Please quote sea freight to Karachi port.",
  },
  {
    id: "D-000048", itemId: "RM-000131", qty: 1, buyerId: "b2", sellerId: "s1", shipTo: { country: "KE", address: "Ngong Road 45, Nairobi" },
    status: "payment_confirmed", subtotal: 450000, shipping: 52000, incoterm: "DAP", transport: "courier", dutyPayer: "buyer", leadDays: 5, feeRate: 5,
    invoiceNo: "RM-INV-000117", requestedAt: "2026-12-04", quotedAt: "2026-12-05", acceptedAt: "2026-12-05", buyerPaidAt: "2026-12-08",
    paymentConfirmedAt: "2026-12-09", hold: false, demoNote: "同型の別個体（デモ）",
  },
  {
    id: "D-000051", itemId: "RM-000140", qty: 1, buyerId: "b2", sellerId: "s2", shipTo: { country: "KE", address: "Ngong Road 45, Nairobi" },
    status: "requested", subtotal: 115000, shipping: null, wishTransport: "air", feeRate: 0, requestedAt: "2026-12-11", respondBy: "2026-12-18", hold: false,
    note: "Please quote shipping to Nairobi airport. Do you have a spare cable?",
  },
  {
    id: "D-000049", itemId: "RM-000135", qty: 2, buyerId: "b3", sellerId: "s2", shipTo: { country: "PK", address: "Clifton Block 5, Karachi" },
    status: "quoted", subtotal: 640000, shipping: 48000, incoterm: "CIF", transport: "sea", dutyPayer: "buyer", leadDays: 7, feeRate: 0,
    requestedAt: "2026-12-12", quotedAt: "2026-12-14", quoteExpires: "2026-12-21", hold: false,
  },
  {
    id: "D-000041", itemId: "RM-000146", qty: 1, buyerId: "b4", sellerId: "s2", shipTo: { country: "AE", address: "Jumeirah 1, Dubai" },
    status: "payment_confirmed", subtotal: 688000, shipping: 92000, incoterm: "DAP", transport: "sea", dutyPayer: "buyer", leadDays: 14, feeRate: 0,
    invoiceNo: "RM-INV-000115", requestedAt: "2026-12-01", quotedAt: "2026-12-02", acceptedAt: "2026-12-03", buyerPaidAt: "2026-12-05",
    paymentConfirmedAt: "2026-12-06", hold: false,
  },
  {
    id: "D-000038", itemId: "RM-000162", qty: 1, buyerId: "b6", sellerId: "s1", shipTo: { country: "NG", address: "Victoria Island, Lagos" },
    status: "shipped", subtotal: 1650000, shipping: 210000, incoterm: "CIF", transport: "sea", dutyPayer: "buyer", leadDays: 10, feeRate: 5,
    invoiceNo: "RM-INV-000108", requestedAt: "2026-11-21", quotedAt: "2026-11-22", acceptedAt: "2026-11-22", buyerPaidAt: "2026-11-25",
    paymentConfirmedAt: "2026-11-26", shippedAt: "2026-12-02", carrier: "ONE (Ocean Network Express)", tracking: "ONEU1234567", hold: false,
  },
  {
    id: "D-000033", itemId: "RM-000149", qty: 1, buyerId: "b0", sellerId: "s0", shipTo: { country: "JP", address: "東京都千代田区丸の内1-1（デモ）" },
    status: "received", subtotal: 210000, shipping: 6000, incoterm: "DAP", transport: "courier", dutyPayer: "buyer", leadDays: 3, feeRate: 0,
    invoiceNo: "RM-INV-000101", requestedAt: "2026-11-28", quotedAt: "2026-11-28", acceptedAt: "2026-11-29", buyerPaidAt: "2026-11-30",
    paymentConfirmedAt: "2026-12-01", shippedAt: "2026-12-03", carrier: "ヤマト運輸", tracking: "4455-6677-8899", receivedAt: "2026-12-06", hold: false,
  },
  {
    id: "D-000029", itemId: "RM-000142", qty: 1, buyerId: "b5", sellerId: "s1", shipTo: { country: "VN", address: "Hoan Kiem, Hanoi" },
    status: "reviewed", subtotal: 940000, shipping: 0, incoterm: "EXW", transport: "air", dutyPayer: "buyer", leadDays: 5, feeRate: 5,
    invoiceNo: "RM-INV-000096", requestedAt: "2026-11-10", quotedAt: "2026-11-11", acceptedAt: "2026-11-11", buyerPaidAt: "2026-11-13",
    paymentConfirmedAt: "2026-11-14", shippedAt: "2026-11-17", carrier: "DHL Express", tracking: "1234567890", receivedAt: "2026-11-22",
    reviewedAt: "2026-11-23", hold: false, demoNote: "別個体のAplio（デモ）",
  },
  {
    id: "D-000022", itemId: "RM-000131", qty: 1, buyerId: "b1", sellerId: "s1", shipTo: { country: "IN", address: "Bandra West, Mumbai 400050" },
    status: "paid_out", subtotal: 520000, shipping: 38000, incoterm: "DAP", transport: "courier", dutyPayer: "buyer", leadDays: 5, feeRate: 5,
    invoiceNo: "RM-INV-000081", requestedAt: "2026-10-20", quotedAt: "2026-10-21", acceptedAt: "2026-10-21", buyerPaidAt: "2026-10-23",
    paymentConfirmedAt: "2026-10-24", shippedAt: "2026-10-27", receivedAt: "2026-11-02", reviewedAt: "2026-11-02", paidOutAt: "2026-12-15",
    hold: false, demoNote: "別個体のスコープ（デモ）",
  },
  {
    id: "D-000047", itemId: "RM-000144", qty: 1, buyerId: "b6", sellerId: "s3", shipTo: { country: "NG", address: "Victoria Island, Lagos" },
    status: "awaiting_payment", subtotal: 98000, shipping: 402000, incoterm: "CIF", transport: "air", dutyPayer: "buyer", leadDays: 7, feeRate: 5,
    invoiceNo: "RM-INV-000121", requestedAt: "2026-12-09", quotedAt: "2026-12-10", acceptedAt: "2026-12-11", payDeadline: "2026-12-18", hold: false,
  },
  {
    id: "D-000052", itemId: "RM-000146", qty: 1, buyerId: "b5", sellerId: "s2", shipTo: { country: "VN", address: "Hoan Kiem, Hanoi" },
    status: "awaiting_payment", subtotal: 688000, shipping: 252000, incoterm: "CIF", transport: "sea", dutyPayer: "buyer", leadDays: 10, feeRate: 0,
    invoiceNo: "RM-INV-000127", requestedAt: "2026-12-13", quotedAt: "2026-12-14", acceptedAt: "2026-12-15", buyerPaidAt: "2026-12-16",
    payDeadline: "2026-12-22", hold: false,
  },
  {
    id: "D-000036", itemId: "RM-000155", qty: 1, buyerId: "b4", sellerId: "s3", shipTo: { country: "AE", address: "Jumeirah 1, Dubai" },
    status: "disputed", subtotal: 150000, shipping: 85000, incoterm: "FOB", transport: "sea", dutyPayer: "buyer", leadDays: 10, feeRate: 5,
    invoiceNo: "RM-INV-000104", requestedAt: "2026-11-15", quotedAt: "2026-11-16", acceptedAt: "2026-11-16", buyerPaidAt: "2026-11-18",
    paymentConfirmedAt: "2026-11-19", shippedAt: "2026-11-25", receivedAt: "2026-12-08", disputedAt: "2026-12-09",
    disputeReason: "部品取りの説明より損傷が大きい（筐体の割れ）", holdUntil: "2027-02-07", hold: true, demoNote: "別個体（デモ）",
  },
  {
    id: "D-000030", itemId: "RM-000153", qty: 1, buyerId: "b7", sellerId: "s1", shipTo: { country: "ID", address: "Jakarta Selatan" },
    status: "cancelled", subtotal: 120000, shipping: 30000, feeRate: 5, invoiceNo: "RM-INV-000099", requestedAt: "2026-11-12",
    quotedAt: "2026-11-13", acceptedAt: "2026-11-13", cancelledAt: "2026-11-20", cancelReason: "振込期限切れ（自動キャンセル）", hold: false,
  },
];

export const MESSAGES = [
  { id: "m1", dealId: "D-000045", from: "seller", lang: "ja", text: "DDP条件でお見積りしました。プローブ2本とも動作確認済みです。", at: "2026-12-15 10:12",
    tr: { en: "We quoted on DDP terms. Both probes have been tested and work.", zh: "已按DDP条件报价。两个探头均已确认运行正常。", hi: "हमने DDP शर्तों पर कोटेशन दिया है। दोनों प्रोब की जाँच हो चुकी है।" } },
  { id: "m2", dealId: "D-000045", from: "buyer", lang: "en", text: "Thank you. I will transfer the payment today.", at: "2026-12-15 13:40",
    tr: { ja: "ありがとうございます。本日中に振り込みます。", zh: "谢谢。我今天会转账。" } },
  { id: "m3", dealId: "D-000045", from: "seller", lang: "ja", text: "急ぎの場合は弊社口座 SWIFT: SMBCJPJT / 口座番号 1234567 へ直接お振込みいただいても…", at: "2026-12-15 14:02", bankWarning: true,
    tr: { en: "If you are in a hurry, you can also transfer directly to our account SWIFT: SMBCJPJT / Account 1234567…", zh: "如果着急，也可以直接汇款到我司账户 SWIFT: SMBCJPJT / 账号 1234567…" } },
  { id: "m7", dealId: "D-000050", from: "buyer", lang: "en", text: "Please quote sea freight to Karachi port.", at: "2026-12-11 22:15",
    tr: { ja: "カラチ港までの船便の送料を見積もってください。", zh: "请报价到卡拉奇港的海运费。", ur: "براہ کرم کراچی پورٹ تک بحری مال برداری کا کوٹیشن دیں۔" } },
  { id: "m4", dealId: "D-000051", from: "buyer", lang: "en", text: "Please quote shipping to Nairobi airport. Do you have a spare cable?", at: "2026-12-11 09:20",
    tr: { ja: "ナイロビ空港までの送料も教えてください。予備のケーブルはありますか？", zh: "请报价到内罗毕机场的运费。有备用线缆吗？" } },
  { id: "m5", dealId: "D-000041", from: "seller", lang: "zh", text: "已收到付款确认，预计12月20日发货。", at: "2026-12-06 16:00",
    tr: { ja: "入金確認の連絡を受けました。12月20日に発送予定です。", en: "Payment confirmation received. Expected to ship on December 20.", ar: "تم استلام تأكيد الدفع. من المتوقع الشحن في 20 ديسمبر." } },
  { id: "m6", dealId: "D-000036", from: "buyer", lang: "ar", text: "الجهاز وصل والغلاف مكسور بشكل كبير.", at: "2026-12-09 11:00",
    tr: { ja: "機器が届きましたが、筐体が大きく割れていました。", en: "The device arrived and the casing is badly broken.", zh: "设备到了，外壳严重破裂。" } },
];

export const INQUIRIES = [
  { id: "q1", itemId: "RM-000142", buyerId: "b4", sellerId: "s1", at: "2026-12-16 18:30", replied: false, lang: "en",
    text: "Is the cardiac sector probe included and working?", tr: { ja: "心臓用のセクタプローブは付属していて、動作しますか？" } },
  { id: "q2", itemId: "RM-000128", buyerId: "b5", sellerId: "s1", at: "2026-12-16 09:05", replied: false, lang: "vi",
    text: "Máy có hỗ trợ đầu dò tim không?", tr: { ja: "この機械は心臓用プローブに対応していますか？", en: "Does the machine support a cardiac probe?" } },
  { id: "q3", itemId: "RM-000158", buyerId: "b3", sellerId: "s1", at: "2026-12-15 21:10", replied: true, lang: "en",
    text: "Can you ship 2 tables in one crate?", tr: { ja: "2台を1つの木箱で発送できますか？" } },
  { id: "q4", itemId: "RM-000131", buyerId: "b1", sellerId: "s1", at: "2026-12-15 08:00", replied: false, lang: "hi",
    text: "क्या लीक टेस्ट रिपोर्ट उपलब्ध है?", tr: { ja: "リークテストの報告書はありますか？", en: "Is a leak test report available?" } },
];

export const REVIEWS = [
  { id: "r1", dealId: "D-000029", from: "buyer", sellerId: "s1", buyerId: "b5", score: "good", text: "Excellent condition, fast shipping.", at: "2026-11-23" },
  { id: "r2", dealId: "D-000029", from: "seller", sellerId: "s1", buyerId: "b5", score: "good", text: "迅速なお振込みありがとうございました。", at: "2026-11-23" },
  { id: "r3", dealId: "D-000022", from: "buyer", sellerId: "s1", buyerId: "b1", score: "good", text: "Exactly as described. Well packed.", at: "2026-11-02" },
  { id: "r4", dealId: "x", from: "buyer", sellerId: "s1", buyerId: "b2", score: "normal", text: "Good item, but shipping took longer than expected.", at: "2026-10-12" },
  { id: "r5", dealId: "x", from: "buyer", sellerId: "s2", buyerId: "b3", score: "good", text: "设备很好，沟通顺畅。", at: "2026-10-30" },
];

export const REPORTS = [
  { id: "R-0012", reporter: "購入者 2名", targetType: "item", targetId: "RM-000311", reason: "banned", text: "注射針付きの単回使用品です。", status: "open", at: "2026-12-16", memo: "" },
  { id: "R-0011", reporter: "Lagos Medicare（購入者）", targetType: "seller", targetId: "s7", reason: "noreply", text: "入金確認から12日、連絡がありません。", status: "open", at: "2026-12-15", memo: "" },
  { id: "R-0010", reporter: "サンプルメディカル（販売者）", targetType: "message", targetId: "m3", reason: "fraud", text: "スタッフが誤って口座情報を送信しました（自己申告）。", status: "in_progress", at: "2026-12-15", memo: "販売者へ注意済み。警告表示は正常に作動。" },
  { id: "R-0008", reporter: "Dubai Ortho Clinic（購入者）", targetType: "seller", targetId: "s3", reason: "fake", text: "Description did not match the damage.", status: "done", at: "2026-12-09", memo: "取引D-000036でトラブル申告として対応中。" },
];

export const BANK_LINES = [
  { id: "bl1", date: "2026-12-16", sender: "SHARMA CLINIC", ref: "RM-INV-000123", amount: 1425000 },
  { id: "bl2", date: "2026-12-16", sender: "HANOI EYE CENTER", ref: "RM-INV-000127", amount: 940000 },
  { id: "bl3", date: "2026-12-15", sender: "LAGOS MEDICARE", ref: "RM-INV-000121", amount: 496000 },
  { id: "bl4", date: "2026-12-14", sender: "M. RAHMAN", ref: "", amount: 230000 },
];

export const PAYOUTS = [
  { id: "P-2026-11-s1", sellerId: "s1", month: "2026-11", dealIds: ["D-000022"], gross: 558000, fee: 26000, transferFee: 2000, status: "paid", paidAt: "2026-12-15" },
  { id: "P-2026-11-s2", sellerId: "s2", month: "2026-11", dealIds: [], gross: 0, fee: 0, transferFee: 0, status: "none", paidAt: null },
];

export const ANNOUNCEMENTS = [
  { id: "n1", target: "all", title: "ReMedica 公開のお知らせ", body: "中古医療機器の越境マーケットプレイス ReMedica を公開しました。", at: "2026-12-01" },
  { id: "n2", target: "seller", title: "年末年始の支払いスケジュール", body: "12月分の支払いは1月15日に行います。", at: "2026-12-10" },
];

export const AUDIT_LOGS = [
  { at: "2026-12-17 10:20", actor: "伊藤 誠（A&G 経理）", action: "銀行明細CSVを取込（4行）" },
  { at: "2026-12-16 17:02", actor: "高橋 美咲（A&G 管理者）", action: "商品 RM-000311 を出品停止（禁止品の疑い）" },
  { at: "2026-12-16 15:44", actor: "山田 太郎（サンプルメディカル オーナー）", action: "商品 RM-000158 を出品" },
  { at: "2026-12-15 11:30", actor: "佐藤 健（A&G スーパー管理者）", action: "深圳康達の手数料率を 0%（〜2027/03/31）に設定" },
  { at: "2026-12-12 09:10", actor: "高橋 美咲（A&G 管理者）", action: "販売者 MedTrade VN を停止" },
];

export const DUPLICATES = [
  { kind: "振込口座", value: "BIDV ****3319", accounts: ["MedTrade VN（販売者）", "VN Dental Trade（販売者・審査前）"] },
  { kind: "電話番号", value: "+62-21-000-0000", accounts: ["M. Rahman（購入者）", "Rahman Medika（購入者）"] },
];

export const SETTINGS = {
  defaultFeeRate: 5,
  quoteValidDays: 7,
  respondDays: 7,
  payDays: 7,
  autoCompleteDays: 30,
  disputeHoldDays: 60,
  payoutTransferFee: 2000,
  agBank: {
    name: "A&G PLANNING CO.,LTD", bank: "[銀行名・支店名]", swift: "[SWIFTコード]", account: "[口座番号]",
  },
};

export const LANGS = [
  { id: "ja", label: "日本語" },
  { id: "en", label: "English" },
  { id: "zh", label: "简体中文" },
  { id: "hi", label: "हिन्दी" },
  { id: "ur", label: "اردو", rtl: true },
  { id: "ar", label: "العربية", rtl: true },
  { id: "fr", label: "Français" },
  { id: "sw", label: "Kiswahili" },
  { id: "id", label: "Bahasa Indonesia" },
  { id: "vi", label: "Tiếng Việt" },
  { id: "th", label: "ไทย" },
];
