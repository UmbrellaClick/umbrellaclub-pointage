(function () {
"use strict";

// ── إعدادات Supabase (نفس المفتاح العمومي "publishable" المستعمل في admin-codes.html وبرنامج الحاسوب) ──
const SUPABASE_URL = "https://erhhgfbjygkhgujpzjpd.supabase.co";
const API_KEY = "sb_publishable_sG5Ox5GjdDHnOz9zHujQPA_DOfsl4ju";
const RPC_URL = SUPABASE_URL + "/rest/v1/rpc/";

// ── نصوص عربي/فرنسي ──
const I18N = {
  ar: {
    "app.title": "تطبيق الحضور",
    "pairing.title": "ربط الهاتف بالنادي",
    "pairing.hint": "افتح البرنامج على الحاسوب، اذهب إلى الإعدادات، ثم اضغط \"توليد رمز ربط جديد\"، وامسح الرمز هنا أو اكتبه يدوياً.",
    "pairing.scan_btn": "📷 مسح رمز QR",
    "pairing.connect_btn": "ربط بهذا الرمز",
    "pairing.connecting": "جارٍ الربط…",
    "pairing.invalid": "رمز غير صحيح أو منتهي الصلاحية.",
    "pairing.not_allowed": "هذه الإضافة غير مفعّلة لهذا النادي، تواصل مع الإدارة.",
    "pairing.need_code": "اكتب الرمز أولاً.",
    "pairing.offline": "لا يوجد اتصال بالإنترنت.",
    "mode.reception": "وضع الاستقبال",
    "mode.reception_sub": "دخول حر (قاعة رياضية)",
    "mode.coach": "وضع المدرب",
    "mode.coach_sub": "حضور حصة مُسجَّلة",
    "mode.settings": "⚙ الإعدادات",
    "common.back": "⟵ رجوع",
    "common.cancel": "إلغاء",
    "common.unsupported_camera": "جهازك لا يدعم مسح الكاميرا، استعمل الإدخال اليدوي.",
    "common.camera_error": "تعذّر فتح الكاميرا.",
    "reception.scan_btn": "📷 مسح البطاقة",
    "reception.manual_confirm": "تأكيد الرقم",
    "reception.unknown_card": "بطاقة غير معروفة — أُرسل طلب إلى الإدارة",
    "reception.choose_sport": "أي رياضة؟",
    "coach.today_sessions": "حصص اليوم",
    "coach.no_sessions": "لا توجد حصص اليوم.",
    "session.enrolled_title": "الرياضيون المسجّلون",
    "session.no_athletes": "لا يوجد رياضيون مسجّلون في هذه الحصة.",
    "session.not_enrolled": "هذا الرياضي غير مسجّل في هذه الحصة — بلّغ الإدارة إن لزم.",
    "session.marked": "تم تسجيل الحضور ✔",
    "settings.club_label": "النادي",
    "settings.last_sync": "آخر مزامنة",
    "settings.offline_queue": "بالانتظار",
    "settings.sync_now": "🔄 تحديث البيانات الآن",
    "settings.sync_ok": "تم التحديث.",
    "settings.sync_offline": "لا يوجد اتصال بالإنترنت الآن.",
    "settings.unpair_btn": "فكّ الارتباط بهذا النادي",
    "settings.unpair_confirm": "فكّ الارتباط؟ ستحتاج رمز ربط جديد من الإعدادات لإعادة الربط.",
    "settings.never": "—",
    "install.btn": "📲 تثبيت التطبيق على الشاشة الرئيسية",
    "install.done": "تم التثبيت ✔",
    "status.OK": "نشط",
    "status.LIMITE": "بلغ الحدّ الأسبوعي",
    "status.GELE": "مجمّد",
    "status.EXPIRE": "منتهي",
    "status.NONE": "لا يوجد اشتراك"
  },
  fr: {
    "app.title": "App de présence",
    "pairing.title": "Lier le téléphone au club",
    "pairing.hint": "Sur l'ordinateur : Paramètres → \"Générer un nouveau code de liaison\", puis scannez-le ici ou tapez-le.",
    "pairing.scan_btn": "📷 Scanner le QR",
    "pairing.connect_btn": "Lier avec ce code",
    "pairing.connecting": "Liaison…",
    "pairing.invalid": "Code invalide ou expiré.",
    "pairing.not_allowed": "Cet add-on n'est pas activé pour ce club, contactez l'administration.",
    "pairing.need_code": "Entrez d'abord le code.",
    "pairing.offline": "Pas de connexion internet.",
    "mode.reception": "Mode réception",
    "mode.reception_sub": "Entrée libre (salle de sport)",
    "mode.coach": "Mode coach",
    "mode.coach_sub": "Présence à une séance",
    "mode.settings": "⚙ Paramètres",
    "common.back": "⟵ Retour",
    "common.cancel": "Annuler",
    "common.unsupported_camera": "Caméra non supportée, utilisez la saisie manuelle.",
    "common.camera_error": "Impossible d'ouvrir la caméra.",
    "reception.scan_btn": "📷 Scanner la carte",
    "reception.manual_confirm": "Valider le numéro",
    "reception.unknown_card": "Carte inconnue — signalée à l'administration",
    "reception.choose_sport": "Quel sport ?",
    "coach.today_sessions": "Séances du jour",
    "coach.no_sessions": "Aucune séance aujourd'hui.",
    "session.enrolled_title": "Athlètes inscrits",
    "session.no_athletes": "Aucun athlète inscrit à cette séance.",
    "session.not_enrolled": "Cet athlète n'est pas inscrit à cette séance — signalez-le si besoin.",
    "session.marked": "Présence enregistrée ✔",
    "settings.club_label": "Club",
    "settings.last_sync": "Dernière synchro",
    "settings.offline_queue": "En attente",
    "settings.sync_now": "🔄 Mettre à jour",
    "settings.sync_ok": "Mis à jour.",
    "settings.sync_offline": "Pas de connexion internet.",
    "settings.unpair_btn": "Dissocier ce club",
    "settings.unpair_confirm": "Dissocier ? Il faudra un nouveau code depuis les Paramètres pour relier.",
    "settings.never": "—",
    "install.btn": "📲 Installer sur l'écran d'accueil",
    "install.done": "Installé ✔",
    "status.OK": "Actif",
    "status.LIMITE": "Limite hebdo atteinte",
    "status.GELE": "Gelé",
    "status.EXPIRE": "Expiré",
    "status.NONE": "Aucun abonnement"
  }
};

const JOURS_FR = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

// ── stockage local ──
const Store = {
  get(key, def) {
    try { const v = localStorage.getItem(key); return v == null ? def : JSON.parse(v); }
    catch (e) { return def; }
  },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); },
  del(key) { localStorage.removeItem(key); }
};

