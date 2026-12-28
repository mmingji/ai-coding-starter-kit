# ai-coding-starter-kit

<p align="left">
  <strong>简体中文</strong> | <a href="./README.en.md">English</a>
</p>

<p align="left">
  <a href="https://github.com/mmingji/ai-coding-starter-kit/actions/workflows/validate.yml"><img src="https://github.com/mmingji/ai-coding-starter-kit/actions/workflows/validate.yml/badge.svg" alt="Validate Docs"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Architecture-4--Layer%20Modular-blue.svg" alt="4-Layer Modular">
  <img src="https://img.shields.io/badge/Workflow-Two--Phase%20Bootstrap-brightgreen.svg" alt="Two-Phase Bootstrap">
  <img src="https://img.shields.io/badge/Compatible-Antigravity%20%7C%20DSH%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-blueviolet.svg" alt="Cross-Agent Compatible">
</p>

一套从真实 AI 协作项目实战中打磨沉淀、按**加载频率与职责边界分层**的 **AI 辅助开发起手套件**：

- **第一层（常驻全局，越薄越硬）**：[`templates/AGENTS.md`](./templates/AGENTS.md) —— 精简全局作业规约，按执行生命周期与首尾高权分为 5 块（沟通与决策、改动与文档纪律、核对/验证与收口、安全与硬红线），覆盖需求逐项核对闭环、极简界面文案与行为断言、Git 与删除红线、存量数据保护、0 跳过实跑验证与凭据/防乱码安全，避免低频细则稀释 AI 注意力；配套 [`templates/首次配置引导-提示词.md`](./templates/首次配置引导-提示词.md) 引导 AI 探测本机环境并问答偏好，自动生成零假设括号的个性化本地全局规约。
- **第二层（按需加载，平时零占用）**：[`skills/README.md`](./skills/README.md) —— 配套按需 Skills 索引（安全删除、本地 Git 备份、双轨全盘交互巡检、全项目清理、上游对接调研、规则代码化与指令瘦身、会话交接开场白、界面方案分级出图、界面文案瘦身与审查），由独立 Skills 仓库统一维护。
- **第三层（立项节奏器）**：[`templates/初始开场白-模板.md`](./templates/初始开场白-模板.md) —— 轻量化两拍启动提示词（先调研、盘缺口、给思路与关键分叉问答，拍板后再建仓、按规模落文档进入编码）。
- **第四层（工程知识库，拆清归属）**：
  - [`templates/决策记录-精简母版.md`](./templates/决策记录-精简母版.md) —— 精简跨项目架构与可靠性判据母版，同时作为文档骨架与单一归属的唯一权威源；
  - [`templates/界面规范-模板.md`](./templates/界面规范-模板.md) —— GUI 项目视觉、Token、字号图标与交互约定模板；
  - [`templates/工程与交互避坑清单.md`](./templates/工程与交互避坑清单.md) —— 按项目形态分节的自查 Checklist，在设计评审、编码与提测前按需翻查，无需抄进项目决策记录。

适用于 **Antigravity、DSH（DeepSeek Harness）、Claude Code、Codex、Cursor** 等所有主流 AI 编程工具。

---

## 为什么采用四层分层架构

直接让 AI 边聊边写代码，常遇到“前期不问清就闷头写、口径漂移、不实跑验证就宣称通过、长会话失忆”四大痛点；而如果把所有经验一股脑堆进常驻 `AGENTS.md` 或巨型决策母版，又会出现**上下文稀释、日常协作过重、过拟合历史项目**的新问题。

本套件通过四层解耦兼顾“纪律刚性”与“日常轻快”：

![ai-coding-starter-kit v2.6 四层分层模块化架构图](./assets/four-layer-architecture.png)

---

## 四层架构与两拍启动流程图

![ai-coding-starter-kit v2.6 四层架构与两拍启动流程图](./assets/two-phase-bootstrap-flow.png)

---

## 文件定位与使用方式总览

