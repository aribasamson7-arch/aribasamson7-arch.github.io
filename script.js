"use strict";
/* =====================================================================
   This file builds the page from the content in data.js.
   You normally don't need to change anything here.
   ===================================================================== */

const $ = (id) => document.getElementById(id);

// Turns text into safe HTML (so a "<" in your text can't break the page)
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// "2026-12" -> "Dec 2026",  "2026" -> "2026"
function niceDate(d) {
  if (!d) return "";
  const [y, m] = String(d).split("-");
  if (!m) return y;
  return new Date(+y, +m - 1, 1).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}
// Lets "2026" sort as the start of 2026
const sortKey = (d) => String(d || "0000").padEnd(7, "-00").replace("--00", "-00");

const LEVELS = ["", "Just started", "Beginner", "Improving", "Confident", "Advanced"];

/* ---------- contact details (joined only when needed, so spam robots can't read them) ---------- */
// Works with the split format ["254","797","400","495"] and the old "+254797400495" format
const PHONE_PARTS = Array.isArray(PROFILE.phone) ? PROFILE.phone : String(PROFILE.phone || "").replace(/\D/g, "").replace(/^(\d{3})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4").split(" ");
const EMAIL_PARTS = Array.isArray(PROFILE.email) ? PROFILE.email : String(PROFILE.email || "").split("@");
const CONTACT = {
  phone: () => "+" + PHONE_PARTS.join(""),                                                            // +254797400495
  phoneHidden: () => "+" + PHONE_PARTS.map((p, i, a) => (i > 0 && i === a.length - 2) ? "•••" : p).join(" "), // +254 797 ••• 495
  email: () => EMAIL_PARTS.join("@"),
  emailHidden: () => EMAIL_PARTS[0].slice(0, 4) + "•••@" + (EMAIL_PARTS[1] || "")                     // arib•••@gmail.com
};
const EDU = typeof EDUCATION !== "undefined" ? EDUCATION : [];

/* ---------- small icon set ---------- */
const svg = (p) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>";
const ICON = {
  cap: svg('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),
  uni: svg('<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  code: svg('<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>'),
  pen: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  star: svg('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
  box: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14l2 2 4-4"/>'),
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  wa: svg('<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2-1.5 1z"/>'),
  doc: svg('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 12v6M9 15l3 3 3-3"/>'),
  copy: svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
  gh: svg('<path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"/>'),
  li: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v6M8 7v.01M12 16v-6M12 13a2.5 2.5 0 0 1 5 0v3"/>'),
  book: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  ext: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')
};

/* ---------- HERO + ABOUT ---------- */
$("badge").textContent = PROFILE.badge;
$("name").textContent = PROFILE.name;
$("role").textContent = PROFILE.role;
$("intro").textContent = PROFILE.intro;
$("aboutText").innerHTML = PROFILE.about.map((p) => '<p class="lead">' + esc(p) + "</p>").join("");
$("facts").innerHTML = PROFILE.facts.map((f) =>
  '<div class="fact">' + (ICON[f.icon] || ICON.star) + "<div><small>" + esc(f.label) + "</small><b>" + esc(f.value) + "</b></div></div>"
).join("");

/* ---------- SKILLS (grouped into Coding and Design) ---------- */
const GROUPS = [
  { type: "code", title: "Coding" },
  { type: "design", title: "Graphic design" }
];
$("skillGroups").innerHTML = GROUPS.map((g) => {
  const list = SKILLS.filter((s) => (s.type || "code") === g.type).sort((a, b) => b.level - a.level);
  if (!list.length) return "";
  return '<h3 class="gt">' + g.title + '</h3><div class="sk">' + list.map((s) => {
    const lvl = Math.max(1, Math.min(5, s.level || 1));
    return '<div class="skc"><div class="top"><h3>' + esc(s.name) + '</h3><span class="lvl">' + LEVELS[lvl] + "</span></div>" +
      '<div class="meter" role="img" aria-label="' + esc(s.name) + ": " + LEVELS[lvl] + '">' +
      [1, 2, 3, 4, 5].map((i) => "<b" + (i <= lvl ? ' class="on"' : "") + "></b>").join("") + "</div>" +
      (s.note ? "<p>" + esc(s.note) + "</p>" : "") + "</div>";
  }).join("") + "</div>";
}).join("");

/* ---------- PROJECTS (newest first) ---------- */
const projects = [...PROJECTS].sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));
const link = (url) => /^https?:\/\//.test(url) ? ' target="_blank" rel="noopener"' : "";
$("pj").innerHTML = projects.map((p) => {
  const thumb = p.image
    ? '<img src="' + esc(p.image) + '" alt="Screenshot of ' + esc(p.title) + '" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'ph\',textContent:\'' + esc(p.title.charAt(0)) + '\'}))">'
    : '<span class="ph">' + esc(p.title.charAt(0)) + "</span>";
  const btns =
    (p.live ? '<a class="btn sm p2" href="' + esc(p.live) + '"' + link(p.live) + ">Open live " + ICON.ext + "</a>" : "") +
    (p.code ? '<a class="btn sm o" href="' + esc(p.code) + '"' + link(p.code) + ">View code</a>" : "");
  return '<article class="pjc real">' +
    (p.live ? '<a class="thumb" href="' + esc(p.live) + '"' + link(p.live) + ">" + thumb + "</a>" : '<div class="thumb">' + thumb + "</div>") +
    '<div class="b"><div class="meta"><span class="tag">' + esc(p.type || "Project") + "</span><span>" + niceDate(p.date) + "</span></div>" +
    "<h3>" + esc(p.title) + "</h3><p>" + esc(p.description) + "</p>" +
    (p.tags && p.tags.length ? '<div class="tags">' + p.tags.map((t) => "<i>" + esc(t) + "</i>").join("") + "</div>" : "") +
    (btns ? '<div class="pl">' + btns + "</div>" : "") + "</div></article>";
}).join("") +
  '<article class="pjc next"><div class="thumb">' + ICON.box + '</div><div class="b"><h3>Next project loading…</h3><p>I\'m always building something new. Check back soon.</p></div></article>';
$("ghAll").href = "https://github.com/" + PROFILE.github;

/* ---------- PROGRESS TIMELINE (built automatically) ---------- */
const events = [
  ...PROJECTS.map((p) => ({ date: p.date, kind: "Project", icon: ICON.box, title: "Built " + p.title, text: p.description, url: p.live })),
  ...EDU.map((ed) => ({ date: ed.start, kind: "Education", icon: ICON.cap, title: "Started " + ed.course, text: ed.school + (ed.note ? ". " + ed.note : "") })),
  ...SKILLS.filter((s) => s.started).map((s) => ({ date: s.started, kind: "Skill", icon: s.type === "design" ? ICON.pen : ICON.code, title: "Started learning " + s.name, text: s.note })),
  ...MILESTONES.map((m) => ({ date: m.date, kind: "Milestone", icon: ICON.star, title: m.title, text: m.text }))
].filter((e) => e.date).sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));

