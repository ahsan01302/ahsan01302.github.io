// Ahsan Nadeem · portfolio. Plain JS, no dependencies.
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  /* ---------- clock, year, theme ---------- */
  const clock = $("#clock");
  const tick = () => {
    try { clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }).format(new Date()) + " PKT"; } catch (e) {}
  };
  tick(); setInterval(tick, 30000);
  $("#yr").textContent = new Date().getFullYear();
  $("#themeBtn").addEventListener("click", () => {
    const root = document.documentElement;
    const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    root.dataset.theme = cur === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  /* ---------- hero entrance: one fade and rise, small stagger ---------- */
  $$(".enter").forEach((el, i) => setTimeout(() => el.classList.add("is-in"), reduce ? 0 : 80 + i * 120));

  /* ---------- count-up for figures ---------- */
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduce || end === 0) { el.textContent = end.toFixed(dec); return; }
    const t0 = performance.now(), dur = 900;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      el.textContent = (end * easeOut(t)).toFixed(dec);
      if (t < 1) requestAnimationFrame(step);
    };
    el.textContent = (0).toFixed(dec);
    requestAnimationFrame(step);
  };

  /* ---------- reveal on scroll ---------- */
  const groups = [".signals .sig", ".sec__head", ".ask__form", ".work .card", ".evals__main", ".runs", ".repos li", ".manifest", ".contact h2", ".contact__row"];
  groups.forEach((sel) => $$(sel).forEach((el, i) => { el.classList.add("rv"); el.style.setProperty("--d", Math.min(i, 5)); }));
  $$(".audit__grid i").forEach((el, i) => el.style.setProperty("--i", i));

  const onReveal = (el) => {
    el.classList.add("is-in");
    $$("[data-count]", el).forEach(countUp);
    if (el.matches(".card--lead")) $(".audit", el).classList.add("is-in");
  };
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { onReveal(en.target); io.unobserve(en.target); } }), { rootMargin: "0px 0px -10% 0px" });
    $$(".rv").forEach((el) => io.observe(el));
  } else {
    $$(".rv").forEach(onReveal);
  }

  /* ---------- career trace: playhead sweeps 2014 → now, spans grow as it passes ---------- */
  const wf = $("#wf"), head = $(".wf__head", wf), rows = $$(".wf__row", wf);
  const placeHead = (pct) => {
    const track = $(".wf__track", rows[0]).getBoundingClientRect();
    const box = $(".wf__rows", wf).getBoundingClientRect();
    head.style.left = (track.left - box.left) + "px";
    head.style.transform = `translateX(${(track.width * pct) / 100}px)`;
  };
  const runTrace = () => {
    wf.classList.add("is-in");
    if (getComputedStyle(head).display === "none") return;
    head.style.transition = "none";
    placeHead(0);
    if (reduce) { placeHead(99.7); return; }
    head.getBoundingClientRect();
    head.style.transition = "transform 1.6s cubic-bezier(.22,1,.36,1)";
    placeHead(99.7);
  };
  if ("IntersectionObserver" in window && !reduce) {
    const tio = new IntersectionObserver(([en]) => { if (en.isIntersecting) { runTrace(); tio.disconnect(); } }, { rootMargin: "0px 0px -20% 0px" });
    tio.observe(wf);
  } else { runTrace(); }
  addEventListener("resize", () => { if (wf.classList.contains("is-in")) { head.style.transition = "none"; placeHead(99.7); } });

  const openSpan = (key, scroll) => {
    rows.forEach((r) => r.setAttribute("aria-expanded", String(r.dataset.span === key)));
    $$("[data-span-panel]").forEach((p) => {
      const on = p.dataset.spanPanel === key;
      if (on && p.hidden) { p.hidden = false; p.classList.remove("is-entering"); void p.offsetWidth; p.classList.add("is-entering"); }
      else if (!on) p.hidden = true;
    });
    if (scroll) $("#span-" + key).scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  };
  rows.forEach((r) => { r.setAttribute("aria-controls", "span-" + r.dataset.span); r.addEventListener("click", () => openSpan(r.dataset.span, true)); });

  /* ---------- hero: investigation replay ---------- */
  // Scenario A's answer is from a real run of log-intelligence-agent on its synthetic data;
  // the log lines are an illustrative excerpt. Scenario B shows the refusal path (2/2 in evals).
  const SCENARIOS = [
    {
      q: "What is causing payment failures at checkout?",
      lines: [
        [638, "12:04:49", "INFO", "checkout", "POST /api/checkout 200 182ms req=7f3a"],
        [639, "12:04:50", "INFO", "catalog", "GET /api/items?page=2 200 41ms"],
        [640, "12:04:51", "WARN", "payments", "stripe-proxy p99 latency 2140ms, budget 800ms"],
        [641, "12:04:52", "INFO", "auth", "token refreshed user=u_5821"],
        [642, "12:04:53", "ERROR", "payments", "stripe-proxy call failed: upstream timeout (4/5)", 1],
        [643, "12:04:54", "ERROR", "payments", "stripe-proxy call failed: upstream timeout (5/5)"],
        [644, "12:04:54", "ERROR", "payments", "circuit breaker OPEN for stripe-proxy after 5 consecutive failures", 1],
        [645, "12:04:55", "ERROR", "checkout", "POST /api/checkout 502 payment_unavailable req=81c0"],
        [646, "12:04:56", "INFO", "search", "GET /api/search?q=desk+lamp 200 63ms"],
        [647, "12:04:57", "ERROR", "checkout", "POST /api/checkout 502 payment_unavailable req=81d4"],
        [648, "12:04:58", "INFO", "catalog", "GET /api/items/8812 200 22ms"],
        [649, "12:05:24", "WARN", "payments", "circuit breaker half-open probe failed, staying OPEN", 1],
      ],
      answer: {
        state: "ok", head: "answered · confidence high", model: "ollama/qwen3:4b",
        title: "Payments circuit breaker is open",
        body: "The logs show a circuit breaker OPEN for stripe-proxy after 5 consecutive failures",
        cites: ["app.log:630-649"],
      },
    },
    {
      q: "What was our revenue this quarter?",
      lines: [
        [212, "09:12:03", "INFO", "auth", "login ok user=u_1290 method=password"],
        [213, "09:12:04", "INFO", "catalog", "GET /api/items?page=1 200 38ms"],
        [214, "09:12:06", "INFO", "checkout", "POST /api/cart 201 54ms req=2a91"],
        [215, "09:12:07", "WARN", "db", "slow query 912ms on orders_by_user"],
        [216, "09:12:09", "INFO", "search", "GET /api/search?q=chair 200 71ms"],
        [217, "09:12:10", "INFO", "payments", "charge succeeded req=2a95 latency=310ms"],
        [218, "09:12:12", "INFO", "worker", "email job sent template=receipt"],
        [219, "09:12:13", "INFO", "catalog", "GET /api/items/4471 200 19ms"],
        [220, "09:12:15", "INFO", "auth", "token refreshed user=u_1290"],
        [221, "09:12:16", "WARN", "worker", "retrying job 88f1 attempt=2"],
        [222, "09:12:18", "INFO", "checkout", "POST /api/checkout 200 205ms req=2a9c"],
        [223, "09:12:19", "INFO", "worker", "job 88f1 done in 1.8s"],
      ],
      answer: {
        state: "refused", head: "insufficient evidence", model: "ollama/qwen3:4b",
        title: "These logs don't answer that",
        body: "Nothing here records revenue, so it says so instead of guessing",
        cites: [],
      },
    },
  ];

  const inv = $("#inv"), logs = $("#invLogs"), qEl = $("#invQ"), ans = $("#invAns"), wires = $("#invWires");
  const stEl = $("#invState"), stTxt = $("#invStateTxt");
  let visible = true;
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(inv);
  const ready = async () => { while (!visible || document.hidden) await sleep(300); };
  const setState = (s, t) => { stEl.dataset.s = s; stTxt.textContent = t; };

  const renderLines = (sc) => {
    logs.innerHTML = sc.lines.map(([no, t, lv, svc, msg, cite]) =>
      `<div class="ln" data-cite="${cite ? 1 : 0}"><span class="ln__no">${no}</span><span class="ln__t">${t}</span><span class="ln__lv ${lv}">${lv}</span><span class="ln__svc">${svc}</span><span class="ln__msg">${esc(msg)}</span><span class="ln__tag">[${no}]</span></div>`).join("") +
      `<div class="scan"></div>`;
  };
  const renderAnswer = (a) => {
    ans.innerHTML = `<p class="ans__head ${a.state === "refused" ? "refused" : ""}"><span class="dot" aria-hidden="true"></span><span>${esc(a.head)}</span><span>${esc(a.model)}</span></p>
      <p class="ans__title">${esc(a.title)}</p><p class="ans__body">${esc(a.body)}</p>
      <p class="ans__cites">${a.cites.length ? "evidence " + a.cites.map((c) => `<span class="cite">${esc(c)}</span>`).join("") : "0 citations · nothing guessed"}</p>`;
  };
  const drawWires = (animate) => {
    const box = inv.getBoundingClientRect(), card = ans.getBoundingClientRect(), lbox = logs.getBoundingClientRect();
    const cited = $$(".ln.cited .ln__tag", logs);
    wires.innerHTML = "";
    cited.forEach((tag, i) => {
      const r = tag.getBoundingClientRect();
      if (r.bottom > lbox.bottom || r.top < lbox.top) return;
      // orthogonal route down the right margin, like a span in a trace view
      const sx = lbox.right - box.left, sy = r.top + r.height / 2 - box.top;
      const lane = sx + 4 + (cited.length - 1 - i) * 4;
      const ex = card.right - box.left, ey = card.top - box.top + 24 + i * 8;
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", `M${sx},${sy} H${lane - 3} Q${lane},${sy} ${lane},${sy + 3} V${ey - 3} Q${lane},${ey} ${lane - 3},${ey} H${ex}`);
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", sx); c.setAttribute("cy", sy); c.setAttribute("r", 2);
      wires.append(p, c);
      if (animate) {
        const len = p.getTotalLength();
        p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
        p.getBoundingClientRect();
        p.style.transitionDelay = i * 80 + "ms";
        p.style.strokeDashoffset = 0;
      }
    });
  };
  const showFinal = (sc) => {
    renderLines(sc); qEl.textContent = sc.q;
    $$(".ln", logs).forEach((l) => { l.classList.add("in"); if (l.dataset.cite === "1") l.classList.add("cited"); });
    renderAnswer(sc.answer); ans.classList.add("in");
    setState(sc.answer.state, sc.answer.state === "ok" ? "answered" : "refused");
    requestAnimationFrame(() => drawWires(false));
  };

  const play = async () => {
    for (let k = 0; ; k = (k + 1) % SCENARIOS.length) {
      const sc = SCENARIOS[k];
      await ready();
      // reset
      wires.innerHTML = ""; ans.classList.remove("in"); qEl.textContent = "";
      renderLines(sc); setState("busy", "reading question");
      inv.classList.add("is-typing");
      for (const ch of sc.q) { qEl.textContent += ch; await sleep(28 + Math.random() * 30); }
      await sleep(300);
      inv.classList.remove("is-typing");
      // stream the logs in
      setState("busy", "retrieving · bm25 + embeddings");
      const lines = $$(".ln", logs);
      for (const l of lines) { l.classList.add("in"); await sleep(70); }
      await sleep(250);
      // scan for evidence
      setState("busy", "checking evidence");
      const scan = $(".scan", logs);
      scan.style.opacity = 1;
      for (let i = 0; i < lines.length; i++) {
        scan.style.transform = `translateY(${i * 22}px)`;
        await sleep(130);
        if (lines[i].dataset.cite === "1") lines[i].classList.add("cited");
      }
      scan.style.opacity = 0;
      if (!sc.answer.cites.length) lines.forEach((l) => l.classList.add("dim"));
      await sleep(250);
      // answer and wires
      renderAnswer(sc.answer);
      ans.classList.add("in");
      setState(sc.answer.state, sc.answer.state === "ok" ? "answered" : "refused");
      await sleep(200);
      drawWires(true);
      await sleep(5200);
      ans.classList.remove("in"); wires.innerHTML = "";
      lines.forEach((l) => l.classList.remove("in"));
      await sleep(450);
    }
  };
  if (reduce) showFinal(SCENARIOS[0]); else setTimeout(play, 600);
  addEventListener("resize", () => { if (ans.classList.contains("in")) drawWires(false); });

  /* ---------- ask: BM25 over the portfolio's own facts ---------- */
  const DOCS = [
    ["Senior Software Engineer (AI & Automation) at CodeX since June 2026, in Islamabad.", "trace:codex"],
    ["Built and leads ImpairmentIQ, a production LLM agent pipeline that turns unstructured clinical reports into structured medical findings across 11 body-part modules.", "trace:codex"],
    ["Designed ImpairmentIQ's evaluation framework: ground-truth accuracy tests plus determinism audits; byte-identical output on 10 of 11 modules across repeated runs and zero false positives on the ground-truth set.", "work"],
    ["Delivered AI Log Intelligence at CodeX: an LLM system that parses log files, identifies root causes and recommends fixes.", "trace:codex"],
    ["Added a retrieval-augmented generation (RAG) layer with embeddings, a FAISS vector index and semantic search over logs and incident history.", "trace:codex"],
    ["Built an AI eBook generation pipeline, an agentic workflow from a single prompt to a finished book, running in production.", "work"],
    ["Wrote Playwright (Python) end-to-end test suites and integrated them into the CI/CD pipeline on the team's last two projects, so every release is tested automatically before deployment.", "trace:codex"],
    ["Designed backend services and REST APIs in FastAPI and Flask that connect LLM APIs with third-party and internal systems, deployed on AWS.", "trace:codex"],
    ["Introduced AI-assisted engineering (Claude Code CLI, OpenAI Codex, MCP servers) across the team and mentors engineers on three AI and automation projects: OSINT, AI eBook generation and ImpairmentIQ.", "work"],
    ["Built OSINT data-collection automations that gather, clean and structure open-source data for research and analysis.", "trace:codex"],
    ["Automation Developer at Huawei Pakistan from March 2022 to June 2026.", "trace:huawei"],
    ["At Huawei, delivered 30+ automation tools and dashboards across business domains, replacing repetitive manual work with reliable workflows.", "trace:huawei"],
    ["At Huawei, built end-to-end data pipelines (extract, clean, transform, then Excel, PDF or dashboard output) in Python, Pandas and SQL, producing management-ready reports.", "trace:huawei"],
    ["At Huawei, integrated MySQL databases and internal APIs into tools for business users and wrote the SQL queries and data models.", "trace:huawei"],
    ["At Huawei, built browser and desktop automation with Selenium, PyAutoGUI and win32, and document processing with OpenPyXL, xlsxwriter, PyPDF2, regex and Pillow.", "trace:huawei"],
    ["At Huawei, built Power BI and in-house BI dashboards with data modelling and DAX, tracking KPIs from MySQL, API and Excel sources.", "trace:huawei"],
    ["At Huawei, managed automation projects from requirements to delivery, coordinated stakeholders and introduced a weekly reporting process.", "trace:huawei"],
    ["Web Development Intern at Backendz in 2022: built and maintained company websites in HTML, CSS and JavaScript.", "trace:backendz"],
    ["BS Computer Science, Iqra University, Islamabad, 2017 to 2022. Final-year project: Natural Floor Prediction, an AI-based app.", "trace:iqra"],
    ["Intermediate in Computer Science, Punjab College, Islamabad, 2014 to 2016.", "trace:punjab"],
    ["Open-source log-intelligence-agent: root-cause hypotheses that cite exact log lines, hybrid BM25 and embeddings retrieval, Pydantic-validated output, prompt-injection defence, Angular UI, Docker Compose, local models via Ollama.", "oss"],
    ["Evaluation of log-intelligence-agent: hit@5 0.75, MRR 0.50 hybrid; 4 of 4 answered, 3 of 4 correct cause with cited root line, 2 of 2 refusals on unanswerable questions, 0 answers repeated a prompt injection.", "evals"],
    ["incident-triage-graph (in progress): a LangGraph triage agent that gathers evidence, forms cited hypotheses, asks a human when unsure and proposes a simulated fix only with approval; checkpoints in SQLite, live updates over SSE.", "oss"],
    ["Open-source contribution: pull request #4043 to DeepEval, the LLM evaluation framework, fixing DROP benchmark scoring that stripped decimal points, with 11 new test cases.", "oss"],
    ["LLMs used: Claude, Gemini and OpenAI. Builds AI agents, tool-using agents, agentic workflows, RAG, MCP servers and n8n flows; prompt engineering and structured output extraction.", "stack"],
    ["Languages: Python, JavaScript, SQL, HTML and CSS. Frameworks: FastAPI, Flask, Django. REST API design, Git and AWS deployment and production releases.", "stack"],
    ["Quality and test automation: Playwright (Python), Selenium, end-to-end testing, CI/CD-integrated test suites, regression and determinism testing, LLM evaluation against ground truth, accuracy measurement, production debugging.", "stack"],
    ["Data engineering: MySQL, ETL and data pipelines, data cleaning, Pandas, NumPy, OpenPyXL, xlsxwriter, PyPDF2, Power BI with DAX and data modelling.", "stack"],
    ["Automation and RPA: business process automation, scheduled reporting, Selenium, PyAutoGUI, win32, OpenCV, PyQt5, document processing.", "stack"],
    ["Spoken languages: English (professional), Urdu and Punjabi. Strengths: ownership, problem-solving, stakeholder communication.", "stack"],
    ["Based in Islamabad, Pakistan. Open to remote, hybrid and onsite roles in AI, LLM, automation and backend engineering. Email ahsannadeem700@gmail.com.", "contact"],
    ["4.5+ years of experience building production software, automation and Generative AI systems.", "top"],
  ];
  const LABEL = { "trace:codex": "career › codex", "trace:huawei": "career › huawei", "trace:backendz": "career › backendz", "trace:iqra": "career › iqra", "trace:punjab": "career › punjab", work: "work", oss: "open source", evals: "evals", stack: "stack", contact: "contact", top: "summary" };
  const STOP = new Set("a an and are as at be been by can did do does for from has have he him his how i in is it its of on or so that the their them they this to was what when where which who why will with you your about any ever know used use using worked work experience much many tell me there".split(" "));
  const ALIAS = { cicd: ["ci", "cd"], llms: ["llm"], tests: ["test"], testing: ["test"], automated: ["automation"], automate: ["automation"], e2e: ["end", "test"], k8s: ["kubernetes"], gpt: ["openai"], chatgpt: ["openai"], anthropic: ["claude"], postgres: ["postgresql"], js: ["javascript"], rpa: ["automation"], evaluate: ["evaluation"], evals: ["evaluation"], eval: ["evaluation"] };
  const stem = (w) => (w.length > 4 ? w.replace(/(ings|ing|ies|ed|es|s)$/, (m) => (m === "ies" ? "y" : "")) : w);
  const tok = (s) => s.toLowerCase().replace(/ci\/cd/g, "cicd").split(/[^a-z0-9#@.]+/).map((w) => w.replace(/^\.+|\.+$/g, "")).filter((w) => w && !STOP.has(w)).flatMap((w) => ALIAS[w] || [w]).map(stem);
  const D = DOCS.map(([t]) => tok(t));
  const avg = D.reduce((a, d) => a + d.length, 0) / D.length;
  const df = new Map();
  D.forEach((d) => new Set(d).forEach((w) => df.set(w, (df.get(w) || 0) + 1)));
  const idf = (w) => Math.log(1 + (D.length - (df.get(w) || 0) + 0.5) / ((df.get(w) || 0) + 0.5));
  const search = (q) => {
    const qt = [...new Set(tok(q))];
    if (!qt.length) return { qt, hits: [] };
    const k1 = 1.4, b = 0.75;
    const hits = D.map((d, i) => {
      let s = 0;
      qt.forEach((w) => { const f = d.filter((x) => x === w).length; if (f) s += idf(w) * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.length / avg)); });
      return { i, s };
    }).filter((h) => h.s > 1.2).sort((a, b) => b.s - a.s).slice(0, 3);
    return { qt, hits };
  };
  const highlight = (text, qt) => esc(text).replace(/[A-Za-z0-9#@.+]+/g, (w) => { const t = tok(w); return t.length && t.some((x) => qt.includes(x)) ? `<mark>${w}</mark>` : w; });
  const out = $("#askOut"), input = $("#askInput");
  const run = (q) => {
    q = q.trim();
    if (!q) { out.innerHTML = ""; return; }
    const t0 = performance.now();
    const { qt, hits } = search(q);
    const ms = (performance.now() - t0).toFixed(1);
    if (!hits.length) {
      out.innerHTML = `<div class="hit hit--none"><p class="hit__txt"><b>Insufficient evidence.</b> Nothing on this page supports an answer to “${esc(q)}”, so I won't guess. Try LLMs, RAG, Playwright, Huawei or evals, or <a href="mailto:ahsannadeem700@gmail.com">email me</a>.</p></div>`;
      return;
    }
    out.innerHTML = `<p class="ask__meta">${hits.length} cited result${hits.length > 1 ? "s" : ""} · bm25 over ${D.length} facts · ${ms} ms</p>` +
      hits.map((h, k) => {
        const [text, src] = DOCS[h.i];
        const anchor = src.startsWith("trace:") ? "#span-" + src.slice(6) : "#" + src;
        return `<div class="hit"><span class="hit__n">[${k + 1}]</span><p class="hit__txt">${highlight(text, qt)}</p><a class="hit__src" href="${anchor}" data-src="${src}">${LABEL[src]} →</a></div>`;
      }).join("");
  };
  $("#askForm").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); });
  let deb;
  input.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(() => run(input.value), 200); });
  $$("#askChips button").forEach((b) => b.addEventListener("click", () => { input.value = b.textContent; run(b.textContent); input.focus(); }));
  out.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-src]");
    if (a && a.dataset.src.startsWith("trace:")) { e.preventDefault(); openSpan(a.dataset.src.slice(6), true); }
  });
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (e.key === "/" && !typing) { e.preventDefault(); $("#ask").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); input.focus({ preventScroll: true }); }
    if (e.key === "Escape" && document.activeElement === input) { input.value = ""; run(""); input.blur(); }
  });

  /* ---------- copy email ---------- */
  const copyBtn = $("#copyBtn");
  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(copyBtn.dataset.copy); copyBtn.textContent = "Copied"; }
    catch (e) { copyBtn.textContent = copyBtn.dataset.copy; }
    setTimeout(() => (copyBtn.textContent = "Copy email"), 1800);
  });

  /* ---------- active nav link ---------- */
  if ("IntersectionObserver" in window) {
    const links = new Map($$(".nav__links a").map((a) => [a.getAttribute("href").slice(1), a]));
    const nav = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) links.forEach((a, id) => a.classList.toggle("is-on", id === en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) nav.observe(s); });
  }
})();
