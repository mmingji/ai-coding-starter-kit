# ai-coding-starter-kit

<p align="left">
  <a href="./README.md">简体中文</a> | <strong>English</strong>
</p>

<p align="left">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Workflow-Two--Phase%20Bootstrap-brightgreen.svg" alt="Two-Phase Bootstrap">
  <img src="https://img.shields.io/badge/Compatible-Antigravity%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-blueviolet.svg" alt="Cross-Agent Compatible">
</p>

A battle-tested **three-document starter kit for bootstrapping AI-assisted software projects** with discipline, zero silent drift, and clear engineering guardrails:

1. **[`AGENTS.md`](./AGENTS.md)** — Always-on global agent rules (communication, change approval gates, safe file deletion, local Git workflow, strict zero-skip verification, encoding safety, and UI/CLI baselines).
2. **[`初始开场白-模板.md`](./初始开场白-模板.md)** — Two-phase kickoff prompt template (forces gap discovery, architecture sketching, and trade-off Q&A *before* scaffolding or coding).
3. **[`决策记录-通用.md`](./决策记录-通用.md)** — Modular generic Engineering Decision Record master template (4 universal core chapters + 5 optional platform packs that you prune once per project).

Compatible with **Antigravity, Claude Code, Codex, Cursor**, and other rule-aware AI coding agents.

> **Language Note:** The three core template documents in this repository are authored in **Simplified Chinese** (`AGENTS.md`, `初始开场白-模板.md`, `决策记录-通用.md`) for Chinese-speaking workflows. You can adopt them directly or translate/adapt them to your team's language.

---

## Two-Phase Bootstrap Workflow

```mermaid
flowchart TD
    A["Setup: Install global AGENTS.md + Fill Kickoff Prompt Template"] --> B["Phase 1: Read-only audit, gap list, architecture sketch, and option Q&A"]
    B --> C{"Human approves stack, UX direction, and scope"}
    C -- "Refine" --> B
    C -- "Approved" --> D["Phase 2: Init Git + .gitignore, prune & renumber docs/决策记录.md"]
    D --> E["Create project doc skeleton (incl. UI spec for GUI projects)"]
    E --> F["Approve initial commit -> Start implementation & verification"]
```

> A high-resolution Chinese workflow diagram is also included at [`assets/two-phase-bootstrap-flow.png`](./assets/two-phase-bootstrap-flow.png).

---

## What Each Document Does

| File | Where to Place | Core Purpose | Lifecycle |
| --- | --- | --- | --- |
| [`AGENTS.md`](./AGENTS.md) | Global agent rules path (e.g. `~/.gemini/AGENTS.md` or `~/.claude/CLAUDE.md`) | Enforces day-to-day agent discipline: explicit confirmation for destructive/design changes, safe-delete routing, Git hygiene, honest verification reporting, and UTF-8 safety | Always active across all projects; tune occasionally |
| [`初始开场白-模板.md`](./初始开场白-模板.md) | Keep in your local templates folder; copy and fill for each new project | Enforces the **Two-Phase Bootstrap**: Phase 1 surfaces missing requirements & options without writing production code; Phase 2 scaffolds repo & docs only after sign-off | Reused at the start of every greenfield or brownfield project |
| [`决策记录-通用.md`](./决策记录-通用.md) | Keep in your local templates folder; copy into `docs/决策记录.md` once stack is finalized | Prevents recurring engineering pitfalls via a universal core (Docs, Data/Security, Reliability, Testing) plus 5 prunable packs (GUI, PC Web/Admin, Mobile/Mini-Program, Multi-Tenant/Backend, CLI/Scripts) | Pruned and renumbered once per project; project copy becomes the single source of truth |

---

## Quick Start (3 Steps)

1. **Clone the kit locally:**
   ```bash
   git clone https://github.com/mmingji/ai-coding-starter-kit.git <your-templates-dir>
   ```
2. **Install global rules & customize your profile:**
   - Copy [`AGENTS.md`](./AGENTS.md) to your agent's global rules path.
   - Update item 1 under `代码与注释` (marked `【按个人技术背景按需修改】`) to reflect your own technical strengths so the agent explains unfamiliar layers in detail.
   - **Recommended companion tool:** Rule 8 under `改动流程` in `AGENTS.md` enforces safe recycle-bin deletion via **[agent-safe-delete](https://github.com/mmingji/agent-safe-delete)** (workspace jail, 6 circuit breakers, `plan`/`apply` SHA-256 verification, and OS Recycle Bin).
3. **Kick off a new project:**
   - Copy [`初始开场白-模板.md`](./初始开场白-模板.md), fill in workspace path, project context, constraints, and non-goals, and replace `<你的通用模板目录>` with your local path from Step 1.
   - Send it as your first message to run **Phase 1**, approve the design choices, and then proceed to **Phase 2**.

---

## Companion Repository

- **[agent-safe-delete](https://github.com/mmingji/agent-safe-delete)**: Cross-agent safe deletion skill and zero-dependency Node.js guard script that pairs directly with `AGENTS.md` Rule 8.

## License

[MIT](./LICENSE) © 2026 mmingji
