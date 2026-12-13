# ai-coding-starter-kit

<p align="left">
  <a href="./README.md">简体中文</a> | <strong>English</strong>
</p>

<p align="left">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Architecture-4--Layer%20Modular-blue.svg" alt="4-Layer Modular">
  <img src="https://img.shields.io/badge/Workflow-Two--Phase%20Bootstrap-brightgreen.svg" alt="Two-Phase Bootstrap">
  <img src="https://img.shields.io/badge/Compatible-Antigravity%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-blueviolet.svg" alt="Cross-Agent Compatible">
</p>

A battle-tested, **4-layer modular starter kit for bootstrapping AI-assisted software projects** with crisp boundaries, zero context bloat, and high-signal engineering guardrails:

- **Layer 1 — Always-On Global Rules (Slim & Strict)**: [`templates/AGENTS.md`](./templates/AGENTS.md) — Compact cross-project guardrails covering priority, communication, high-impact approval gates, safe file deletion, Git hygiene, strict zero-skip verification, and credential/UTF-8 safety; paired with [`templates/首次配置引导-提示词.md`](./templates/首次配置引导-提示词.md) so an AI agent probes your local OS/shell/skills and generates a clean, zero-placeholder machine-local global rules file.
- **Layer 2 — On-Demand Skills (Zero Idle Overhead)**: [`skills/README.md`](./skills/README.md) — Index and reference to the companion standalone Skills repository (`safe-delete`, `local-git-backup`, dual-track `interaction-audit`, `project-cleanup`, `api-integration`, and `session-handoff`).
- **Layer 3 — Project Kickoff Pacer**: [`templates/初始开场白-模板.md`](./templates/初始开场白-模板.md) — Lightweight Two-Phase Bootstrap prompt (surfaces gaps, architecture sketch, and key trade-offs before scaffolding or coding).
- **Layer 4 — Modular Engineering Knowledge Base**:
  - [`templates/决策记录-精简母版.md`](./templates/决策记录-精简母版.md) — Concise cross-project architecture & reliability decision baseline (also the single source of truth for project doc skeletons);
  - [`templates/界面规范-模板.md`](./templates/界面规范-模板.md) — GUI visual design tokens, typography/icon baselines, interaction patterns, and exception registry;
  - [`templates/工程与交互避坑清单.md`](./templates/工程与交互避坑清单.md) — Platform-grouped engineering & UX review checklist consulted on demand (without copying boilerplate into project ADRs).

Compatible with **Antigravity, Claude Code, Codex, Cursor**, and other rule-aware AI coding agents.

> **Language Note:** Template documents inside `templates/` and `skills/README.md` are authored in **Simplified Chinese** for Chinese-speaking workflows. You can adopt them directly or translate/adapt them to your team's language.

---

## Why a 4-Layer Architecture?

Unstructured AI coding leads to silent assumptions, doc drift, unverified claims, and context loss. Conversely, stuffing every pitfall and workflow macro into an always-on `AGENTS.md` causes **instruction dilution**, high day-to-day friction, and overfitting to past projects. Separating by **loading frequency and responsibility** solves both:

```mermaid
flowchart TD
    subgraph L1["Layer 1: Always-On Global Rules (Slim & Strict)"]
        A["templates/AGENTS.md<br/>Cross-project safety rails & high-frequency discipline"]
    end

    subgraph L2["Layer 2: On-Demand Skills (Standalone Repo)"]
        S["skills/README.md Index<br/>safe-delete · local-git-backup · interaction-audit<br/>project-cleanup · api-integration · session-handoff"]
    end

    subgraph L3["Layer 3: Kickoff Pacer"]
        B["templates/初始开场白-模板.md<br/>Two-Phase Bootstrap: Gaps & Trade-offs -> Approve -> Scaffold"]
    end

    subgraph L4["Layer 4: Modular Knowledge Base"]
        D1["templates/决策记录-精简母版.md<br/>Core Architecture ADRs & Doc Skeleton"]
        D2["templates/界面规范-模板.md<br/>GUI Tokens, Typography, Icons & UX Rules"]
        D3["templates/工程与交互避坑清单.md<br/>On-Demand Review Checklist (Not Copied to ADRs)"]
    end

    L1 -.->|"Triggered On Demand"| L2
    L3 -->|"Copied & Pruned in Phase 2"| D1
    L3 -.->|"GUI Projects Only"| D2
    L3 -.->|"Checked Before Shipping"| D3
```

