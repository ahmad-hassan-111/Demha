// ===== Words added for this page =====
Object.assign(I18N.en, {
  refresh: "Refresh",
  logout: "Log out",
  link_label: "Your booking link:",
  copy_btn: "Copy link",
  link_hint: "Share this link on WhatsApp, Facebook, or your business card.",
  panel_title: "Bookings",
  stat_today: "Today",
  stat_week: "Next 7 days",
  stat_pending: "Pending",
  stat_confirmed: "Confirmed",
  stat_completed: "Completed",
  filter_all: "All",
  filter_today: "Today",
  filter_week: "Next 7 days",
  search_placeholder: "Search bookings...",
  appt_one: "1 booking",
  appt_many: "{n} bookings",
  appt_none: "No bookings",
  not_sure: "Not sure yet",
  delete: "Delete",
  deleteTitle: "Delete this booking?",
  deleteText: "This booking will be deleted permanently and cannot be brought back. If you still want to send a review request, send it first.",
  deleteYes: "Yes, delete permanently",
  deleted: "Booking deleted",
  trial_end_title: "Your Free Trial Has Ended",
  trial_end_desc: "To keep managing your bookings and accessing your dashboard, please upgrade to a Pro plan.",
  trial_end_btn: "View Pricing & Upgrade"
});

Object.assign(I18N.ur, {
  refresh: "ریفریش",
  logout: "لاگ آؤٹ",
  link_label: "آپ کا بکنگ لنک:",
  copy_btn: "لنک کاپی کریں",
  link_hint: "یہ لنک واٹس ایپ، فیس بک یا اپنے بزنس کارڈ پر شیئر کریں۔",
  panel_title: "بکنگز",
  stat_today: "آج",
  stat_week: "آئندہ 7 دن",
  stat_pending: "پینڈنگ",
  stat_confirmed: "کنفرمڈ",
  stat_completed: "مکمل",
  filter_all: "سب",
  filter_today: "آج",
  filter_week: "آئندہ 7 دن",
  search_placeholder: "بکنگ تلاش کریں...",
  appt_one: "1 بکنگ",
  appt_many: "{n} بکنگز",
  appt_none: "کوئی بکنگ نہیں",
  not_sure: "ابھی یقین نہیں",
  delete: "ڈیلیٹ",
  deleteTitle: "کیا یہ بکنگ ڈیلیٹ کریں؟",
  deleteText: "یہ بکنگ ہمیشہ کے لیے ڈیلیٹ ہو جائے گی اور واپس نہیں آئے گی۔ اگر ریویو کی درخواست بھیجنی ہے تو پہلے بھیج دیں۔",
  deleteYes: "جی، ہمیشہ کے لیے ڈیلیٹ کریں",
  deleted: "بکنگ ڈیلیٹ ہو گئی",
  trial_end_title: "آپ کا مفت ٹرائل ختم ہو گیا ہے",
  trial_end_desc: "اپنی بکنگز کا انتظام جاری رکھنے اور ڈیش بورڈ تک رسائی کے لیے، براہ کرم پرو پلان اپ گریڈ کریں۔",
  trial_end_btn: "پرائسنگ اور اپ گریڈ دیکھیں"
});

// ===== Settings you can change =====
const COUNTRY_CODE = "92";     // turns 0300... into 92300... for WhatsApp
const REFRESH_SECONDS = 30;    // how often the list refreshes by itself
const NOT_SURE = "Not sure yet"; // same text the booking page saves

// ===== Data =====
let business = null;
let appointments = [];
let currentFilter = "all";
let searchText = "";
let knownIds = null; // used to spot new bookings

const $ = (id) => document.getElementById(id);

// ===== Icons =====
const ICON_TRASH = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';

