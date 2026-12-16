// Ahsan Nadeem · portfolio. Plain JS, no dependencies.
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- clock (Asia/Karachi) ---------- */
  const clock = $("#clock");
  const tick = () => {
    try {
      clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }).format(new Date()) + " PKT";
    } catch (e) { /* leave placeholder */ }
  };
  tick(); setInterval(tick, 30000);
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- theme ---------- */
  $("#themeBtn").addEventListener("click", () => {
    const root = document.documentElement;
    const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = cur === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- hero: career.log tail ---------- */
  const LOG = [
    ["INFO", "career", "boot ahsan.nadeem env=islamabad"],
    ["INFO", "edu", "iqra.university bs_cs=complete fyp=\"natural floor prediction\""],
    ["DEPLOY", "backendz", "intern shipped websites stack=html,css,js"],
    ["INFO", "huawei", "role=automation_developer start=2022-03"],
    ["INFO", "huawei", "pipeline extract→transform→report manual_effort=0"],
    ["INFO", "huawei", "selenium+pyautogui+win32 jobs scheduled"],
    ["INFO", "huawei", "power_bi dashboards kpi_sources=mysql,api,excel"],
    ["WARN", "huawei", "tools_delivered=30+ (threshold exceeded)"],
    ["INFO", "career", "pivot automation → generative_ai"],
    ["DEPLOY", "codex", "role=senior_software_engineer start=2026-06"],
    ["INFO", "codex", "impairmentiq modules=11 agents=per_body_part"],
    ["EVAL", "codex", "determinism byte_identical=10/11 runs=repeated"],
    ["EVAL", "codex", "ground_truth false_positives=0"],
    ["INFO", "codex", "rag faiss+embeddings over logs & incident history"],
    ["DEPLOY", "codex", "ebook_pipeline prompt→book status=production"],
    ["INFO", "codex", "playwright e2e wired into ci/cd projects=2"],
    ["INFO", "oss", "log-intelligence-agent hit@5=0.75 refusals=2/2"],
    ["EVAL", "oss", "prompt_injection repeated_claims=0"],
    ["INFO", "oss", "deepeval pr#4043 drop decimal fix opened"],
    ["INFO", "career", "status=open_to_work mode=remote|hybrid|onsite"],
  ];
  const tail = $("#tail");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let n = 0;
  const stamp = (i) => {
    const s = 9 * 3600 + i * 7;
    const p = (x) => String(x).padStart(2, "0");
    return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
  };
  const push = () => {
    const [lvl, svc, msg] = LOG[n % LOG.length];
    const li = document.createElement("li");
    const isLast = n % LOG.length === LOG.length - 1;
    li.innerHTML = `<span class="t">${stamp(n)}</span> <span class="L-${lvl}">${lvl.padEnd(6, " ").replace(/ /g, "&nbsp;")}</span> <span class="svc">${svc.padEnd(7, " ").replace(/ /g, "&nbsp;")}</span> <span class="${isLast ? "hl" : ""}">${esc(msg)}</span>`;
    tail.appendChild(li);
    while (tail.children.length > 22) tail.firstChild.remove();
    n++;
  };
  if (reduce) { LOG.forEach(push); }
  else {
    for (let i = 0; i < 6; i++) push();
    const loop = () => { push(); setTimeout(loop, n % LOG.length === 0 ? 2600 : 650 + Math.random() * 500); };
    setTimeout(loop, 700);
  }

  /* ---------- trace waterfall ---------- */
  const rows = $$(".wf__row");
  const openSpan = (key, scroll) => {
    rows.forEach((r) => r.setAttribute("aria-expanded", String(r.dataset.span === key)));
    $$("[data-span-panel]").forEach((p) => { p.hidden = p.dataset.spanPanel !== key; });
    if (scroll) $("#span-" + key).scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  };
  rows.forEach((r) => {
    r.setAttribute("aria-controls", "span-" + r.dataset.span);
    r.addEventListener("click", () => openSpan(r.dataset.span, true));
  });

  /* ---------- ask: BM25 over the portfolio's own facts ---------- */
  // Every document cites where it comes from (a section anchor). Nothing leaves the browser.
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
  const LABEL = { "trace:codex": "trace › codex", "trace:huawei": "trace › huawei", "trace:backendz": "trace › backendz", "trace:iqra": "trace › iqra", "trace:punjab": "trace › punjab", work: "work", oss: "open source", evals: "evals", stack: "stack", contact: "contact", top: "summary" };
  const STOP = new Set("a an and are as at be been by can did do does for from has have he him his how i in is it its of on or so that the their them they this to was what when where which who why will with you your about any ever know used use using worked work experience much many tell me there".split(" "));
  const ALIAS = { cicd: ["ci", "cd"], llms: ["llm"], tests: ["test"], testing: ["test"], automated: ["automation"], automate: ["automation"], e2e: ["end", "test"], k8s: ["kubernetes"], gpt: ["openai"], chatgpt: ["openai"], anthropic: ["claude"], postgres: ["postgresql"], js: ["javascript"], bi: ["bi", "power"], rpa: ["automation"], evaluate: ["evaluation"], evals: ["evaluation"], eval: ["evaluation"] };
  const stem = (w) => w.length > 4 ? w.replace(/(ings|ing|ies|ed|es|s)$/, (m) => (m === "ies" ? "y" : "")) : w;
  const tok = (s) => s.toLowerCase().replace(/ci\/cd/g, "cicd").split(/[^a-z0-9#@.]+/).map((w) => w.replace(/^\.+|\.+$/g, "")).filter((w) => w && !STOP.has(w))
    .flatMap((w) => (ALIAS[w] || [w])).map(stem);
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
      let s = 0, matched = 0;
      qt.forEach((w) => {
        const f = d.filter((x) => x === w).length;
        if (f) { matched++; s += idf(w) * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.length / avg)); }
      });
      return { i, s, matched };
    }).filter((h) => h.s > 1.2 && h.matched >= Math.min(1, qt.length)).sort((a, b) => b.s - a.s).slice(0, 3);
    return { qt, hits };
  };
  const highlight = (text, qt) => esc(text).replace(/[A-Za-z0-9#@.+]+/g, (w) => {
    const t = tok(w);
    return t.length && t.some((x) => qt.includes(x)) ? `<mark>${w}</mark>` : w;
  });
  const out = $("#askOut"), input = $("#askInput");
  const run = (q) => {
    q = q.trim();
    if (!q) { out.innerHTML = ""; return; }
    const t0 = performance.now();
    const { qt, hits } = search(q);
    const ms = (performance.now() - t0).toFixed(1);
    if (!hits.length) {
      out.innerHTML = `<div class="hit hit--none"><p><span class="lvl lvl--warn">INSUFFICIENT EVIDENCE</span> Nothing on this page supports an answer to “${esc(q)}”. I'd rather say that than guess. Try asking about LLMs, RAG, Playwright, Huawei or evals, or <a href="mailto:ahsannadeem700@gmail.com">email me</a>.</p></div>`;
      return;
    }
    out.innerHTML = `<p class="ask__meta">${hits.length} cited result${hits.length > 1 ? "s" : ""} · bm25 · ${D.length} facts searched in ${ms} ms</p>` +
      hits.map((h, k) => {
        const [text, src] = DOCS[h.i];
        const anchor = src.startsWith("trace:") ? "#span-" + src.slice(6) : "#" + src;
        return `<div class="hit"><p>${highlight(text, qt)}</p><p class="hit__src"><span>[${k + 1}] score ${h.s.toFixed(2)}</span><a href="${anchor}" data-src="${src}">source: ${LABEL[src]} →</a></p></div>`;
      }).join("");
  };
  $("#askForm").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); });
  let deb;
  input.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(() => run(input.value), 220); });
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
    try { await navigator.clipboard.writeText(copyBtn.dataset.copy); copyBtn.textContent = "Copied ✓"; }
    catch (e) { copyBtn.textContent = copyBtn.dataset.copy; }
    setTimeout(() => (copyBtn.textContent = "Copy email"), 1800);
  });

  /* ---------- reveal + active nav ---------- */
  if ("IntersectionObserver" in window) {
    if (!reduce) {
      const els = $$(".sec-head, .card, .repo, .evals, .wf, .manifest, .signals, .ask__form, .contact h2");
      els.forEach((el) => el.classList.add("rv"));
      const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
      els.forEach((el) => io.observe(el));
    }
    const links = new Map($$(".bar__nav a").map((a) => [a.getAttribute("href").slice(1), a]));
    const nav = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) links.forEach((a, id) => a.classList.toggle("is-on", id === en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) nav.observe(s); });
  }
})();
