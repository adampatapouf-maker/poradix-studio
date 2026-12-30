// Poradix Studio storefront. No framework: language switch, service catalogue, order form.
const API = "https://exwyxsfhfzwaxeionvkf.supabase.co/functions/v1/orders";
const S = [
  { id: "bug-fix", g: "it", usd: 149, czk: 3490, d: 2, en: ["Bug fix", "Send a reproducible bug in a Python or JavaScript project. You get a patch and a test that proves it.", ["Patch or changed files", "A passing test", "Short explanation of the cause"]], cs: ["Oprava chyby", "Pošlete reprodukovatelnou chybu v projektu v Pythonu nebo JavaScriptu. Dostanete opravu a test, který ji ověřuje.", ["Patch nebo upravené soubory", "Test, který projde", "Stručné vysvětlení příčiny"]] },
  { id: "automation-script", g: "it", usd: 129, czk: 2990, d: 2, en: ["Automation script", "A Python script that takes over a repetitive file or spreadsheet task, with instructions anyone can follow.", ["Script tested on sample data", "Step-by-step README", "Handles bad rows without crashing"]], cs: ["Automatizační skript", "Skript v Pythonu, který převezme opakovanou práci se soubory nebo tabulkami. S návodem, který zvládne každý.", ["Skript otestovaný na vzorových datech", "Návod krok za krokem", "Nespadne na chybných řádcích"]] },
  { id: "landing-page", g: "it", usd: 249, czk: 5900, d: 3, en: ["Landing page", "A responsive one-page site from your copy and brand colours, delivered as clean HTML and CSS you can host anywhere.", ["One self-contained HTML file", "Works on phone and desktop", "No trackers, no licence fees"]], cs: ["Landing page", "Responzivní jednostránkový web z vašich textů a barev. Čisté HTML a CSS, které nahrajete na jakýkoli hosting.", ["Jeden samostatný HTML soubor", "Funguje na mobilu i počítači", "Bez sledovacích skriptů a licencí"]] },
  { id: "code-review", g: "it", usd: 99, czk: 2290, d: 2, en: ["Code review", "Paste a file or link a public repository. You get a written review ranked by severity, with concrete fixes.", ["Bugs and security risks first", "Suggested code for each finding", "Up to about 1,500 lines"]], cs: ["Revize kódu", "Vložte soubor nebo odkaz na veřejný repozitář. Dostanete písemnou revizi seřazenou podle závažnosti s konkrétními opravami.", ["Nejdřív chyby a bezpečnostní rizika", "Návrh kódu ke každému nálezu", "Do zhruba 1 500 řádků"]] },
  { id: "test-suite", g: "it", usd: 149, czk: 3490, d: 3, en: ["Test suite", "Unit tests for an existing Python or JavaScript module, written to catch the mistakes that matter.", ["Tests that run with one command", "Edge cases covered", "Notes on any bugs found"]], cs: ["Testy ke kódu", "Jednotkové testy pro existující modul v Pythonu nebo JavaScriptu, zaměřené na chyby, na kterých záleží.", ["Testy spustitelné jedním příkazem", "Pokryté okrajové případy", "Poznámky k nalezeným chybám"]] },
  { id: "data-cleanup", g: "it", usd: 89, czk: 1990, d: 2, en: ["Data cleanup", "Describe your messy CSV or spreadsheet export. You get a script that cleans it the same way every time.", ["Duplicates and blanks removed", "Dates and numbers unified", "Report of what was changed"]], cs: ["Čištění dat", "Popište svůj nepořádný export z tabulky nebo CSV. Dostanete skript, který ho pokaždé vyčistí stejně.", ["Odstraněné duplicity a prázdné řádky", "Sjednocená data a čísla", "Přehled provedených změn"]] },
  { id: "web-copy", g: "mk", usd: 149, czk: 3490, d: 3, en: ["Website copy", "Clear copy for a home page and up to three subpages, written from your notes for your customers.", ["Headlines, body and calls to action", "Two headline options per page", "Page titles and descriptions"]], cs: ["Texty na web", "Srozumitelné texty pro úvodní stránku a až tři podstránky, napsané z vašich podkladů pro vaše zákazníky.", ["Nadpisy, texty a výzvy k akci", "Dvě varianty nadpisu na stránku", "Titulky a popisky stránek"]] },
  { id: "ad-copy", g: "mk", usd: 79, czk: 1790, d: 2, en: ["Ad copy pack", "Thirty ad texts for Google and Meta, within each platform's character limits, grouped by angle.", ["15 search ads, 15 social ads", "Sorted by message angle", "Ready to paste, as a table"]], cs: ["Sada reklamních textů", "Třicet reklamních textů pro Google a Metu v limitech jednotlivých platforem, rozdělených podle sdělení.", ["15 textů do vyhledávání, 15 na sítě", "Seřazeno podle úhlu sdělení", "Tabulka připravená ke vložení"]] },
  { id: "email-sequence", g: "mk", usd: 129, czk: 2990, d: 3, en: ["Email sequence", "Five emails for a welcome, launch or win-back series, with subject lines and a sending schedule.", ["5 emails with 2 subjects each", "Plain text, works in any tool", "Suggested timing"]], cs: ["E-mailová série", "Pět e-mailů pro uvítací, prodejní nebo reaktivační sérii, s předměty a plánem odesílání.", ["5 e-mailů, ke každému 2 předměty", "Prostý text pro jakýkoli nástroj", "Doporučené načasování"]] },
  { id: "content-plan", g: "mk", usd: 119, czk: 2790, d: 3, en: ["30-day content plan", "A month of posts for one or two social networks: topic, text and visual idea for each day.", ["30 finished post texts", "Visual brief for each post", "Calendar as a spreadsheet"]], cs: ["Plán obsahu na 30 dní", "Měsíc příspěvků pro jednu až dvě sociální sítě: téma, text a nápad na vizuál pro každý den.", ["30 hotových textů příspěvků", "Zadání vizuálu ke každému", "Kalendář jako tabulka"]] },
  { id: "seo-outlines", g: "mk", usd: 99, czk: 2290, d: 3, en: ["SEO article outlines", "Ten article outlines built around what your customers ask, ready for a writer or for you.", ["Title, structure and key points", "Questions each article answers", "Internal linking suggestions"]], cs: ["Osnovy SEO článků", "Deset osnov článků postavených na tom, na co se vaši zákazníci ptají. Připravené pro copywritera i pro vás.", ["Titulek, struktura a hlavní body", "Otázky, na které článek odpovídá", "Návrhy interního prolinkování"]] },
];
const T = {
  en: { order: "Order", days: d => `ready in ${d} working days`, sending: "Sending…", send: "Send your brief", vat: "excl. VAT",
    errs: { name: "Please enter your name.", email: "Please enter a valid email.", brief: "Please describe the job in at least 30 characters.", link: "The link must start with http:// or https://", terms: "Please agree to the terms.", rate: "You have reached today's limit of 5 orders. Please try again tomorrow.", server: "Something went wrong on our side. Please try again in a minute." } },
  cs: { order: "Objednat", days: d => `hotovo do ${d} pracovních dnů`, sending: "Odesílám…", send: "Odeslat zadání", vat: "bez DPH",
    errs: { name: "Vyplňte prosím jméno.", email: "Zadejte prosím platný e-mail.", brief: "Popište prosím zadání alespoň 30 znaky.", link: "Odkaz musí začínat http:// nebo https://", terms: "Potvrďte prosím souhlas s podmínkami.", rate: "Dosáhli jste dnešního limitu 5 objednávek. Zkuste to prosím zítra.", server: "Na naší straně se něco pokazilo. Zkuste to prosím za chvíli." } },
};
const $ = (s, r = document) => r.querySelector(s);
const money = (s, lang) => lang === "cs" ? `${s.czk.toLocaleString("cs-CZ")} Kč` : `$${s.usd}`;
let lang = localStorage.getItem("lang") || ((navigator.language || "").toLowerCase().startsWith("cs") ? "cs" : "en");
let group = "it";

