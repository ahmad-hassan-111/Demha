// ===== Your contact details (shown in the footer; leave empty to hide) =====
const CONTACT_EMAIL = "";      // e.g. "hello@demha.com"
const CONTACT_WHATSAPP = "";   // e.g. "03001234567"

// ===== Loading screen: how long it stays at least (milliseconds) =====
const MIN_LOADER_MS = 700;

document.documentElement.classList.add("js");

// ===== Words for this page =====
Object.assign(I18N.en, {
  page_title: "Demha | Online bookings for local businesses",

  nav_home: "Home",
  nav_how: "How it works",
  nav_benefits: "Benefits",
  nav_faq: "FAQ",
  nav_contact: "Contact",
  nav_login: "Log in",
  nav_dashboard: "Dashboard",
  cta_start: "Start free",
  cta_benefits: "See benefits",

  hero_eyebrow: "Online bookings for local businesses",
  hero_title: "Get bookings without the phone calls.",
  hero_sub: "Share one simple link. Your customers book online, and you confirm each booking in one click from your dashboard.",
  hero_how: "See how it works",

  ph_type: "Electrician",
  ph_title: "Pick a day and a time",
  ph_btn: "Confirm booking",
  ph_chat: "Booking confirmed ✓",

  prob_title: "Taking bookings by phone is slow and stressful",
  prob1_t: "Missed calls, missed customers",
  prob1_d: "Customers call while you are busy working, and many never call back.",
  prob2_t: "Bookings lost in notebooks and chats",
  prob2_d: "Times get mixed up, forgotten, or booked twice.",
  prob3_t: "Too few Google reviews",
  prob3_d: "Happy customers rarely leave a review unless you ask them.",
  prob_end: "Demha fixes all three, in one simple tool.",

  how_title: "Up and running in three steps",
  how1_t: "Create your account",
  how1_d: "Answer a few simple questions about your business. It only takes a few minutes.",
  how2_t: "Share your booking link",
  how2_d: "Paste your link in your Google profile, Instagram and Facebook, or send it on WhatsApp.",
  how3_t: "Manage your bookings",
  how3_d: "See every booking in one place. Confirm, cancel or message customers in one click.",

  ben_title: "Built for busy business owners",
  ben_sub: "Simple tools that save you time and bring you more customers.",
  ben1_t: "Never miss a customer",
  ben1_d: "Your booking link works day and night. Customers book while you are working or asleep, and every booking lands in your dashboard.",
  ben2_t: "No more calls for booking",
  ben2_d: "Stop answering the phone in the middle of a job. Customers pick their own day and time, and a taken time can never be booked twice.",
  ben3_t: "Confirm or cancel in one click",
  ben3_d: "Tap one button and WhatsApp opens with the message already written. Just press send.",
  ben4_t: "Review requests in one click",
  ben4_d: "When the job is done, tap once to send a thank-you message with your Google review link.",
  ben5_t: "Get more Google reviews",
  ben5_d: "Ask every customer, every time, without the awkwardness. More reviews help new customers trust you and choose you.",

  faq_title: "Frequently asked questions",
  q1: "Do I need my own website to use Demha?",
  a1: "Not at all. When you sign up, Demha gives you a custom booking link. You can paste this link directly into your WhatsApp bio, Instagram, Facebook page, or Google Business profile—or simply send it to customers in a chat.",
  q2: "Do my customers have to download an app or create an account to book?",
  a2: "No. Your customers just click your link, pick an available day and time, and enter their details. There are no apps to download or passwords to remember, which means more customers actually finish booking.",
  q3: "What happens when someone books an appointment? Can I approve it first?",
  a3: "Yes, you stay in complete control. You get an instant notification as soon as a customer requests a slot, and you can confirm, reschedule, or cancel the booking with one click from your dashboard.",
  q4: "How does Demha help me get more Google reviews?",
  a4: "After you mark an appointment as completed, Demha makes it effortless to send a direct review link to your happy customer so they can rate your business in seconds.",
  q5: "Is it really free to start, and do I need a credit card?",
  a5: "Yes, you can create your account and start taking online bookings for free—no credit card required. It takes less than two minutes to set up your business hours and services.",
  q6: "Can I use Demha in Urdu as well as English?",
  a6: "Yes! Both your dashboard and your customer booking page support English and Urdu, making it easy for you and your local customers to navigate comfortably.",

  contact_title: "Get in touch",
  contact_sub: "Have questions? Reach out to us.",
  contact_get: "Get in touch",
  contact_sub2: "We're here to help you set up your booking page and answer any questions.",
  contact_reach: "Reach us",
  contact_phone: "Phone",
  contact_email: "Email",
  contact_whatsapp: "Message on WhatsApp",

  foot_about: "Demha helps local businesses take online bookings, confirm on WhatsApp and collect Google reviews.",
  foot_rights: "© {year} Demha. All rights reserved."
});