$("timeline").innerHTML = events.map((e, i) =>
  '<li class="' + (i === 0 ? "latest" : "") + '"><span class="dot">' + e.icon + '</span><div class="card">' +
  '<div class="meta"><span class="kind k-' + e.kind.toLowerCase() + '">' + e.kind + "</span><span>" + niceDate(e.date) + "</span>" + (i === 0 ? '<span class="new">Latest</span>' : "") + "</div>" +
  "<h3>" + esc(e.title) + "</h3>" + (e.text ? "<p>" + esc(e.text) + "</p>" : "") +
  (e.url ? '<a href="' + esc(e.url) + '"' + link(e.url) + ">See it live →</a>" : "") + "</div></li>"
).join("");

/* ---------- STATS + LAST UPDATED ---------- */
const latest = events[0] ? niceDate(events[0].date) : "";
$("stats").innerHTML =
  "<div><b>" + PROJECTS.length + "</b><span>project" + (PROJECTS.length === 1 ? "" : "s") + "</span></div>" +
  "<div><b>" + SKILLS.length + "</b><span>skills</span></div>" +
  (latest ? "<div><b>" + latest + "</b><span>last update</span></div>" : "");
$("updated").textContent = latest ? "Last updated " + latest : "";
$("yr").textContent = new Date().getFullYear();

