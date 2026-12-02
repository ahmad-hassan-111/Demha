// ===== Words for Settings page =====
Object.assign(I18N.en, {
  back_dashboard: "← Dashboard",
  set_page_title: "Business Settings",
  set_page_sub: "Update your business details, timing, services, and booking preferences.",

  sec_info: "Business Information",
  lbl_biz_name: "Business Name",
  lbl_biz_type: "Business Type",
  lbl_custom_type: "Your Business Type",
  lbl_phone: "WhatsApp / Phone Number",
  lbl_city: "City (optional)",
  lbl_address: "Address",
  lbl_review: "Google Review Link",

  sec_services: "Services Offered",
  sec_services_sub: "Tap a service to remove it, or type a new one below.",
  ph_add_service: "e.g. Full Checkup",
  add: "Add",

  sec_timing: "Working Days & Hours",
  lbl_working_days: "Open Days",
  day_1: "Mon", day_2: "Tue", day_3: "Wed", day_4: "Thu", day_5: "Fri", day_6: "Sat", day_0: "Sun",
  lbl_open: "Opens at",
  lbl_close: "Closes at",
  lbl_slot: "Booking Duration",
  lbl_has_break: "Take a daily break",
  lbl_break_start: "Break Starts",
  lbl_break_end: "Break Ends",

  sec_prefs: "Booking Form Preferences",
  lbl_allow_note: "Allow customers to write a short note",
  lbl_note_len: "Maximum Note Length",
  lbl_ask_gender: "Ask for customer's gender",
  lbl_ask_age: "Ask for customer's age",

  save_changes: "Save Changes",
  saving: "Saving...",
  saved_ok: "Settings saved successfully!",

  err_name: "Please enter your business name.",
  err_custom_type: "Please enter your business type.",
  err_phone: "Please enter a valid phone number.",
  err_address: "Please enter your business address.",
  err_services: "Please keep at least one service.",
  err_days: "Please select at least one working day.",
  err_hours: "Closing time must be after opening time.",
  err_break: "Break must be inside your working hours and end after it starts.",
  err_review: "Please enter a valid Google review link starting with https://"
});

Object.assign(I18N.ur, {
  back_dashboard: "ڈیش بورڈ ←",
  set_page_title: "کاروبار کی سیٹنگز",
  set_page_sub: "اپنے کاروبار کی تفصیلات، اوقات، سروسز اور بکنگ کی ترجیحات اپ ڈیٹ کریں۔",

  sec_info: "کاروبار کی معلومات",
  lbl_biz_name: "کاروبار کا نام",
  lbl_biz_type: "کاروبار کی قسم",
  lbl_custom_type: "آپ کے کاروبار کی قسم",
  lbl_phone: "واٹس ایپ / فون نمبر",
  lbl_city: "شہر (اختیاری)",
  lbl_address: "پتہ",
  lbl_review: "گوگل ریویو لنک",

  sec_services: "دستیاب سروسز",
  sec_services_sub: "ہٹانے کے لیے سروس پر کلک کریں، یا نیچے نئی سروس شامل کریں۔",
  ph_add_service: "مثلاً مکمل چیک اپ",
  add: "شامل کریں",

  sec_timing: "کام کے دن اور اوقات",
  lbl_working_days: "کھلے دن",
  day_1: "پیر", day_2: "منگل", day_3: "بدھ", day_4: "جمعرات", day_5: "جمعہ", day_6: "ہفتہ", day_0: "اتوار",
  lbl_open: "کھلنے کا وقت",
  lbl_close: "بند ہونے کا وقت",
  lbl_slot: "بکنگ کا دورانیہ",
  lbl_has_break: "روزانہ وقفہ کریں",
  lbl_break_start: "وقفہ شروع",
  lbl_break_end: "وقفہ ختم",

  sec_prefs: "بکنگ فارم کی ترجیحات",
  lbl_allow_note: "گاہکوں کو مختصر نوٹ لکھنے کی اجازت دیں",
  lbl_note_len: "نوٹ کی زیادہ سے زیادہ لمبائی",
  lbl_ask_gender: "گاہک سے جنس پوچھیں",
  lbl_ask_age: "گاہک سے عمر پوچھیں",

  save_changes: "تبدیلیاں محفوظ کریں",
  saving: "محفوظ ہو رہا ہے...",
  saved_ok: "سیٹنگز کامیابی سے محفوظ ہو گئیں!",

  err_name: "براہِ کرم اپنے کاروبار کا نام لکھیں۔",
  err_custom_type: "براہِ کرم اپنے کاروبار کی قسم لکھیں۔",
  err_phone: "براہِ کرم درست فون نمبر لکھیں۔",
  err_address: "براہِ کرم اپنے کاروبار کا پتہ لکھیں۔",
  err_services: "براہِ کرم کم از کم ایک سروس رکھیں۔",
  err_days: "براہِ کرم کم از کم ایک کام کا دن منتخب کریں۔",
  err_hours: "بند ہونے کا وقت کھلنے کے وقت کے بعد ہونا چاہیے۔",
  err_break: "وقفہ کام کے اوقات کے اندر ہونا چاہیے اور شروع ہونے کے بعد ختم ہونا چاہیے۔",
  err_review: "براہِ کرم https:// سے شروع ہونے والا درست گوگل ریویو لنک لکھیں۔"
});