| 文件 | 所属层级 | 放哪里 | 解决什么问题 | 演进方式 |
| --- | --- | --- | --- | --- |
| [`templates/AGENTS.md`](./templates/AGENTS.md) | 第一层 | 作为开源母版留在模板目录；推荐经引导提示词生成个性化的本机全局规约（如 `~/.gemini/AGENTS.md`、`~/.dsh/AGENTS.md`、`~/.claude/CLAUDE.md`、`~/.codex/AGENTS.md`） | 按执行生命周期与首尾高权分 5 块管住日常高频纪律：优先级与沟通决策、范围拍板与极简文案断言、需求逐项核对闭环、0 跳过实跑与 Git 收口、文末硬红线（删文件、存量数据、凭据与防乱码） | 跨项目常驻生效，保持精干 |
| [`templates/首次配置引导-提示词.md`](./templates/首次配置引导-提示词.md) | 第一层（引导） | 留在本地模板目录，首次配置时复制发给 AI | 让 AI 只读探测本机 OS/Shell、全局规则路径与已装 Skills，并经 5 题偏好问答生成零假设括号的本机全局规约 | 首次配置或换机时执行一次 |
| [`skills/README.md`](./skills/README.md) | 第二层 | 索引页；实际 Skills 从独立 Skills 仓库安装至 `~/.agents/skills/` | 按需承载低频或带脚本流程（安全删除、本地备份、双轨巡检、全库清理、上游对接、规则代码化瘦身、会话交接、界面方案分级出图、界面文案瘦身） | 独立 Skills 仓库按需演进 |
| [`templates/初始开场白-模板.md`](./templates/初始开场白-模板.md) | 第三层 | 留在本地模板目录，每次新项目复制填空作首条消息 | 控住立项节奏：第一拍只调研、出方案与关键分叉问答；第二拍拍板后再建仓、按规模落文档并可选生成项目根 `AGENTS.md` | 每次新建或二开按需填空 |
| [`templates/决策记录-精简母版.md`](./templates/决策记录-精简母版.md) | 第四层 | 技术选型定稿后复制到项目 `docs/决策记录.md` | 锁定架构与可靠性底线（单一权威源、防静默降级、时区、并发回滚、权限隔离、文档骨架） | 删去不适用小节后，以项目内版本为权威 |
| [`templates/界面规范-模板.md`](./templates/界面规范-模板.md) | 第四层 | GUI 项目第二拍复制到项目 `docs/界面规范.md` | 收口颜色 Token、字号图标、错误文案、组件交互形态与项目破例表 | 按项目视觉风格定制，只用于 GUI 项目 |
| [`templates/工程与交互避坑清单.md`](./templates/工程与交互避坑清单.md) | 第四层 | 留在模板目录，按需随时翻查 | 收纳 PC 中后台、移动端、服务端、CLI、E2E 高频避坑自查项 | 评审与提测前对照检查，不抄进决策记录 |

---

## 3 步快速上手

> **按需摘取提示**：如果你已有成熟的团队规范或工作流，**无需整套照搬**——可以直接把本仓库路径交给 AI，按你的项目形态和现有规范只摘取某一层或若干条目（各模板头部均内置了按需裁剪与跳过边界）。

### 第 1 步：克隆本仓库到本地模板目录

```bash
git clone https://github.com/mmingji/ai-coding-starter-kit.git <你的 starter-kit 目录>
```

> 将所有模板统一收口在 `templates/` 下，可以避免你用 AI 打开本仓库维护模板时，根目录的 `AGENTS.md` 被自动当成当前项目规则注入。

### 第 2 步：安装全局规约与配套 Skills

