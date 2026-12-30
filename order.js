// Private order page. The secret token is in the URL fragment, so it is never sent in page requests or logs.
const API = "https://exwyxsfhfzwaxeionvkf.supabase.co/functions/v1/orders";
const L = {
  en: { steps: ["Received", "In progress", "Delivered", "Paid"], declined: "Declined", title: n => `Order #${n}`, msg: "Message from the studio", files: "Your files", dl: "Download",
    pay: "Payment", payText: (p, n) => `Please pay <b>${p}</b> plus VAT where it applies by bank transfer to Poradix s.r.o.<br>Czech account: <b>7873999011/5500</b><br>IBAN: <b>CZ79 5500 0000 0078 7399 9011</b><br>Payment reference: <b>${n}</b><br><span class="hint">A tax invoice is issued by Poradix s.r.o. after payment.</span>`,
    wait: "We have your brief. This page updates as work moves on; most orders are handled within a few hours.", none: "Order not found. Check that you opened the complete link.", save: "Save this link. It is the only way back to your order.", paid: "Paid. Thank you." },
  cs: { steps: ["Přijato", "Zpracovává se", "Dodáno", "Zaplaceno"], declined: "Odmítnuto", title: n => `Objednávka č. ${n}`, msg: "Zpráva od studia", files: "Vaše soubory", dl: "Stáhnout",
    pay: "Platba", payText: (p, n) => `Uhraďte prosím <b>${p}</b> plus DPH převodem na účet Poradix s.r.o.<br>Číslo účtu: <b>7873999011/5500</b><br>IBAN: <b>CZ79 5500 0000 0078 7399 9011</b><br>Variabilní symbol: <b>${n}</b><br><span class="hint">Daňový doklad vystaví Poradix s.r.o. po přijetí platby.</span>`,
    wait: "Zadání máme. Stránka se aktualizuje podle postupu práce; většinu objednávek vyřídíme během několika hodin.", none: "Objednávka nenalezena. Zkontrolujte, že jste otevřeli celý odkaz.", save: "Uložte si tento odkaz. Je to jediná cesta zpět k objednávce.", paid: "Zaplaceno. Děkujeme." },
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
async function load() {
  const box = document.querySelector("#box"), token = location.hash.slice(1);
  let lang = localStorage.getItem("lang") || "en", order = null;
  if (/^[A-Za-z0-9_-]{32,128}$/.test(token)) {
    try {
      const r = await fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "get", token }) });
      order = (await r.json()).order;
    } catch { /* shown as not found */ }
  }
  if (order) lang = order.lang;
  document.documentElement.lang = lang;
  const t = L[lang];
  if (!order) return void (box.innerHTML = `<p class="note">${t.none}</p>`);
  const price = order.currency === "CZK" ? `${Number(order.price).toLocaleString("cs-CZ")} Kč` : `$${Number(order.price)}`;
  const idx = ["received", "in_progress", "delivered", "paid"].indexOf(order.status);
  let h = `<p class="note">${t.save}</p><h1 style="margin-top:22px">${t.title(order.order_no)}</h1><p class="lead">${esc(order.product)} · ${price}</p>`;
  h += order.status === "declined" ? `<p class="panel"><b>${t.declined}</b></p>`
    : `<div class="status">${t.steps.map((s, i) => `<div class="${i <= idx ? "on" : ""}">${s}</div>`).join("")}</div>`;
  if (order.studio_message) h += `<div class="panel"><b>${t.msg}</b><p>${esc(order.studio_message)}</p></div>`;
  else if (order.status === "received") h += `<p class="panel">${t.wait}</p>`;
  if (order.files.length) h += `<div class="panel files"><b>${t.files}</b>${order.files.map((f, i) => `<a href="#" data-i="${i}">${esc(f.filename)}<span>${t.dl}</span></a>`).join("")}</div>`;
  if (order.status === "delivered") h += `<div class="panel"><b>${t.pay}</b><p>${t.payText(price, order.order_no)}</p></div>`;
  if (order.status === "paid") h += `<p class="panel">${t.paid}</p>`;
  box.innerHTML = h;
  box.addEventListener("click", e => {
    const a = e.target.closest("[data-i]"); if (!a) return;
    e.preventDefault();
    const f = order.files[+a.dataset.i], url = URL.createObjectURL(new Blob([f.content], { type: "text/plain;charset=utf-8" }));
    const d = Object.assign(document.createElement("a"), { href: url, download: f.filename });
    document.body.append(d); d.click(); d.remove(); URL.revokeObjectURL(url);
  });
}
document.addEventListener("DOMContentLoaded", load);
window.addEventListener("hashchange", () => location.reload());