Object.assign(I18N.ur, {
  page_title: "دمہا | مقامی کاروباروں کے لیے آن لائن بکنگ",

  nav_home: "ہوم",
  nav_how: "یہ کیسے کام کرتا ہے",
  nav_benefits: "فوائد",
  nav_faq: "عمومی سوالات",
  nav_contact: "رابطہ",
  nav_login: "لاگ ان",
  nav_dashboard: "ڈیش بورڈ",
  cta_start: "مفت شروع کریں",
  cta_benefits: "فوائد دیکھیں",

  hero_eyebrow: "مقامی کاروباروں کے لیے آن لائن بکنگ",
  hero_title: "فون کالز کے بغیر بکنگز حاصل کریں۔",
  hero_sub: "ایک آسان لنک شیئر کریں۔ آپ کے گاہک آن لائن بکنگ کرتے ہیں، اور آپ ہر بکنگ کی تصدیق اپنے ڈیش بورڈ سے ایک کلک میں کر دیتے ہیں۔",
  hero_how: "دیکھیں یہ کیسے کام کرتا ہے",

  ph_type: "الیکٹریشن",
  ph_title: "دن اور وقت منتخب کریں",
  ph_btn: "بکنگ مکمل کریں",
  ph_chat: "بکنگ کنفرم ہو گئی ✓",

  prob_title: "فون پر بکنگ لینا سست اور تھکا دینے والا کام ہے",
  prob1_t: "مِس کالز، کھوئے ہوئے گاہک",
  prob1_d: "جب آپ کام میں مصروف ہوتے ہیں تو گاہک کال کرتے ہیں، اور بہت سے دوبارہ کال نہیں کرتے۔",
  prob2_t: "نوٹ بک اور چیٹس میں گم بکنگز",
  prob2_d: "اوقات گڈمڈ ہو جاتے ہیں، بھول جاتے ہیں، یا ایک ہی وقت دو بار بُک ہو جاتا ہے۔",
  prob3_t: "گوگل ریویوز کی کمی",
  prob3_d: "خوش گاہک عموماً تب تک ریویو نہیں دیتے جب تک آپ ان سے کہیں نہیں۔",
  prob_end: "دمہا ان تینوں مسائل کو ایک آسان ٹول سے حل کرتا ہے۔",

  how_title: "تین آسان مراحل میں شروعات",
  how1_t: "اپنا اکاؤنٹ بنائیں",
  how1_d: "اپنے کاروبار کے بارے میں چند آسان سوالوں کے جواب دیں۔ اس میں صرف چند منٹ لگتے ہیں۔",
  how2_t: "اپنا بکنگ لنک شیئر کریں",
  how2_d: "اپنا لنک گوگل پروفائل، انسٹاگرام اور فیس بک میں لگائیں، یا واٹس ایپ پر بھیجیں۔",
  how3_t: "اپنی بکنگز سنبھالیں",
  how3_d: "ہر بکنگ ایک ہی جگہ دیکھیں۔ ایک کلک میں تصدیق کریں، منسوخ کریں یا گاہک کو پیغام بھیجیں۔",

  ben_title: "مصروف کاروباری افراد کے لیے بنایا گیا",
  ben_sub: "آسان ٹولز جو آپ کا وقت بچاتے ہیں اور آپ کو مزید گاہک دلاتے ہیں۔",
  ben1_t: "کوئی گاہک ضائع نہ ہو",
  ben1_d: "آپ کا بکنگ لنک دن رات کام کرتا ہے۔ گاہک اس وقت بھی بکنگ کر لیتے ہیں جب آپ کام میں ہوں یا سو رہے ہوں، اور ہر بکنگ آپ کے ڈیش بورڈ میں آ جاتی ہے۔",
  ben2_t: "بکنگ کے لیے کالز ختم",
  ben2_d: "کام کے بیچ فون اٹھانے کی ضرورت نہیں۔ گاہک خود اپنا دن اور وقت چنتے ہیں، اور ایک بُک شدہ وقت دوبارہ بُک نہیں ہو سکتا۔",
  ben3_t: "ایک کلک میں تصدیق یا منسوخی",
  ben3_d: "ایک بٹن دبائیں اور واٹس ایپ کھل جاتا ہے، پیغام پہلے سے لکھا ہوا ہوتا ہے۔ بس بھیج دیں۔",
  ben4_t: "ایک کلک میں ریویو کی درخواست",
  ben4_d: "کام مکمل ہونے پر ایک بار ٹیپ کریں اور آپ کے گوگل ریویو لنک کے ساتھ شکریہ کا پیغام چلا جاتا ہے۔",
  ben5_t: "مزید گوگل ریویوز حاصل کریں",
  ben5_d: "ہر گاہک سے، ہر بار، بغیر جھجک کے کہیں۔ زیادہ ریویوز نئے گاہکوں کو آپ پر بھروسا کرنے اور آپ کو چننے میں مدد دیتے ہیں۔",

  faq_title: "اکثر پوچھے جانے والے سوالات",
  q1: "کیا میرے پاس اپنی ویب سائٹ ہونی چاہیے؟",
  a1: "بالکل نہیں۔ جب آپ سائن اپ کرتے ہیں تو دمہا آپ کو ایک کسٹم بکنگ لنک دیتا ہے۔ آپ یہ لنک براہ راست اپنے واٹس ایپ بائیو، انسٹاگرام، فیس بک پیج، یا گوگل بزنس پروفائل میں پیسٹ کر سکتے ہیں—یا بس گاہکوں کو چیٹ میں بھیج سکتے ہیں۔",
  q2: "کیا میرے گاہکوں کو کوئی ایپ ڈاؤن لوڈ کرنی ہوگی یا اکاؤنٹ بنانا ہوگا؟",
  a2: "نہیں۔ آپ کے گاہک صرف آپ کے لنک پر کلک کرتے ہیں، دستیاب دن اور وقت چنتے ہیں، اور اپنی تفصیلات درج کرتے ہیں۔ ڈاؤن لوڈ کرنے کے لیے کوئی ایپ نہیں ہے اور نہ ہی کوئی پاس ورڈ یاد رکھنا ہے، جس کا مطلب ہے کہ زیادہ گاہک واقعی بکنگ مکمل کر لیتے ہیں۔",
  q3: "جب کوئی اپائنٹمنٹ بک کرتا ہے تو کیا ہوتا ہے؟ کیا میں پہلے اس کی منظوری دے سکتا ہوں؟",
  a3: "ہاں، آپ مکمل کنٹرول میں رہتے ہیں۔ جیسے ہی کوئی گاہک کسی سلاٹ کی درخواست کرتا ہے آپ کو فوری نوٹیفیکیشن ملتا ہے، اور آپ اپنے ڈیش بورڈ سے ایک کلک میں بکنگ کی تصدیق، ری شیڈول یا منسوخ کر سکتے ہیں۔",
  q4: "دمہا مجھے زیادہ گوگل ریویوز حاصل کرنے میں کیسے مدد کرتا ہے؟",
  a4: "جب آپ کسی اپائنٹمنٹ کو مکمل کے طور پر نشان زد کرتے ہیں، تو دمہا آپ کے خوشگوار گاہک کو براہ راست ریویو لنک بھیجنا انتہائی آسان بنا دیتا ہے تاکہ وہ سیکنڈوں میں آپ کے کاروبار کی درجہ بندی کر سکیں۔",
  q5: "کیا شروعات کرنا واقعی مفت ہے، اور کیا مجھے کریڈٹ کارڈ کی ضرورت ہے؟",
  a5: "ہاں، آپ اپنا اکاؤنٹ بنا سکتے ہیں اور مفت میں آن لائن بکنگ لینا شروع کر سکتے ہیں—کسی کریڈٹ کارڈ کی ضرورت نہیں۔ اپنے کاروباری اوقات اور خدمات کو ترتیب دینے میں دو منٹ سے بھی کم وقت لگتا ہے۔",
  q6: "کیا میں دمہا انگریزی کے ساتھ ساتھ اردو میں بھی استعمال کر سکتا ہوں؟",
  a6: "ہاں! آپ کا ڈیش بورڈ اور آپ کا کسٹمر بکنگ پیج دونوں انگریزی اور اردو کو سپورٹ کرتے ہیں، جس سے آپ اور آپ کے مقامی گاہکوں کے لیے آسانی سے نیویگیٹ کرنا آسان ہو جاتا ہے۔",

  contact_title: "رابطہ کریں",
  contact_sub: "سوالات ہیں؟ ہم سے رابطہ کریں۔",
  contact_get: "رابطہ کریں",
  contact_sub2: "ہم آپ کے بکنگ پیج کو ترتیب دینے میں مدد کرنے اور کسی بھی سوال کا جواب دینے کے لیے یہاں موجود ہیں۔",
  contact_reach: "ہم سے رابطہ کریں",
  contact_phone: "فون",
  contact_email: "ای میل",
  contact_whatsapp: "واٹس ایپ پر چیٹ کریں",

  foot_about: "دمہا مقامی کاروباروں کو آن لائن بکنگ لینے، واٹس ایپ پر تصدیق کرنے اور گوگل ریویوز جمع کرنے میں مدد کرتا ہے۔",
  foot_rights: "© {year} دمہا۔ جملہ حقوق محفوظ ہیں۔"
});

