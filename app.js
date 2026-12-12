(() => {
  const $ = (s) => document.querySelector(s);
  const view = $("#view");
  const STORE = "uceni-v2";

  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
  let state = Object.assign({ boxes: {}, quizBest: {}, pomoDone: 0, subject: null, lastChapter: {}, lastTab: "theory" }, load());
  const save = () => localStorage.setItem(STORE, JSON.stringify(state));

  let MANIFEST = null, SUBJECT = null, CHAPTERS = [], theoryCache = {}, drillCache = {};
  const current = { num: null, tab: "theory", global: null };

  // ---------- Mini markdown ----------
  function md(src) {
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const keepTags = (s) => s.replace(/&lt;(\/?(?:sub|sup|u|em|strong|b|i))&gt;/g, "<$1>");
    const inline = (s) => keepTags(esc(s))
      .replace(/!\[[^\]]*\]\(([^)]+)\)/g, "") // obrázky řeší blokový parser
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*(?!\s)([^*]+?)\*/g, "$1<em>$2</em>")
      .replace(/`(.+?)`/g, "<code>$1</code>");
    const lines = src.split("\n");
    let out = "", list = null, para = [];
    const flushP = () => { if (para.length) { out += `<p>${inline(para.join(" "))}</p>`; para = []; } };
    const flushL = () => { if (list) { out += `</${list}>`; list = null; } };
    const nextNonBlankIsListItem = (from) => {
      for (let j = from; j < lines.length; j++) {
        if (!lines[j].trim()) continue;
        return /^\s*([-*]|\d+[.)])\s+/.test(lines[j]);
      }
      return false;
    };
    for (let i = 0; i < lines.length; i++) {
      let l = lines[i].replace(/\s+$/, ""); let m;
      // prázdný řádek uvnitř seznamu (loose list) seznam neuzavře
      if (!l.trim()) { flushP(); if (!(list && nextNonBlankIsListItem(i + 1))) flushL(); continue; }
      if ((m = l.match(/^!\[[^\]]*\]\(([^)]+)\)/))) { flushP(); flushL(); out += `<p><img loading="lazy" src="${IMG_BASE + m[1].split("/").pop()}" alt=""></p>`; continue; }
      if ((m = l.match(/^(#{1,6})\s+(.*)/))) { flushP(); flushL(); const n = Math.min(4, Math.max(2, m[1].length)); out += `<h${n}>${inline(m[2])}</h${n}>`; continue; }
      if (l.trimStart().startsWith("|")) {
        flushP(); flushL(); const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(lines[i].trim()); i++; }
        i--;
        const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        const body = rows.filter((r) => !/^\|[\s\-:|]+\|$/.test(r));
        out += "<div class='tw'><table>" + body.map((r, k) => "<tr>" + cells(r).map((c) => k === 0 ? `<th>${inline(c)}</th>` : `<td>${inline(c)}</td>`).join("") + "</tr>").join("") + "</table></div>";
        continue;
      }
      if ((m = l.match(/^\s*[-*]\s+(.*)/)) || (m = l.match(/^\s*\d+[.)]\s+(.*)/))) {
        flushP(); const type = /^\s*\d/.test(l) ? "ol" : "ul";
        if (list !== type) { flushL(); out += `<${type}>`; list = type; }
        out += `<li>${inline(m[1])}</li>`; continue;
      }
      flushL(); para.push(l.trim());
    }
    flushP(); flushL();
    return out;
  }
  let IMG_BASE = "";

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const key = (num, i) => `${SUBJECT.id}:${num}:${i}`;

  // ---------- Načítání ----------
  async function fetchText(path) { const r = await fetch(path); if (!r.ok) throw new Error(path); return r.text(); }
  async function getTheory(ch) {
    if (!theoryCache[ch.file]) theoryCache[ch.file] = await fetchText(ch.file);
    return theoryCache[ch.file];
  }
  async function getDrill(ch) {
    if (!ch.drill) return { cards: [], quiz: [] };
    if (!drillCache[ch.drill]) drillCache[ch.drill] = JSON.parse(await fetchText(ch.drill));
    return drillCache[ch.drill];
  }

  // ---------- UI rámec ----------
  async function setSubject(id) {
    SUBJECT = MANIFEST.subjects.find((s) => s.id === id) || MANIFEST.subjects[0];
    state.subject = SUBJECT.id; save();
    CHAPTERS = SUBJECT.chapters;
    IMG_BASE = `content/${SUBJECT.id}/img/`;
    $("#subjectSel").value = SUBJECT.id;
    renderDownloads();
    const want = state.lastChapter[SUBJECT.id] || CHAPTERS[0].num;
    await go({ num: want, tab: state.lastTab || "theory", global: null });
  }

  function renderDownloads() {
    const d = SUBJECT.downloads || {};
    const s = SUBJECT.summary || null;
    const link = (href, label) => href ? `<a href="${href}" download>${label}</a>` : "";
    let html = "";
    if (s) {
      html += `<div class="dl-group"><div class="dl-head">⭐ Tematický souhrn (zkrácený)</div>` + [
        link(s.docx, "📄 Word (.docx)"),
        link(s.html, "🌐 Web (.html)"),
        link(s.md, "📝 Markdown (.md)"),
      ].filter(Boolean).join("") + `</div>`;
    }
    html += `<div class="dl-group"><div class="dl-head">Úplná verze (po otázkách)</div>` + [
      link(d.docx, "📄 Word (.docx)"),
      link(d.html, "🌐 Web (.html)"),
      link(d.md, "📝 Markdown (.md)"),
    ].filter(Boolean).join("") + `</div>`;
    $("#downloads").innerHTML = html;
  }

  async function renderSidebar() {
    const drills = await Promise.all(CHAPTERS.map(getDrill));
    $("#chapterList").innerHTML = CHAPTERS.map((ch, idx) => {
      const d = drills[idx]; const n = (d.cards || []).length;
      const known = (d.cards || []).filter((_, i) => (state.boxes[key(ch.num, i)] || 0) >= 3).length;
      const best = state.quizBest[`${SUBJECT.id}:${ch.num}`];
      const info = n ? `${known}/${n}${best != null ? ` · ${best}%` : ""}` : "";
      return `<li><button class="chap" data-num="${ch.num}"><span>${parseInt(ch.num)}. ${ch.short || ch.title}</span><small>${info}</small></button></li>`;
    }).join("");
    document.querySelectorAll(".chap").forEach((b) => {
      const active = current.global ? b.dataset.global === current.global : b.dataset.num === current.num;
      b.classList.toggle("active", active);
    });
  }

  async function go(opts) {
    Object.assign(current, opts);
    if (current.num && !current.global) { state.lastChapter[SUBJECT.id] = current.num; state.lastTab = current.tab; save(); }
    $("#tabs").classList.toggle("hidden", !!current.global);
    document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === current.tab));
    $("#sidebar").classList.remove("open");
    await renderSidebar();
    window.scrollTo(0, 0);
    view.innerHTML = `<p class="meta">Načítám…</p>`;
    try {
      if (current.global === "cards") return renderCards(await allCards());
      if (current.global === "quiz") return renderQuiz(await allQuiz(), `${SUBJECT.id}:all`, 20);
      const ch = CHAPTERS.find((c) => c.num === current.num); if (!ch) return;
      if (current.tab === "theory") { const t = await getTheory(ch); view.innerHTML = `<article class="theory">${md(t)}</article>`; }
      if (current.tab === "cards") { const d = await getDrill(ch); renderCards((d.cards || []).map((c, i) => ({ ...c, key: key(ch.num, i) }))); }
      if (current.tab === "quiz") { const d = await getDrill(ch); renderQuiz(d.quiz || [], `${SUBJECT.id}:${ch.num}`, 12); }
    } catch (e) { view.innerHTML = `<p class="meta">Nepodařilo se načíst obsah.<br><small>${e.message}</small></p>`; }
  }

  async function allCards() {
    const ds = await Promise.all(CHAPTERS.map(getDrill));
    const out = [];
    CHAPTERS.forEach((ch, idx) => (ds[idx].cards || []).forEach((c, i) => out.push({ ...c, key: key(ch.num, i), chTitle: ch.short || ch.title })));
    return out;
  }
  async function allQuiz() {
    const ds = await Promise.all(CHAPTERS.map(getDrill));
    const out = []; ds.forEach((d) => (d.quiz || []).forEach((q) => out.push(q))); return out;
  }

  // ---------- Kartičky (Leitner 0–5) ----------
  function renderCards(all) {
    if (!all.length) { view.innerHTML = `<p class="meta">Pro tuto část zatím nejsou kartičky.</p>`; return; }
    let last = null, seen = 0;
    const pick = () => {
      const pool = all.filter((c) => c.key !== last || all.length === 1);
      const w = pool.map((c) => Math.pow(2, 5 - (state.boxes[c.key] || 0)));
      let r = Math.random() * w.reduce((a, b) => a + b, 0);
      for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; }
      return pool[pool.length - 1];
    };
    const show = () => {
      const c = pick(); last = c.key;
      const counts = [0, 0, 0, 0, 0, 0];
      all.forEach((x) => counts[state.boxes[x.key] || 0]++);
      const mastered = all.filter((x) => (state.boxes[x.key] || 0) >= 3).length;
      view.innerHTML = `
        <div class="card-stage">
          <div class="meta">Umím ${mastered} z ${all.length} · tohle kolo ${seen}${c.chTitle ? ` · <em>${c.chTitle}</em>` : ""}</div>
          <div class="flash" id="flash"><div class="flash-inner">
            <div class="face front"></div><div class="face back"></div>
          </div></div>
          <div class="card-btns" id="cbtns"><button class="btn ghost" id="flipBtn">Otočit (mezerník)</button></div>
          <div class="boxes" title="Rozdělení kartiček do krabiček 0–5 (0 = neumím)">
            ${counts.map((n, i) => `<span>${i}: ${n}</span>`).join("")}
          </div>
        </div>`;
      $(".face.front").innerHTML = mdCard(c.q) + `<span class="hint">klikni pro otočení</span>`;
      $(".face.back").innerHTML = mdCard(c.a);
      const flip = () => { $("#flash").classList.add("flipped"); $("#cbtns").innerHTML = `
        <button class="btn bad" data-r="0">Neumím (1)</button>
        <button class="btn ok" data-r="1">Trochu (2)</button>
        <button class="btn good" data-r="2">Umím (3)</button>`; };
      $("#flash").onclick = () => $("#flash").classList.contains("flipped") ? $("#flash").classList.remove("flipped") : flip();
      $("#flipBtn").onclick = flip;
      $("#cbtns").onclick = (e) => { const r = e.target.dataset.r; if (r != null) rate(c, +r); };
      keyHandler = (e) => {
        if (e.code === "Space") { e.preventDefault(); flip(); }
        if ($("#flash").classList.contains("flipped") && ["1", "2", "3"].includes(e.key)) rate(c, +e.key - 1);
      };
    };
    const rate = (c, r) => {
      const b = state.boxes[c.key] || 0;
      state.boxes[c.key] = r === 0 ? 0 : r === 1 ? Math.max(1, b) : Math.min(5, b + 1);
      seen++; save(); show();
    };
    show();
  }
  const mdCard = (t) => md(String(t)).replace(/^<p>|<\/p>$/g, "");
  let keyHandler = null;
  document.addEventListener("keydown", (e) => { if (current.tab === "cards" || current.global === "cards") keyHandler && keyHandler(e); });

  // ---------- Test ----------
  function renderQuiz(pool, id, n) {
    if (!pool.length) { view.innerHTML = `<p class="meta">Pro tuto část zatím nejsou testové otázky.</p>`; return; }
    const start = (src) => {
      const qs = shuffle(src).slice(0, n).map((q) => {
        const order = shuffle(q.options.map((_, i) => i));
        return { ...q, opts: order.map((i) => q.options[i]), correct: order.indexOf(q.answer) };
      });
      let i = 0, score = 0; const wrong = [];
      const showQ = () => {
        const q = qs[i];
        view.innerHTML = `
          <div class="progress"><div style="width:${(i / qs.length) * 100}%"></div></div>
          <div class="q">
            <div class="meta" style="text-align:left">Otázka ${i + 1} / ${qs.length}</div>
            <h3></h3><div id="opts"></div><div id="after"></div>
          </div>`;
        view.querySelector("h3").innerHTML = mdCard(q.q);
        const box = $("#opts");
        q.opts.forEach((o, k) => {
          const b = document.createElement("button");
          b.className = "opt"; b.innerHTML = `<b>${"ABCDEF"[k]})</b> ` + mdCard(o);
          b.onclick = () => answer(k); box.appendChild(b);
        });
        const answer = (k) => {
          box.querySelectorAll(".opt").forEach((b) => (b.disabled = true));
          const btns = box.querySelectorAll(".opt");
          btns[q.correct].classList.add("right");
          if (k === q.correct) score++; else { btns[k].classList.add("wrong"); wrong.push(q); }
          $("#after").innerHTML = `${q.explain ? `<div class="explain"></div>` : ""}<p><button class="btn" id="next">${i + 1 < qs.length ? "Další →" : "Výsledek"}</button></p>`;
          if (q.explain) $(".explain").innerHTML = (k === q.correct ? "✅ Správně. " : "❌ Špatně. ") + mdCard(q.explain);
          $("#next").onclick = () => { i++; i < qs.length ? showQ() : result(); };
          $("#next").focus();
        };
      };
      const result = () => {
        const pct = Math.round((score / qs.length) * 100);
        const prev = state.quizBest[id] || 0;
        if (pct > prev) state.quizBest[id] = pct;
        save();
        const msg = pct === 100 ? "Perfektní! 🎉" : pct >= 80 ? "Super, skoro tam! 💪" : pct >= 50 ? "Dobrý základ, zopakuj si chyby." : "Nevadí, projdi teorii a kartičky a zkus to znovu.";
        view.innerHTML = `
          <div class="q result">
            <div class="big">${pct} %</div>
            <p>${score} z ${qs.length} správně. ${msg}</p>
            <p>
              <button class="btn good" id="again">Nový test</button>
              ${wrong.length ? `<button class="btn bad" id="retry">Zopakovat chyby (${wrong.length})</button>` : ""}
            </p>
          </div>`;
        $("#again").onclick = () => start(pool);
        if (wrong.length) $("#retry").onclick = () => start(wrong.map(({ opts, correct, ...q }) => q));
      };
      showQ();
    };
    start(pool);
  }

  // ---------- Pomodoro 20 / 5 ----------
  const WORK = 20 * 60, BREAK = 5 * 60;
  let pomo = { mode: "work", left: WORK, running: false, endAt: null, timer: null };
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.35, 0.7].forEach((t) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.25, ctx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.3);
        o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3);
      });
    } catch {}
  }
  const notify = (t) => { if ("Notification" in window && Notification.permission === "granted") new Notification(t); };
  function pomoRender() {
    $("#pomoTime").textContent = fmt(pomo.left);
    $("#pomoLabel").textContent = pomo.mode === "work" ? "Učení" : "Pauza";
    $("#pomodoro").className = `pomo ${pomo.mode}`;
    $("#pomoToggle").textContent = pomo.running ? "⏸" : "▶";
    $("#pomoCount").textContent = `🍅 ${state.pomoDone}`;
    document.title = pomo.running ? `${fmt(pomo.left)} ${pomo.mode === "work" ? "📖" : "☕"} – Učení` : "Učení";
  }
  function tick() {
    pomo.left = Math.max(0, Math.round((pomo.endAt - Date.now()) / 1000));
    if (pomo.left === 0) {
      beep();
      if (pomo.mode === "work") { state.pomoDone++; save(); pomo.mode = "break"; pomo.left = BREAK; notify("Pauza! ☕ 5 minut odpočinek."); }
      else { pomo.mode = "work"; pomo.left = WORK; notify("Zpátky k učení 📖 (20 minut)"); }
      pomo.endAt = Date.now() + pomo.left * 1000;
    }
    pomoRender();
  }
  $("#pomoToggle").onclick = () => {
    if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
    if (pomo.running) { clearInterval(pomo.timer); pomo.running = false; }
    else { pomo.endAt = Date.now() + pomo.left * 1000; pomo.timer = setInterval(tick, 500); pomo.running = true; }
    pomoRender();
  };
  $("#pomoReset").onclick = () => { clearInterval(pomo.timer); pomo = { mode: "work", left: WORK, running: false, endAt: null, timer: null }; pomoRender(); };

  // ---------- Události ----------
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".chap");
    if (b) b.dataset.global ? go({ global: b.dataset.global }) : go({ num: b.dataset.num, global: null });
    const t = e.target.closest("#tabs button");
    if (t) go({ tab: t.dataset.tab, global: null });
  });
  $("#subjectSel").onchange = (e) => setSubject(e.target.value);
  $("#menuBtn").onclick = () => $("#sidebar").classList.toggle("open");
  $("#resetProgress").onclick = () => { if (confirm("Opravdu vymazat celý postup (kartičky i výsledky testů) ve všech předmětech?")) { state.boxes = {}; state.quizBest = {}; save(); go({}); } };

  // ---------- Start ----------
  (async () => {
    try {
      MANIFEST = JSON.parse(await fetchText("content/manifest.json"));
    } catch {
      view.innerHTML = `<p class="meta">Obsah se nepodařilo načíst. Otevři stránku přes webový server (ne jako soubor), nebo nasaď na GitHub Pages.</p>`; return;
    }
    $("#subjectSel").innerHTML = MANIFEST.subjects.map((s) => `<option value="${s.id}">${s.label}</option>`).join("");
    pomoRender();
    await setSubject(state.subject || MANIFEST.subjects[0].id);
  })();
})();