// ===== Small helpers =====
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function toDateStr(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function locale() {
  return getLang() === "ur" ? "ur-PK" : "en-GB";
}

function formatDate(str) {
  const d = new Date(str + "T00:00:00");
  return d.toLocaleDateString(locale(), {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
}

function formatTime(str) {
  const [h, m] = str.split(":").map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h >= 12 ? "PM" : "AM"}`;
}

function serviceLabel(a) {
  return a.service === NOT_SURE ? t("not_sure") : a.service;
}

function waLink(phone, message) {
  let digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = COUNTRY_CODE + digits.slice(1);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message || "")}`;
}

function bookingLink() {
  const folder = location.href.split("?")[0].split("#")[0].replace(/[^/]*$/, "");
  return `${folder}book.html?b=${business.slug}`;
}

function messageFor(key, a) {
  const values = {
    name: a.customer_name,
    business: business.name,
    date: formatDate(a.appointment_date),
    time: formatTime(a.appointment_time),
    link: bookingLink(),
    review: business.google_review_link || ""
  };
  return t(key).replace(/\{(\w+)\}/g, (_, k) => values[k] ?? "");
}

function toast(message, type = "success") {
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = message;
  $("toasts").appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ===== Filters and search =====
function weekEndStr() {
  const end = new Date();
  end.setDate(end.getDate() + 7);
  return toDateStr(end);
}

function matchesFilter(a) {
  const today = toDateStr(new Date());
  const notCancelled = a.status !== "cancelled";

  if (currentFilter === "today") {
    return a.appointment_date === today && notCancelled;
  }
  if (currentFilter === "week") {
    return a.appointment_date >= today && a.appointment_date <= weekEndStr() && notCancelled;
  }
  if (["pending", "confirmed", "completed", "cancelled"].includes(currentFilter)) {
    return a.status === currentFilter;
  }
  return true;
}

function matchesSearch(a) {
  if (!searchText) return true;
  const text = [a.customer_name, a.customer_phone, a.customer_email, serviceLabel(a), a.service]
    .join(" ").toLowerCase();
  return text.includes(searchText);
}

// ===== Drawing the page =====
function getCounts() {
  const today = toDateStr(new Date());
  const weekEnd = weekEndStr();
  const c = { today: 0, week: 0, all: appointments.length, pending: 0, confirmed: 0, completed: 0, cancelled: 0 };

  appointments.forEach((a) => {
    c[a.status] = (c[a.status] || 0) + 1;
    if (a.status !== "cancelled") {
      if (a.appointment_date === today) c.today++;
      if (a.appointment_date >= today && a.appointment_date <= weekEnd) c.week++;
    }
  });
  return c;
}

function renderCounts() {
  const c = getCounts();
  document.querySelectorAll("[data-count]").forEach((el) => {
    el.textContent = c[el.dataset.count] ?? 0;
  });
}

function actionsHTML(a) {
  const btn = (action, label, cls) =>
    `<button class="btn ${cls} btn-small" type="button" data-action="${action}" data-id="${esc(a.id)}">${esc(label)}</button>`;
  const trash =
    `<button class="btn btn-outline btn-small btn-trash" type="button" data-action="delete" data-id="${esc(a.id)}" title="${esc(t("delete"))}" aria-label="${esc(t("delete"))}">${ICON_TRASH}</button>`;

  if (a.status === "pending") {
    return btn("confirm", t("confirm"), "btn-primary") + btn("cancel", t("cancel"), "btn-outline");
  }
  if (a.status === "confirmed") {
    return btn("complete", t("complete"), "btn-primary") + btn("cancel", t("cancel"), "btn-outline");
  }
  if (a.status === "completed") {
    const first = a.review_sent
      ? `<span class="sent-note">${esc(t("reviewSent"))}</span>` + btn("review", t("sendAgain"), "btn-outline")
      : btn("review", t("sendReview"), "btn-primary");
    return first + trash;
  }
  return trash; // cancelled
}

function rowHTML(a) {
  const d = new Date(a.appointment_date + "T00:00:00");
  const isToday = a.appointment_date === toDateStr(new Date());
  const sub = isToday
    ? t("filter_today")
    : d.toLocaleDateString(locale(), { weekday: "short", month: "short" });

  const phoneLine = a.customer_phone
    ? `<div class="who-line">
         <a class="link who-phone" href="tel:${esc(a.customer_phone)}">${esc(a.customer_phone)}</a>
         <a class="link" href="${esc(waLink(a.customer_phone, ""))}" target="_blank" rel="noopener">${esc(t("whatsapp"))}</a>
       </div>`
    : "";
  const mail = a.customer_email ? `<div class="who-mail">${esc(a.customer_email)}</div>` : "";
  const note = a.note ? `<div class="who-note">${esc(t("note"))}: ${esc(a.note)}</div>` : "";

  const tags = [];
  if (a.customer_gender) tags.push(`<span class="mini">${esc(t("gender_" + a.customer_gender))}</span>`);
  if (a.customer_age) tags.push(`<span class="mini">${esc(t("age"))} ${esc(a.customer_age)}</span>`);

  return `
    <article class="row ${a.status === "cancelled" ? "is-cancelled" : ""}">
      <div class="when">
        <div class="when-day">${d.getDate()}</div>
        <div class="when-sub">${esc(sub)}</div>
        <div class="when-time">${esc(formatTime(a.appointment_time))}</div>
      </div>
      <div class="who">
        <div class="who-name">${esc(a.customer_name)}</div>
        ${phoneLine}${mail}${note}
      </div>
      <div class="svc">
        <div class="svc-name">${a.service ? esc(serviceLabel(a)) : `<span class="muted">—</span>`}</div>
        ${tags.length ? `<div class="svc-tags">${tags.join("")}</div>` : ""}
      </div>
      <div class="st"><span class="pill pill-${esc(a.status)}">${esc(t("status_" + a.status))}</span></div>
      <div class="acts">${actionsHTML(a)}</div>
    </article>`;
}

function render() {
  renderCounts();

  const rows = appointments.filter(matchesFilter).filter(matchesSearch);

  $("countLine").textContent = rows.length === 0
    ? t("appt_none")
    : rows.length === 1
      ? t("appt_one")
      : t("appt_many").replace("{n}", rows.length);

  $("rows").innerHTML = rows.length
    ? rows.map(rowHTML).join("")
    : `<div class="empty">${esc(t("empty"))}</div>`;
}

function refreshTopBar() {
  $("langBtn").textContent = getLang() === "en" ? "اردو" : "English";
  $("bizName").textContent = business ? business.name : "";
  $("linkText").textContent = business ? bookingLink() : "";
  document.getElementById("search").placeholder = t("search_placeholder");
}

// ===== Loading data =====
async function loadAppointments(isAuto = false) {
  const { data, error } = await db
    .from("appointments")
    .select("*")
    .eq("business_id", business.id)
    .order("appointment_date", { ascending: true })
    .order("appointment_time", { ascending: true });

  if (error) {
    console.error(error);
    if (!isAuto) toast(t("error"), "error");
    return;
  }

  if (knownIds) {
    const fresh = data.filter((a) => !knownIds.has(a.id) && a.status === "pending");
    if (fresh.length) toast(t("newBooking"), "success");
  }
  knownIds = new Set(data.map((a) => a.id));
  appointments = data;
  render();
}

async function setStatus(id, status) {
  const { error } = await db.from("appointments").update({ status }).eq("id", id);
  if (error) {
    console.error(error);
    toast(t("error"), "error");
    return;
  }
  await loadAppointments();
}

// ===== Popups =====
function openModal(title, text, buttons) {
  $("modalTitle").textContent = title;
  $("modalText").textContent = text;
  const box = $("modalActions");
  box.innerHTML = "";
  buttons.forEach((b) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = `btn ${b.cls}`;
    el.textContent = b.label;
    el.addEventListener("click", b.run);
    box.appendChild(el);
  });
  const modal = $("modal");
  modal.style.top = window.scrollY + "px";
  modal.hidden = false;
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = $("modal");
  modal.hidden = true;
  modal.style.display = "none";
  modal.style.top = "";
  document.body.style.overflow = "";
}

function openConfirm(a) {
  const buttons = [];
  if (a.customer_phone) {
    buttons.push({
      label: t("confirmSend"), cls: "btn-primary",
      run: () => {
        window.open(waLink(a.customer_phone, messageFor("msg_confirm", a)), "_blank");
        closeModal();
        setStatus(a.id, "confirmed");
      }
    });
  }
  buttons.push({
    label: t("confirmOnly"), cls: a.customer_phone ? "btn-outline" : "btn-primary",
    run: () => { closeModal(); setStatus(a.id, "confirmed"); }
  });
  buttons.push({ label: t("goBack"), cls: "btn-ghost", run: closeModal });
  openModal(t("confirmTitle"), t("confirmText"), buttons);
}

function openCancel(a) {
  const buttons = [];
  if (a.customer_phone) {
    buttons.push({
      label: t("cancelSend"), cls: "btn-primary",
      run: () => {
        window.open(waLink(a.customer_phone, messageFor("msg_cancel", a)), "_blank");
        closeModal();
        setStatus(a.id, "cancelled");
      }
    });
  }
  buttons.push({
    label: t("cancelOnly"), cls: a.customer_phone ? "btn-outline" : "btn-primary",
    run: () => { closeModal(); setStatus(a.id, "cancelled"); }
  });
  buttons.push({ label: t("goBack"), cls: "btn-ghost", run: closeModal });
  openModal(t("cancelTitle"), t("cancelText"), buttons);
}

function openComplete(a) {
  openModal(t("completeTitle"), t("completeText"), [
    { label: t("completeYes"), cls: "btn-primary", run: () => { closeModal(); setStatus(a.id, "completed"); } },
    { label: t("goBack"), cls: "btn-ghost", run: closeModal }
  ]);
}

function openDelete(a) {
  openModal(t("deleteTitle"), t("deleteText"), [
    { label: t("deleteYes"), cls: "btn-primary", run: () => { closeModal(); deleteAppointment(a); } },
    { label: t("goBack"), cls: "btn-ghost", run: closeModal }
  ]);
}

async function deleteAppointment(a) {
  const { data, error } = await db.from("appointments").delete().eq("id", a.id).select("id");
  if (error || !data || data.length === 0) {
    console.error(error);
    toast(t("error"), "error");
    return;
  }
  toast(t("deleted"));
  await loadAppointments();
}

async function sendReview(a) {
  if (!business.google_review_link) {
    toast(t("noReviewLink"), "error");
    return;
  }
  if (!a.customer_phone) {
    toast(t("error"), "error");
    return;
  }
  window.open(waLink(a.customer_phone, messageFor("msg_review", a)), "_blank");
  const { error } = await db.from("appointments").update({ review_sent: true }).eq("id", a.id);
  if (error) {
    console.error(error);
    toast(t("error"), "error");
    return;
  }
  await loadAppointments();
}

// ===== Clicks and typing =====
$("rows").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const a = appointments.find((x) => String(x.id) === btn.dataset.id);
  if (!a) return;

  if (btn.dataset.action === "confirm") openConfirm(a);
  if (btn.dataset.action === "cancel") openCancel(a);
  if (btn.dataset.action === "complete") openComplete(a);
  if (btn.dataset.action === "review") sendReview(a);
  if (btn.dataset.action === "delete") openDelete(a);
});