// ===== Helpers =====
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

// ===== Benefits: list on one side, details on the other =====
const BENEFIT_COUNT = 5;
const phoneMode = window.matchMedia("(max-width: 820px)");
let active = phoneMode.matches ? -1 : 0; // computer: first one open. phone: all closed.

function renderBenefits() {
  $("beneList").innerHTML = Array.from({ length: BENEFIT_COUNT }, (_, i) => {
    const n = i + 1;
    return `
      <div class="bene-item" data-i="${i}">
        <button type="button" class="bene-btn">
          <span class="bene-num">0${n}</span>
          <span class="bene-name">${esc(t("ben" + n + "_t"))}</span>
        </button>
        <p class="bene-more">${esc(t("ben" + n + "_d"))}</p>
      </div>`;
  }).join("");
  setActive(active, false);
}

function setActive(i, animate = true) {
  active = i;
  document.querySelectorAll(".bene-item").forEach((el) => {
    const on = Number(el.dataset.i) === i;
    el.classList.toggle("is-active", on);
    el.querySelector(".bene-btn").setAttribute("aria-expanded", on ? "true" : "false");
  });

  if (i < 0) return;
  const n = i + 1;
  $("panelNum").textContent = "0" + n;
  $("panelTitle").textContent = t("ben" + n + "_t");
  $("panelText").textContent = t("ben" + n + "_d");

  if (animate) {
    const panel = $("benePanel");
    panel.classList.remove("swap");
    void panel.offsetWidth;
    panel.classList.add("swap");
  }
}