let lang = Store.get("uc_lang", "ar");
let deviceToken = Store.get("uc_device_token", null);
let clubNom = Store.get("uc_club_nom", "");
let snapshot = Store.get("uc_snapshot", { membres: [], seances: [], inscriptions: [], fetched_at: null });
let outbox = Store.get("uc_outbox", []);
let outboxInconnues = Store.get("uc_outbox_inconnues", []);
let marquees = Store.get("uc_marquees", {}); // { "idSeance_YYYY-MM-DD": [id_membre, ...] }

let currentSession = null;
let activeScreen = "screen-pairing";
let theme = Store.get("uc_theme", null); // null = يتبع تفضيل النظام تلقائياً

function t(key) { return (I18N[lang] && I18N[lang][key]) || key; }

function applyTheme() {
  if (theme) document.documentElement.setAttribute("data-theme", theme);
  else document.documentElement.removeAttribute("data-theme");
  const effectif = theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.getElementById("btn-theme").textContent = effectif === "dark" ? "☀️" : "🌙";
}
document.getElementById("btn-theme").addEventListener("click", () => {
  const effectif = theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  theme = effectif === "dark" ? "light" : "dark";
  Store.set("uc_theme", theme);
  applyTheme();
});

function applyLang() {
  document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  document.documentElement.setAttribute("lang", lang);
  document.getElementById("btn-lang").textContent = lang === "ar" ? "FR" : "AR";
  document.querySelectorAll("[data-t]").forEach(el => {
    el.textContent = t(el.getAttribute("data-t"));
  });
  document.getElementById("pairing-code").placeholder = "ABCD1234";
  refreshActiveScreen();
}

