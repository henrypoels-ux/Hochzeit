import { Store } from "./store.js?v=6";
import { seedItems, VENDOR_DEFAULTS } from "./seed.js?v=6";

/* ---------- Konstanten ---------- */
const CHAPTERS = {
  standesamt: { label: "Standesamt 2027", short: "Standesamt" },
  trauung: { label: "Freie Trauung 2028", short: "Freie Trauung", m: "Trauung" },
};
const VIEWS = [
  { id: "uebersicht", label: "Übersicht", ico: "◎" },
  { id: "locations", label: "Locations", ico: "⌂" },
  { id: "gaeste", label: "Gäste", ico: "☺" },
  { id: "dienstleister", label: "Dienstleister", ico: "✦" },
  { id: "kosten", label: "Kosten", ico: "€" },
  { id: "aufgaben", label: "Aufgaben", ico: "✓" },
  { id: "ideen", label: "Ideen", ico: "✎" },
  { id: "tischplan", label: "Tischplan", ico: "◫" },
];
const PEOPLE = ["Henry", "Paula"];
const LOC_STATUS = [
  ["idee", "Idee", "b-grey"], ["angefragt", "Angefragt", "b-blue"], ["termin", "Besichtigung geplant", "b-amber"],
  ["besichtigt", "Besichtigt", "b-gold"], ["angebot", "Angebot liegt vor", "b-gold"], ["favorit", "Favorit", "b-green"],
  ["gebucht", "Gebucht", "b-green"], ["abgesagt", "Raus", "b-red"],
];
const VEN_STATUS = [
  ["recherche", "Recherche", "b-grey"], ["angefragt", "Angefragt", "b-blue"], ["angebot", "Angebot liegt vor", "b-gold"],
  ["favorit", "Favorit", "b-green"], ["gebucht", "Gebucht", "b-green"], ["abgesagt", "Raus", "b-red"],
];
const G_STATUS = [["sicher", "Sicher"], ["fraglich", "Fraglich"], ["raus", "Nicht dabei"]];
const RSVP = [["offen", "Noch nicht eingeladen", "b-grey"], ["eingeladen", "Eingeladen", "b-blue"], ["zugesagt", "Zugesagt", "b-green"], ["abgesagt", "Abgesagt", "b-red"]];
const CRITERIA = [
  ["ambiente", "Ambiente & Bauchgefühl"], ["kapazitaet", "Kapazität & Platz"],
  ["essen", "Essen & Getränke"], ["lage", "Lage & Übernachtung"],
];
const COST_CATS = ["Location", "Essen & Getränke", "Dienstleister", "Deko & Blumen", "Papeterie", "Outfit & Styling",
  "Unterkunft & Reise", "Trauung & Formalitäten", "Sonstiges", "Puffer"];
const GUEST_GROUPS = ["Familie", "Freunde", "Kollegen", "Verein & Sport", "Nachbarn", "Sonstige"];
const LOC_ART = ["Komplett (Trauung + Feier)", "Trauung", "Feier", "Hotel & Dinner", "Empfang & Essen"];

const FIELDS = {
  locations: [
    { k: "name", l: "Name", t: "text", req: 1, full: 1 },
    { k: "status", l: "Status", t: "select", o: LOC_STATUS },
    { k: "art", l: "Art", t: "text", list: LOC_ART },
    { k: "ort", l: "Adresse / Ort", t: "text", full: 1 },
    { k: "url", l: "Website", t: "url" },
    { k: "kapazitaet", l: "Kapazität (Personen)", t: "number" },
    { k: "besichtigung", l: "Besichtigungstermin", t: "datetime-local" },
    { k: "kontakt", l: "Kontakt", t: "text" },
    { k: "angebot_summe", l: "Angebot gesamt (€)", t: "money" },
    { k: "angebot_gaeste", l: "Angebot gilt für … Gäste", t: "number" },
    { k: "angebot_details", l: "Angebot – was ist enthalten?", t: "textarea", full: 1 },
    { k: "preise_web", l: "Preise laut Website (Recherche)", t: "textarea", full: 1 },
    { k: "notizen", l: "Notizen", t: "textarea", full: 1 },
  ],
  gaeste: [
    { k: "name", l: "Name", t: "text", req: 1, full: 1 },
    { k: "status", l: "Dabei?", t: "select", o: G_STATUS },
    { k: "gehoert_zu", l: "Gehört zu", t: "select", o: [["Henry", "Henry"], ["Paula", "Paula"], ["Beide", "Beiden"]] },
    { k: "gruppe", l: "Gruppe", t: "text", list: GUEST_GROUPS },
    { k: "rsvp", l: "Zu-/Absage", t: "select", o: RSVP },
    { k: "kinder", l: "Anzahl Kinder", t: "number" },
    { k: "kinder_namen", l: "Namen / Alter der Kinder", t: "text" },
    { k: "essen", l: "Essenswünsche", t: "text", full: 1, ph: "z. B. vegetarisch, Laktose …" },
    { k: "notizen", l: "Notizen", t: "textarea", full: 1 },
  ],
  dienstleister: [
    { k: "kategorie", l: "Kategorie", t: "text", req: 1, listFn: "vendorCats" },
    { k: "name", l: "Anbieter", t: "text", req: 1 },
    { k: "status", l: "Status", t: "select", o: VEN_STATUS },
    { k: "url", l: "Website / Instagram", t: "url" },
    { k: "kontakt", l: "Kontakt", t: "text", full: 1 },
    { k: "angebot_summe", l: "Angebot (€)", t: "money" },
    { k: "termin", l: "Termin / Gespräch", t: "datetime-local" },
    { k: "angebot_details", l: "Angebot – Details", t: "textarea", full: 1 },
    { k: "notizen", l: "Notizen", t: "textarea", full: 1 },
  ],
  kosten: [
    { k: "bezeichnung", l: "Bezeichnung", t: "text", req: 1, full: 1 },
    { k: "kategorie", l: "Kategorie", t: "text", list: COST_CATS },
    { k: "faellig", l: "Fällig am", t: "date" },
    { k: "geplant", l: "Geplant (€)", t: "money" },
    { k: "angebot", l: "Laut Angebot (€)", t: "money" },
    { k: "bezahlt", l: "Schon bezahlt (€)", t: "money" },
    { k: "optional", l: "Optional", t: "check" },
    { k: "notizen", l: "Notizen", t: "textarea", full: 1 },
  ],
  aufgaben: [
    { k: "titel", l: "Aufgabe", t: "text", req: 1, full: 1 },
    { k: "faellig", l: "Fällig bis", t: "date" },
    { k: "zustaendig", l: "Wer?", t: "select", o: [["Beide", "Beide"], ["Henry", "Henry"], ["Paula", "Paula"]] },
    { k: "erledigt", l: "Erledigt", t: "check" },
    { k: "notizen", l: "Notizen", t: "textarea", full: 1 },
  ],
  ideen: [
    { k: "titel", l: "Titel", t: "text", req: 1, full: 1 },
    { k: "link", l: "Link (Pinterest, Instagram …)", t: "url", full: 1 },
    { k: "tags", l: "Stichworte", t: "text", full: 1, ph: "z. B. Deko, Blumen, Musik" },
    { k: "text", l: "Beschreibung", t: "textarea", full: 1 },
  ],
  tisch: [
    { k: "name", l: "Tischname", t: "text", req: 1 },
    { k: "plaetze", l: "Plätze", t: "number" },
  ],
  einzahlung: [
    { k: "datum", l: "Datum", t: "date", req: 1 },
    { k: "betrag", l: "Betrag (€)", t: "money", req: 1 },
    { k: "person", l: "Von", t: "select", o: [["Henry", "Henry"], ["Paula", "Paula"], ["Gemeinsam", "Gemeinsam"]] },
    { k: "notiz", l: "Notiz", t: "text", full: 1 },
  ],
  zuschuss: [
    { k: "von", l: "Von wem?", t: "text", req: 1, full: 1, ph: "z. B. Eltern Paula, Oma" },
    { k: "betrag", l: "Betrag (€)", t: "money", req: 1 },
    { k: "erhalten", l: "Schon erhalten", t: "check" },
    { k: "notiz", l: "Notiz", t: "text", full: 1 },
  ],
  kapitel: [
    { k: "titel", l: "Titel", t: "text", full: 1 },
    { k: "datum", l: "Datum", t: "date" },
    { k: "gaeste_plan", l: "Geplante Gästezahl", t: "number" },
    { k: "ort", l: "Ort", t: "text", full: 1 },
    { k: "notiz", l: "Notizen", t: "textarea", full: 1 },
  ],
  sparplan: [
    { k: "monatsrate", l: "Monatliche Sparrate (€)", t: "money" },
    { k: "sparstart", l: "Sparen seit", t: "date" },
    { k: "sparziel", l: "Sparziel (€) – leer = Gesamtkosten", t: "money", full: 1 },
  ],
  dl_kategorie: [{ k: "name", l: "Neue Kategorie", t: "text", req: 1, full: 1, ph: "z. B. Hochzeitsauto, Sängerin" }],
};
const KIND_LABEL = {
  locations: "Location", gaeste: "Gast", dienstleister: "Dienstleister", kosten: "Kostenposition", aufgaben: "Aufgabe",
  ideen: "Idee", tisch: "Tisch", einzahlung: "Einzahlung", zuschuss: "Zuschuss / Geldgeschenk", kapitel: "Eckdaten",
  sparplan: "Sparplan", dl_kategorie: "Kategorie",
};
const DEFAULTS = {
  locations: { status: "idee" }, gaeste: { status: "sicher", rsvp: "offen", begleitung: [] },
  dienstleister: { status: "recherche" }, aufgaben: { zustaendig: "Beide", erledigt: false },
  einzahlung: () => ({ datum: today(), person: Store.user?.name || "Gemeinsam" }), tisch: { plaetze: 8 },
};

/* ---------- Helfer ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = v => { const n = typeof v === "number" ? v : parseFloat(String(v ?? "").replace(/\./g, "").replace(",", ".")); return isFinite(n) ? n : 0; };
const hasNum = v => v !== "" && v != null && isFinite(typeof v === "number" ? v : parseFloat(String(v).replace(",", ".")));
const EUR = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const eur = v => EUR.format(num(v));
const sum = (arr, f) => arr.reduce((a, x) => a + num(f(x)), 0);
const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = d => d ? new Date(d.length <= 10 ? d + "T12:00" : d).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }) : "";
const fmtDT = d => d ? new Date(d).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";
const daysUntil = d => Math.ceil((new Date(d + "T12:00") - new Date()) / 86400000);
const monthsBetween = (a, b) => { a = new Date(a); b = new Date(b); return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + (b.getDate() - a.getDate()) / 30; };
const optLabel = (opts, v) => (opts.find(o => o[0] === v) || [, v || "–"])[1];
const optBadge = (opts, v) => { const o = opts.find(o => o[0] === v); return `<span class="badge ${o?.[2] || "b-grey"}">${esc(o?.[1] || v || "–")}</span>`; };
const initials = n => (n || "?").slice(0, 1).toUpperCase();
const avatar = n => `<span class="avatar ${String(n).toLowerCase()}" title="${esc(n)}">${n === "Beide" ? "H+P" : initials(n)}</span>`;
const personsOf = g => 1 + (g.data.begleitung || []).length + Math.max(0, Math.round(num(g.data.kinder)));
const costEff = c => hasNum(c.data.angebot) ? num(c.data.angebot) : num(c.data.geplant);
const metaLine = it => it?.created_at ? `Angelegt von <b>${esc(it.created_by || "?")}</b> am ${fmtDT(it.created_at)}${it.updated_by && it.updated_at !== it.created_at ? ` · zuletzt geändert von <b>${esc(it.updated_by)}</b> am ${fmtDT(it.updated_at)}` : ""}` : "";
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200); }
function stars(v, max = 5) { const r = Math.round(v); let s = ""; for (let i = 1; i <= max; i++) s += `<span class="${i <= r ? "on" : ""}">★</span>`; return `<span class="stars ro">${s}</span>`; }
const avg = arr => { const a = arr.filter(x => x > 0); return a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0; };

/* ---------- Zustand & Routing ---------- */
const state = { chapter: "trauung", view: "uebersicht", locMode: "karten", gFilter: { q: "", status: "alle", zu: "", gruppe: "", rsvp: "" }, sel: null, tFilter: "offen", modalOpen: false, pendingRender: false };