/* ---------- CONTACT CARDS (details partly hidden) ---------- */
$("cl").innerHTML =
  '<button class="ci" type="button" data-contact="phone">' + ICON.phone + "<div><small>Phone / WhatsApp</small><span>" + esc(CONTACT.phoneHidden()) + '</span></div><span class="go">Options</span></button>' +
  '<button class="ci" type="button" data-contact="mail">' + ICON.mail + "<div><small>Email</small><span>" + esc(CONTACT.emailHidden()) + '</span></div><span class="go">Options</span></button>' +
  '<a class="ci" href="https://github.com/' + esc(PROFILE.github) + '" target="_blank" rel="noopener">' + ICON.gh + "<div><small>GitHub</small><span>github.com/" + esc(PROFILE.github) + '</span></div><span class="go">Open</span></a>' +
  (PROFILE.linkedin ? '<a class="ci" href="' + esc(PROFILE.linkedin) + '" target="_blank" rel="noopener">' + ICON.li + '<div><small>LinkedIn</small><span>Connect with me</span></div><span class="go">Open</span></a>' : "") +
  '<a class="ci" href="cv.html" target="_blank" rel="noopener">' + ICON.doc + '<div><small>CV</small><span>My up-to-date CV (PDF)</span></div><span class="go">Download</span></a>';

