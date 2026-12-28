# ai-coding-starter-kit

<p align="left">
  <a href="./README.md">简体中文</a> | <strong>English</strong>
</p>

<p align="left">
  <a href="https://github.com/mmingji/ai-coding-starter-kit/actions/workflows/validate.yml"><img src="https://github.com/mmingji/ai-coding-starter-kit/actions/workflows/validate.yml/badge.svg" alt="Validate Docs"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Architecture-4--Layer%20Modular-blue.svg" alt="4-Layer Modular">
  <img src="https://img.shields.io/badge/Workflow-Two--Phase%20Bootstrap-brightgreen.svg" alt="Two-Phase Bootstrap">
  <img src="https://img.shields.io/badge/Compatible-Antigravity%20%7C%20DSH%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-blueviolet.svg" alt="Cross-Agent Compatible">
</p>

A battle-tested, **4-layer modular starter kit for bootstrapping AI-assisted software projects** with crisp boundaries, zero context bloat, and high-signal engineering guardrails:

- **Layer 1 — Always-On Global Rules (Slim & Strict)**: [`templates/AGENTS.md`](./templates/AGENTS.md) — Compact cross-project guardrails organized by execution lifecycle with high-attention start/end anchoring across 5 sections (Communication & Decisions, Edit & Doc Hygiene, Verification & Closeout, Safety & Hard Redlines), covering item-by-item requirement checkoff, minimal UI copy & behavior-based tests, safe file deletion, existing-data protection, Git hygiene, strict zero-skip verification, and credential/UTF-8 safety; paired with [`templates/首次配置引导-提示词.md`](./templates/首次配置引导-提示词.md) so an AI agent probes your local OS/shell/skills and generates a clean, zero-placeholder machine-local global rules file.
- **Layer 2 — On-Demand Skills (Zero Idle Overhead)**: [`skills/README.md`](./skills/README.md) — Index and reference to the companion standalone Skills repository: 4 auto-triggered guardrails (`safe-delete`, `session-handoff`, tiered `ui-proposal-visuals`, `ui-copy-trim`) + 5 manual-only `mx-*` workflows (`mx-backup`, dual-track `mx-audit`, `mx-cleanup`, `mx-swagger`, `mx-noprose`).
- **Layer 3 — Project Kickoff Pacer**: [`templates/初始开场白-模板.md`](./templates/初始开场白-模板.md) — Lightweight Two-Phase Bootstrap prompt (surfaces gaps, architecture sketch, and key trade-offs before scaffolding or coding).
- **Layer 4 — Modular Engineering Knowledge Base**:
  - [`templates/决策记录-精简母版.md`](./templates/决策记录-精简母版.md) — Concise cross-project architecture & reliability decision baseline (also the single source of truth for project doc skeletons);
  - [`templates/界面规范-模板.md`](./templates/界面规范-模板.md) — GUI visual design tokens, typography/icon baselines, interaction patterns, and exception registry;
  - [`templates/工程与交互避坑清单.md`](./templates/工程与交互避坑清单.md) — Platform-grouped engineering & UX review checklist consulted on demand (without copying boilerplate into project ADRs).

Compatible with **Antigravity, DSH (DeepSeek Harness), Claude Code, Codex, Cursor**, and other rule-aware AI coding agents.

> **Language Note:** Template documents inside `templates/` and `skills/README.md` are authored in **Simplified Chinese** for Chinese-speaking workflows. You can adopt them directly or translate/adapt them to your team's language.

---

## Why a 4-Layer Architecture?

Unstructured AI coding leads to silent assumptions, doc drift, unverified claims, and context loss. Conversely, stuffing every pitfall and workflow macro into an always-on `AGENTS.md` causes **instruction dilution**, high day-to-day friction, and overfitting to past projects. Separating by **loading frequency and responsibility** solves both:

![ai-coding-starter-kit v2.6 4-Layer Modular Architecture](./assets/four-layer-architecture.png)

---

## 4-Layer Architecture & Two-Phase Bootstrap Flow

![ai-coding-starter-kit v2.6 4-Layer Architecture & Two-Phase Bootstrap Flow](./assets/two-phase-bootstrap-flow.png)

---

## File Map & Lifecycle

