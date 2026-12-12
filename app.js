(() => {
  const C = window.COURSE;
  const $ = (s) => document.querySelector(s);
  const view = $("#view");
  const STORE = "uceni-v1";

  // ---------- Uložený postup (localStorage) ----------
  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
  let state = Object.assign({ boxes: {}, quizBest: {}, pomoDone: 0, lastChapter: null, lastTab: "theory" }, load());
  const save = () => localStorage.setItem(STORE, JSON.stringify(state));

  // ---------- Mini markdown ----------
  function md(src) {
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const inline = (s) => esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`(.+?)`/g, "<code>$1</code>");
    const lines = src.trim().split("\n");
    let out = "", list = null, para = [];
    const flushP = () => { if (para.length) { out += `<p>${inline(para.join(" "))}</p>`; para = []; } };
    const flushL = () => { if (list) { out += `</${list}>`; list = null; } };
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i].trim();
      let m;
      if (!l) { flushP(); flushL(); continue; }
      if ((m = l.match(/^(#{1,4})\s+(.*)/))) { flushP(); flushL(); const n = Math.max(2, m[1].length); out += `<h${n}>${inline(m[2])}</h${n}>`; continue; }
      if (l.startsWith(">")) { flushP(); flushL(); out += `<blockquote>${inline(l.replace(/^>\s?/, ""))}</blockquote>`; continue; }
      if (l.startsWith("|")) {
        flushP(); flushL();
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(lines[i].trim()); i++; }
        i--;
        const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        const body = rows.filter((r) => !/^\|[\s\-:|]+\|$/.test(r));
        out += "<table>" + body.map((r, k) => "<tr>" + cells(r).map((c) => k === 0 ? `<th>${inline(c)}</th>` : `<td>${inline(c)}</td>`).join("") + "</tr>").join("") + "</table>";
        continue;
      }
      if ((m = l.match(/^[-*]\s+(.*)/)) || (m = l.match(/^\d+[.)]\s+(.*)/))) {
        flushP();
        const type = /^\d/.test(l) ? "ol" : "ul";
        if (list !== type) { flushL(); out += `<${type}>`; list = type; }
        out += `<li>${inline(m[1])}</li>`;
        continue;
      }
      flushL(); para.push(l);
    }
    flushP(); flushL();
    return out;
  }

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Navigace ----------
  let current = { chapter: null, tab: "theory", global: null };

  function renderSidebar() {
    $("#courseTitle").textContent = C.title;
    document.title = C.title;
    $("#chapterList").innerHTML = C.chapters.map((ch, i) => {
      const known = ch.cards.filter((_, k) => (state.boxes[`${ch.id}:${k}`] || 0) >= 3).length;
      const best = state.quizBest[ch.id];
      const info = `${known}/${ch.cards.length}${best != null ? ` · ${best}%` : ""}`;
      return `<li><button class="chap" data-ch="${ch.id}"><span>${i + 1}. ${ch.title}</span><small>${info}</small></button></li>`;
    }).join("");
    document.querySelectorAll(".chap").forEach((b) => {
      const active = current.global ? b.dataset.global === current.global : b.dataset.ch === current.chapter;
      b.classList.toggle("active", active);
    });
  }

  function go(opts) {
    Object.assign(current, opts);
    if (current.chapter && !current.global) { state.lastChapter = current.chapter; state.lastTab = current.tab; save(); }
    $("#tabs").classList.toggle("hidden", !!current.global);
    document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === current.tab));
    $("#sidebar").classList.remove("open");
    renderSidebar();
    const ch = C.chapters.find((c) => c.id === current.chapter);
    if (current.global === "cards") return renderCards(C.chapters);
    if (current.global === "quiz") return renderQuiz(C.chapters, "all", 20);
    if (!ch) return;
    if (current.tab === "theory") view.innerHTML = `<article class="theory"><h2>${ch.title}</h2>${md(ch.theory)}</article>`;
    if (current.tab === "cards") renderCards([ch]);
    if (current.tab === "quiz") renderQuiz([ch], ch.id, 10);
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".chap");
    if (b) { b.dataset.global ? go({ global: b.dataset.global }) : go({ chapter: b.dataset.ch, global: null }); }
    const t = e.target.closest("#tabs button");
    if (t) go({ tab: t.dataset.tab, global: null });
  });
  $("#menuBtn").onclick = () => $("#sidebar").classList.toggle("open");
  $("#resetProgress").onclick = () => {
    if (confirm("Opravdu vymazat celý postup (kartičky i výsledky testů)?")) { state.boxes = {}; state.quizBest = {}; save(); go({}); }
  };

  // ---------- Kartičky (Leitnerův systém, krabičky 0–5) ----------
  // Neumím → krabička 0, Trochu → zůstává, Umím → +1.
  // Výběr: nižší krabička = vyšší šance, že kartička přijde.
  function renderCards(chapters) {
    const all = [];
    chapters.forEach((ch) => ch.cards.forEach((c, k) => all.push({ ...c, key: `${ch.id}:${k}`, chTitle: ch.title })));
    if (!all.length) { view.innerHTML = `<p class="meta">V této kapitole zatím nejsou kartičky.</p>`; return; }
    let last = null, seen = 0;

    const pick = () => {
      const pool = all.filter((c) => c.key !== last || all.length === 1);
      const weights = pool.map((c) => Math.pow(2, 5 - (state.boxes[c.key] || 0)));
      let r = Math.random() * weights.reduce((a, b) => a + b, 0);
      for (let i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) return pool[i]; }
      return pool[pool.length - 1];
    };

    const show = () => {
      const c = pick(); last = c.key;
      const counts = [0, 0, 0, 0, 0, 0];
      all.forEach((x) => counts[state.boxes[x.key] || 0]++);
      const mastered = all.filter((x) => (state.boxes[x.key] || 0) >= 3).length;
      view.innerHTML = `
        <div class="card-stage">
          <div class="meta">Umím ${mastered} z ${all.length} · tohle kolo ${seen}${chapters.length > 1 ? ` · <em>${c.chTitle}</em>` : ""}</div>
          <div class="flash" id="flash">
            <div class="flash-inner">
              <div class="face front"></div>
              <div class="face back"></div>
            </div>
          </div>
          <div class="card-btns" id="cbtns">
            <button class="btn ghost" id="flipBtn">Otočit (mezerník)</button>
          </div>
          <div class="boxes" title="Kolik kartiček je v jaké krabičce (0 = neumím, 5 = umím perfektně)">
            ${counts.map((n, i) => `<span>${i}: ${n}</span>`).join("")}
          </div>
        </div>`;
      $(".face.front").textContent = c.q;
      $(".face.back").textContent = c.a;
      $(".face.front").insertAdjacentHTML("beforeend", `<span class="hint">klikni pro otočení</span>`);
      const flip = () => {
        $("#flash").classList.add("flipped");
        $("#cbtns").innerHTML = `
          <button class="btn bad" data-r="0">Neumím (1)</button>
          <button class="btn ok" data-r="1">Trochu (2)</button>
          <button class="btn good" data-r="2">Umím (3)</button>`;
      };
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
      seen++; save(); renderSidebar(); show();
    };
    show();
  }
  let keyHandler = null;
  document.addEventListener("keydown", (e) => {
    if (current.tab === "cards" || current.global === "cards") keyHandler && keyHandler(e);
  });

  // ---------- Test ----------
  function renderQuiz(chapters, id, n) {
    const all = [];
    chapters.forEach((ch) => ch.quiz.forEach((q) => all.push(q)));
    if (!all.length) { view.innerHTML = `<p class="meta">V této kapitole zatím nejsou testové otázky.</p>`; return; }
    const start = (pool) => {
      const qs = shuffle(pool).slice(0, n).map((q) => {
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
            <h3></h3>
            <div id="opts"></div>
            <div id="after"></div>
          </div>`;
        view.querySelector("h3").textContent = q.q;
        const box = $("#opts");
        q.opts.forEach((o, k) => {
          const b = document.createElement("button");
          b.className = "opt"; b.textContent = `${"ABCDEF"[k]}) ${o}`;
          b.onclick = () => answer(k);
          box.appendChild(b);
        });
        const answer = (k) => {
          const btns = box.querySelectorAll(".opt");
          btns.forEach((b) => (b.disabled = true));
          btns[q.correct].classList.add("right");
          if (k === q.correct) score++; else { btns[k].classList.add("wrong"); wrong.push(q); }
          $("#after").innerHTML = `${q.explain ? `<div class="explain"></div>` : ""}<p><button class="btn" id="next">${i + 1 < qs.length ? "Další →" : "Výsledek"}</button></p>`;
          if (q.explain) $(".explain").textContent = (k === q.correct ? "✅ Správně. " : "❌ Špatně. ") + q.explain;
          $("#next").onclick = () => { i++; i < qs.length ? showQ() : result(); };
          $("#next").focus();
        };
      };
      const result = () => {
        const pct = Math.round((score / qs.length) * 100);
        if (pct > (state.quizBest[id] || 0) || state.quizBest[id] == null) state.quizBest[id] = Math.max(pct, state.quizBest[id] || 0);
        save(); renderSidebar();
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
        $("#again").onclick = () => start(all);
        if (wrong.length) $("#retry").onclick = () => start(wrong.map(({ opts, correct, ...q }) => q));
      };
      showQ();
    };
    start(all);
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
  function notify(text) {
    if ("Notification" in window && Notification.permission === "granted") new Notification(text);
  }
  function pomoRender() {
    $("#pomoTime").textContent = fmt(pomo.left);
    $("#pomoLabel").textContent = pomo.mode === "work" ? "Učení" : "Pauza";
    $("#pomodoro").className = `pomo ${pomo.mode}`;
    $("#pomoToggle").textContent = pomo.running ? "⏸" : "▶";
    $("#pomoCount").textContent = `🍅 ${state.pomoDone}`;
    document.title = pomo.running ? `${fmt(pomo.left)} ${pomo.mode === "work" ? "📖" : "☕"} – ${C.title}` : C.title;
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
  $("#pomoReset").onclick = () => {
    clearInterval(pomo.timer);
    pomo = { mode: "work", left: WORK, running: false, endAt: null, timer: null };
    pomoRender();
  };

  // ---------- Start ----------
  const first = C.chapters.find((c) => c.id === state.lastChapter) || C.chapters[0];
  go({ chapter: first && first.id, tab: state.lastTab || "theory" });
  pomoRender();
})();