/* ---------- CONTACT POP-UP ---------- */
// The real links are only created when the pop-up opens
function options() {
  return {
    wa:    { href: "https://wa.me/" + PHONE_PARTS.join(""), icon: ICON.wa, title: "WhatsApp", sub: "Opens a chat with me on WhatsApp" },
    call:  { href: "tel:" + CONTACT.phone(), icon: ICON.phone, title: "Call", sub: "Opens your phone app with my number" },
    gmail: { href: "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONTACT.email()), icon: ICON.mail, title: "Write in Gmail", sub: "Opens a new Gmail message to me" },
    mailto:{ href: "mailto:" + CONTACT.email(), icon: ICON.mail, title: "Other email app", sub: "Uses your default mail app" },
    gh:    { href: "https://github.com/" + PROFILE.github, icon: ICON.gh, title: "GitHub", sub: "See my code and projects" },
    li:    { href: PROFILE.linkedin, icon: ICON.li, title: "LinkedIn", sub: "Connect with me on LinkedIn" },
    cnum:  { copy: CONTACT.phone(), icon: ICON.copy, title: "Copy number", sub: "Copies my number to your clipboard" },
    cmail: { copy: CONTACT.email(), icon: ICON.copy, title: "Copy email address", sub: "Copies my email to your clipboard" }
  };
}
const SHEETS = {
  all:   { title: "Get in touch", sub: "Pick the easiest way to reach me.", opts: ["wa", "call", "gmail"].concat(PROFILE.linkedin ? ["li"] : [], ["gh"]) },
  phone: { title: "Call or WhatsApp me", sub: CONTACT.phoneHidden(), opts: ["call", "wa", "cnum"] },
  mail:  { title: "Email me", sub: CONTACT.emailHidden(), opts: ["gmail", "mailto", "cmail"] }
};

let lastFocus = null;
function openModal(name) {
  const S = SHEETS[name] || SHEETS.all;
  lastFocus = document.activeElement;
  $("mTitle").textContent = S.title;
  $("mSub").textContent = S.sub;
  const OPT = options();
  $("mOpts").innerHTML = S.opts.map((k) => {
    const o = OPT[k];
    const inner = o.icon + "<span>" + esc(o.title) + "<small>" + esc(o.sub) + "</small></span>";
    return o.copy
      ? '<button class="opt" type="button" data-copy="' + esc(o.copy) + '">' + inner + "</button>"
      : '<a class="opt" href="' + esc(o.href) + '" target="_blank" rel="noopener">' + inner + "</a>";
  }).join("");
  $("modal").classList.add("on");
  document.body.classList.add("locked");
  $("mOpts").querySelector(".opt").focus();
}
function closeModal() {
  $("modal").classList.remove("on");
  document.body.classList.remove("locked");
  if (lastFocus) lastFocus.focus();
}

document.addEventListener("click", (e) => {
  const opener = e.target.closest("[data-contact]");
  if (opener) openModal(opener.dataset.contact);

  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    const small = copyBtn.querySelector("small");
    navigator.clipboard.writeText(copyBtn.dataset.copy).then(
      () => { small.textContent = "Copied! " + copyBtn.dataset.copy; },
      () => { small.textContent = "Copy is blocked here. Please copy it by hand."; }
    );
  }
});
$("mClose").addEventListener("click", closeModal);
$("modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("modal").classList.contains("on")) closeModal(); });

/* ---------- highlight the menu link for the section you're viewing ---------- */
const navLinks = [...document.querySelectorAll('nav .links a[href^="#"]')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("here", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });

/* ---------- "currently learning" badge ---------- */
const learning = PROFILE.currentlyLearning || [];
if (learning.length) {
  $("now").innerHTML = ICON.book + "<span><b>Currently learning:</b> " + learning.map(esc).join(", ") + "</span>";
  $("now").hidden = false;
}

/* ---------- message form (Formspree) ---------- */
const SET = typeof SETTINGS !== "undefined" ? SETTINGS : {};
if (SET.formspree) {
  const form = $("msgForm"), status = $("msgStatus");
  form.hidden = false;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button");
    btn.disabled = true; btn.textContent = "Sending…"; status.className = "status"; status.textContent = "";
    try {
      const res = await fetch("https://formspree.io/f/" + encodeURIComponent(SET.formspree), {
        method: "POST", body: new FormData(form), headers: { Accept: "application/json" }
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.className = "status ok"; status.textContent = "Thanks! Your message was sent. I'll get back to you soon.";
    } catch (err) {
      status.className = "status bad"; status.textContent = "Sorry, it didn't send. Please try again, or use WhatsApp or email above.";
    }
    btn.disabled = false; btn.textContent = "Send message";
  });
}

/* ---------- visitor counter (GoatCounter) ---------- */
if (SET.goatcounter && !/^(localhost|127\.|$)/.test(location.hostname)) {   // only counts on the live site
  const gc = document.createElement("script");
  gc.async = true;
  gc.src = "https://gc.zgo.at/count.js";
  gc.dataset.goatcounter = "https://" + SET.goatcounter + ".goatcounter.com/count";
  document.body.appendChild(gc);
}

/* ---------- light / dark mode button ---------- */
const root = document.documentElement;
const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
function showThemeIcon() {
  $("themeBtn").innerHTML = isDark() ? ICON.sun : ICON.moon;
  $("themeBtn").title = isDark() ? "Switch to light mode" : "Switch to dark mode";
}
$("themeBtn").addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  showThemeIcon();
});
showThemeIcon();

/* ---------- fade sections in as you scroll ---------- */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const items = document.querySelectorAll("main h2, main .lead, .fact, .gt, .skc, .pjc, .tl li, .ci, .msg:not([hidden])");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => {
    const sibs = [...el.parentElement.children];
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 70 + "ms";
    el.classList.add("reveal");
    io.observe(el);
  });
}