$("beneList").addEventListener("mouseover", (e) => {
  if (phoneMode.matches) return;
  const item = e.target.closest(".bene-item");
  if (item && Number(item.dataset.i) !== active) setActive(Number(item.dataset.i));
});

$("beneList").addEventListener("focusin", (e) => {
  if (phoneMode.matches) return;
  const item = e.target.closest(".bene-item");
  if (item && Number(item.dataset.i) !== active) setActive(Number(item.dataset.i));
});

$("beneList").addEventListener("click", (e) => {
  const item = e.target.closest(".bene-item");
  if (!item) return;
  const i = Number(item.dataset.i);
  if (phoneMode.matches) {
    setActive(active === i ? -1 : i); // tap again to close
  } else {
    setActive(i);
  }
});

// phone: tapping anywhere outside the list closes all
document.addEventListener("click", (e) => {
  if (phoneMode.matches && !e.target.closest("#beneList")) setActive(-1);
});

// switching between computer and phone size
phoneMode.addEventListener("change", () => setActive(phoneMode.matches ? -1 : 0, false));

// ===== Footer =====
function renderFooter() {
  const rows = [];
  if (CONTACT_EMAIL) {
    rows.push(`<a href="mailto:${esc(CONTACT_EMAIL)}" dir="ltr">${esc(t("email"))}: ${esc(CONTACT_EMAIL)}</a>`);
  }
  if (CONTACT_WHATSAPP) {
    let digits = CONTACT_WHATSAPP.replace(/\D/g, "");
    if (digits.startsWith("0")) digits = "92" + digits.slice(1);
    rows.push(`<a href="https://wa.me/${digits}" target="_blank" rel="noopener" dir="ltr">${esc(t("whatsapp"))}: ${esc(CONTACT_WHATSAPP)}</a>`);
  }
  $("footContact").innerHTML = rows.length
    ? `<strong class="foot-head">${esc(t("nav_contact"))}</strong>` + rows.join("")
    : "";
  $("footRights").textContent = t("foot_rights").replace("{year}", new Date().getFullYear());
}