const $ = (id) => document.getElementById(id);
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

let business = null;
let servicesList = [];
let workingDays = [];
let busy = false;

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function toast(message, type = "success") {
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = message;
  $("toasts").appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function showError(key) {
  const box = $("errorBox");
  box.textContent = t(key);
  box.hidden = false;
  box.scrollIntoView({ behavior: "smooth", block: "center" });
}

function hideError() {
  $("errorBox").hidden = true;
}

function refreshLangBtn() {
  $("langBtn").textContent = getLang() === "en" ? "اردو" : "English";
}

// ===== Populate Business Types Dropdown =====
function renderBusinessTypes(selectedValue) {
  const select = $("fType");
  const ur = getLang() === "ur";
  let matched = false;

  select.innerHTML = BUSINESS_TYPES.map((tp) => {
    const isMatch = tp.en === selectedValue;
    if (isMatch) matched = true;
    return `<option value="${esc(tp.en)}" ${isMatch ? "selected" : ""}>${esc(ur ? tp.ur : tp.en)}</option>`;
  }).join("");

  if (!matched && selectedValue) {
    select.value = "Other";
    $("customTypeWrap").hidden = false;
    $("fCustomType").value = selectedValue;
  } else {
    $("customTypeWrap").hidden = select.value !== "Other";
  }
}

$("fType").addEventListener("change", () => {
  $("customTypeWrap").hidden = $("fType").value !== "Other";
});

// ===== Render Services =====
function renderServices() {
  $("serviceChips").innerHTML = servicesList.map((srv, idx) =>
    `<button type="button" class="tag svc-tag" data-idx="${idx}">${esc(srv)} &times;</button>`
  ).join("");
}

$("serviceChips").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-idx]");
  if (!btn) return;
  servicesList.splice(Number(btn.dataset.idx), 1);
  renderServices();
});

function addService() {
  const input = $("newServiceInput");
  const val = input.value.trim();
  if (val.length < 2) return;
  const exists = servicesList.some((s) => s.toLowerCase() === val.toLowerCase());
  if (!exists && servicesList.length < 25) {
    servicesList.push(val);
    renderServices();
  }
  input.value = "";
  input.focus();
}

$("addServiceBtn").addEventListener("click", addService);
$("newServiceInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addService();
  }
});

// ===== Render Working Days =====
function renderDays() {
  $("dayChips").innerHTML = DAY_ORDER.map((d) =>
    `<button type="button" class="tag ${workingDays.includes(d) ? "selected" : ""}" data-day="${d}">${esc(t("day_" + d))}</button>`
  ).join("");
}

$("dayChips").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-day]");
  if (!btn) return;
  const d = Number(btn.dataset.day);
  const idx = workingDays.indexOf(d);
  if (idx > -1) {
    workingDays.splice(idx, 1);
  } else {
    workingDays.push(d);
  }
  renderDays();
});

// ===== Toggles =====
$("fHasBreak").addEventListener("change", () => {
  $("breakTimesWrap").hidden = !$("fHasBreak").checked;
});

$("fAllowNote").addEventListener("change", () => {
  $("noteLenWrap").hidden = !$("fAllowNote").checked;
});

