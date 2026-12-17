// Ahsan Nadeem · portfolio. Plain JS, no dependencies.
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const EMAIL = "ahsannadeem700@gmail.com";

  /* ---------- clock, year, theme ---------- */
  const clock = $("#clock");
  const tick = () => { try { clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }).format(new Date()) + " local"; } catch (e) {} };
  tick(); setInterval(tick, 30000);
  $("#yr").textContent = new Date().getFullYear();
  $("#themeBtn").addEventListener("click", () => {
    const root = document.documentElement;
    const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    root.dataset.theme = cur === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  /* ---------- entrances and count-ups ---------- */
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduce || end === 0) { el.textContent = end.toFixed(dec); return; }
    const t0 = performance.now(), dur = 900;
    const step = (now) => { const t = Math.min(1, (now - t0) / dur); el.textContent = (end * easeOut(t)).toFixed(dec); if (t < 1) requestAnimationFrame(step); };
    el.textContent = (0).toFixed(dec);
    requestAnimationFrame(step);
  };
  $$(".enter").forEach((el, i) => setTimeout(() => { el.classList.add("is-in"); $$("[data-count]", el).forEach(countUp); }, reduce ? 0 : 80 + i * 110));

  [".cv-grid i", ".bars i"].forEach((sel) => $$(".proj").forEach((p) => $$(sel, p).forEach((el, i) => el.style.setProperty("--i", i))));
  $$(".proj").forEach((p) => $$(".cover-flow i, .cover-graph i", p).forEach((el, i) => el.style.setProperty("--i", i)));
  $$(".rtm i.on").forEach((el, i) => el.style.setProperty("--i", i));

  const groups = [".hl", ".eyebrow", ".sec h2", ".ex", ".demo__txt", ".inv", ".job", ".filters", ".proj", ".ms", ".cta", ".sk", ".ask", ".contact__info", ".form"];
  groups.forEach((sel) => $$(sel).forEach((el, i) => { el.classList.add("rv"); el.style.setProperty("--d", Math.min(i, 5)); }));
  const onReveal = (el) => { el.classList.add("is-in"); $$("[data-count]", el).forEach(countUp); };
  let io = null;
  if ("IntersectionObserver" in window && !reduce) {
    io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { onReveal(en.target); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach((el) => io.observe(el));
  } else { $$(".rv").forEach(onReveal); }

  /* ---------- project filters ---------- */
  const fBtns = $$(".filters button");
  fBtns.forEach((b) => b.addEventListener("click", () => {
    fBtns.forEach((x) => x.classList.toggle("is-on", x === b));
    $$(".proj").forEach((p) => {
      const show = b.dataset.f === "all" || p.dataset.k === b.dataset.f;
      p.classList.toggle("is-hidden", !show);
      if (show) { p.classList.remove("is-shown"); void p.offsetWidth; p.classList.add("is-shown", "is-in"); }
    });
  }));

  /* ---------- milestones: arrow buttons scroll one card ---------- */
  const track = $("#msTrack"), prev = $("#msPrev"), next = $("#msNext");
  const msUpdate = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max;
  };
  let msIdx = 0;
  const msStep = (dir) => {
    const cards = $$(".ms", track);
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const last = Math.round((track.scrollWidth - track.clientWidth) / step);
    msIdx = Math.max(0, Math.min(last, msIdx + dir));
    track.scrollTo({ left: msIdx * step, behavior: reduce ? "auto" : "smooth" });
  };
  prev.addEventListener("click", () => msStep(-1));
  next.addEventListener("click", () => msStep(1));
  track.addEventListener("scroll", msUpdate, { passive: true });
  const msSync = () => { const c = $$(".ms", track); msIdx = Math.round(track.scrollLeft / (c[1].offsetLeft - c[0].offsetLeft)); };
  track.addEventListener("scrollend", msSync); track.addEventListener("touchend", () => setTimeout(msSync, 400), { passive: true });
  track.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); msStep(1); } if (e.key === "ArrowLeft") { e.preventDefault(); msStep(-1); } });
  addEventListener("resize", msUpdate); msUpdate();

  /* ---------- pill nav: active section ---------- */
  const links = new Map($$(".pill nav a").map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const nav = new IntersectionObserver((es) => es.forEach((en) => {
      const id = en.target.id === "milestones" ? "projects" : en.target.id;
      if (!en.isIntersecting) return;
      links.forEach((a, k) => a.classList.toggle("is-on", k === id));
      const on = links.get(id), bar = on && on.parentElement;
      if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    }), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) nav.observe(s); });
    const msSec = document.getElementById("milestones"); if (msSec) nav.observe(msSec);
  }

  /* ---------- demo: log agent investigation replay ---------- */
  // Scenario A's answer comes from a real run of log-intelligence-agent on its synthetic data;
  // the log lines are an illustrative excerpt. Scenario B shows the refusal path.
  const SCENARIOS = [
    {
      q: "What is causing payment failures at checkout?",
      lines: [
        [638, "INFO", "checkout", "POST /api/checkout 200 182ms req=7f3a"],
        [639, "INFO", "catalog", "GET /api/items?page=2 200 41ms"],
        [640, "WARN", "payments", "stripe-proxy p99 latency 2140ms, budget 800ms"],
        [641, "INFO", "auth", "token refreshed user=u_5821"],
        [642, "ERROR", "payments", "stripe-proxy call failed: upstream timeout (4/5)", 1],
        [643, "ERROR", "payments", "stripe-proxy call failed: upstream timeout (5/5)"],
        [644, "ERROR", "payments", "circuit breaker OPEN for stripe-proxy after 5 consecutive failures", 1],
        [645, "ERROR", "checkout", "POST /api/checkout 502 payment_unavailable req=81c0"],
        [646, "INFO", "search", "GET /api/search?q=desk+lamp 200 63ms"],
        [647, "WARN", "payments", "circuit breaker half-open probe failed, staying OPEN", 1],
      ],
      answer: { state: "ok", head: "answered · confidence high", model: "ollama/qwen3:4b", title: "Payments circuit breaker is open", body: "The logs show a circuit breaker OPEN for stripe-proxy after 5 consecutive failures", cites: ["app.log:630-649"] },
    },
    {
      q: "What was our revenue this quarter?",
      lines: [
        [212, "INFO", "auth", "login ok user=u_1290 method=password"],
        [213, "INFO", "catalog", "GET /api/items?page=1 200 38ms"],
        [214, "INFO", "checkout", "POST /api/cart 201 54ms req=2a91"],
        [215, "WARN", "db", "slow query 912ms on orders_by_user"],
        [216, "INFO", "search", "GET /api/search?q=chair 200 71ms"],
        [217, "INFO", "payments", "charge succeeded req=2a95 latency=310ms"],
        [218, "INFO", "worker", "email job sent template=receipt"],
        [219, "INFO", "catalog", "GET /api/items/4471 200 19ms"],
        [220, "WARN", "worker", "retrying job 88f1 attempt=2"],
        [221, "INFO", "worker", "job 88f1 done in 1.8s"],
      ],
      answer: { state: "refused", head: "insufficient evidence", model: "ollama/qwen3:4b", title: "These logs don't answer that", body: "Nothing here records revenue, so it says so instead of guessing", cites: [] },
    },
  ];
  const inv = $("#inv"), logs = $("#invLogs"), qEl = $("#invQ"), ans = $("#invAns"), wires = $("#invWires");
  const stEl = $("#invState"), stTxt = $("#invStateTxt");
  let visible = false, started = false;
  const start = () => { if (started) return; started = true; if (reduce) showFinal(SCENARIOS[0]); else play(); };
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { threshold: 0.35 }).observe(inv); else visible = true;
  const ready = async () => { while (!visible || document.hidden) await sleep(300); };
  const setState = (s, t) => { stEl.dataset.s = s; stTxt.textContent = t; };
  const renderLines = (sc) => {
    logs.innerHTML = sc.lines.map(([no, lv, svc, msg, cite]) =>
      `<div class="ln" data-cite="${cite ? 1 : 0}"><span class="ln__no">${no}</span><span class="ln__lv ${lv}">${lv}</span><span class="ln__svc">${svc}</span><span class="ln__msg">${esc(msg)}</span><span class="ln__tag">[${no}]</span></div>`).join("") + `<div class="scan"></div>`;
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
      const sx = lbox.right - box.left, sy = r.top + r.height / 2 - box.top;
      const lane = sx + 4 + (cited.length - 1 - i) * 4;
      const ex = card.right - box.left, ey = card.top - box.top + 24 + i * 8;
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", `M${sx},${sy} H${lane - 3} Q${lane},${sy} ${lane},${sy + 3} V${ey - 3} Q${lane},${ey} ${lane - 3},${ey} H${ex}`);
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", sx); c.setAttribute("cy", sy); c.setAttribute("r", 2);
      wires.append(p, c);
      if (animate) { const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = len; p.getBoundingClientRect(); p.style.transitionDelay = i * 80 + "ms"; p.style.strokeDashoffset = 0; }
    });
  };
  const showFinal = (sc) => {
    renderLines(sc); qEl.textContent = sc.q;
    $$(".ln", logs).forEach((l) => { l.classList.add("in"); if (l.dataset.cite === "1") l.classList.add("cited"); });
    renderAnswer(sc.answer); ans.classList.add("in"); setState("ok", "answered");
    requestAnimationFrame(() => drawWires(false));
  };
  const play = async () => {
    for (let k = 0; ; k = (k + 1) % SCENARIOS.length) {
      const sc = SCENARIOS[k];
      await ready();
      wires.innerHTML = ""; ans.classList.remove("in"); qEl.textContent = "";
      renderLines(sc); setState("busy", "reading question");
      inv.classList.add("is-typing");
      for (const ch of sc.q) { qEl.textContent += ch; await sleep(28 + Math.random() * 30); }
      await sleep(300); inv.classList.remove("is-typing");
      setState("busy", "retrieving");
      const lines = $$(".ln", logs);
      for (const l of lines) { l.classList.add("in"); await sleep(70); }
      await sleep(250);
      setState("busy", "checking evidence");
      const scan = $(".scan", logs); scan.style.opacity = 1;
      for (let i = 0; i < lines.length; i++) { scan.style.transform = `translateY(${i * 22}px)`; await sleep(130); if (lines[i].dataset.cite === "1") lines[i].classList.add("cited"); }
      scan.style.opacity = 0;
      if (!sc.answer.cites.length) lines.forEach((l) => l.classList.add("dim"));
      await sleep(250);
      renderAnswer(sc.answer); ans.classList.add("in");
      setState(sc.answer.state, sc.answer.state === "ok" ? "answered" : "refused");
      await sleep(200); drawWires(true);
      await sleep(5200);
      ans.classList.remove("in"); wires.innerHTML = ""; lines.forEach((l) => l.classList.remove("in"));
      await sleep(450);
    }
  };
  if (!("IntersectionObserver" in window)) start();
  addEventListener("resize", () => { if (ans.classList.contains("in")) drawWires(false); });

  /* ---------- skill search: BM25 over the page's own facts, with sources ---------- */
  const DOCS = [
    ["Senior Software Engineer (AI & Automation) at CodeX since June 2026, in Islamabad.", "experience"],
    ["Built and leads ImpairmentIQ, a production LLM agent pipeline that turns unstructured clinical reports into structured medical findings across 11 body-part modules.", "projects"],
    ["Designed ImpairmentIQ's evaluation framework: ground-truth accuracy tests plus determinism audits; byte-identical output on 10 of 11 modules across repeated runs and zero false positives on the ground-truth set.", "experience"],
    ["Added a retrieval-augmented generation (RAG) layer with embeddings, a FAISS vector index and semantic search over logs and incident history.", "experience"],
    ["Built an AI eBook generation pipeline, an agentic workflow from a single prompt to a finished book, running in production.", "projects"],
    ["Wrote Playwright (Python) end-to-end test suites and integrated them into the CI/CD pipeline on the team's last two projects, so every release is tested automatically before deployment.", "experience"],
    ["Designed backend services and REST APIs in FastAPI and Flask that connect LLM APIs with third-party and internal systems, deployed on AWS.", "experience"],
    ["Introduced AI-assisted engineering (Claude Code CLI, OpenAI Codex, MCP servers) across the team and mentors engineers on three AI and automation projects: OSINT, AI eBook generation and ImpairmentIQ.", "experience"],
    ["Built OSINT data-collection automations that gather, clean and structure open-source data for research and analysis.", "experience"],
    ["Automation Developer at Huawei Pakistan from March 2022 to June 2026.", "experience"],
    ["At Huawei, delivered 30+ automation tools and dashboards across business domains, replacing repetitive manual work with reliable workflows.", "experience"],
    ["At Huawei, built end-to-end data pipelines (extract, clean, transform, then Excel, PDF or dashboard output) in Python, Pandas and SQL, producing management-ready reports.", "experience"],
    ["At Huawei, integrated MySQL databases and internal APIs into tools for business users and wrote the SQL queries and data models.", "experience"],
    ["At Huawei, built browser and desktop automation with Selenium, PyAutoGUI and win32, and document processing with OpenPyXL, xlsxwriter, PyPDF2, regex and Pillow.", "experience"],
    ["At Huawei, built Power BI and in-house BI dashboards with data modelling and DAX, tracking KPIs from MySQL, API and Excel sources.", "experience"],
    ["Web Development Intern at Backendz in 2022: built and maintained company websites in HTML, CSS and JavaScript.", "experience"],
    ["BS Computer Science, Iqra University, Islamabad, 2017 to 2022. Final-year project: Natural Floor Prediction, an AI-based app.", "experience"],
    ["Course: Power BI for Business Intelligence (Cohort 17) at AnalytixCamp 365 Bootcamp, certificate of participation issued September 2026.", "experience"],
    ["Personal learning project, open source: log-intelligence-agent: root-cause hypotheses that cite exact log lines, hybrid BM25 and embeddings retrieval, Pydantic-validated output, prompt-injection defence, Angular UI, Docker Compose, local models via Ollama.", "projects"],
    ["Evaluation of log-intelligence-agent: hit@5 0.75, MRR 0.50; 3 of 4 correct causes with cited root line, 2 of 2 refusals on unanswerable questions, 0 answers repeated a prompt injection.", "projects"],
    ["Personal learning project, open source: incident-triage-graph: a LangGraph triage agent built on log-intelligence-agent that gathers evidence, forms cited hypotheses, asks a human when unsure and proposes a simulated fix only with approval; checkpointed runs, live SSE UI in Angular, plain-language incident report, Docker Compose, local models via Ollama.", "projects"],
    ["Evaluation of incident-triage-graph: 4 of 4 correct causes each citing the root line, 2 of 2 refusals on unanswerable alerts, 0 runs repeated a planted prompt injection.", "projects"],
    ["Open-source contribution: pull request #4043 to DeepEval, the LLM evaluation framework, fixing DROP benchmark scoring that stripped decimal points, with 11 new test cases.", "projects"],
    ["LLMs used: Claude, Gemini and OpenAI. Builds AI agents, tool-using agents, agentic workflows, RAG, MCP servers and n8n flows; prompt engineering and structured output extraction.", "skills"],
    ["Languages and frameworks: Python, JavaScript, SQL, HTML and CSS; FastAPI, Flask, Django; REST API design, Git, AWS deployment.", "skills"],
    ["Quality and test automation: Playwright (Python), Selenium, end-to-end testing, CI/CD test suites, regression and determinism testing, LLM evaluation against ground truth.", "skills"],
    ["Data engineering and automation: MySQL, ETL pipelines, Pandas, NumPy, OpenPyXL, PyPDF2, Power BI with DAX, PyAutoGUI, OpenCV, PyQt5.", "skills"],
    ["Spoken languages: English (professional), Urdu and Punjabi.", "skills"],
    ["Managed end-to-end QA (quality assurance) on a CodeX project with 240+ test cases before deployment: helped define the test plan, broke requirements into test scenarios and step-by-step test cases, organised test suites and kept a requirements traceability matrix (RTM) for full coverage.", "projects"],
    ["QA execution: integration testing across services, end-to-end E2E testing of user workflows and coordinating user acceptance testing (UAT) before release, while developers owned unit testing.", "projects"],
    ["On every build: smoke testing for stability, sanity testing for targeted fixes and regression testing; monitored test coverage and worked to remove flaky tests from the pipeline. Mostly black-box testing, with white-box testing where logic needed it.", "projects"],
    ["AI-assisted QA with Claude: used Claude to turn requirements into test cases, write integration and end-to-end test scripts, draft bug reports and review the traceability matrix and test suites for coverage gaps.", "projects"],
    ["Defect management: logged bugs with severity and priority and tracked them through the full bug lifecycle to closure, covering verification against specs and validation of user needs.", "projects"],
    ["Based in Islamabad, Pakistan. Open to remote, hybrid and onsite roles in AI, LLM, automation and backend engineering.", "contact"],
    ["Resume: a two-page PDF you can download from the top of this page and the contact section.", "contact"],
    ["Mentors engineers on three AI and automation projects and leads ImpairmentIQ at CodeX.", "milestones"],
  ];
  const LABEL = { experience: "Experience", projects: "Projects", milestones: "Milestones", skills: "Skills", contact: "Contact" };
  const STOP = new Set("a an and are as at be been by can did do does for from has have he him his how i in is it its of on or so that the their them they this to was what when where which who why will with you your about any ever know used use using worked work experience much many tell me there skill skills looking try".split(" "));
  const ALIAS = { qa: ["qa", "quality"], bugs: ["bug"], defects: ["defect"], uat: ["uat", "acceptance"], rtm: ["rtm", "traceability"], cicd: ["ci", "cd"], cv: ["resume"], resum: ["resume"], llms: ["llm"], tests: ["test"], testing: ["test"], automated: ["automation"], automate: ["automation"], e2e: ["end", "test"], k8s: ["kubernetes"], gpt: ["openai"], chatgpt: ["openai"], anthropic: ["claude"], js: ["javascript"], rpa: ["automation"], evaluate: ["evaluation"], evals: ["evaluation"], eval: ["evaluation"] };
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
    const hits = D.map((d, i) => { let s = 0; qt.forEach((w) => { const f = d.filter((x) => x === w).length; if (f) s += idf(w) * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.length / avg)); }); return { i, s }; })
      .filter((h) => h.s > 1.2).sort((a, b) => b.s - a.s).slice(0, 3);
    return { qt, hits };
  };
  const highlight = (text, qt) => esc(text).replace(/[A-Za-z0-9#@.+]+/g, (w) => { const t = tok(w); return t.length && t.some((x) => qt.includes(x)) ? `<mark>${w}</mark>` : w; });
  const chips = $$(".chips span");
  const out = $("#askOut"), input = $("#askInput");
  const run = (q) => {
    q = q.trim();
    const qt0 = tok(q);
    chips.forEach((c) => c.classList.toggle("is-match", !!q && tok(c.textContent).some((x) => qt0.includes(x))));
    if (!q) { out.innerHTML = ""; return; }
    const { qt, hits } = search(q);
    if (!hits.length) {
      out.innerHTML = `<div class="hit hit--none"><p class="hit__txt"><b>Not on this page.</b> Nothing here mentions “${esc(q)}”, so I won't claim it. If it matters for your role, <a href="#contact">ask me directly</a>.</p></div>`;
      return;
    }
    out.innerHTML = `<p class="ask__meta">${hits.length} match${hits.length > 1 ? "es" : ""}, each with where it's from</p>` +
      hits.map((h) => { const [text, src] = DOCS[h.i]; return `<div class="hit"><p class="hit__txt">${highlight(text, qt)}</p><a class="hit__src" href="#${src}">${LABEL[src]} →</a></div>`; }).join("");
  };
  let deb;
  $("#askForm").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); });
  input.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(() => run(input.value), 200); });
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (e.key === "/" && !typing) { e.preventDefault(); $("#ask").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); input.focus({ preventScroll: true }); }
    if (e.key === "Escape" && document.activeElement === input) { input.value = ""; run(""); input.blur(); }
  });

  /* ---------- contact: copy email, mailto form ---------- */
  const copyBtn = $("#copyBtn");
  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(EMAIL); copyBtn.textContent = "Copied"; } catch (e) { copyBtn.textContent = "Select and copy"; }
    setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
  });
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const el = f.elements, name = el.namedItem("name").value.trim(), company = el.namedItem("company").value.trim(), msg = el.namedItem("message").value.trim();
    const subject = `Hello from ${name}${company ? " at " + company : ""}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg + "\n\n" + name + (company ? "\n" + company : ""))}`;
  });
})();