$("chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  currentFilter = chip.dataset.filter;
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
  render();
});

$("search").addEventListener("input", (e) => {
  searchText = e.target.value.trim().toLowerCase();
  $("clearSearch").hidden = !searchText;
  render();
});

$("clearSearch").addEventListener("click", () => {
  $("search").value = "";
  searchText = "";
  $("clearSearch").hidden = true;
  render();
});

$("refreshBtn").addEventListener("click", () => loadAppointments());

$("modal").addEventListener("click", (e) => {
  if (e.target === $("modal")) closeModal();
});

// ===== Copy the booking link =====
Object.assign(I18N.en, { copyManual: "Could not copy automatically. Press and hold the link to copy it." });
Object.assign(I18N.ur, { copyManual: "خودکار کاپی نہیں ہو سکا۔ لنک کو دیر تک دبا کر کاپی کریں۔" });

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {}
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

$("copyBtn").addEventListener("click", async () => {
  const ok = await copyText(bookingLink());
  if (ok) {
    toast(t("copied"));
  } else {
    const range = document.createRange();
    range.selectNodeContents($("linkText"));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    toast(t("copyManual"), "error");
  }
});

$("langBtn").addEventListener("click", () => {
  closeModal();
  setLang(getLang() === "en" ? "ur" : "en");
  refreshTopBar();
  render();
});