// ===== Menu button (phones) =====
const navBar = $("top");
function setMenu(open) {
  navBar.classList.toggle("open", open);
  $("menuBtn").setAttribute("aria-expanded", open ? "true" : "false");
}
$("menuBtn").addEventListener("click", () => setMenu(!navBar.classList.contains("open")));
$("navLinks").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("click", (e) => { if (!e.target.closest("#top")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

// ===== Nav & Hero toggle based on auth state =====
function applyAuthState(isLoggedIn) {
  const loginLink = $("navLogin");
  const navStart = $("navStart");
  const heroStart = $("heroStart");

  if (isLoggedIn) {
    // Top bar: show only Urdu toggle and Dashboard
    loginLink.dataset.i18n = "nav_dashboard";
    loginLink.textContent = t("nav_dashboard");
    loginLink.href = "dashboard.html";
    loginLink.className = "btn btn-primary btn-small";
    if (navStart) navStart.style.display = "none";

    // Hero: replace Start free with See benefits
    if (heroStart) {
      heroStart.dataset.i18n = "cta_benefits";
      heroStart.textContent = t("cta_benefits");
      heroStart.href = "#benefits";
    }
  } else {
    // Top bar: show Urdu toggle, Log in, and Start free
    loginLink.dataset.i18n = "nav_login";
    loginLink.textContent = t("nav_login");
    loginLink.href = "login.html";
    loginLink.className = "btn btn-light btn-small";
    if (navStart) navStart.style.display = "";

    // Hero: restore Start free
    if (heroStart) {
      heroStart.dataset.i18n = "cta_start";
      heroStart.textContent = t("cta_start");
      heroStart.href = "login.html?mode=signup";
    }
  }
}

function updateNavAuth() {
  if (!db || !db.auth) {
    applyAuthState(false);
    return;
  }
  db.auth.getSession()
    .then(({ data: { session } }) => applyAuthState(!!session))
    .catch(() => applyAuthState(false));
}

// ===== FAQ accordion: one open at a time with animation =====
function setupFaq() {
  const questions = document.querySelectorAll(".faq-question");
  questions.forEach((q) => {
    q.addEventListener("click", () => {
      const item = q.parentElement;
      const isOpen = item.classList.contains("is-open");

      document.querySelectorAll(".faq-item").forEach((i) => {
        i.classList.remove("is-open");
      });

      if (!isOpen) {
        item.classList.add("is-open");
      }
    });
  });
}

// ===== Language button =====
function refreshLangBtn() {
  $("langBtn").textContent = getLang() === "en" ? "اردو" : "English";
  document.title = t("page_title");
}

$("langBtn").addEventListener("click", () => {
  setLang(getLang() === "en" ? "ur" : "en");
  refreshLangBtn();
  renderBenefits();
  renderFooter();
  updateNavAuth();
});

// ===== Words fade in while scrolling =====
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        seen.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => seen.observe(el));
}

// ===== Hide the loading screen when the page is ready =====
function hideLoader() {
  const wait = Math.max(0, MIN_LOADER_MS - performance.now());
  setTimeout(() => { $("loader").hidden = true; }, wait);
}

const pageLoaded = document.readyState === "complete"
  ? Promise.resolve()
  : new Promise((resolve) => window.addEventListener("load", resolve));
const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
Promise.all([pageLoaded, fontsReady]).then(hideLoader);

// ===== Start =====
applyLang();
refreshLangBtn();
renderBenefits();
renderFooter();
setupReveal();
updateNavAuth();
setupFaq();

db.auth.onAuthStateChange((event) => {
  if (event === "SIGNED_IN" || event === "SIGNED_OUT") {
    updateNavAuth();
  }
});