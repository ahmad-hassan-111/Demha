// ===== Business types and their services =====
// Each service is [English, Urdu]. Add or edit freely.

const BUSINESS_TYPES = [
  { id: "dental", en: "Dental clinic", ur: "ڈینٹل کلینک", services: [
    ["Checkup", "چیک اپ"], ["Teeth cleaning", "دانتوں کی صفائی"], ["Filling", "فلنگ"],
    ["Root canal", "روٹ کینال"], ["Tooth extraction", "دانت نکلوانا"], ["Braces", "بریسز"],
    ["Teeth whitening", "دانتوں کی سفیدی"], ["Dentures", "مصنوعی دانت"]
  ]},
  { id: "clinic", en: "General clinic", ur: "جنرل کلینک", services: [
    ["Consultation", "مشورہ"], ["General checkup", "عمومی چیک اپ"], ["Follow-up visit", "دوبارہ معائنہ"],
    ["Blood pressure check", "بلڈ پریشر چیک"], ["Blood sugar check", "شوگر چیک"], ["Vaccination", "ویکسینیشن"]
  ]},
  { id: "physio", en: "Physiotherapy clinic", ur: "فزیوتھراپی کلینک", services: [
    ["Initial assessment", "ابتدائی معائنہ"], ["Back pain therapy", "کمر درد کا علاج"],
    ["Neck and shoulder pain", "گردن اور کندھے کا درد"], ["Sports injury", "کھیل کی چوٹ"],
    ["Post-surgery rehab", "سرجری کے بعد بحالی"], ["Dry needling", "ڈرائی نیڈلنگ"], ["Exercise therapy", "ورزش تھراپی"]
  ]},
  { id: "skin", en: "Skin and hair clinic", ur: "جلد اور بالوں کا کلینک", services: [
    ["Skin consultation", "جلد کا معائنہ"], ["Acne treatment", "مہاسوں کا علاج"],
    ["Hair loss treatment", "بال گرنے کا علاج"], ["Pigmentation treatment", "جھائیوں کا علاج"],
    ["Laser treatment", "لیزر ٹریٹمنٹ"], ["Facial treatment", "فیشل ٹریٹمنٹ"]
  ]},
  { id: "eye", en: "Eye clinic", ur: "آنکھوں کا کلینک", services: [
    ["Eye checkup", "آنکھوں کا معائنہ"], ["Glasses prescription", "عینک کا نمبر"],
    ["Contact lens fitting", "کانٹیکٹ لینز فٹنگ"], ["Cataract consultation", "موتیا کا معائنہ"],
    ["Follow-up visit", "دوبارہ معائنہ"]
  ]},
  { id: "vet", en: "Vet clinic", ur: "جانوروں کا کلینک", services: [
    ["Checkup", "معائنہ"], ["Vaccination", "ویکسینیشن"], ["Pet grooming", "پالتو جانور کی گرومنگ"],
    ["Surgery consultation", "سرجری کا مشورہ"]
  ]},
  { id: "salon", en: "Beauty salon", ur: "بیوٹی سیلون", services: [
    ["Haircut", "ہیئر کٹ"], ["Hair color", "ہیئر کلر"], ["Facial", "فیشل"], ["Threading", "تھریڈنگ"],
    ["Waxing", "ویکسنگ"], ["Manicure and pedicure", "مینیکیور اور پیڈیکیور"],
    ["Bridal makeup", "برائیڈل میک اپ"], ["Hair treatment", "ہیئر ٹریٹمنٹ"]
  ]},
  { id: "barber", en: "Barber shop", ur: "باربر شاپ", services: [
    ["Haircut", "ہیئر کٹ"], ["Beard trim", "داڑھی کی تراش"], ["Shave", "شیو"], ["Hair color", "ہیئر کلر"],
    ["Hair wash and style", "ہیئر واش اور اسٹائل"], ["Head massage", "سر کا مساج"]
  ]},
  { id: "spa", en: "Spa and massage", ur: "سپا اور مساج", services: [
    ["Full body massage", "فل باڈی مساج"], ["Back massage", "کمر کا مساج"], ["Foot massage", "پاؤں کا مساج"],
    ["Aromatherapy", "ایروماتھراپی"], ["Steam and sauna", "اسٹیم اور سونا"], ["Body scrub", "باڈی اسکرب"]
  ]},
  { id: "plumber", en: "Plumber", ur: "پلمبر", services: [
    ["Leak repair", "لیکیج کی مرمت"], ["Pipe fitting", "پائپ فٹنگ"], ["Tap and mixer repair", "نل کی مرمت"],
    ["Drain cleaning", "نالی کی صفائی"], ["Water tank cleaning", "پانی کی ٹنکی کی صفائی"],
    ["Bathroom fitting", "باتھ روم فٹنگ"], ["Water motor repair", "واٹر موٹر کی مرمت"]
  ]},
  { id: "electrician", en: "Electrician", ur: "الیکٹریشن", services: [
    ["Wiring", "وائرنگ"], ["Switch and socket repair", "سوئچ اور ساکٹ کی مرمت"],
    ["Fan installation", "پنکھا لگوانا"], ["Light fitting", "لائٹ فٹنگ"],
    ["Short circuit repair", "شارٹ سرکٹ کی مرمت"], ["UPS and inverter setup", "یو پی ایس اور انورٹر انسٹالیشن"],
    ["Electrical inspection", "بجلی کا معائنہ"]
  ]},
  { id: "roofer", en: "Roofer", ur: "چھت کا کام", services: [
    ["Roof inspection", "چھت کا معائنہ"], ["Roof leak repair", "چھت کی لیکیج کی مرمت"],
    ["Waterproofing", "واٹر پروفنگ"], ["New roof installation", "نئی چھت"],
    ["Heat insulation", "ہیٹ انسولیشن"], ["Rain drain repair", "برساتی نالی کی مرمت"]
  ]},
  { id: "appliance", en: "AC and appliance repair", ur: "اے سی اور اپلائنسز کی مرمت", services: [
    ["AC service", "اے سی سروس"], ["AC gas refill", "اے سی گیس"], ["AC installation", "اے سی انسٹالیشن"],
    ["Refrigerator repair", "فریج کی مرمت"], ["Washing machine repair", "واشنگ مشین کی مرمت"]
  ]},
  { id: "mechanic", en: "Auto mechanic", ur: "آٹو مکینک", services: [
    ["Oil change", "آئل تبدیل کرنا"], ["Engine checkup", "انجن چیک اپ"], ["Brake service", "بریک سروس"],
    ["Tire change", "ٹائر تبدیل کرنا"], ["Wheel alignment", "وہیل الائنمنٹ"],
    ["Battery replacement", "بیٹری تبدیل کرنا"], ["Bike service", "بائیک سروس"], ["Car wash", "کار واش"]
  ]},
  { id: "painter", en: "Painter", ur: "پینٹر", services: [
    ["Interior painting", "اندرونی رنگ و روغن"], ["Exterior painting", "بیرونی رنگ و روغن"],
    ["Wall polish", "وال پالش"], ["Wood polish", "لکڑی کی پالش"], ["Color consultation", "رنگ کا مشورہ"]
  ]},
  { id: "carpenter", en: "Carpenter", ur: "کارپینٹر", services: [
    ["Furniture repair", "فرنیچر کی مرمت"], ["Door and window fitting", "دروازے اور کھڑکیاں"],
    ["Custom furniture", "حسبِ ضرورت فرنیچر"], ["Kitchen cabinets", "کچن کیبنٹس"],
    ["Wardrobe making", "الماری بنوانا"]
  ]},
  { id: "cleaning", en: "Cleaning service", ur: "صفائی سروس", services: [
    ["Home cleaning", "گھر کی صفائی"], ["Deep cleaning", "ڈیپ کلیننگ"],
    ["Sofa and carpet cleaning", "صوفہ اور قالین کی صفائی"], ["Office cleaning", "دفتر کی صفائی"],
    ["Pest control", "کیڑے مار اسپرے"]
  ]},
  { id: "tutor", en: "Tutor or academy", ur: "ٹیوٹر یا اکیڈمی", services: [
    ["Home tuition", "ہوم ٹیوشن"], ["Online class", "آن لائن کلاس"], ["Exam preparation", "امتحان کی تیاری"],
    ["Quran teaching", "قرآن کی تعلیم"], ["Spoken English", "انگلش اسپیکنگ"], ["Trial class", "ٹرائل کلاس"]
  ]},
  { id: "gym", en: "Gym and fitness", ur: "جم اور فٹنس", services: [
    ["Personal training", "پرسنل ٹریننگ"], ["Trial session", "ٹرائل سیشن"], ["Diet consultation", "ڈائٹ کا مشورہ"],
    ["Yoga class", "یوگا کلاس"], ["Group class", "گروپ کلاس"]
  ]},
  { id: "photographer", en: "Photographer", ur: "فوٹوگرافر", services: [
    ["Portrait session", "پورٹریٹ سیشن"], ["Event photography", "ایونٹ فوٹوگرافی"],
    ["Wedding shoot", "شادی کی شوٹنگ"], ["Product photography", "پروڈکٹ فوٹوگرافی"],
    ["Video shoot", "ویڈیو شوٹ"]
  ]},
  { id: "lawyer", en: "Lawyer or consultant", ur: "وکیل یا کنسلٹنٹ", services: [
    ["Consultation", "مشورہ"], ["Document review", "دستاویزات کا جائزہ"],
    ["Follow-up meeting", "فالو اپ میٹنگ"], ["Online meeting", "آن لائن میٹنگ"]
  ]},
  { id: "other", en: "Other", ur: "دیگر", services: [] }
];