function setLang(l) {
  lang = l; localStorage.setItem("lang", l); document.documentElement.lang = l;
  const b = $("#lang"); if (b) b.textContent = l === "cs" ? "EN" : "CZ";
  render();
}
function render() {
  const grid = $("#cards"); if (!grid) return;
  grid.innerHTML = S.filter(s => s.g === group).map((s, i) => {
    const [n, p, pts] = s[lang];
    return `<article class="row"><div class="n">${String(i + 1).padStart(2, "0")}</div><div><h3>${n}</h3><p>${p}</p></div>
<ul>${pts.map(x => `<li>${x}</li>`).join("")}</ul>
<div class="buy"><div><div class="price">${money(s, lang)}</div><div class="days">${T[lang].days(s.d)}</div></div>
<a class="btn" href="#order" data-pick="${s.id}">${T[lang].order}</a></div></article>`;
  }).join("");
  document.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.g === group));
  const sel = $("#product"), keep = sel.value;
  sel.innerHTML = S.map(s => `<option value="${s.id}">${s[lang][0]} · ${money(s, lang)}</option>`).join("");
  if (keep) sel.value = keep;
  summary();
}
function summary() {
  const s = S.find(x => x.id === $("#product").value) || S[0];
  $("#sum").innerHTML = `<span>${s[lang][0]}</span><span>${money(s, lang)} <small class="hint">${T[lang].vat}</small></span>`;
}
document.addEventListener("click", e => {
  const pick = e.target.closest("[data-pick]");
  if (pick) { $("#product").value = pick.dataset.pick; summary(); }
  const tab = e.target.closest(".tabs button");
  if (tab) { group = tab.dataset.g; render(); }
  if (e.target.id === "lang") setLang(lang === "cs" ? "en" : "cs");
});
document.addEventListener("DOMContentLoaded", () => {
  setLang(lang);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("section .head, section h2, .duo, .samples, .steps, .order form, .faq").forEach(el => { el.classList.add("reveal"); io.observe(el); });
  }
  const form = $("#orderForm"); if (!form) return;
  $("#product").addEventListener("change", summary);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(form), err = $("#err"), btn = $("#submit"), E = T[lang].errs;
    const body = { action: "create", lang, product: f.get("product"), name: (f.get("name") || "").trim(), email: (f.get("email") || "").trim(),
      brief: (f.get("brief") || "").trim(), link: (f.get("link") || "").trim(), website: f.get("website") || "", terms: !!f.get("terms"),
      source: new URLSearchParams(location.search).get("src") || "" };
    err.textContent = "";
    if (body.name.length < 2) return void (err.textContent = E.name);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(body.email)) return void (err.textContent = E.email);
    if (body.brief.length < 30) return void (err.textContent = E.brief);
    if (body.link && !/^https?:\/\//i.test(body.link)) return void (err.textContent = E.link);
    if (!body.terms) return void (err.textContent = E.terms);
    btn.disabled = true; btn.textContent = T[lang].sending;
    try {
      const r = await fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json();
      if (j.kind === "created") return void (location.href = "order.html#" + j.token);
      if (j.kind === "accepted") return void (location.href = "order.html");
      err.textContent = j.kind === "rate_limited" ? E.rate : (E[j.error] || E.server);
    } catch { err.textContent = E.server; }
    btn.disabled = false; btn.textContent = T[lang].send;
  });
});
