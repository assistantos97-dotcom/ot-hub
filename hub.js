/* OT Hub shared shell (v6): left sidebar (brand, menu, language, theme) + page head.
   Include right after <body> as: <header id="hub"></header><script src="hub.js"></script>
   <body data-page="board|calendar|plan|guide" data-help="guide.html#calendar">
   Language is stored in localStorage "kk-lang" (shared with every page), theme in "hub-theme". */
(function () {
  const H = {
    en: {
      tag: "Overtime Management", board: "Planning Board", calendar: "Horse Calendar", plan: "Plan vs Actual", guide: "User Guide",
      dark: "Dark mode", light: "Light mode", help: "How to use this page", menu: "Menu", note: "Prototype. Data stays in this browser.", demo: "Prototype · Demo", demo2: "⚠ Prototype for testing only. Not an official Linergy system.", mini: "Collapse menu", maxi: "Expand menu", foot: "OT Hub prototype. Data you enter stays in this browser.",
      t: {
        board: ["OT Planning <b>Board</b>", "Arrange OT for the whole month. Drag blocks between staff and days; public holidays and weekends are marked."],
        calendar: ["Horse <b>Calendar</b>", "Paste the roster from Excel and get a horse-style calendar PNG for each person."],
        plan: ["OT <b>Plan vs Actual</b>", "Paste the roster, key in actual OT hours, and compare hours and RM against the plan."],
        guide: ["User <b>Guide</b>", "Step-by-step instructions for the Planning Board (staff and managers), Horse Calendar and Plan vs Actual."]
      }
    },
    ms: {
      tag: "Pengurusan Kerja Lebih Masa", board: "Papan Perancangan", calendar: "Kalendar Kuda", plan: "Plan vs Actual", guide: "Panduan",
      dark: "Mod gelap", light: "Mod cerah", help: "Cara guna page ini", menu: "Menu", note: "Prototaip. Data kekal dalam browser ini.", demo: "Prototaip · Demo", demo2: "⚠ Prototaip untuk ujian sahaja. Bukan sistem rasmi Linergy.", mini: "Kecilkan menu", maxi: "Besarkan menu", foot: "Prototaip OT Hub. Data yang diisi kekal dalam browser ini.",
      t: {
        board: ["Papan Perancangan <b>OT</b>", "Susun OT untuk sebulan penuh. Heret blok antara pekerja dan hari; cuti umum dan hujung minggu ditanda."],
        calendar: ["Kalendar <b>Kuda</b>", "Paste jadual dari Excel dan dapat kalendar kuda PNG untuk setiap orang."],
        plan: ["OT <b>Plan vs Actual</b>", "Paste jadual, isi jam OT sebenar, dan banding jam serta RM dengan plan."],
        guide: ["<b>Panduan</b> Pengguna", "Langkah demi langkah untuk Papan Perancangan (staf dan manager), Kalendar Kuda dan Plan vs Actual."]
      }
    }
  };
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  let lang = new URLSearchParams(location.search).get("lang") || ls("kk-lang") || "en";
  if (!H[lang]) lang = "en";
  ls("kk-lang", lang);
  let theme = ls("hub-theme") || "dark";
  document.documentElement.dataset.theme = theme;
  if (ls("hub-side") !== "full" && innerWidth > 900) document.body.classList.add("side-mini");   // icon pill by default (reference look); the toggle remembers "full"

  const page = document.body.dataset.page || "board";
  const help = document.body.dataset.help || "";
  const NAV = [["board", "./"], ["calendar", "calendar.html"], ["plan", "ot.html"], ["guide", "guide.html"]];
  const el = document.getElementById("hub");
  const IC = {
    board: '<path d="M3 4h18v16H3zM3 9h18M9 9v11M15 9v11"/>',
    calendar: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/><circle cx="12" cy="15" r="1.6"/>',
    plan: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    guide: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16M9 7h6"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
  el.innerHTML =
    `<aside class="hub-side">
      <div class="hub-brand"><a href="./" style="display:contents;color:inherit;text-decoration:none"><span class="hub-logo">OT</span><span class="hub-name">OT Hub<small id="hubTag"></small></span></a><button type="button" class="hub-mini" id="hubMini" aria-label="Collapse menu">«</button></div>
      <div class="hub-co">Linergy Power Sdn Bhd <span class="hub-demo" id="hubDemo"></span></div>
      <div class="hub-sec" id="hubMenu"></div>
      <nav class="hub-nav" aria-label="Main">${NAV.map(([k, u]) => `<a href="${u}" data-k="${k}"${k === page ? ' class="on" aria-current="page"' : ""}>${svg(k)}<span></span></a>`).join("")}</nav>
      <div class="hub-tools">
        <div class="hub-seg" role="group" aria-label="Language"><button type="button" data-l="ms">BM</button><button type="button" data-l="en">EN</button></div>
        <button type="button" class="hub-theme" id="hubTheme"></button>
        <div class="hub-note" id="hubNote"></div>
      </div></aside>
    <div class="hub-head"><div class="hub-in"><div><p class="hub-crumb">Linergy Power · OT Hub</p><h1 id="hubT"></h1><p class="sub" id="hubS"></p><span class="hub-demo2" id="hubDemo2"></span></div>
      ${help ? `<a class="hub-help" id="hubHelp" href="${help}"><span aria-hidden="true">?</span> <span id="hubHelpT"></span></a>` : ""}</div></div>`;

  function paint() {
    const L = H[lang];
    document.documentElement.lang = lang;
    document.getElementById("hubTag").textContent = L.tag;
    el.querySelectorAll(".hub-nav a").forEach(a => { a.querySelector("span").textContent = L[a.dataset.k]; a.title = L[a.dataset.k]; });
    document.getElementById("hubMenu").textContent = L.menu; document.getElementById("hubDemo").textContent = L.demo; document.getElementById("hubDemo2").textContent = L.demo2;
    const mb = document.getElementById("hubMini"), mini = document.body.classList.contains("side-mini"); mb.title = mb.ariaLabel = mini ? L.maxi : L.mini; document.getElementById("hubNote").textContent = L.note;
    el.querySelectorAll("[data-l]").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
    document.getElementById("hubT").innerHTML = L.t[page][0];
    document.getElementById("hubS").textContent = L.t[page][1];
    const ht = document.getElementById("hubHelpT"); if (ht) ht.textContent = L.help;
    const tb = document.getElementById("hubTheme");
    tb.innerHTML = theme === "dark" ? `<span aria-hidden="true">☀</span> <span class="t">${L.light}</span>` : `<span aria-hidden="true">☾</span> <span class="t">${L.dark}</span>`;
    tb.setAttribute("aria-label", theme === "dark" ? L.light : L.dark);
    const f = document.getElementById("hubFoot"); if (f) f.textContent = L.foot;
  }
  el.querySelectorAll("[data-l]").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.l; ls("kk-lang", lang); paint();
    document.dispatchEvent(new CustomEvent("hub:lang", {detail: lang}));
  }));
  document.getElementById("hubTheme").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark"; ls("hub-theme", theme);
    document.documentElement.dataset.theme = theme; paint();
    document.dispatchEvent(new CustomEvent("hub:theme", {detail: theme}));
  });
  document.getElementById("hubMini").addEventListener("click", () => {
    const on = document.body.classList.toggle("side-mini"); ls("hub-side", on ? "mini" : "full"); paint();
    window.dispatchEvent(new Event("resize"));
  });
  window.HUB = {get lang() { return lang; }, get theme() { return theme; }};
  paint();
  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("hubFoot")) { const f = document.createElement("footer"); f.className = "hub-foot"; f.id = "hubFoot"; document.body.append(f); }
    paint();
  });
})();