| File | Layer | Where to Place | Core Purpose | Lifecycle |
| --- | --- | --- | --- | --- |
| [`templates/AGENTS.md`](./templates/AGENTS.md) | Layer 1 | Template kept in kit; recommended to generate your machine-local global rules file via the guided setup prompt (`~/.gemini/AGENTS.md`, `~/.dsh/AGENTS.md`, `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`) | Lifecycle-ordered 5-block discipline with strong start/end redline anchoring: communication & approval gates, minimal UI copy & behavior tests, item-by-item requirement checkoff, zero-skip verification & Git closeout, and end-anchored redlines (deletion, existing data, secrets, UTF-8) | Always active; kept intentionally concise |
| [`templates/首次配置引导-提示词.md`](./templates/首次配置引导-提示词.md) | Layer 1 (Setup) | Keep locally; copy & paste to AI on first setup | Guides AI to probe OS/shell, existing rule paths & installed skills, then generate a personalized zero-placeholder local global rules file | Run once per machine |
| [`skills/README.md`](./skills/README.md) | Layer 2 | Reference index; install actual skills into `~/.agents/skills/` from the companion Skills repo | Progressive-disclosure workflows for deletion guardrails, Git backups, dual-track UX audits, repo cleanup, API integration, rule-to-code pruning, session handoff, tiered UI visual proposals, and UI copy trimming | Maintained independently in the Skills repo |
| [`templates/初始开场白-模板.md`](./templates/初始开场白-模板.md) | Layer 3 | Keep locally; copy & fill as the first prompt of a new project | Enforces Two-Phase Bootstrap without overloading Phase 1 or over-documenting small tools (plus optional concise project-root `AGENTS.md` in Phase 2) | Reused per greenfield or brownfield kickoff |
| [`templates/决策记录-精简母版.md`](./templates/决策记录-精简母版.md) | Layer 4 | Copy into `docs/决策记录.md` after tech stack sign-off | Locks high-value architecture & reliability invariants (single source of truth, no silent fallback, timezones, concurrency, auth, doc skeleton) | Pruned once per project; project copy becomes authoritative |
| [`templates/界面规范-模板.md`](./templates/界面规范-模板.md) | Layer 4 | Copy into `docs/界面规范.md` in Phase 2 (GUI projects only) | Centralizes semantic color tokens, font/icon defaults, error copy rules, component behaviors, and explicit exceptions | Customized per GUI project |
| [`templates/工程与交互避坑清单.md`](./templates/工程与交互避坑清单.md) | Layer 4 | Keep locally; consult on demand | Platform-grouped checklist for PC Web/Admin, Mobile/Mini-Program, Backend/Auth, CLI, and long-running E2E suites | Referenced during design review & QA, never copied wholesale into ADRs |

---

## Quick Start (3 Steps)

> **Modular Adoption Tip:** Already have team conventions or workflows? **No need to adopt everything wholesale** — point your AI agent at this repo to cherry-pick only the layers or clauses you need (each template embeds explicit pruning and skip rules at the top).

1. **Clone the kit locally:**
   ```bash
   git clone https://github.com/mmingji/ai-coding-starter-kit.git <your-starter-kit-dir>
   ```
   > Keeping all templates under `templates/` prevents agents from accidentally auto-loading a template `AGENTS.md` as active workspace rules when you open this repository itself.
2. **Install global rules & companion skills:**
   - **Recommended (AI-guided personalization):** Paste [`templates/首次配置引导-提示词.md`](./templates/首次配置引导-提示词.md) to your agent to probe your OS, shell, rule paths, and installed skills, answer 5 quick preference questions, and generate a tailored, zero-placeholder global rules file without editing the upstream template. *(Manual fallback: copy [`templates/AGENTS.md`](./templates/AGENTS.md) and edit the top background block & Git preference directly.)*
   - Review [`skills/README.md`](./skills/README.md) and install on-demand skills from **[ai-coding-skills](https://github.com/mmingji/ai-coding-skills)** — especially `safe-delete` for workspace-jailed recycle-bin deletion with 6 circuit breakers and SHA-256 `plan`/`apply` tokens.
3. **Kick off a new project:**
   - Copy [`templates/初始开场白-模板.md`](./templates/初始开场白-模板.md), fill in project context, and replace `<你的 starter-kit 目录>` with your local path from Step 1.
   - Run **Phase 1** (read-only audit, sketch, and key trade-off Q&A), approve decisions, then execute **Phase 2** to scaffold the repo, right-sized docs, and an optional concise project-root `AGENTS.md` populated with real verified commands before coding.

---

## Companion Repository

- **[ai-coding-skills](https://github.com/mmingji/ai-coding-skills)**: Cross-agent on-demand skills collection housing all 9 companion skills — 4 auto-triggered guardrails (`safe-delete` recycle-bin guard pairing with `templates/AGENTS.md`, `session-handoff`, `ui-proposal-visuals`, and `ui-copy-trim`) plus 5 manual-only `mx-*` workflows (`mx-backup`, dual-track `mx-audit`, `mx-cleanup`, `mx-swagger`, and `mx-noprose`). See [`skills/README.md`](./skills/README.md).

## License

[MIT](./LICENSE) © 2026 mmingji
