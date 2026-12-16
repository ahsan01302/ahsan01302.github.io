# ahsan01302.github.io

Personal portfolio of **Ahsan Nadeem**, Software Engineer · AI & Test Automation.
Live at **https://ahsan01302.github.io/**

The idea: present the work in the language of the work itself, which is logs, traces and evals.

- **career.log tail:** the hero streams a career log.
- **Ask this portfolio:** a small BM25 retriever runs in the browser over the page's own facts. It answers with citations to the section each fact came from, and says "insufficient evidence" when nothing matches, the same behaviour as [log-intelligence-agent](https://github.com/ahsan01302/log-intelligence-agent). No LLM, no network calls.
- **Career, as a trace:** roles shown as spans on one timeline.
- **Measured, not claimed:** eval results from the open-source projects.

Plain HTML, CSS and JavaScript: no build step, no frameworks, no trackers. Press `/` to search.

## Run locally

```bash
python -m http.server 8000   # then open http://localhost:8000
```
