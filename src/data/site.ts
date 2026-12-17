/**
 * Facts that are the same in every language: links, tech names, numbers.
 * Text that changes per language lives in `src/i18n/`.
 */
export const site = {
  name: 'Ahsan Nadeem',
  url: 'https://ahsan01302.github.io',
  email: 'ahsannadeem700@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahsan-nadeem-tech',
  linkedinHandle: 'ahsan-nadeem-tech',
  github: 'https://github.com/ahsan01302',
  githubHandle: 'ahsan01302',
  resume: '/Ahsan-Nadeem-CV.pdf',
  ogImage: '/og-image.png',
} as const;

/** Tech stacks for the three "What I do" cards, in the same order as `home.services`. */
export const serviceStacks: string[][] = [
  ['Claude', 'OpenAI', 'Gemini', 'FAISS', 'Embeddings', 'MCP', 'n8n'],
  ['Playwright', 'pytest', 'Selenium', 'CI/CD', 'RTM', 'UAT'],
  ['Python', 'FastAPI', 'Flask', 'AWS', 'MySQL', 'Pandas', 'Power BI'],
];

export type ProjectKind = 'work' | 'open';

/** One entry per project, in the same order as `projects.items`. */
export const projectMeta: { kind: ProjectKind; tags: string; href?: string }[] = [
  { kind: 'work', tags: 'Python · LLM APIs · agent pipeline · evaluation' },
  { kind: 'open', tags: 'FastAPI · Ollama · BM25 + embeddings · Angular · Docker', href: 'https://github.com/ahsan01302/log-intelligence-agent' },
  { kind: 'work', tags: 'Test planning · RTM · integration · E2E · regression · UAT · Claude' },
  { kind: 'work', tags: 'Python · LLM APIs · agentic workflow' },
  { kind: 'open', tags: 'LangGraph · human-in-the-loop · FastAPI + SSE · Angular · Ollama · Docker', href: 'https://github.com/ahsan01302/incident-triage-graph' },
  { kind: 'work', tags: 'Python · Selenium · Pandas · MySQL · Power BI' },
  { kind: 'open', tags: 'Python · LLM evaluation · benchmarks', href: 'https://github.com/confident-ai/deepeval/pull/4043' },
];

/** Projects shown on the home page (indexes into the list above). */
export const featuredProjects = [0, 1, 4];

/** Skill chips, in the same order as `experience.skillGroups`. */
export const skills: string[][] = [
  ['Generative AI', 'LLM agents', 'Agentic workflows', 'RAG', 'FAISS', 'Embeddings', 'Prompt engineering', 'Structured output', 'MCP servers', 'Claude', 'OpenAI', 'Gemini', 'n8n'],
  ['Test planning', 'Test cases and suites', 'Traceability matrix (RTM)', 'Integration testing', 'E2E testing', 'Smoke and sanity', 'Regression testing', 'UAT', 'Black-box and white-box', 'Defect lifecycle', 'AI-assisted testing with Claude', 'Playwright', 'Selenium', 'pytest', 'CI/CD test suites', 'Determinism testing', 'LLM evaluation'],
  ['Python', 'FastAPI', 'Flask', 'Django', 'REST APIs', 'JavaScript', 'SQL', 'Git', 'AWS'],
  ['MySQL', 'ETL pipelines', 'Pandas', 'NumPy', 'Power BI', 'DAX', 'OpenPyXL', 'PyPDF2', 'PyAutoGUI', 'OpenCV', 'PyQt5'],
];

export const certificates = [
  { id: 'cert-pbi', mark: 'AC', file: '/certs/power-bi-analytixcamp-2026.pdf', image: '/certs/power-bi-analytixcamp-2026.jpg', width: 1600, height: 1132 },
];