function parseHash() {
  const h = location.hash.replace(/^#\/?/, "").split("/");
  if (h[0] === "spartopf") { state.view = "spartopf"; return; }
  if (CHAPTERS[h[0]]) state.chapter = h[0];
  state.view = VIEWS.some(v => v.id === h[1]) ? h[1] : "uebersicht";
}
const go = (chapter, view) => { location.hash = view === "spartopf" ? "#/spartopf" : `#/${chapter}/${view}`; };
window.addEventListener("hashchange", () => { state.sel = null; parseHash(); render(); window.scrollTo(0, 0); });

/* ---------- Daten-Shortcuts ---------- */
const kapitel = ch => Store.list("kapitel", ch)[0];
const sparplan = () => Store.list("sparplan", "gemeinsam")[0];
function vendorCats(ch) {
  const set = [...VENDOR_DEFAULTS[ch]];
  Store.list("dl_kategorie", ch).forEach(k => { if (!set.includes(k.data.name)) set.push(k.data.name); });
  Store.list("dienstleister", ch).forEach(v => { if (v.data.kategorie && !set.includes(v.data.kategorie)) set.push(v.data.kategorie); });
  return set;
}
function locScore(l) {
  const r = l.data.ratings || {};
  const per = CRITERIA.map(([c]) => avg(PEOPLE.map(p => num(r[p]?.[c]))));
  return { per, total: avg(per) };
}

/* ---------- Grundgerüst ---------- */
function render() {
  if (state.modalOpen) { state.pendingRender = true; return; }
  const app = $("#app");
  const isGlobal = state.view === "spartopf";
  const ch = state.chapter;
  const navItems = VIEWS.map(v => `<a href="#/${ch}/${v.id}" class="${!isGlobal && state.view === v.id ? "active" : ""}"><span class="ico">${v.ico}</span>${v.label}</a>`).join("");
  let body = "";
  try { body = isGlobal ? viewSpartopf() : VIEW_FN[state.view](ch); }
  catch (e) { console.error(e); body = `<div class="empty">Fehler beim Anzeigen: ${esc(e.message)}</div>`; }
  app.innerHTML = `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">Henry &amp; Paula</div>
      <div class="brand-sub">Hochzeitsplaner</div>
      <div class="nav-group">${esc(CHAPTERS[ch].label)}</div>
      <nav class="nav">${navItems}</nav>
      <div class="nav-group">Gemeinsam</div>
      <nav class="nav"><a href="#/spartopf" class="${isGlobal ? "active" : ""}"><span class="ico">◍</span>Budget &amp; Spartopf</a></nav>
    </aside>
    <main class="main">
      <div class="topbar">
        <span class="brand-m show-m">H &amp; P</span>
        <div class="seg">${Object.entries(CHAPTERS).map(([k, c]) =>
          `<button data-act="chapter" data-ch="${k}" class="${!isGlobal && ch === k ? "on" : ""}"><span class="hide-m">${c.label}</span><span class="show-m">${c.m || c.short}</span></button>`).join("")}
          <button data-act="nav" data-view="spartopf" class="${isGlobal ? "on" : ""}">Spartopf</button></div>
        <span class="spacer"></span>
        <span class="userchip">${avatar(Store.user.name)}<span class="hide-m">${esc(Store.user.name)}</span>
          ${Store.mode === "supabase" ? `<button class="iconbtn" data-act="setpw" title="Passwort festlegen">🔑</button>` : ""}<button class="iconbtn" data-act="logout" title="Abmelden">⎋</button></span>
      </div>
      ${Store.mode === "demo" ? `<div class="demo-banner"><b>Demo-Modus:</b> Daten liegen nur in diesem Browser. Sobald Supabase verbunden ist, teilt ihr alles live zwischen Handy und Laptop.</div>` : ""}
      ${body}
    </main>
  </div>
  <nav class="mobile-nav">
    ${["uebersicht", "locations", "gaeste", "kosten"].map(id => { const v = VIEWS.find(x => x.id === id);
      return `<a href="#/${ch}/${id}" class="${!isGlobal && state.view === id ? "active" : ""}"><span class="ico">${v.ico}</span>${v.label}</a>`; }).join("")}
    <button data-act="more" class="${isGlobal || ["dienstleister", "aufgaben", "ideen", "tischplan"].includes(state.view) ? "active" : ""}"><span class="ico">☰</span>Mehr</button>
  </nav>`;
  hydrateImages(app);
}

async function hydrateImages(root) {
  for (const img of root.querySelectorAll("img[data-path]")) {
    try { img.src = await Store.fileUrl(img.dataset.path); } catch { }
  }
}

/* ---------- Übersicht ---------- */
function viewUebersicht(ch) {
  const k = kapitel(ch) || { data: {} };
  const d = k.data;
  const guests = Store.list("gaeste", ch);
  const sicher = guests.filter(g => g.data.status === "sicher"), fraglich = guests.filter(g => g.data.status === "fraglich");
  const locs = Store.list("locations", ch);
  const booked = locs.find(l => l.data.status === "gebucht");
  const costs = Store.list("kosten", ch);
  const tasks = Store.list("aufgaben", ch).filter(t => !t.data.erledigt);
  const overdue = tasks.filter(t => t.data.faellig && t.data.faellig < today());
  const next = [...tasks].sort((a, b) => (a.data.faellig || "9999").localeCompare(b.data.faellig || "9999")).slice(0, 6);
  const vendors = Store.list("dienstleister", ch);
  const cats = vendorCats(ch);
  const days = d.datum ? daysUntil(d.datum) : null;
  const locCounts = LOC_STATUS.map(([s, l, c]) => [l, c, locs.filter(x => x.data.status === s).length]).filter(x => x[2]);

  return `
  <div class="page-head"><div><h1>${esc(d.titel || CHAPTERS[ch].label)}</h1>
    <div class="muted">${d.datum ? fmtDate(d.datum) : `Datum offen${d.jahr ? " (" + esc(d.jahr) + ")" : ""}`}${d.ort ? " · " + esc(d.ort) : ""}</div></div>
    <span class="spacer"></span><button class="btn sm" data-act="open" data-kind="kapitel" data-id="${k.id || ""}" data-ch="${ch}">Eckdaten bearbeiten</button></div>
  <div class="grid g4">
    <div class="card stat"><div class="label">${days != null ? "Noch" : "Datum"}</div>
      <div class="value">${days != null ? (days >= 0 ? days + " Tage" : "vorbei") : "offen"}</div><div class="sub">${d.datum ? fmtDate(d.datum) : "noch festlegen"}</div></div>
    <div class="card stat clickable" data-act="nav" data-view="gaeste"><div class="label">Gäste</div>
      <div class="value">${sum(sicher, personsOf)}<span class="muted" style="font-size:18px"> + ${sum(fraglich, personsOf)}</span></div>
      <div class="sub">sicher + fraglich · Ziel ${esc(d.gaeste_plan || "–")}</div></div>
    <div class="card stat clickable" data-act="nav" data-view="kosten"><div class="label">Kosten erwartet</div>
      <div class="value">${eur(sum(costs, costEff))}</div><div class="sub">bezahlt ${eur(sum(costs, c => c.data.bezahlt))}</div></div>
    <div class="card stat clickable" data-act="nav" data-view="aufgaben"><div class="label">Offene Aufgaben</div>
      <div class="value">${tasks.length}</div><div class="sub ${overdue.length ? "overdue" : ""}">${overdue.length ? overdue.length + " überfällig" : "nichts überfällig"}</div></div>
  </div>
  <div class="grid g2 section">
    <div class="card"><div class="row"><h3>Nächste Aufgaben</h3><span class="spacer"></span><a href="#/${ch}/aufgaben" class="small">alle</a></div>
      <div style="margin:8px -16px -16px">${next.length ? next.map(taskRow).join("") : `<div class="empty" style="margin:16px">Alles erledigt 🎉</div>`}</div></div>
    <div class="stack">
      <div class="card clickable" data-act="nav" data-view="locations"><h3>Locations</h3>
        <div style="margin-top:8px">${booked ? `<span class="badge b-green">Gebucht</span> <b>${esc(booked.data.name)}</b>` :
          locCounts.length ? `<div class="chips">${locCounts.map(([l, c, n]) => `<span class="badge ${c}">${n} × ${l}</span>`).join("")}</div>` : `<span class="muted">Noch keine Locations</span>`}</div></div>
      <div class="card clickable" data-act="nav" data-view="dienstleister"><h3>Dienstleister</h3>
        <div class="chips" style="margin-top:8px">${cats.map(c => {
          const vs = vendors.filter(v => v.data.kategorie === c);
          const b = vs.find(v => v.data.status === "gebucht");
          return `<span class="badge ${b ? "b-green" : vs.length ? "b-gold" : "b-grey"}">${b ? "✓ " : ""}${esc(c)}${!b && vs.length ? " · " + vs.length : ""}</span>`;
        }).join("")}</div></div>
      ${d.notiz ? `<div class="card"><h3>Notizen</h3><p class="small" style="white-space:pre-wrap;margin:6px 0 0">${esc(d.notiz)}</p></div>` : ""}
    </div>
  </div>`;
}

/* ---------- Locations ---------- */
function viewLocations(ch) {
  const locs = Store.list("locations", ch).sort((a, b) => LOC_STATUS.findIndex(s => s[0] === a.data.status) - LOC_STATUS.findIndex(s => s[0] === b.data.status) || (a.data.name || "").localeCompare(b.data.name || ""));
  const plan = num(kapitel(ch)?.data.gaeste_plan);
  const head = `<div class="page-head"><h1>Locations</h1><span class="spacer"></span>
    <div class="seg"><button data-act="locmode" data-m="karten" class="${state.locMode === "karten" ? "on" : ""}">Karten</button>
    <button data-act="locmode" data-m="vergleich" class="${state.locMode === "vergleich" ? "on" : ""}">Vergleich</button></div>
    <button class="btn primary" data-act="new" data-kind="locations">+ Location</button></div>`;
  if (!locs.length) return head + `<div class="empty">Noch keine Locations. Legt die erste an.</div>`;
  if (state.locMode === "vergleich") {
    const act = locs.filter(l => l.data.status !== "abgesagt");
    const scores = act.map(locScore);
    const best = Math.max(...scores.map(s => s.total));
    const cell = (l, fn) => `<td>${fn(l)}</td>`;
    const rows = [
      ["Status", l => optBadge(LOC_STATUS, l.data.status)],
      ["Art", l => esc(l.data.art || "–")],
      ["Kapazität", l => l.data.kapazitaet ? esc(l.data.kapazitaet) + " Pers." : "–"],
      ["Besichtigung", l => l.data.besichtigung ? fmtDT(l.data.besichtigung) : "–"],
      ...CRITERIA.map(([c, lab], i) => [lab, l => {
        const r = l.data.ratings || {};
        return PEOPLE.map(p => num(r[p]?.[c]) ? `<div class="tiny">${p[0]}: ${stars(num(r[p][c]))}</div>` : "").join("") || `<span class="muted">–</span>`;
      }]),
      ["Gesamt Ø", (l, i) => { const s = locScore(l).total; return s ? `<b style="${s === best ? "color:var(--accent)" : ""}">${s.toFixed(1)} ★</b>${s === best && act.length > 1 ? " <span class='badge b-green'>vorne</span>" : ""}` : "–"; }],
      ["Angebot", l => l.data.angebot_summe ? `<b>${eur(l.data.angebot_summe)}</b>` : "–"],
      ["Pro Gast", l => { const g = num(l.data.angebot_gaeste) || plan; return l.data.angebot_summe && g ? eur(num(l.data.angebot_summe) / g) + `<div class="tiny muted">bei ${g} Gästen</div>` : "–"; }],
      ["Preise Website", l => l.data.preise_web ? `<div class="tiny" style="max-width:260px;white-space:pre-wrap;max-height:140px;overflow:auto">${esc(l.data.preise_web)}</div>` : "–"],
    ];
    const ranked = [...act].sort((a, b) => locScore(b).total - locScore(a).total);
    const mobile = `<div class="show-m stack">${ranked.map(l => { const sc = locScore(l); const d = l.data; const g = num(d.angebot_gaeste) || plan;
      return `<div class="card clickable" data-act="open" data-kind="locations" data-id="${l.id}">
        <div class="row"><h3 style="flex:1">${esc(d.name)}</h3>${sc.total ? `<b style="${sc.total === best ? "color:var(--accent)" : ""}">${sc.total.toFixed(1)} ★</b>` : ""}</div>
        <div class="row small" style="margin:4px 0 8px">${optBadge(LOC_STATUS, d.status)}${d.kapazitaet ? `<span class="muted">bis ${esc(d.kapazitaet)} Pers.</span>` : ""}</div>
        ${CRITERIA.map(([c, lab], i) => `<div class="row small" style="padding:3px 0"><span style="flex:1">${lab}</span>${sc.per[i] ? stars(sc.per[i]) : `<span class="muted">–</span>`}</div>`).join("")}
        <div class="divider" style="margin:8px 0"></div>
        <div class="row small"><span style="flex:1">Angebot</span><b>${d.angebot_summe ? eur(d.angebot_summe) : "–"}</b></div>
        ${d.angebot_summe && g ? `<div class="row small"><span style="flex:1">pro Gast (${g})</span><span>${eur(num(d.angebot_summe) / g)}</span></div>` : ""}
      </div>`; }).join("")}</div>`;
    return head + mobile + `<div class="table-wrap compare hide-m"><table><thead><tr><th></th>${act.map(l => `<th class="clickable" data-act="open" data-kind="locations" data-id="${l.id}" style="min-width:170px;color:var(--ink);font-family:var(--serif);font-size:17px;text-transform:none;letter-spacing:0">${esc(l.data.name)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([lab, fn]) => `<tr><td class="small muted"><b>${lab}</b></td>${act.map(l => cell(l, fn)).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="small muted hide-m">Bewertet wird in der Location selbst (antippen). Jeder vergibt eigene Sterne, der Durchschnitt zählt.</p>`;
  }
  return head + `<div class="cards">${locs.map(l => {
    const s = locScore(l); const d = l.data;
    const rated = PEOPLE.filter(p => Object.values(d.ratings?.[p] || {}).some(v => v > 0));
    return `<div class="card clickable" data-act="open" data-kind="locations" data-id="${l.id}" style="${d.status === "abgesagt" ? "opacity:.55" : ""}">
      <div class="row"><h3 style="flex:1">${esc(d.name)}</h3>${optBadge(LOC_STATUS, d.status)}</div>
      <div class="small muted" style="margin-top:2px">${esc([d.art, d.ort].filter(Boolean).join(" · "))}</div>
      <div class="row small" style="margin-top:10px">
        ${s.total ? `${stars(s.total)} <span class="muted">${s.total.toFixed(1)} · ${rated.join(" & ")}</span>` : `<span class="muted">noch nicht bewertet</span>`}
        <span class="spacer"></span>${d.angebot_summe ? `<b>${eur(d.angebot_summe)}</b>` : ""}</div>
      ${d.besichtigung ? `<div class="small" style="margin-top:6px">📅 Besichtigung ${fmtDT(d.besichtigung)}</div>` : ""}
      ${d.kapazitaet ? `<div class="small muted">bis ${esc(d.kapazitaet)} Personen</div>` : ""}
      ${(d.docs || []).length ? `<div class="small muted">📎 ${d.docs.length} Dokument(e)</div>` : ""}
      <div class="meta">eingetragen von ${esc(l.created_by || "?")}</div></div>`;
  }).join("")}</div>`;
}

/* ---------- Gäste ---------- */
function viewGaeste(ch) {
  const all = Store.list("gaeste", ch);
  const k = kapitel(ch); const plan = num(k?.data.gaeste_plan);
  const by = s => all.filter(g => g.data.status === s);
  const pS = sum(by("sicher"), personsOf), pF = sum(by("fraglich"), personsOf);
  const zus = sum(all.filter(g => g.data.rsvp === "zugesagt" && g.data.status !== "raus"), personsOf);
  const f = state.gFilter;
  let list = all.filter(g => {
    const d = g.data;
    if (f.status !== "alle" && d.status !== f.status) return false;
    if (f.zu && d.gehoert_zu !== f.zu) return false;
    if (f.gruppe && d.gruppe !== f.gruppe) return false;
    if (f.rsvp && (d.rsvp || "offen") !== f.rsvp) return false;
    if (f.q) { const q = f.q.toLowerCase(); const hay = [d.name, ...(d.begleitung || []).map(b => b.name), d.gruppe, d.notizen].join(" ").toLowerCase(); if (!hay.includes(q)) return false; }
    return true;
  }).sort((a, b) => (a.data.name || "").localeCompare(b.data.name || "", "de"));
  const groups = [...new Set([...GUEST_GROUPS, ...all.map(g => g.data.gruppe).filter(Boolean)])];
  const zuStats = ["Henry", "Paula", "Beide"].map(z => { const gs = all.filter(g => g.data.gehoert_zu === z && g.data.status !== "raus"); return [z, sum(gs.filter(g => g.data.status === "sicher"), personsOf), sum(gs.filter(g => g.data.status === "fraglich"), personsOf)]; });
  const max = Math.max(plan, pS + pF, 1);
  const sel = state.sel; if (sel) for (const id of [...sel]) if (!all.some(g => g.id === id)) sel.delete(id);
  const other = ch === "trauung" ? "standesamt" : "trauung";
  const importable = Store.list("gaeste", other).filter(g => g.data.status !== "raus" && !all.some(x => (x.data.name || "").trim().toLowerCase() === (g.data.name || "").trim().toLowerCase()));

  return `
  <div class="page-head"><h1>Gäste</h1><span class="spacer"></span>
    <button class="btn sm ${sel ? "on" : ""}" data-act="gsel-mode">${sel ? "✕ Auswahl beenden" : "☑ Mehrere markieren"}</button>
    ${importable.length ? `<button class="btn sm" data-act="import-guests" data-from="${other}">↻ ${importable.length} aus ${CHAPTERS[other].short} übernehmen</button>` : ""}
    <button class="btn primary" data-act="new" data-kind="gaeste">+ Gast</button></div>
  <div class="grid g4">
    <div class="card stat"><div class="label">Sicher</div><div class="value" style="color:var(--accent)">${pS}</div><div class="sub">Personen · ${by("sicher").length} Einträge</div></div>
    <div class="card stat"><div class="label">Fraglich</div><div class="value" style="color:var(--amber)">${pF}</div><div class="sub">Personen · ${by("fraglich").length} Einträge</div></div>
    <div class="card stat"><div class="label">Zusammen max.</div><div class="value">${pS + pF}</div><div class="sub">${plan ? `Ziel ${plan} · ${pS + pF > plan ? (pS + pF - plan) + " zu viel" : (plan - pS - pF) + " frei"}` : "Ziel in Eckdaten setzen"}</div></div>
    <div class="card stat"><div class="label">Zugesagt</div><div class="value">${zus}</div><div class="sub">Personen</div></div>
  </div>
  <div class="card section" style="margin-top:14px">
    <div class="bar stacked"><i style="width:${pS / max * 100}%"></i><i class="gold" style="width:${pF / max * 100}%;background:var(--amber)"></i></div>
    <div class="legend"><span><i style="background:var(--accent)"></i>sicher</span><span><i style="background:var(--amber)"></i>fraglich</span>${plan ? `<span>Balken = ${max} Plätze</span>` : ""}
      ${zuStats.map(([z, s, fq]) => `<span>${avatar(z)} ${z === "Beide" ? "gemeinsam" : z}: <b>${s}</b>${fq ? " + " + fq + " ?" : ""}</span>`).join("")}</div>
  </div>
  <div class="card section" style="padding:12px">
    <div class="row" style="gap:8px">
      <input type="text" id="qa-name" placeholder="Schnell hinzufügen: Name" style="flex:2;min-width:160px">
      <select id="qa-zu" style="flex:1;min-width:110px">${["Henry", "Paula", "Beide"].map(z => `<option value="${z}" ${z === Store.user.name ? "selected" : ""}>${z === "Beide" ? "Beide" : "zu " + z}</option>`).join("")}</select>
      <select id="qa-status" style="flex:1;min-width:100px"><option value="sicher">sicher</option><option value="fraglich">fraglich</option></select>
      <button class="btn primary" data-act="quick-guest">Hinzufügen</button>
    </div>
  </div>
  <div class="filters section">
    <input type="search" id="g-q" placeholder="Suchen …" value="${esc(f.q)}">
    <div class="chips">${[["alle", "Alle"], ...G_STATUS].map(([v, l]) => `<button class="chip ${f.status === v ? "on" : ""}" data-act="gf" data-k="status" data-v="${v}">${l}</button>`).join("")}</div>
    <select data-gf="zu"><option value="">Alle Seiten</option>${["Henry", "Paula", "Beide"].map(z => `<option ${f.zu === z ? "selected" : ""}>${z}</option>`).join("")}</select>
    <select data-gf="gruppe"><option value="">Alle Gruppen</option>${groups.map(z => `<option ${f.gruppe === z ? "selected" : ""}>${esc(z)}</option>`).join("")}</select>
    <select data-gf="rsvp"><option value="">Alle Zusagen</option>${RSVP.map(([v, l]) => `<option value="${v}" ${f.rsvp === v ? "selected" : ""}>${l}</option>`).join("")}</select>
  </div>
  ${sel ? `<div class="bulkbar card">
    <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center">
      <b>${sel.size} ausgewählt</b>
      <button class="btn sm" data-act="gsel-all" data-ids="${list.map(g => g.id).join(",")}">Alle ${list.length} sichtbaren</button>
      <button class="btn sm ghost" data-act="gsel-none">Keine</button>
    </div>
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">
      <select data-bulk="status"><option value="">Dabei? ändern …</option>${G_STATUS.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select>
      <select data-bulk="gehoert_zu"><option value="">Gehört zu ändern …</option>${[["Henry", "Henry"], ["Paula", "Paula"], ["Beide", "Beiden"]].map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select>
      <select data-bulk="gruppe"><option value="">Gruppe ändern …</option>${groups.map(z => `<option>${esc(z)}</option>`).join("")}</select>
      <select data-bulk="rsvp"><option value="">Zusage ändern …</option>${RSVP.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select>
      <button class="btn sm primary" data-act="gsel-copy" data-to="${other}" ${sel.size ? "" : "disabled"}>→ zu ${CHAPTERS[other].short} hinzufügen</button>
    </div></div>` : ""}
  <div class="card" style="padding:0">${list.length ? list.map(g => {
    const d = g.data; const p = personsOf(g);
    const extra = [(d.begleitung || []).length ? "mit " + d.begleitung.map(b => b.name || "Begleitung").join(", ") : "", num(d.kinder) ? `${num(d.kinder)} Kind${num(d.kinder) > 1 ? "er" : ""}` : ""].filter(Boolean).join(" · ");
    return `<div class="guest-row ${sel && sel.has(g.id) ? "selected" : ""}" ${sel ? `data-act="gsel" data-id="${g.id}"` : `data-act="open" data-kind="gaeste" data-id="${g.id}"`}>
      ${sel ? `<span class="selbox">${sel.has(g.id) ? "✓" : ""}</span>` : ""}${avatar(d.gehoert_zu || "Beide")}
      <div class="grow"><div class="name">${esc(d.name)}${p > 1 ? ` <span class="muted small">(${p} P.)</span>` : ""}</div>
        <div class="sub">${esc([extra, d.gruppe].filter(Boolean).join(" · "))}${d.rsvp && d.rsvp !== "offen" ? " · " + optLabel(RSVP, d.rsvp) : ""} · ${d.gehoert_zu === "Beide" || !d.gehoert_zu ? "gehört zu Beiden" : "gehört zu " + esc(d.gehoert_zu)}</div></div>
      ${sel ? `<span class="badge-st ${d.status}">${optLabel(G_STATUS, d.status)}</span>` : `<div class="status-toggle" data-stop="1">${G_STATUS.map(([v, l]) => `<button class="${v} ${d.status === v ? "on" : ""}" data-act="gstatus" data-id="${g.id}" data-v="${v}" title="${l}">${v === "sicher" ? "✓" : v === "fraglich" ? "?" : "✕"}</button>`).join("")}</div>`}
    </div>`;
  }).join("") : `<div class="empty" style="margin:14px">${all.length ? "Keine Treffer für diesen Filter." : "Noch keine Gäste eingetragen."}</div>`}</div>`;
}

/* ---------- Dienstleister ---------- */
function viewDienstleister(ch) {
  const vs = Store.list("dienstleister", ch);
  return `<div class="page-head"><h1>Dienstleister</h1><span class="spacer"></span>
    <button class="btn sm" data-act="new" data-kind="dl_kategorie">+ Kategorie</button>
    <button class="btn primary" data-act="new" data-kind="dienstleister">+ Anbieter</button></div>
  <div class="cards">${vendorCats(ch).map(c => {
    const list = vs.filter(v => v.data.kategorie === c).sort((a, b) => VEN_STATUS.findIndex(s => s[0] === a.data.status) - VEN_STATUS.findIndex(s => s[0] === b.data.status));
    const b = list.find(v => v.data.status === "gebucht");
    const katItem = Store.list("dl_kategorie", ch).find(k => k.data.name === c);
    return `<div class="card"><div class="row"><h3 style="flex:1">${esc(c)}</h3>
        ${b ? `<span class="badge b-green">✓ gebucht</span>` : list.length ? `<span class="badge b-gold">${list.length} Option${list.length > 1 ? "en" : ""}</span>` : `<span class="badge b-grey">offen</span>`}
        ${katItem && !list.length ? `<button class="iconbtn" data-act="del" data-id="${katItem.id}" title="Kategorie entfernen">✕</button>` : ""}</div>
      <div style="margin:8px 0">${list.map(v => `<div class="row clickable" data-act="open" data-kind="dienstleister" data-id="${v.id}" style="padding:7px 0;border-bottom:1px dashed var(--line)">
          <div style="flex:1;min-width:0"><b>${esc(v.data.name)}</b>${v.data.bewertung ? " " + stars(v.data.bewertung) : ""}<div class="tiny muted">von ${esc(v.created_by || "?")}${(v.data.docs || []).length ? " · 📎 " + v.data.docs.length : ""}</div></div>
          ${v.data.angebot_summe ? `<span class="small nowrap">${eur(v.data.angebot_summe)}</span>` : ""}${optBadge(VEN_STATUS, v.data.status)}</div>`).join("") || `<div class="small muted">Noch kein Anbieter</div>`}</div>
      <button class="btn sm ghost" data-act="new" data-kind="dienstleister" data-preset='${esc(JSON.stringify({ kategorie: c }))}'>+ Anbieter</button></div>`;
  }).join("")}</div>`;
}

/* ---------- Kosten ---------- */
function viewKosten(ch) {
  const costs = Store.list("kosten", ch);
  const tot = { g: sum(costs, c => c.data.geplant), e: sum(costs, costEff), b: sum(costs, c => c.data.bezahlt) };
  const cats = [...new Set([...COST_CATS, ...costs.map(c => c.data.kategorie || "Sonstiges")])].filter(cat => costs.some(c => (c.data.kategorie || "Sonstiges") === cat));
  const sources = [...Store.list("locations", ch), ...Store.list("dienstleister", ch)]
    .filter(x => ["gebucht", "favorit", "angebot"].includes(x.data.status) && num(x.data.angebot_summe))
    .filter(x => !x.data.kosten_id || !Store.get(x.data.kosten_id));
  return `<div class="page-head"><h1>Kosten</h1><span class="spacer"></span>
    <a class="btn sm" href="#/spartopf">Spartopf ansehen</a><button class="btn primary" data-act="new" data-kind="kosten">+ Position</button></div>
  <div class="grid g4">
    <div class="card stat"><div class="label">Geplant</div><div class="value">${eur(tot.g)}</div><div class="sub">Summe der Planwerte</div></div>
    <div class="card stat"><div class="label">Erwartet</div><div class="value">${eur(tot.e)}</div><div class="sub">Angebot, sonst Planwert</div></div>
    <div class="card stat"><div class="label">Bezahlt</div><div class="value" style="color:var(--accent)">${eur(tot.b)}</div><div class="sub">${tot.e ? Math.round(tot.b / tot.e * 100) : 0} % von erwartet</div></div>
    <div class="card stat"><div class="label">Noch offen</div><div class="value">${eur(tot.e - tot.b)}</div><div class="sub">zu zahlen</div></div>
  </div>
  ${sources.length ? `<div class="card section" style="background:var(--gold-soft);border-color:#ecd9bf"><b>Angebote noch nicht in den Kosten:</b>
    ${sources.map(s => `<div class="row small" style="margin-top:6px"><span style="flex:1">${esc(s.data.name)} ${optBadge(s.kind === "locations" ? LOC_STATUS : VEN_STATUS, s.data.status)}</span><b>${eur(s.data.angebot_summe)}</b>
      <button class="btn sm" data-act="to-cost" data-id="${s.id}">In Kosten übernehmen</button></div>`).join("")}</div>` : ""}
  <p class="small muted section" style="margin-bottom:8px">Positionen mit <span class="badge b-amber">Richtwert</span> sind Schätzungen als Platzhalter – einfach antippen und anpassen.</p>
  <div class="table-wrap mcards"><table><thead><tr><th>Position</th><th class="num">Geplant</th><th class="num">Angebot</th><th class="num">Bezahlt</th><th class="hide-m">Fällig</th></tr></thead>
  <tbody>${cats.map(cat => {
    const items = costs.filter(c => (c.data.kategorie || "Sonstiges") === cat);
    return `<tr class="cat-row"><td>${esc(cat)}</td><td class="num">${eur(sum(items, c => c.data.geplant))}</td><td class="num">${eur(sum(items, costEff))}</td><td class="num">${eur(sum(items, c => c.data.bezahlt))}</td><td class="hide-m"></td></tr>` +
      items.map(c => { const d = c.data; return `<tr class="clickrow" data-act="open" data-kind="kosten" data-id="${c.id}">
        <td>${esc(d.bezeichnung)} ${d.richtwert ? `<span class="badge b-amber">Richtwert</span>` : ""} ${d.optional ? `<span class="badge b-grey">optional</span>` : ""}${(d.docs || []).length ? " 📎" : ""}</td>
        <td class="num" data-l="Geplant">${hasNum(d.geplant) ? eur(d.geplant) : "–"}</td><td class="num" data-l="Angebot">${hasNum(d.angebot) ? eur(d.angebot) : "–"}</td>
        <td class="num" data-l="Bezahlt">${num(d.bezahlt) ? eur(d.bezahlt) : "–"}</td><td class="hide-m small">${fmtDate(d.faellig)}</td></tr>`; }).join("");
  }).join("")}</tbody>
  <tfoot><tr><td>Summe</td><td class="num" data-l="Geplant">${eur(tot.g)}</td><td class="num" data-l="Erwartet">${eur(tot.e)}</td><td class="num" data-l="Bezahlt">${eur(tot.b)}</td><td class="hide-m"></td></tr></tfoot></table></div>`;
}

/* ---------- Aufgaben ---------- */
function taskRow(t) {
  const d = t.data; const od = !d.erledigt && d.faellig && d.faellig < today();
  return `<div class="task ${d.erledigt ? "done" : ""}"><input type="checkbox" ${d.erledigt ? "checked" : ""} data-act="task-toggle" data-id="${t.id}">
    <div class="grow" data-act="open" data-kind="aufgaben" data-id="${t.id}"><div class="title">${esc(d.titel)}</div>
    <div class="tiny muted"><span class="${od ? "overdue" : ""}">${d.faellig ? "bis " + fmtDate(d.faellig) : "ohne Frist"}</span> · ${esc(d.zustaendig || "Beide")}${d.erledigt && t.updated_by ? " · erledigt von " + esc(t.updated_by) : ""}</div></div></div>`;
}
function viewAufgaben(ch) {
  let ts = Store.list("aufgaben", ch);
  if (state.tFilter === "offen") ts = ts.filter(t => !t.data.erledigt);
  else if (state.tFilter === "erledigt") ts = ts.filter(t => t.data.erledigt);
  else if (PEOPLE.includes(state.tFilter)) ts = ts.filter(t => !t.data.erledigt && [state.tFilter, "Beide"].includes(t.data.zustaendig));
  ts.sort((a, b) => (a.data.faellig || "9999").localeCompare(b.data.faellig || "9999"));
  const all = Store.list("aufgaben", ch); const done = all.filter(t => t.data.erledigt).length;
  return `<div class="page-head"><div><h1>Aufgaben</h1><div class="muted small">${done} von ${all.length} erledigt</div></div><span class="spacer"></span>
    <button class="btn primary" data-act="new" data-kind="aufgaben">+ Aufgabe</button></div>
  <div class="bar" style="margin-bottom:14px"><i style="width:${all.length ? done / all.length * 100 : 0}%"></i></div>
  <div class="filters"><div class="chips">${[["offen", "Offen"], ["Henry", "Henry"], ["Paula", "Paula"], ["erledigt", "Erledigt"], ["alle", "Alle"]].map(([v, l]) => `<button class="chip ${state.tFilter === v ? "on" : ""}" data-act="tf" data-v="${v}">${l}</button>`).join("")}</div></div>
  <div class="card" style="padding:0">${ts.length ? ts.map(taskRow).join("") : `<div class="empty" style="margin:14px">Keine Aufgaben in dieser Ansicht.</div>`}</div>`;
}

/* ---------- Ideen ---------- */
function viewIdeen(ch) {
  const ideas = Store.list("ideen", ch).sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
  return `<div class="page-head"><h1>Ideen &amp; Inspiration</h1><span class="spacer"></span><button class="btn primary" data-act="new" data-kind="ideen">+ Idee</button></div>
  ${ideas.length ? `<div class="cards">${ideas.map(i => { const d = i.data; return `<div class="card idea-card clickable" data-act="open" data-kind="ideen" data-id="${i.id}">
    ${d.bild ? `<img data-path="${esc(d.bild.path)}" alt="">` : ""}
    <h3>${esc(d.titel)}</h3>${d.tags ? `<div class="chips" style="margin-top:4px">${d.tags.split(",").map(t => t.trim()).filter(Boolean).map(t => `<span class="badge b-gold">${esc(t)}</span>`).join("")}</div>` : ""}
    ${d.text ? `<p class="small">${esc(d.text)}</p>` : ""}${d.link ? `<div class="small" style="margin-top:6px"><a href="${esc(d.link)}" target="_blank" rel="noopener" data-stop="1">Link öffnen ↗</a></div>` : ""}
    <div class="meta">von ${esc(i.created_by || "?")} · ${fmtDate((i.created_at || "").slice(0, 10))}</div></div>`; }).join("")}</div>`
    : `<div class="empty">Sammelt hier Ideen: Fotos, Links, Gedanken zu Deko, Musik, Ablauf …</div>`}`;
}

/* ---------- Tischplan ---------- */
function viewTischplan(ch) {
  const tables = Store.list("tisch", ch).sort((a, b) => (a.data.name || "").localeCompare(b.data.name || "", "de", { numeric: true }));
  const guests = Store.list("gaeste", ch).filter(g => g.data.status === "sicher" && g.data.rsvp !== "abgesagt");
  const placed = guests.filter(g => tables.some(t => t.id === g.data.tisch));
  const unplaced = guests.filter(g => !placed.includes(g)).sort((a, b) => (a.data.name || "").localeCompare(b.data.name || "", "de"));
  const tableOpts = sel => `<option value="">Tisch wählen …</option>${tables.map(t => `<option value="${t.id}" ${sel === t.id ? "selected" : ""}>${esc(t.data.name)}</option>`).join("")}`;
  return `<div class="page-head"><div><h1>Tischplan</h1><div class="small muted">${sum(placed, personsOf)} von ${sum(guests, personsOf)} Personen platziert · nur sichere Gäste</div></div>
    <span class="spacer"></span><button class="btn primary" data-act="new" data-kind="tisch">+ Tisch</button></div>
  ${unplaced.length ? `<div class="card"><h3>Noch ohne Platz (${sum(unplaced, personsOf)} Pers.)</h3>
    <div style="margin-top:8px">${unplaced.map(g => `<div class="row" style="padding:5px 0;border-bottom:1px dashed var(--line)">${avatar(g.data.gehoert_zu || "Beide")}
      <span style="flex:1">${esc(g.data.name)} ${personsOf(g) > 1 ? `<span class="muted small">(${personsOf(g)} P.)</span>` : ""}</span>
      ${tables.length ? `<select data-act="seat" data-id="${g.id}" style="width:auto;max-width:160px">${tableOpts("")}</select>` : ""}</div>`).join("")}</div>
      ${!tables.length ? `<p class="small muted">Legt zuerst Tische an.</p>` : ""}</div>` : ""}
  <div class="cards section">${tables.map(t => {
    const gs = guests.filter(g => g.data.tisch === t.id); const used = sum(gs, personsOf); const cap = num(t.data.plaetze);
    return `<div class="card seat-table"><div class="row"><h3 style="flex:1" class="clickable" data-act="open" data-kind="tisch" data-id="${t.id}">${esc(t.data.name)} ✎</h3>
      <span class="badge ${cap && used > cap ? "b-red" : used === cap ? "b-green" : "b-grey"}">${used} / ${cap || "?"}</span></div>
      <div style="margin-top:8px">${gs.map(g => `<div class="guest"><span>${esc(g.data.name)}${(g.data.begleitung || []).length ? ` <span class="muted">+ ${g.data.begleitung.map(b => esc(b.name || "Begl.")).join(", ")}</span>` : ""}${num(g.data.kinder) ? ` <span class="muted">+ ${num(g.data.kinder)} Ki.</span>` : ""}</span>
        <button class="iconbtn" data-act="unseat" data-id="${g.id}" title="entfernen">✕</button></div>`).join("") || `<div class="small muted">leer</div>`}</div></div>`;
  }).join("")}</div>`;
}

/* ---------- Spartopf ---------- */
function viewSpartopf() {
  const sp = sparplan() || { data: {} }; const d = sp.data;
  const costS = sum(Store.list("kosten", "standesamt"), costEff), costT = sum(Store.list("kosten", "trauung"), costEff);
  const paid = sum(Store.list("kosten"), c => c.data.bezahlt);
  const deps = Store.list("einzahlung", "gemeinsam").sort((a, b) => (b.data.datum || "").localeCompare(a.data.datum || ""));
  const gifts = Store.list("zuschuss", "gemeinsam");
  const saved = sum(deps, x => x.data.betrag);
  const giftsIn = sum(gifts.filter(g => g.data.erhalten), g => g.data.betrag), giftsExp = sum(gifts.filter(g => !g.data.erhalten), g => g.data.betrag);
  const avail = saved + giftsIn;
  const total = costS + costT;
  const ziel = hasNum(d.sparziel) && num(d.sparziel) > 0 ? num(d.sparziel) : total;
  const offen = Math.max(0, ziel - avail - giftsExp);
  const rate = num(d.monatsrate);
  const kS = kapitel("standesamt")?.data, kT = kapitel("trauung")?.data;
  const dateS = kS?.datum || "2027-11-27";
  const dateT = kT?.datum || "2028-07-01";
  const tAssumed = !kT?.datum;
  const mT = Math.max(0.5, monthsBetween(today(), dateT));
  const mS = Math.max(0, monthsBetween(today(), dateS));
  const needRate = offen / mT;
  const projS = avail + rate * mS;
  const start = d.sparstart || today();
  const sollIst = rate ? rate * Math.max(0, Math.floor(monthsBetween(start, today())) + 1) : 0;
  const savedSinceStart = sum(deps.filter(x => (x.data.datum || "") >= start), x => x.data.betrag);
  const perPerson = ["Henry", "Paula", "Gemeinsam"].map(p => [p, sum(deps.filter(x => x.data.person === p), x => x.data.betrag)]);
  const pct = v => Math.min(100, ziel ? v / ziel * 100 : 0);

  return `<div class="page-head"><div><h1>Budget &amp; Spartopf</h1><div class="muted small">Ein Spartopf für beide Feiern</div></div><span class="spacer"></span>
    <button class="btn sm" data-act="open" data-kind="sparplan" data-id="${sp.id || ""}" data-ch="gemeinsam">Sparplan einstellen</button>
    <button class="btn primary" data-act="new" data-kind="einzahlung" data-ch="gemeinsam">+ Einzahlung</button></div>
  <div class="grid g4">
    <div class="card stat"><div class="label">Im Spartopf</div><div class="value" style="color:var(--accent)">${eur(avail)}</div><div class="sub">Einzahlungen ${eur(saved)}${giftsIn ? " + Zuschüsse " + eur(giftsIn) : ""}</div></div>
    <div class="card stat"><div class="label">Sparziel</div><div class="value">${eur(ziel)}</div><div class="sub">${hasNum(d.sparziel) && num(d.sparziel) ? "eigenes Ziel" : "= erwartete Gesamtkosten"}</div></div>
    <div class="card stat"><div class="label">Erwartete Zuschüsse</div><div class="value" style="color:var(--gold)">${eur(giftsExp)}</div><div class="sub">noch nicht erhalten</div></div>
    <div class="card stat"><div class="label">Noch zu sparen</div><div class="value">${eur(offen)}</div><div class="sub">${eur(needRate)} / Monat bis ${fmtDate(dateT)}${tAssumed ? "*" : ""}</div></div>
  </div>
  <div class="card section" style="margin-top:14px">
    <div class="row"><b>Fortschritt</b><span class="spacer"></span><span class="small muted">${Math.round(pct(avail))} % gespart${giftsExp ? ` · mit Zuschüssen ${Math.round(pct(avail + giftsExp))} %` : ""}</span></div>
    <div class="bar stacked" style="height:14px;margin-top:8px"><i style="width:${pct(avail)}%"></i><i class="gold" style="width:${Math.max(0, pct(avail + giftsExp) - pct(avail))}%"></i></div>
    <div class="legend"><span><i style="background:var(--accent)"></i>im Topf</span><span><i style="background:var(--gold)"></i>erwartete Zuschüsse</span><span><i style="background:#ece5dc"></i>noch offen</span></div>
  </div>
  <div class="grid g2 section">
    <div class="card"><h3>Plan-Check</h3>
      <table style="margin-top:6px"><tbody>
        <tr><td>Eure Sparrate</td><td class="num"><b>${rate ? eur(rate) + " / Monat" : "<span class='muted'>nicht gesetzt</span>"}</b></td></tr>
        <tr><td>Nötige Rate für das Ziel</td><td class="num"><b class="${rate && rate < needRate ? "overdue" : ""}">${eur(needRate)} / Monat</b></td></tr>
        ${rate ? `<tr><td>Soll seit ${fmtDate(start)}</td><td class="num">${eur(sollIst)}</td></tr>
        <tr><td>Ist seit ${fmtDate(start)}</td><td class="num">${eur(savedSinceStart)} ${savedSinceStart >= sollIst ? `<span class="badge b-green">im Plan</span>` : `<span class="badge b-red">${eur(sollIst - savedSinceStart)} hinter Plan</span>`}</td></tr>` : ""}
        <tr><td>Standesamt (${fmtDate(dateS)}) kostet</td><td class="num">${eur(costS)}</td></tr>
        <tr><td>Bis dahin voraussichtlich im Topf</td><td class="num">${eur(projS)} ${projS >= costS ? `<span class="badge b-green">reicht</span>` : `<span class="badge b-amber">fehlen ${eur(costS - projS)}</span>`}</td></tr>
      </tbody></table>
      ${tAssumed ? `<p class="tiny muted">* Datum der freien Trauung noch offen – gerechnet mit ${fmtDate(dateT)}. In den Eckdaten der freien Trauung eintragen.</p>` : ""}
    </div>
    <div class="card"><h3>Wofür das Geld ist</h3>
      <table style="margin-top:6px"><tbody>
        <tr class="clickrow" data-act="go" data-href="#/standesamt/kosten"><td>Standesamt 2027</td><td class="num">${eur(costS)}</td></tr>
        <tr class="clickrow" data-act="go" data-href="#/trauung/kosten"><td>Freie Trauung 2028</td><td class="num">${eur(costT)}</td></tr>
        <tr><td><b>Gesamt erwartet</b></td><td class="num"><b>${eur(total)}</b></td></tr>
        <tr><td>Davon schon bezahlt</td><td class="num">${eur(paid)}</td></tr>
      </tbody></table>
      <div class="bar stacked" style="margin-top:10px"><i style="width:${total ? costS / total * 100 : 0}%;background:var(--gold)"></i><i style="width:${total ? costT / total * 100 : 0}%"></i></div>
      <div class="legend"><span><i style="background:var(--gold)"></i>Standesamt</span><span><i style="background:var(--accent)"></i>Freie Trauung</span></div>
    </div>
  </div>
  ${savingsChart(deps, start, dateT, rate, ziel)}
  <div class="grid g2 section">
    <div><div class="row"><h3>Einzahlungen</h3><span class="spacer"></span><span class="small muted">${perPerson.filter(p => p[1]).map(([p, v]) => `${p}: ${eur(v)}`).join(" · ")}</span></div>
      <div class="table-wrap" style="margin-top:8px"><table><thead><tr><th>Datum</th><th>Von</th><th class="num">Betrag</th></tr></thead><tbody>
      ${deps.length ? deps.map(x => `<tr class="clickrow" data-act="open" data-kind="einzahlung" data-id="${x.id}"><td>${fmtDate(x.data.datum)}<div class="tiny muted">${esc(x.data.notiz || "")}</div></td><td>${esc(x.data.person || "")}<div class="tiny muted">eingetragen von ${esc(x.created_by || "?")}</div></td><td class="num">${eur(x.data.betrag)}</td></tr>`).join("")
        : `<tr><td colspan="3" class="muted">Noch keine Einzahlungen</td></tr>`}</tbody></table></div></div>
    <div><div class="row"><h3>Zuschüsse &amp; Geldgeschenke</h3><span class="spacer"></span><button class="btn sm" data-act="new" data-kind="zuschuss" data-ch="gemeinsam">+ Eintrag</button></div>
      <div class="table-wrap" style="margin-top:8px"><table><thead><tr><th>Von</th><th>Status</th><th class="num">Betrag</th></tr></thead><tbody>
      ${gifts.length ? gifts.map(x => `<tr class="clickrow" data-act="open" data-kind="zuschuss" data-id="${x.id}"><td>${esc(x.data.von)}<div class="tiny muted">${esc(x.data.notiz || "")}</div></td><td>${x.data.erhalten ? `<span class="badge b-green">erhalten</span>` : `<span class="badge b-gold">erwartet</span>`}</td><td class="num">${eur(x.data.betrag)}</td></tr>`).join("")
        : `<tr><td colspan="3" class="muted">Noch keine Einträge</td></tr>`}</tbody></table></div></div>
  </div>`;
}

function savingsChart(deps, start, end, rate, ziel) {
  if (!deps.length && !rate) return "";
  const s = new Date(start), e = new Date(end);
  const first = deps.length ? new Date(deps.map(x => x.data.datum).sort()[0]) : s;
  const x0 = Math.min(s, first), x1 = Math.max(+e, Date.now() + 86400000);
  const W = 700, H = 220, P = { l: 56, r: 12, t: 12, b: 26 };
  const sorted = [...deps].sort((a, b) => (a.data.datum || "").localeCompare(b.data.datum || ""));
  let acc = 0; const pts = [[x0, 0]];
  sorted.forEach(x => { acc += num(x.data.betrag); pts.push([+new Date(x.data.datum), acc]); });
  pts.push([Math.min(Date.now(), x1), acc]);
  const planEnd = rate ? rate * monthsBetween(start, end) : 0;
  const yMax = Math.max(ziel, acc, planEnd, 1) * 1.08;
  const X = t => P.l + (t - x0) / (x1 - x0) * (W - P.l - P.r);
  const Y = v => H - P.b - v / yMax * (H - P.t - P.b);
  const path = pts.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join("");
  const ticks = [0, .25, .5, .75, 1].map(f => yMax / 1.08 * f);
  const years = []; for (let y = new Date(x0).getFullYear() + 1; y <= new Date(x1).getFullYear(); y++) years.push(+new Date(y, 0, 1));
  return `<div class="card section chart"><div class="row"><h3>Sparverlauf</h3><span class="spacer"></span>
    <span class="legend" style="margin:0"><span><i style="background:var(--accent)"></i>eingezahlt</span>${rate ? `<span><i style="background:var(--gold)"></i>Plan (${eur(rate)}/Monat)</span>` : ""}<span><i style="background:#c9bfb2"></i>Ziel</span></span></div>
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sparverlauf">
    ${ticks.map(v => `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#eee6dc"/><text x="${P.l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="#7a746c">${Math.round(v / 1000)}k</text>`).join("")}
    ${years.map(t => `<line x1="${X(t)}" x2="${X(t)}" y1="${P.t}" y2="${H - P.b}" stroke="#eee6dc"/><text x="${X(t)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#7a746c">${new Date(t).getFullYear()}</text>`).join("")}
    <line x1="${P.l}" x2="${W - P.r}" y1="${Y(ziel)}" y2="${Y(ziel)}" stroke="#c9bfb2" stroke-dasharray="5 4"/>
    ${rate ? `<line x1="${X(+s)}" y1="${Y(0)}" x2="${X(+e)}" y2="${Y(planEnd)}" stroke="var(--gold)" stroke-width="2" stroke-dasharray="6 4"/>` : ""}
    <path d="${path}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${X(pts[pts.length - 1][0])}" cy="${Y(acc)}" r="4" fill="var(--accent)"/>
  </svg></div>`;
}

const VIEW_FN = { uebersicht: viewUebersicht, locations: viewLocations, gaeste: viewGaeste, dienstleister: viewDienstleister, kosten: viewKosten, aufgaben: viewAufgaben, ideen: viewIdeen, tischplan: viewTischplan };

/* ---------- Formular-Modal ---------- */
let modal = null; // { kind, item, draft, chapter }

function fieldHTML(f, d, ch) {
  const v = d[f.k];
  const id = `f_${f.k}`;
  const lab = `<span>${esc(f.l)}${f.req ? " *" : ""}</span>`;
  const cls = f.full ? "f full" : "f";
  if (f.t === "check") return `<label class="${cls}"><span>&nbsp;</span><span class="check" style="text-transform:none;font-size:15px;color:var(--ink);font-weight:400;letter-spacing:0"><input type="checkbox" id="${id}" ${v ? "checked" : ""}> ${esc(f.l)}</span></label>`;
  if (f.t === "select") return `<label class="${cls}">${lab}<select id="${id}">${f.o.map(o => `<option value="${esc(o[0])}" ${String(v ?? "") === o[0] ? "selected" : ""}>${esc(o[1])}</option>`).join("")}</select></label>`;
  if (f.t === "textarea") return `<label class="${cls}">${lab}<textarea id="${id}" placeholder="${esc(f.ph || "")}">${esc(v)}</textarea></label>`;
  const list = f.list || (f.listFn === "vendorCats" ? vendorCats(ch) : null);
  const type = f.t === "money" ? "text" : f.t;
  const extra = f.t === "money" ? `inputmode="decimal"` : f.t === "number" ? `inputmode="numeric"` : "";
  const val = f.t === "money" && hasNum(v) ? String(v).replace(".", ",") : (v ?? "");
  return `<label class="${cls}">${lab}<input type="${type}" id="${id}" value="${esc(val)}" ${extra} placeholder="${esc(f.ph || "")}" ${list ? `list="dl_${f.k}"` : ""}>
    ${list ? `<datalist id="dl_${f.k}">${list.map(o => `<option value="${esc(o)}">`).join("")}</datalist>` : ""}</label>`;
}

function readForm() {
  const fields = FIELDS[modal.kind];
  for (const f of fields) {
    const el = document.getElementById(`f_${f.k}`); if (!el) continue;
    let v;
    if (f.t === "check") v = el.checked;
    else if (f.t === "number") v = el.value === "" ? "" : num(el.value);
    else if (f.t === "money") v = el.value.trim() === "" ? "" : parseFloat(el.value.replace(/\s|€/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."));
    else v = el.value.trim();
    if (f.t === "money" && v !== "" && !isFinite(v)) v = "";
    modal.draft[f.k] = v;
  }
  // Begleitung
  const bRows = document.querySelectorAll("[data-beg]");
  if (bRows.length || modal.kind === "gaeste") modal.draft.begleitung = [...bRows].map(i => ({ name: i.value.trim() }));
}

function openForm(kind, id, chapter, preset = {}) {
  const item = id ? Store.get(id) : null;
  const def = typeof DEFAULTS[kind] === "function" ? DEFAULTS[kind]() : (DEFAULTS[kind] || {});
  modal = { kind, item, chapter: item?.chapter || chapter, draft: item ? JSON.parse(JSON.stringify(item.data)) : { ...JSON.parse(JSON.stringify(def)), ...preset } };
  if (kind === "gaeste" && !item) modal.draft.gehoert_zu = modal.draft.gehoert_zu || Store.user.name;
  state.modalOpen = true;
  renderModal();
}

function renderModal() {
  const { kind, item, draft, chapter } = modal;
  const ch = chapter;
  const extra = [], top = [];
  if (kind === "gaeste") {
    extra.push(`<div class="subsection"><h4>Begleitung (+1) mit Namen</h4>
      ${(draft.begleitung || []).map((b, i) => `<div class="row" style="margin-bottom:6px"><input type="text" data-beg="${i}" value="${esc(b.name)}" placeholder="Name der Begleitung" style="flex:1"><button class="iconbtn" data-mact="beg-del" data-i="${i}">✕</button></div>`).join("")}
      <button class="btn sm" data-mact="beg-add">+ Begleitung</button></div>`);
  }
  if (kind === "locations") {
    const r = draft.ratings || {}; const me = Store.user.name; const other = PEOPLE.find(p => p !== me) || "Paula";
    (item ? top : extra).push(`<div class="subsection"><h4>Bewertung nach der Besichtigung</h4>
      <div class="rate-grid"><span></span><span class="hd">${esc(me)} (du)</span><span class="hd">${esc(other)}</span>
      ${CRITERIA.map(([c, l]) => `<span class="small">${l}</span>
        <span class="stars">${[1, 2, 3, 4, 5].map(n => `<button data-mact="rate" data-c="${c}" data-n="${n}" class="${num(r[me]?.[c]) >= n ? "on" : ""}">★</button>`).join("")}</span>
        <span>${num(r[other]?.[c]) ? stars(num(r[other][c])) : `<span class="tiny muted">–</span>`}</span>`).join("")}</div>
      <label class="f" style="margin:10px 0 0"><span>Dein Eindruck (${esc(me)})</span><textarea id="f_eindruck">${esc(draft.eindruck?.[me] || "")}</textarea></label>
      ${draft.eindruck?.[other] ? `<div class="small" style="margin-top:8px"><b>${esc(other)}:</b> ${esc(draft.eindruck[other])}</div>` : ""}</div>`);
  }
  if (kind === "dienstleister") {
    extra.push(`<div class="subsection"><h4>Bewertung</h4><span class="stars">${[1, 2, 3, 4, 5].map(n => `<button data-mact="vrate" data-n="${n}" class="${num(draft.bewertung) >= n ? "on" : ""}">★</button>`).join("")}</span></div>`);
  }
  if (["locations", "dienstleister", "kosten"].includes(kind)) {
    extra.push(`<div class="subsection"><h4>Angebote &amp; Dokumente (PDF, Bilder)</h4>
      <div class="docs">${(draft.docs || []).map((d, i) => `<div class="doc">📄 <a data-mact="doc-open" data-i="${i}">${esc(d.name)}</a><span class="tiny muted">${d.by ? "von " + esc(d.by) : ""}</span><button class="iconbtn" data-mact="doc-del" data-i="${i}">✕</button></div>`).join("") || `<div class="small muted">Noch keine Dokumente</div>`}</div>
      <label class="btn sm" style="margin-top:8px">⬆ Datei hochladen<input type="file" id="doc-input" accept="application/pdf,image/*" multiple hidden></label></div>`);
  }
  if (kind === "ideen") {
    extra.push(`<div class="subsection"><h4>Bild</h4>${draft.bild ? `<img data-path="${esc(draft.bild.path)}" style="width:100%;max-height:220px;object-fit:cover;border-radius:10px"><button class="btn sm danger" data-mact="img-del" style="margin-top:6px">Bild entfernen</button>` :
      `<label class="btn sm">⬆ Bild wählen<input type="file" id="img-input" accept="image/*" hidden></label>`}</div>`);
  }
  const canDelete = item && !["kapitel", "sparplan"].includes(kind);
  const otherCh = ch === "trauung" ? "standesamt" : "trauung";
  $("#modal-root").innerHTML = `<div class="modal-bg" data-mact="bg"><div class="modal" role="dialog" aria-modal="true">
    <div class="modal-head"><h2>${item ? esc(item.data.name || item.data.titel || item.data.bezeichnung || KIND_LABEL[kind]) : KIND_LABEL[kind] + " anlegen"}</h2>
      <button class="iconbtn" data-mact="close" style="font-size:20px">✕</button></div>
    <div class="modal-body">
      ${top.join("")}
      <div class="form-grid">${FIELDS[kind].map(f => fieldHTML(f, draft, ch)).join("")}</div>
      ${draft.url && kind === "locations" ? `<p class="small" style="margin:-4px 0 12px"><a href="${esc(draft.url)}" target="_blank" rel="noopener">Website öffnen ↗</a></p>` : ""}
      ${extra.join("")}
      ${item ? `<div class="meta">${metaLine(item)}</div>` : ""}
    </div>
    <div class="modal-foot">
      ${canDelete ? `<button class="btn danger" data-mact="delete">Löschen</button>` : ""}
      ${item && kind === "gaeste" ? `<button class="btn sm" data-mact="copy-guest">→ auch ${CHAPTERS[otherCh].short}</button>` : ""}
      <span class="spacer"></span>
      <button class="btn" data-mact="close">Abbrechen</button>
      <button class="btn primary" data-mact="save">Speichern</button>
    </div></div></div>`;
  hydrateImages($("#modal-root"));
  const first = $("#modal-root input[type=text]");
  if (!item && first && window.innerWidth > 860) first.focus();
}

function closeModal() {
  $("#modal-root").innerHTML = ""; modal = null; state.modalOpen = false;
  if (state.pendingRender) { state.pendingRender = false; }
  render();
}

async function saveModal({ keepOpen = false } = {}) {
  readForm();
  const { kind, item, draft } = modal;
  if (kind === "locations") {
    const me = Store.user.name; const t = document.getElementById("f_eindruck");
    if (t) { draft.eindruck = { ...(draft.eindruck || {}), [me]: t.value.trim() }; }
  }
  const missing = FIELDS[kind].filter(f => f.req && (draft[f.k] === "" || draft[f.k] == null));
  if (missing.length) { toast(`Bitte ausfüllen: ${missing.map(f => f.l).join(", ")}`); return null; }
  if (kind === "kosten" && item && item.data.richtwert && String(item.data.geplant) !== String(draft.geplant)) draft.richtwert = false;
  if (kind === "kosten" && item?.data.richtwert && (hasNum(draft.angebot))) draft.richtwert = false;
  try {
    const saved = await Store.save({ id: item?.id, kind, chapter: modal.chapter, data: draft });
    modal.item = saved; modal.draft = JSON.parse(JSON.stringify(saved.data));
    if (!keepOpen) { closeModal(); toast("Gespeichert"); }
    return saved;
  } catch (e) { console.error(e); toast("Fehler: " + e.message); return null; }
}

document.addEventListener("click", async e => {
  const t = e.target.closest("[data-mact]");
  if (!t || !modal) return;
  const a = t.dataset.mact;
  if (a === "bg" && e.target !== t) return;
  if (a === "close" || a === "bg") return closeModal();
  if (a === "save") return saveModal();
  if (a === "delete") {
    if (t.dataset.confirm !== "1") { t.dataset.confirm = "1"; t.textContent = "Wirklich löschen?"; return; }
    for (const d of modal.draft.docs || []) await Store.removeFile(d.path).catch(() => { });
    await Store.remove(modal.item.id); closeModal(); toast("Gelöscht"); return;
  }
  if (a === "beg-add") { readForm(); (modal.draft.begleitung ||= []).push({ name: "" }); renderModal(); setTimeout(() => { const ins = document.querySelectorAll("[data-beg]"); ins[ins.length - 1]?.focus(); }, 0); return; }
  if (a === "beg-del") { readForm(); modal.draft.begleitung.splice(+t.dataset.i, 1); renderModal(); return; }
  if (a === "rate") {
    readForm(); const me = Store.user.name; const r = (modal.draft.ratings ||= {}); r[me] ||= {};
    const n = +t.dataset.n; r[me][t.dataset.c] = r[me][t.dataset.c] === n ? 0 : n;
    const ta = document.getElementById("f_eindruck"); if (ta) modal.draft.eindruck = { ...(modal.draft.eindruck || {}), [me]: ta.value };
    renderModal(); return;
  }
  if (a === "vrate") { readForm(); const n = +t.dataset.n; modal.draft.bewertung = modal.draft.bewertung === n ? 0 : n; renderModal(); return; }
  if (a === "doc-open") { const d = modal.draft.docs[+t.dataset.i]; try { const url = await Store.fileUrl(d.path); openFile(url, d); } catch (err) { toast("Fehler: " + err.message); } return; }
  if (a === "doc-del") {
    if (t.dataset.confirm !== "1") { t.dataset.confirm = "1"; t.textContent = "löschen?"; return; }
    readForm(); const [d] = modal.draft.docs.splice(+t.dataset.i, 1); await Store.removeFile(d.path).catch(() => { });
    if (modal.item) await saveModal({ keepOpen: true }); renderModal(); return;
  }
  if (a === "img-del") { readForm(); const p = modal.draft.bild?.path; modal.draft.bild = null; if (p) await Store.removeFile(p).catch(() => { }); renderModal(); return; }
  if (a === "copy-guest") {
    const o = modal.chapter === "trauung" ? "standesamt" : "trauung"; readForm();
    const d = { ...JSON.parse(JSON.stringify(modal.draft)) }; delete d.tisch; d.rsvp = "offen";
    await Store.save({ kind: "gaeste", chapter: o, data: d }); toast(`${d.name} auch bei ${CHAPTERS[o].short} eingetragen`); return;
  }
});

function openFile(url, d) {
  if (url.startsWith("data:")) { // Demo: data-URL in neuem Tab öffnen
    const w = window.open(); if (w) w.document.write(`<title>${esc(d.name)}</title><iframe src="${url}" style="border:0;width:100%;height:100vh"></iframe>`); return;
  }
  window.open(url, "_blank", "noopener");
}

document.addEventListener("change", async e => {
  if (!modal) return;
  if (e.target.id === "doc-input" || e.target.id === "img-input") {
    const files = [...e.target.files]; if (!files.length) return;
    readForm(); toast("Lade hoch …");
    try {
      for (const f of files) {
        const meta = await Store.upload(f, modal.chapter); meta.by = Store.user.name; meta.at = new Date().toISOString();
        if (e.target.id === "img-input") modal.draft.bild = meta; else (modal.draft.docs ||= []).push(meta);
      }
      const ok = await saveModal({ keepOpen: true });
      if (ok) toast("Hochgeladen und gespeichert");
      renderModal();
    } catch (err) { console.error(err); toast("Upload fehlgeschlagen: " + err.message); }
  }
});

document.addEventListener("keydown", e => {
  if (!modal) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "Enter" && modal.kind === "_pw") { e.preventDefault(); $("#pw-save")?.click(); return; }
  if (e.key === "Enter" && modal.kind.startsWith("_")) return;
  if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "file" && !e.target.dataset.beg) { e.preventDefault(); saveModal(); }
});

/* ---------- Aktionen im Hauptbereich ---------- */
document.addEventListener("click", async e => {
  if (modal || e.target.closest("#modal-root")) return;
  const t = e.target.closest("[data-act]"); if (!t) return;
  if (e.target.closest("[data-stop]") && !t.closest("[data-stop]")?.contains(t)) return;
  const a = t.dataset.act; const ch = state.chapter;
  if (a === "chapter") return go(t.dataset.ch, state.view === "spartopf" ? "uebersicht" : state.view);
  if (a === "nav") return go(ch, t.dataset.view);
  if (a === "go") { location.hash = t.dataset.href; return; }
  if (a === "logout") return Store.logout();
  if (a === "setpw") return openSetPassword();
  if (a === "open") { const id = t.dataset.id; if (!id && t.dataset.kind) return openForm(t.dataset.kind, null, t.dataset.ch || ch); return openForm(t.dataset.kind, id, t.dataset.ch || ch); }
  if (a === "new") { const preset = t.dataset.preset ? JSON.parse(t.dataset.preset) : {}; return openForm(t.dataset.kind, null, t.dataset.ch || ch, preset); }
  if (a === "locmode") { state.locMode = t.dataset.m; return render(); }
  if (a === "gf") { state.gFilter[t.dataset.k] = t.dataset.v; return render(); }
  if (a === "tf") { state.tFilter = t.dataset.v; return render(); }
  if (a === "gsel-mode") { state.sel = state.sel ? null : new Set(); return render(); }
  if (a === "gsel") { if (!state.sel) return; const id = t.dataset.id; state.sel.has(id) ? state.sel.delete(id) : state.sel.add(id); return render(); }
  if (a === "gsel-all") { (t.dataset.ids || "").split(",").filter(Boolean).forEach(id => state.sel.add(id)); return render(); }
  if (a === "gsel-none") { state.sel.clear(); return render(); }
  if (a === "gsel-copy") {
    const to = t.dataset.to; const gs = [...state.sel].map(id => Store.get(id)).filter(Boolean); if (!gs.length) return;
    const have = new Set(Store.list("gaeste", to).map(g => (g.data.name || "").trim().toLowerCase()));
    const add = gs.filter(g => !have.has((g.data.name || "").trim().toLowerCase()))
      .map(g => { const d = JSON.parse(JSON.stringify(g.data)); delete d.tisch; d.rsvp = "offen"; return { kind: "gaeste", chapter: to, data: d }; });
    if (add.length) await Store.saveMany(add);
    const skipped = gs.length - add.length;
    toast(`${add.length} Gäste bei ${CHAPTERS[to].short} eingetragen${skipped ? ` (${skipped} schon vorhanden)` : ""}`);
    state.sel.clear(); return render();
  }
  if (a === "gstatus") {
    e.stopPropagation(); const g = Store.get(t.dataset.id); if (!g || g.data.status === t.dataset.v) return;
    await Store.save({ ...g, data: { ...g.data, status: t.dataset.v } }); return render();
  }
  if (a === "task-toggle") {
    const tk = Store.get(t.dataset.id); await Store.save({ ...tk, data: { ...tk.data, erledigt: t.checked } });
    if (t.checked) toast("Erledigt ✓"); return render();
  }
  if (a === "quick-guest") return quickGuest();
  if (a === "import-guests") {
    const from = t.dataset.from; const mine = Store.list("gaeste", ch).map(g => (g.data.name || "").trim().toLowerCase());
    const add = Store.list("gaeste", from).filter(g => g.data.status !== "raus" && !mine.includes((g.data.name || "").trim().toLowerCase()))
      .map(g => { const d = JSON.parse(JSON.stringify(g.data)); delete d.tisch; d.rsvp = "offen"; return { kind: "gaeste", chapter: ch, data: d }; });
    await Store.saveMany(add); toast(`${add.length} Gäste übernommen`); return render();
  }
  if (a === "unseat") { const g = Store.get(t.dataset.id); await Store.save({ ...g, data: { ...g.data, tisch: "" } }); return render(); }
  if (a === "del") { const it = Store.get(t.dataset.id); if (it) { await Store.remove(it.id); render(); } return; }
  if (a === "to-cost") {
    const s = Store.get(t.dataset.id);
    const cat = s.kind === "locations" ? "Location" : "Dienstleister";
    const c = await Store.save({ kind: "kosten", chapter: ch, data: { kategorie: cat, bezeichnung: `${s.data.kategorie ? s.data.kategorie + ": " : ""}${s.data.name}`, geplant: num(s.data.angebot_summe), angebot: num(s.data.angebot_summe), bezahlt: "", notizen: "Aus Angebot übernommen" } });
    await Store.save({ ...s, data: { ...s.data, kosten_id: c.id } });
    toast("In Kosten übernommen – prüft, ob ein Richtwert dafür wegfällt"); return render();
  }
  if (a === "more") return openMore();
});

document.addEventListener("change", async e => {
  if (modal) return;
  const t = e.target;
  if (t.dataset.gf) { state.gFilter[t.dataset.gf] = t.value; return render(); }
  if (t.dataset.bulk) {
    const key = t.dataset.bulk, val = t.value; if (!val || !state.sel) return;
    const gs = [...state.sel].map(id => Store.get(id)).filter(Boolean);
    if (!gs.length) { t.value = ""; return toast("Erst Gäste markieren"); }
    await Promise.all(gs.map(g => Store.save({ ...g, data: { ...g.data, [key]: val } })));
    toast(`${gs.length} Gäste geändert`); return render();
  }
  if (t.dataset.act === "seat" && t.value) { const g = Store.get(t.dataset.id); await Store.save({ ...g, data: { ...g.data, tisch: t.value } }); return render(); }
});
document.addEventListener("input", e => {
  if (e.target.id === "g-q") {
    state.gFilter.q = e.target.value; const pos = e.target.selectionStart; render();
    const el = $("#g-q"); el.focus(); el.setSelectionRange(pos, pos);
  }
});
document.addEventListener("keydown", e => { if (!modal && e.key === "Enter" && e.target.id === "qa-name") quickGuest(); });

async function quickGuest() {
  const n = $("#qa-name").value.trim(); if (!n) return $("#qa-name").focus();
  await Store.save({ kind: "gaeste", chapter: state.chapter, data: { name: n, gehoert_zu: $("#qa-zu").value, status: $("#qa-status").value, rsvp: "offen", begleitung: [] } });
  const zu = $("#qa-zu").value, st = $("#qa-status").value;
  render(); $("#qa-zu").value = zu; $("#qa-status").value = st; $("#qa-name").focus(); toast(`${n} hinzugefügt`);
}

function openMore() {
  const ch = state.chapter;
  state.modalOpen = true; modal = { kind: "_more" };
  $("#modal-root").innerHTML = `<div class="modal-bg" data-mact="bg"><div class="modal"><div class="modal-head"><h2>Mehr</h2><button class="iconbtn" data-mact="close" style="font-size:20px">✕</button></div>
    <div class="modal-body"><nav class="nav">
    ${VIEWS.filter(v => !["uebersicht", "locations", "gaeste", "kosten"].includes(v.id)).map(v => `<a href="#/${ch}/${v.id}" data-mact="close"><span class="ico">${v.ico}</span>${v.label}</a>`).join("")}
    <a href="#/spartopf" data-mact="close"><span class="ico">◍</span>Budget &amp; Spartopf</a></nav>
    <div class="divider"></div><div class="small muted">Angemeldet als ${esc(Store.user.name)}</div>
    ${Store.mode === "supabase" ? `<button class="btn sm" style="margin-top:8px" data-mact="close" onclick="setTimeout(()=>window.__setpw(),0)">🔑 Passwort festlegen</button>` : ""}</div></div></div>`;
}

function openSetPassword() {
  state.modalOpen = true; modal = { kind: "_pw" };
  $("#modal-root").innerHTML = `<div class="modal-bg" data-mact="bg"><div class="modal" style="max-width:420px"><div class="modal-head"><h2>Passwort festlegen</h2><button class="iconbtn" data-mact="close" style="font-size:20px">✕</button></div>
    <div class="modal-body"><p class="small muted" style="margin-top:0">Danach könnt ihr euch auf jedem Gerät mit E-Mail und Passwort anmelden – ohne Login-Link.</p>
    <label class="f"><span>Neues Passwort (mind. 8 Zeichen)</span><input type="password" id="pw1" autocomplete="new-password"></label>
    <label class="f"><span>Wiederholen</span><input type="password" id="pw2" autocomplete="new-password"></label>
    <p class="small" id="pw-msg"></p></div>
    <div class="modal-foot"><span class="spacer"></span><button class="btn" data-mact="close">Abbrechen</button><button class="btn primary" id="pw-save">Speichern</button></div></div></div>`;
  $("#pw-save").onclick = async () => {
    const a = $("#pw1").value, b = $("#pw2").value, msg = $("#pw-msg");
    if (a.length < 8) { msg.textContent = "Bitte mindestens 8 Zeichen."; return; }
    if (a !== b) { msg.textContent = "Die Passwörter stimmen nicht überein."; return; }
    msg.textContent = "…";
    const { error } = await Store.client.auth.updateUser({ password: a });
    if (error) { msg.textContent = "Fehler: " + error.message; return; }
    closeModal(); toast("Passwort gespeichert");
  };
  setTimeout(() => $("#pw1").focus(), 0);
}
window.__setpw = openSetPassword;

/* ---------- Start ---------- */
function viewLogin(msg = "") {
  $("#app").innerHTML = `<div class="login"><div class="card"><h1>Henry &amp; Paula</h1><p class="muted" style="margin-top:0">Hochzeitsplaner – bitte anmelden</p>
    <label class="f"><span>E-Mail</span><input type="email" id="l-mail" autocomplete="email"></label>
    <label class="f" id="l-pw-wrap" style="display:none"><span>Passwort</span><input type="password" id="l-pw" autocomplete="off"></label>
    <p class="small muted" style="margin-top:-4px">Ihr bekommt einen Login-Link per E-Mail. <a href="#" id="l-pw-toggle">Mit Passwort anmelden</a></p>
    <button class="btn primary" id="l-go" style="width:100%;justify-content:center">Anmelden</button>
    <p class="small ${msg.startsWith("✓") ? "" : "muted"}" id="l-msg">${esc(msg)}</p></div></div>`;
  const go = async () => {
    const m = $("#l-mail").value.trim(), p = $("#l-pw-wrap").style.display === "none" ? "" : $("#l-pw").value; if (!m) return;
    $("#l-msg").textContent = "…";
    try { const r = await Store.login(m, p); if (r === "sent") $("#l-msg").textContent = "✓ Login-Link ist unterwegs – bitte E-Mail öffnen und auf dem gleichen Gerät antippen."; }
    catch (err) { $("#l-msg").textContent = "Fehler: " + err.message; }
  };
  $("#l-pw-toggle").onclick = e => { e.preventDefault(); $("#l-pw-wrap").style.display = ""; e.target.parentElement.style.display = "none"; $("#l-pw").focus(); };
  $("#l-go").onclick = go; $("#l-pw").onkeydown = e => { if (e.key === "Enter") go(); };
}
function viewPickName() {
  $("#app").innerHTML = `<div class="login"><div class="card"><h1>Wer bist du?</h1><p class="muted" style="margin-top:0">Damit man sieht, wer was eingetragen hat.</p>
    <div class="row">${PEOPLE.map(p => `<button class="btn" style="flex:1;justify-content:center;padding:14px" data-pick="${p}">${avatar(p)} ${p}</button>`).join("")}</div>
    <p class="tiny muted">Demo-Modus: Daten bleiben in diesem Browser, bis Supabase eingerichtet ist.</p></div></div>`;
  document.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => { Store.setDemoName(b.dataset.pick); location.reload(); });
}

async function start() {
  parseHash();
  let st;
  try { st = await Store.init(); }
  catch (e) { console.error(e); $("#app").innerHTML = `<div class="login"><div class="card"><h2>Verbindung fehlgeschlagen</h2><p class="small">${esc(e.message)}</p></div></div>`; return; }
  if (st === "login") return viewLogin();
  if (st === "pickname") return viewPickName();
  if (st === "noaccess") {
    $("#app").innerHTML = `<div class="login"><div class="card"><h2>Kein Zugriff</h2><p class="small">Diese E-Mail ist nicht freigeschaltet. Bitte in Supabase in der Tabelle <code>members</code> eintragen.</p><button class="btn" id="lo">Abmelden</button></div></div>`;
    $("#lo").onclick = () => Store.logout(); return;
  }
  if (!Store.items.length) {
    try { await Store.saveMany(seedItems()); toast("Startdaten angelegt"); } catch (e) { console.error(e); toast("Startdaten konnten nicht angelegt werden: " + e.message); }
  }
  Store.onChange = () => render();
  render();
}
start();