function uid() {
  return (crypto.randomUUID ? crypto.randomUUID() : (Date.now() + "-" + Math.random().toString(16).slice(2)));
}

function statutBadge(statut) {
  const map = { OK: "ok", LIMITE: "warn", GELE: "gray", EXPIRE: "bad" };
  const cls = map[statut] || "bad";
  const label = t("status." + (statut || "NONE"));
  return '<span class="badge ' + cls + '">' + label + "</span>";
}

// ── RPC Supabase ──
async function rpc(fn, body) {
  const res = await fetch(RPC_URL + fn, {
    method: "POST",
    headers: {
      "apikey": API_KEY,
      "Authorization": "Bearer " + API_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const txt = await res.text();
  return txt ? JSON.parse(txt) : null;
}

// ── شاشات ──
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  activeScreen = id;
  refreshActiveScreen();
}

function refreshActiveScreen() {
  if (activeScreen === "screen-coach-list") renderCoachList();
  else if (activeScreen === "screen-coach-session" && currentSession) renderSession(currentSession);
  else if (activeScreen === "screen-settings") renderSettings();
  else if (activeScreen === "screen-mode") {
    document.getElementById("hdr-club").textContent = clubNom || "";
  }
}

// ── مؤشر الاتصال ──
function updateOnlinePill() {
  const el = document.getElementById("offline-pill");
  const on = navigator.onLine;
  el.textContent = on ? (lang === "ar" ? "متصل" : "en ligne") : (lang === "ar" ? "غير متصل" : "hors ligne");
  el.className = on ? "online" : "offline";
}
window.addEventListener("online", () => { updateOnlinePill(); flushOutbox(); fetchSnapshot(); });
window.addEventListener("offline", updateOnlinePill);

// ── الماسح المشترك (كاميرا واحدة تُستعمل من أي شاشة) ──
const Scanner = {
  stream: null,
  raf: null,
  active: false,
  async start(formats, onResult) {
    const overlay = document.getElementById("scanner-overlay");
    const video = document.getElementById("scanner-video");
    const msg = document.getElementById("scanner-msg");
    msg.textContent = "";
    if (!("BarcodeDetector" in window)) {
      msg.textContent = t("common.unsupported_camera");
      overlay.classList.add("active");
      return;
    }
    let detector;
    try { detector = new BarcodeDetector({ formats }); }
    catch (e) { msg.textContent = t("common.unsupported_camera"); overlay.classList.add("active"); return; }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    } catch (e) {
      msg.textContent = t("common.camera_error");
      overlay.classList.add("active");
      return;
    }
    video.srcObject = this.stream;
    await video.play();
    overlay.classList.add("active");
    this.active = true;

    const loop = async () => {
      if (!this.active) return;
      try {
        const codes = await detector.detect(video);
        if (codes && codes.length) {
          const value = codes[0].rawValue;
          this.stop();
          onResult(value);
          return;
        }
      } catch (e) { /* ignore single-frame errors */ }
      this.raf = requestAnimationFrame(loop);
    };
    loop();
  },
  stop() {
    this.active = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    if (this.stream) { this.stream.getTracks().forEach(tr => tr.stop()); this.stream = null; }
    document.getElementById("scanner-overlay").classList.remove("active");
  }
};
document.getElementById("btn-scanner-cancel").addEventListener("click", () => Scanner.stop());

// ── جَمالة ──
async function doPair(code) {
  const msg = document.getElementById("pairing-msg");
  code = (code || "").trim().toUpperCase();
  if (!code) { msg.textContent = t("pairing.need_code"); msg.className = "msg err"; return; }
  if (!navigator.onLine) { msg.textContent = t("pairing.offline"); msg.className = "msg err"; return; }
  msg.textContent = t("pairing.connecting"); msg.className = "msg";
  try {
    const r = await rpc("mobile_jumeler", { p_code: code });
    if (!r || r.status !== "OK") {
      msg.textContent = r && r.status === "NON_AUTORISE" ? t("pairing.not_allowed") : t("pairing.invalid");
      msg.className = "msg err";
      return;
    }
    deviceToken = r.device_token;
    clubNom = r.club_nom || "";
    Store.set("uc_device_token", deviceToken);
    Store.set("uc_club_nom", clubNom);
    msg.textContent = ""; msg.className = "msg";
    await fetchSnapshot();
    showScreen("screen-mode");
  } catch (e) {
    msg.textContent = t("pairing.invalid");
    msg.className = "msg err";
  }
}

document.getElementById("btn-start-scan").addEventListener("click", () => {
  Scanner.start(["qr_code"], value => doPair(value));
});
document.getElementById("btn-pair-manual").addEventListener("click", () => {
  doPair(document.getElementById("pairing-code").value);
});

// ── اختيار الوضع ──
document.getElementById("tile-reception").addEventListener("click", () => {
  document.getElementById("reception-result").innerHTML = "";
  document.getElementById("reception-manual").value = "";
  showScreen("screen-reception");
});
document.getElementById("tile-coach").addEventListener("click", () => showScreen("screen-coach-list"));
document.getElementById("btn-open-settings").addEventListener("click", () => showScreen("screen-settings"));
document.getElementById("back-from-reception").addEventListener("click", () => showScreen("screen-mode"));
document.getElementById("back-from-coachlist").addEventListener("click", () => showScreen("screen-mode"));
document.getElementById("back-from-session").addEventListener("click", () => showScreen("screen-coach-list"));
document.getElementById("back-from-settings").addEventListener("click", () => showScreen("screen-mode"));
document.getElementById("btn-lang").addEventListener("click", () => {
  lang = lang === "ar" ? "fr" : "ar";
  Store.set("uc_lang", lang);
  applyLang();
});

// ── البحث عن رياضي ببطاقته ──
function trouverMembre(numero) {
  numero = (numero || "").trim();
  if (!numero) return null;
  return snapshot.membres.find(m => String(m.numero_carte).trim() === numero) || null;
}

async function signalerCarteInconnue(numero) {
  const item = { numero_carte: numero, id: uid() };
  try {
    const ok = await rpc("mobile_signaler_carte_inconnue", { p_device_token: deviceToken, p_numero_carte: numero });
    if (!ok) throw new Error("fail");
  } catch (e) {
    outboxInconnues.push(item);
    Store.set("uc_outbox_inconnues", outboxInconnues);
  }
}

// ── وضع الاستقبال ──
document.getElementById("btn-reception-scan").addEventListener("click", () => {
  Scanner.start(["qr_code", "code_128"], value => handleReceptionScan(value));
});
document.getElementById("btn-reception-manual").addEventListener("click", () => {
  const el = document.getElementById("reception-manual");
  if (el.value.trim()) handleReceptionScan(el.value);
  el.value = "";
});

function handleReceptionScan(numero) {
  const box = document.getElementById("reception-result");
  const membre = trouverMembre(numero);
  if (!membre) {
    box.innerHTML = '<div class="result-box bad">' + t("reception.unknown_card") + "</div>";
    signalerCarteInconnue(numero);
    return;
  }
  const abos = membre.abonnements || [];
  if (abos.length <= 1) {
    finaliserEntree(membre, abos[0] || null, box);
  } else {
    let html = '<div class="card"><div class="name" style="font-weight:700;margin-bottom:8px">' + esc(membre.nom_complet) + "</div>";
    html += '<p class="hint">' + t("reception.choose_sport") + "</p>";
    abos.forEach((a, i) => {
      html += '<button class="btn btn-secondary choix-sport" data-i="' + i + '" style="margin-top:8px">'
        + esc(a.discipline_nom) + " " + statutBadge(a.statut) + "</button>";
    });
    html += "</div>";
    box.innerHTML = html;
    box.querySelectorAll(".choix-sport").forEach(btn => {
      btn.addEventListener("click", () => finaliserEntree(membre, abos[parseInt(btn.dataset.i, 10)], box));
    });
  }
}

function finaliserEntree(membre, abo, box) {
  const statut = abo ? abo.statut : null;
  pousserPointage({
    id_membre: membre.id_membre, type: "ENTREE", id_seance: null,
    id_discipline: abo ? abo.id_discipline : null, statut
  });
  const cls = statut === "OK" ? "ok" : statut === "EXPIRE" || !abo ? "bad" : "warn";
  box.innerHTML = '<div class="result-box ' + cls + '">'
    + '<div class="name">' + esc(membre.nom_complet) + "</div>"
    + '<div class="sub">' + (abo ? esc(abo.discipline_nom) + " — " : "") + statutBadge(statut) + "</div></div>";
}

// ── وضع المدرب : قائمة حصص اليوم ──
function jourAujourdhui() { return JOURS_FR[new Date().getDay()]; }
function dateAujourdhui() { return new Date().toISOString().substring(0, 10); }

function renderCoachList() {
  const today = jourAujourdhui();
  const list = document.getElementById("coach-sessions-list");
  const seances = (snapshot.seances || [])
    .filter(s => (s.jour || "").toUpperCase() === today.toUpperCase())
    .sort((a, b) => (a.heure_debut || "").localeCompare(b.heure_debut || ""));
  if (!seances.length) { list.innerHTML = '<div class="empty">' + t("coach.no_sessions") + "</div>"; return; }
  list.innerHTML = seances.map(s => (
    '<div class="list-item" data-id="' + s.id_seance + '">'
    + '<div><div class="t">' + esc(s.discipline_nom || "") + '</div>'
    + '<div class="s">' + esc(s.heure_debut || "") + "-" + esc(s.heure_fin || "") + " • " + esc(s.salle_nom || "") + (s.coach_nom ? " • " + esc(s.coach_nom) : "") + "</div></div>"
    + "</div>"
  )).join("");
  list.querySelectorAll(".list-item").forEach(el => {
    el.addEventListener("click", () => {
      const s = seances.find(x => String(x.id_seance) === el.dataset.id);
      currentSession = s;
      showScreen("screen-coach-session");
    });
  });
}

// ── وضع المدرب : حصة واحدة ──
function cleMarquage(idSeance) { return idSeance + "_" + dateAujourdhui(); }

function estMarque(idSeance, idMembre) {
  const arr = marquees[cleMarquage(idSeance)] || [];
  return arr.includes(idMembre);
}
function marquerLocal(idSeance, idMembre) {
  const cle = cleMarquage(idSeance);
  const arr = marquees[cle] || [];
  if (!arr.includes(idMembre)) arr.push(idMembre);
  marquees[cle] = arr;
  Store.set("uc_marquees", marquees);
}

function renderSession(s) {
  document.getElementById("session-title").textContent = (s.discipline_nom || "") + " — " + (s.jour || "");
  document.getElementById("session-sub").textContent = (s.heure_debut || "") + "-" + (s.heure_fin || "") + " • " + (s.salle_nom || "") + (s.coach_nom ? " • " + s.coach_nom : "");
  document.getElementById("session-result").innerHTML = "";
  renderAthletesList(s);
}

/** Ne touche qu'à la liste des inscrits, sans effacer le message de résultat au-dessus. */
function renderAthletesList(s) {
  const inscrits = (snapshot.inscriptions || []).filter(i => i.id_seance === s.id_seance).map(i => i.id_membre);
  const list = document.getElementById("session-athletes-list");
  if (!inscrits.length) { list.innerHTML = '<div class="empty">' + t("session.no_athletes") + "</div>"; return; }
  const membresMap = {};
  (snapshot.membres || []).forEach(m => { membresMap[m.id_membre] = m; });
  list.innerHTML = inscrits.map(idm => {
    const m = membresMap[idm];
    const nom = m ? m.nom_complet : "#" + idm;
    const marque = estMarque(s.id_seance, idm);
    return '<div class="list-item' + (marque ? " done" : "") + '" data-id="' + idm + '">'
      + '<div class="t">' + esc(nom) + "</div>"
      + (marque ? '<span class="badge ok">✔</span>' : "") + "</div>";
  }).join("");
  list.querySelectorAll(".list-item").forEach(el => {
    el.addEventListener("click", () => {
      const idm = parseInt(el.dataset.id, 10);
      const m = membresMap[idm];
      marquerPresenceSeance(m || { id_membre: idm, nom_complet: "#" + idm, abonnements: [] }, s, document.getElementById("session-result"));
      renderAthletesList(s);
    });
  });
}

document.getElementById("btn-session-scan").addEventListener("click", () => {
  Scanner.start(["qr_code", "code_128"], value => handleSessionScan(value));
});
document.getElementById("btn-session-manual").addEventListener("click", () => {
  const el = document.getElementById("session-manual");
  if (el.value.trim()) handleSessionScan(el.value);
  el.value = "";
});

function handleSessionScan(numero) {
  const box = document.getElementById("session-result");
  const membre = trouverMembre(numero);
  if (!membre) {
    box.innerHTML = '<div class="result-box bad">' + t("reception.unknown_card") + "</div>";
    signalerCarteInconnue(numero);
    return;
  }
  const inscrit = (snapshot.inscriptions || []).some(i => i.id_seance === currentSession.id_seance && i.id_membre === membre.id_membre);
  if (!inscrit) {
    box.innerHTML = '<div class="result-box warn"><div class="name">' + esc(membre.nom_complet) + '</div><div class="sub">' + t("session.not_enrolled") + "</div></div>";
    return;
  }
  marquerPresenceSeance(membre, currentSession, box);
  renderAthletesList(currentSession);
}

function marquerPresenceSeance(membre, s, box) {
  const abo = (membre.abonnements || []).find(a => a.id_discipline === s.id_discipline);
  const statut = abo ? abo.statut : null;
  pousserPointage({ id_membre: membre.id_membre, type: "SEANCE", id_seance: s.id_seance, id_discipline: s.id_discipline, statut });
  marquerLocal(s.id_seance, membre.id_membre);
  const cls = statut === "OK" ? "ok" : statut === "EXPIRE" || !abo ? "bad" : "warn";
  box.innerHTML = '<div class="result-box ' + cls + '"><div class="name">' + esc(membre.nom_complet) + '</div><div class="sub">' + t("session.marked") + " — " + statutBadge(statut) + "</div></div>";
}

// ── الصندوق الصادر (pointages بانتظار الإرسال) ──
function pousserPointage(item) {
  item.local_id = uid();
  outbox.push(item);
  Store.set("uc_outbox", outbox);
  flushOutbox();
}

async function flushOutbox() {
  if (!navigator.onLine || !deviceToken) return;
  const reste = [];
  for (const item of outbox) {
    try {
      const ok = await rpc("mobile_envoyer_pointage", {
        p_device_token: deviceToken, p_id_membre: item.id_membre, p_type: item.type,
        p_id_seance: item.id_seance, p_id_discipline: item.id_discipline, p_statut: item.statut
      });
      if (!ok) reste.push(item);
    } catch (e) { reste.push(item); }
  }
  outbox = reste;
  Store.set("uc_outbox", outbox);

  const resteInconnues = [];
  for (const item of outboxInconnues) {
    try {
      const ok = await rpc("mobile_signaler_carte_inconnue", { p_device_token: deviceToken, p_numero_carte: item.numero_carte });
      if (!ok) resteInconnues.push(item);
    } catch (e) { resteInconnues.push(item); }
  }
  outboxInconnues = resteInconnues;
  Store.set("uc_outbox_inconnues", outboxInconnues);

  if (activeScreen === "screen-settings") renderSettings();
}

async function fetchSnapshot() {
  if (!navigator.onLine || !deviceToken) return false;
  try {
    const r = await rpc("mobile_snapshot", { p_device_token: deviceToken });
    if (!r || r.status !== "OK") return false;
    snapshot = { membres: r.membres || [], seances: r.seances || [], inscriptions: r.inscriptions || [], fetched_at: Date.now() };
    Store.set("uc_snapshot", snapshot);
    return true;
  } catch (e) { return false; }
}

// ── الإعدادات ──
function renderSettings() {
  document.getElementById("set-club").textContent = clubNom || "—";
  document.getElementById("set-last-sync").textContent = snapshot.fetched_at
    ? new Date(snapshot.fetched_at).toLocaleString(lang === "ar" ? "ar" : "fr-FR")
    : t("settings.never");
  document.getElementById("set-queue").textContent = String(outbox.length + outboxInconnues.length);
}

document.getElementById("btn-sync-now").addEventListener("click", async () => {
  const btn = document.getElementById("btn-sync-now");
  const msg = document.getElementById("settings-msg");
  if (!navigator.onLine) { msg.textContent = t("settings.sync_offline"); msg.className = "msg err"; return; }
  btn.disabled = true;
  await flushOutbox();
  const ok = await fetchSnapshot();
  msg.textContent = ok ? t("settings.sync_ok") : t("settings.sync_offline");
  msg.className = ok ? "msg ok" : "msg err";
  btn.disabled = false;
  renderSettings();
});

document.getElementById("btn-unpair").addEventListener("click", () => {
  if (!confirm(t("settings.unpair_confirm"))) return;
  Store.del("uc_device_token"); Store.del("uc_club_nom"); Store.del("uc_snapshot");
  Store.del("uc_outbox"); Store.del("uc_outbox_inconnues"); Store.del("uc_marquees");
  deviceToken = null; clubNom = ""; snapshot = { membres: [], seances: [], inscriptions: [], fetched_at: null };
  outbox = []; outboxInconnues = []; marquees = {};
  showScreen("screen-pairing");
});

function esc(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ── تثبيت التطبيق على الشاشة الرئيسية (زر واحد بدل قائمة المتصفح) ──
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  document.getElementById("btn-install").style.display = "block";
  document.getElementById("btn-install-pairing").style.display = "block";
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  document.getElementById("btn-install").style.display = "none";
  document.getElementById("btn-install-pairing").style.display = "none";
});
async function lancerInstallation() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.getElementById("btn-install").style.display = "none";
  document.getElementById("btn-install-pairing").style.display = "none";
}
document.getElementById("btn-install").addEventListener("click", lancerInstallation);
document.getElementById("btn-install-pairing").addEventListener("click", lancerInstallation);

// ── تشغيل ──
function init() {
  applyTheme();
  applyLang();
  updateOnlinePill();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  // ?pair=CODE : جاء من مسح رمز QR الذي يفتح الصفحة مباشرة، نُعبّئ الرمز تلقائياً
  const parRobinet = new URLSearchParams(location.search).get("pair");

  if (deviceToken) {
    document.getElementById("hdr-club").textContent = clubNom || "";
    showScreen("screen-mode");
    fetchSnapshot().then(() => refreshActiveScreen());
  } else {
    showScreen("screen-pairing");
    if (parRobinet) {
      document.getElementById("pairing-code").value = parRobinet.toUpperCase();
      doPair(parRobinet);
    }
  }
  if (parRobinet) history.replaceState(null, "", location.pathname);
  setInterval(() => { if (navigator.onLine) { flushOutbox(); fetchSnapshot(); } }, 120000);
}

init();
})();