const handleLogout = async () => {
  await db.auth.signOut();
  location.replace("login.html");
};

$("logoutBtn").addEventListener("click", handleLogout);
$("trialLogoutBtn").addEventListener("click", handleLogout);

// ===== Start =====
async function init() {
  try {
    applyLang();

    if (typeof db === "undefined" || !db.auth) {
      console.error("Supabase client 'db' is not defined.");
      $("loader").hidden = true;
      return;
    }

    const { data: { session }, error: sessionError } = await db.auth.getSession();
    if (sessionError || !session) {
      location.replace("login.html");
      return;
    }

    const { data: biz, error } = await db
      .from("businesses")
      .select("*")
      .eq("owner_id", session.user.id)
      .maybeSingle();

    if (error) {
      console.error(error);
      $("loader").hidden = true;
      toast(t("error"), "error");
      return;
    }
    if (!biz) {
      location.replace("setup.html");
      return;
    }

    business = biz;

    // ===== TRIAL / SUBSCRIPTION EXPIRY LOCK =====
    const now = new Date();
    const trialEnd = biz.trial_ends_at ? new Date(biz.trial_ends_at) : now;
    const isActive = biz.subscription_status === 'active';

    if (!isActive && now > trialEnd) {
      $("loader").hidden = true;
      $("trialModal").hidden = false;
      document.body.style.overflow = "hidden";
      return;
    }

    refreshTopBar();
    await loadAppointments();

    $("loader").hidden = true;
    $("app").hidden = false;

    setInterval(() => loadAppointments(true), REFRESH_SECONDS * 1000);

    db.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") location.replace("login.html");
    });
  } catch (err) {
    console.error("Initialization error:", err);
    $("loader").hidden = true;
  }
}

init();