---

## 4-Layer Architecture & Two-Phase Bootstrap Flow

![ai-coding-starter-kit v2.0 4-Layer Architecture & Two-Phase Bootstrap Flow](./assets/two-phase-bootstrap-flow.png)

```mermaid
flowchart TD
    A["Setup: Install global AGENTS.md + Fill Kickoff Prompt"] --> B["Phase 1: Read-only audit, gap list, architecture sketch & key trade-offs"]
    B --> C{"Human approves stack, direction & scope"}
    C -- "Refine" --> B
    C -- "Approved" --> D["Phase 2: Init Git + .gitignore, copy & prune core ADRs by scale"]
    D --> E["Create lean doc skeleton (plus UI spec for GUI projects)"]
    E --> F["Approve initial commit -> Code, verify & consult checklist"]
```

---

## File Map & Lifecycle

| File | Layer | Where to Place | Core Purpose | Lifecycle |
| --- | --- | --- | --- | --- |
| [`templates/AGENTS.md`](./templates/AGENTS.md) | Layer 1 | Template kept in kit; recommended to generate your machine-local global rules file via the guided setup prompt (`~/.gemini/AGENTS.md`, `~/.claude/CLAUDE.md`) | Enforces day-to-day discipline: approval gates, Git & deletion guardrails, honest zero-skip verification, secret & UTF-8 safety | Always active; kept intentionally concise |
| [`templates/首次配置引导-提示词.md`](./templates/首次配置引导-提示词.md) | Layer 1 (Setup) | Keep locally; copy & paste to AI on first setup | Guides AI to probe OS/shell, existing rule paths & installed skills, then generate a personalized zero-placeholder local global rules file | Run once per machine |
| [`skills/README.md`](./skills/README.md) | Layer 2 | Reference index; install actual skills into `~/.agents/skills/` from the companion Skills repo | Progressive-disclosure workflows for deletion guardrails, Git backups, dual-track UX audits, repo cleanup, API integration, and session handoff | Maintained independently in the Skills repo |
| [`templates/初始开场白-模板.md`](./templates/初始开场白-模板.md) | Layer 3 | Keep locally; copy & fill as the first prompt of a new project | Enforces Two-Phase Bootstrap without overloading Phase 1 or over-documenting small tools (plus optional concise project-root `AGENTS.md` in Phase 2) | Reused per greenfield or brownfield kickoff |
| [`templates/决策记录-精简母版.md`](./templates/决策记录-精简母版.md) | Layer 4 | Copy into `docs/决策记录.md` after tech stack sign-off | Locks high-value architecture & reliability invariants (single source of truth, no silent fallback, timezones, concurrency, auth, doc skeleton) | Pruned once per project; project copy becomes authoritative |
| [`templates/界面规范-模板.md`](./templates/界面规范-模板.md) | Layer 4 | Copy into `docs/界面规范.md` in Phase 2 (GUI projects only) | Centralizes semantic color tokens, font/icon defaults, error copy rules, component behaviors, and explicit exceptions | Customized per GUI project |
| [`templates/工程与交互避坑清单.md`](./templates/工程与交互避坑清单.md) | Layer 4 | Keep locally; consult on demand | Platform-grouped checklist for PC Web/Admin, Mobile/Mini-Program, Backend/Auth, CLI, and long-running E2E suites | Referenced during design review & QA, never copied wholesale into ADRs |

---

## Quick Start (3 Steps)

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

- **[ai-coding-skills](https://github.com/mmingji/ai-coding-skills)**: Cross-agent on-demand skills collection housing all 6 companion skills — `safe-delete` (zero-dependency Node.js recycle-bin guard pairing with `templates/AGENTS.md`), `local-git-backup`, dual-track `interaction-audit`, `project-cleanup`, `api-integration`, and `session-handoff`. See [`skills/README.md`](./skills/README.md).

## License

[MIT](./LICENSE) © 2026 mmingji