// ===== Load Business Data into Form =====
function populateForm() {
  $("fName").value = business.name || "";
  renderBusinessTypes(business.business_type || "");
  $("fPhone").value = business.phone || "";
  $("fCity").value = business.city || "";
  $("fAddress").value = business.address || "";
  $("fReview").value = business.google_review_link || "";

  servicesList = Array.isArray(business.services) ? [...business.services] : [];
  renderServices();

  workingDays = Array.isArray(business.working_days) ? [...business.working_days] : [1, 2, 3, 4, 5, 6];
  renderDays();

  $("fOpen").value = (business.open_time || "09:00").slice(0, 5);
  $("fClose").value = (business.close_time || "17:00").slice(0, 5);
  $("fSlot").value = String(business.slot_minutes || 30);

  const hasBreak = Boolean(business.break_start && business.break_end);
  $("fHasBreak").checked = hasBreak;
  $("breakTimesWrap").hidden = !hasBreak;
  $("fBreakStart").value = hasBreak ? business.break_start.slice(0, 5) : "13:00";
  $("fBreakEnd").value = hasBreak ? business.break_end.slice(0, 5) : "14:00";

  $("fAllowNote").checked = Boolean(business.allow_note);
  $("noteLenWrap").hidden = !business.allow_note;
  $("fNoteMax").value = [100, 200, 300].includes(Number(business.note_max_length))
    ? String(business.note_max_length)
    : "100";

  $("fAskGender").checked = Boolean(business.ask_gender);
  $("fAskAge").checked = Boolean(business.ask_age);
}

// ===== Save Changes =====
$("settingsForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (busy) return;
  hideError();

  const name = $("fName").value.trim();
  const typeSelect = $("fType").value;
  const customType = $("fCustomType").value.trim();
  const finalType = typeSelect === "Other" ? customType : typeSelect;

  const phone = $("fPhone").value.trim();
  const digits = phone.replace(/\D/g, "");
  const city = $("fCity").value.trim() || null;
  const address = $("fAddress").value.trim();
  const reviewLink = $("fReview").value.trim();

  const openTime = $("fOpen").value;
  const closeTime = $("fClose").value;
  const slotMinutes = Number($("fSlot").value);

  const hasBreak = $("fHasBreak").checked;
  const breakStart = hasBreak ? $("fBreakStart").value : null;
  const breakEnd = hasBreak ? $("fBreakEnd").value : null;

  const allowNote = $("fAllowNote").checked;
  const noteMax = Number($("fNoteMax").value);
  const askGender = $("fAskGender").checked;
  const askAge = $("fAskAge").checked;

  // Validation
  if (name.length < 2) return showError("err_name");
  if (typeSelect === "Other" && customType.length < 2) return showError("err_custom_type");
  if (digits.length < 10 || digits.length > 15) return showError("err_phone");
  if (!address) return showError("err_address");
  if (servicesList.length === 0) return showError("err_services");
  if (workingDays.length === 0) return showError("err_days");
  if (!openTime || !closeTime || closeTime <= openTime) return showError("err_hours");
  if (hasBreak && (!breakStart || !breakEnd || breakEnd <= breakStart || breakStart < openTime || breakEnd > closeTime)) {
    return showError("err_break");
  }
  if (!reviewLink || !/^https?:\/\//i.test(reviewLink)) return showError("err_review");

  busy = true;
  $("saveBtn").classList.add("is-busy");
  $("saveBtn").textContent = t("saving");

  const payload = {
    name,
    business_type: finalType,
    phone,
    city,
    address,
    google_review_link: reviewLink,
    services: servicesList,
    working_days: [...workingDays].sort((a, b) => a - b),
    open_time: openTime,
    close_time: closeTime,
    slot_minutes: slotMinutes,
    break_start: breakStart,
    break_end: breakEnd,
    allow_note: allowNote,
    note_max_length: noteMax,
    ask_gender: askGender,
    ask_age: askAge
  };

  const { data, error } = await db
    .from("businesses")
    .update(payload)
    .eq("id", business.id)
    .select()
    .single();

  busy = false;
  $("saveBtn").classList.remove("is-busy");
  $("saveBtn").textContent = t("save_changes");

  if (error) {
    console.error(error);
    toast(t("error"), "error");
    return;
  }

  business = data;
  toast(t("saved_ok"), "success");
});

// ===== Language Switch =====
$("langBtn").addEventListener("click", () => {
  setLang(getLang() === "en" ? "ur" : "en");
  refreshLangBtn();
  renderBusinessTypes($("fType").value === "Other" ? $("fCustomType").value : $("fType").value);
  renderDays();
});

// ===== Init =====
async function init() {
  applyLang();
  refreshLangBtn();

  const { data: { session } } = await db.auth.getSession();
  if (!session) {
    location.replace("login.html");
    return;
  }

  const { data: biz, error } = await db
    .from("businesses")
    .select("*")
    .eq("owner_id", session.user.id)
    .maybeSingle();

  if (error || !biz) {
    location.replace("dashboard.html");
    return;
  }

  business = biz;
  populateForm();

  $("loader").hidden = true;
  $("app").hidden = false;
}

init();