1. **推荐（AI 自动生成零假设括号的本机版）**：复制 [`templates/首次配置引导-提示词.md`](./templates/首次配置引导-提示词.md) 发给 AI（替换 `<你的 starter-kit 目录>`）。AI 会先只读探测你的操作系统、终端、全局规则路径与已装 Skills，经 5 个简短偏好问答后，为你自动生成零占位、无假设括号的个性化本机全局规约（如 `~/.gemini/AGENTS.md`、`~/.dsh/AGENTS.md` 或 `~/.claude/CLAUDE.md`），且不改动本仓库母版。
   - *手动兜底*：若偏好手动配置，也可直接复制 [`templates/AGENTS.md`](./templates/AGENTS.md) 到对应全局规则路径，按个人情况改写顶部「用户背景」与 Git 本地 `commit` 偏好。
2. 查看 [`skills/README.md`](./skills/README.md) 从配套仓库 **[ai-coding-skills](https://github.com/mmingji/ai-coding-skills)** 按需安装技能（该仓库同样提供独立的 AI 本地化安装引导）；**强烈建议优先安装其中的 `safe-delete`**，确保 AI 所有删除操作均经「工作区围栏 + 6 道硬熔断 + 校验令牌 + 操作系统回收站」执行。

### 第 3 步：启动一个新项目

1. 复制 [`templates/初始开场白-模板.md`](./templates/初始开场白-模板.md)，填写顶部项目上下文，并将 `<你的 starter-kit 目录>` 替换为第 1 步的真实本地路径。
2. 发给 AI 执行**第一拍**（不写正式代码，聚焦缺口清单、方案思路与关键分叉选型）。
3. 拍板后让 AI 执行**第二拍**（初始化 Git、按项目规模建立精简文档骨架、复制并按需裁剪 `决策记录-精简母版.md` 与 `界面规范-模板.md`，并按需在项目根生成命令实填、百行以内的项目级 `AGENTS.md`），确认首次提交后进入编码；编码与提测前按需对照 `工程与交互避坑清单.md` 自查。

---

## 配套项目

- **[ai-coding-skills](https://github.com/mmingji/ai-coding-skills)**：跨 Agent 通用按需技能合集仓库，统一维护全部 9 项配套技能——4 项规则联动自动触发技能（`safe-delete` 安全删除守护脚本、`session-handoff` 会话交接、`ui-proposal-visuals` 界面方案按体量分级可视化出图、`ui-copy-trim` 界面文案瘦身与审查）与 5 项 `mx-*` 仅手动触发工作流（`mx-backup` 本地 Git 打包、`mx-audit` 双轨只读交互巡检、`mx-cleanup` 两拍全项目清理、`mx-swagger` 上游对接调研、`mx-noprose` 规则代码化与指令瘦身）。详见 [`skills/README.md`](./skills/README.md)。

## 仓库目录结构

```text
ai-coding-starter-kit/
├── templates/
│   ├── AGENTS.md                   # 第一层：精简全局作业规约母版
│   ├── 首次配置引导-提示词.md       # 第一层引导：AI 探测环境并生成个性化本机全局规约
│   ├── 初始开场白-模板.md           # 第三层：轻量化两拍启动模板（含第二拍可选项目根 AGENTS.md）
│   ├── 决策记录-精简母版.md         # 第四层：架构与可靠性判据母版 + 文档骨架
│   ├── 界面规范-模板.md             # 第四层：GUI 设计 Token 与交互规范模板
│   └── 工程与交互避坑清单.md        # 第四层：按形态分节的编码与提测自查 Checklist
├── skills/
│   └── README.md                   # 第二层：配套按需 Skills 索引与独立仓库引用
├── assets/
│   ├── four-layer-architecture.png  # 四层分层模块化架构高清图
│   └── two-phase-bootstrap-flow.png # 两拍启动流程示意高清图
├── README.md                       # 简体中文说明
├── README.en.md                    # English documentation
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE                         # MIT License
└── .github/
    ├── workflows/validate.yml      # 文档、链接与资产自动校验 CI
    ├── scripts/validate-docs.mjs   # 零依赖校验脚本
    └── ISSUE_TEMPLATE/             # Issue 模板
```

## License

[MIT](./LICENSE) © 2026 mmingji
