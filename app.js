(function () {
  "use strict";

  const DATA = window.GADGET_DATA;
  const STORAGE_KEY = "stg_users";
  const SESSION_KEY = "stg_session";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  // ---------- Navigazione ----------
  const views = ["home", "detail", "glossary", "account"];
  function showView(name) {
    views.forEach(v => {
      const el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("active", v === name);
    });
    $$(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === name));
    if (name === "account") renderAccount();
    if (name === "glossary") renderGlossary("");
  }

  $$(".nav-btn").forEach(b => b.addEventListener("click", () => showView(b.dataset.view)));
  $("#back-btn").addEventListener("click", () => showView("home"));

  // ---------- Home: categorie e cards ----------
  let activeCat = "all";
  function renderCategories() {
    const box = $("#categories");
    box.innerHTML = "";
    DATA.categories.forEach(c => {
      const chip = document.createElement("button");
      chip.className = "cat-chip" + (c.id === activeCat ? " active" : "");
      chip.textContent = c.name;
      chip.addEventListener("click", () => { activeCat = c.id; renderCategories(); renderCards($("#search").value); });
      box.appendChild(chip);
    });
  }

  function renderCards(query) {
    const box = $("#cards");
    box.innerHTML = "";
    const q = (query || "").toLowerCase().trim();
    DATA.gadgets
      .filter(g => activeCat === "all" || g.category === activeCat)
      .filter(g => !q || g.name.toLowerCase().includes(q) || g.short.toLowerCase().includes(q) || g.terms.some(t => t.toLowerCase().includes(q)))
      .forEach(g => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<h3>${escapeHtml(g.name)}</h3><p>${escapeHtml(g.short)}</p><span class="tag">${escapeHtml(g.category)}</span>`;
        card.addEventListener("click", () => showDetail(g.id));
        box.appendChild(card);
      });
    if (!box.children.length) box.innerHTML = "<p class='muted'>Nessun risultato.</p>";
  }

  $("#search").addEventListener("input", e => renderCards(e.target.value));

  // ---------- Dettaglio ----------
  function showDetail(id) {
    const g = DATA.gadgets.find(x => x.id === id);
    if (!g) return;
    const c = $("#detail-content");
    const ports = g.ports.map(p => `<li>${escapeHtml(p)}</li>`).join("");
    const prots = g.protocols.map(p => `<li>${escapeHtml(p)}</li>`).join("");
    const pins = g.pins.length
      ? `<table class="pin-table"><thead><tr><th>Pin</th><th>Significato</th></tr></thead><tbody>` +
        g.pins.map(p => `<tr><td>${escapeHtml(p.pin)}</td><td>${escapeHtml(p.meaning)}</td></tr>`).join("") +
        `</tbody></table>`
      : "<p class='muted'>Nessun pin (dispositivo wireless).</p>";
    const terms = g.terms.map(t => `<span class="tag" style="cursor:pointer" data-term="${escapeAttr(t)}">${escapeHtml(t)}</span>`).join(" ");
    c.innerHTML = `
      <div class="detail-card">
        <h2>${escapeHtml(g.name)}</h2>
        <p class="lead">${escapeHtml(g.description)}</p>
        <div class="section"><h3>Porte / Connettori</h3><ul>${ports}</ul></div>
        <div class="section"><h3>Protocolli e velocità</h3><ul>${prots}</ul></div>
        <div class="section"><h3>Pin e a cosa servono</h3>${pins}</div>
        <div class="section"><h3>Sigle presenti</h3><p>${terms}</p></div>
      </div>`;
    c.querySelectorAll("[data-term]").forEach(el => {
      el.addEventListener("click", () => {
        const t = DATA.glossary.find(x => x.term === el.dataset.term);
        if (t) alert(t.term + " — " + t.meaning);
      });
    });
    showView("detail");
  }

  // ---------- Glossario ----------
  function renderGlossary(query) {
    const box = $("#glossary-list");
    box.innerHTML = "";
    const q = (query || "").toLowerCase().trim();
    DATA.glossary
      .filter(x => !q || x.term.toLowerCase().includes(q) || x.meaning.toLowerCase().includes(q))
      .forEach(x => {
        const item = document.createElement("div");
        item.className = "glossary-item";
        item.innerHTML = `<h4>${escapeHtml(x.term)}</h4><p>${escapeHtml(x.meaning)}</p>`;
        item.addEventListener("click", () => item.classList.toggle("open"));
        box.appendChild(item);
      });
    if (!box.children.length) box.innerHTML = "<p class='muted'>Nessun risultato.</p>";
  }
  $("#glossary-search").addEventListener("input", e => renderGlossary(e.target.value));

  // ---------- Account (hash con bcrypt, solo client) ----------
  function getUsers() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch (e) { return []; }
  }
  function setUsers(u) { localStorage.setItem(STORAGE_KEY, JSON.stringify(u)); }
  function getSession() { return localStorage.getItem(SESSION_KEY); }
  function setSession(u) { if (u) localStorage.setItem(SESSION_KEY, u); else localStorage.removeItem(SESSION_KEY); }

  function renderAccount() {
    const area = $("#account-area");
    const session = getSession();
    if (session) {
      area.innerHTML = `
        <div class="detail-card">
          <p>Sei connesso come <strong>${escapeHtml(session)}</strong>.</p>
          <div class="form">
            <button id="logout-btn" class="secondary">Esci</button>
          </div>
        </div>`;
      $("#logout-btn").addEventListener("click", () => { setSession(null); renderAccount(); });
      return;
    }
    area.innerHTML = `
      <div class="detail-card">
        <h3>Registrati</h3>
        <form class="form" id="reg-form">
          <input type="text" id="reg-user" placeholder="Nome utente" required minlength="3">
          <input type="password" id="reg-pass" placeholder="Password (min 6)" required minlength="6">
          <button type="submit">Crea account</button>
          <div id="reg-msg" class="msg"></div>
        </form>
      </div>
      <div class="detail-card">
        <h3>Accedi</h3>
        <form class="form" id="login-form">
          <input type="text" id="login-user" placeholder="Nome utente" required>
          <input type="password" id="login-pass" placeholder="Password" required>
          <button type="submit">Accedi</button>
          <div id="login-msg" class="msg"></div>
        </form>
      </div>`;
    $("#reg-form").addEventListener("submit", async e => {
      e.preventDefault();
      const u = $("#reg-user").value.trim();
      const p = $("#reg-pass").value;
      const msg = $("#reg-msg");
      if (getUsers().some(x => x.username === u)) { msg.className = "msg err"; msg.textContent = "Utente già esistente."; return; }
      if (!window.bcrypt) { msg.className = "msg err"; msg.textContent = "Libreria bcrypt non caricata."; return; }
      try {
        const hash = await new Promise((resolve, reject) => {
          window.bcrypt.hash(p, 10, (err, h) => err ? reject(err) : resolve(h));
        });
        const users = getUsers();
        users.push({ username: u, hash: hash });
        setUsers(users);
        msg.className = "msg ok";
        msg.textContent = "Account creato. Ora accedi.";
      } catch (err) {
        msg.className = "msg err";
        msg.textContent = "Errore: " + err.message;
      }
    });
    $("#login-form").addEventListener("submit", async e => {
      e.preventDefault();
      const u = $("#login-user").value.trim();
      const p = $("#login-pass").value;
      const msg = $("#login-msg");
      const user = getUsers().find(x => x.username === u);
      if (!user) { msg.className = "msg err"; msg.textContent = "Utente non trovato."; return; }
      if (!window.bcrypt) { msg.className = "msg err"; msg.textContent = "Libreria bcrypt non caricata."; return; }
      try {
        const ok = await new Promise((resolve, reject) => {
          window.bcrypt.compare(p, user.hash, (err, r) => err ? reject(err) : resolve(r));
        });
        if (ok) { setSession(u); msg.className = "msg ok"; msg.textContent = "Accesso riuscito."; renderAccount(); }
        else { msg.className = "msg err"; msg.textContent = "Password errata."; }
      } catch (err) {
        msg.className = "msg err";
        msg.textContent = "Errore: " + err.message;
      }
    });
  }

  // ---------- Utility ----------
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function escapeAttr(s) { return String(s).replace(/"/g, "&quot;"); }

  // ---------- Init ----------
  renderCategories();
  renderCards("");
  showView("home");
})();