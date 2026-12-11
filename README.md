# ai-coding-starter-kit

<p align="left">
  <strong>简体中文</strong> | <a href="./README.en.md">English</a>
</p>

<p align="left">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Workflow-Two--Phase%20Bootstrap-brightgreen.svg" alt="Two-Phase Bootstrap">
  <img src="https://img.shields.io/badge/Compatible-Antigravity%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-blueviolet.svg" alt="Cross-Agent Compatible">
</p>

一套从真实 AI 协作项目实战中打磨沉淀的 **AI 辅助开发项目起手三套文档**：

1. **[AGENTS.md](./AGENTS.md)**：全局作业规约（沟通、改动流程、安全删文件、Git 纪律、验证红线、代码注释与 UI/CLI 底线）。
2. **[初始开场白-模板.md](./初始开场白-模板.md)**：新项目两拍启动提示词（先调研、盘缺口、给方案与选型问答，拍板后再建仓落文档进入编码）。
3. **[决策记录-通用.md](./决策记录-通用.md)**：跨形态可裁剪通用工程决策母版（上篇全形态通用核心 + 下篇 Web/移动端/服务端/CLI 五大选配包）。

适用于 **Antigravity、Claude Code、Codex、Cursor** 等所有主流 AI 编程工具。

---

## 为什么需要起手三套文档

直接让 AI 边聊边写代码，往往在中后期遇到四个高频痛点：

- **前期不问清楚就闷头写**：需求缺口和隐含假设被 AI 悄悄默认，写到一半整块返工。
- **口径到处散落、改一处忘三处**：文档、代码、注释各说各话，几轮会话后连自己都记不清当初为什么这样定。
- **缺乏工程底线与安全刹车**：不跑真实启动验证就宣称通过、乱删文件、把密钥或乱码写进仓库。
- **长会话失忆**：上下文压缩后忘掉前序约定，换一个新会话又得从头交代一遍。

这三套文档分别负责**定纪律（规约）**、**控节奏（两拍启动）**、**锁判据（可裁剪决策母版）**，让每一个新项目从第一句对话起就走在稳定、可追溯、低返工的轨道上。

---

## 两拍启动流程

```mermaid
flowchart TD
    A["准备新项目：配置全局 AGENTS.md + 填写初始开场白模板"] --> B["第一拍：只读调研、盘缺口、出方案草图与选型问答"]
    B --> C{"人工拍板选型、风格与边界"}
    C -- "补充或调整" --> B
    C -- "确认拍板" --> D["第二拍：建仓与 .gitignore、整块裁剪并顺号生成项目 docs/决策记录.md"]
    D --> E["落齐项目文档骨架（含 GUI 界面规范）"]
    E --> F["确认首次提交授权 -> 进入编码与持续验证"]
```

---

## 三套文档定位与配合关系

| 文档 | 放哪里 | 解决什么问题 | 演进方式 |
| --- | --- | --- | --- |
| [AGENTS.md](./AGENTS.md) | 放进 AI 工具全局配置目录（如 `~/.gemini/AGENTS.md`、`~/.claude/CLAUDE.md` 等） | 管住 AI 的日常协作行为：沟通口径、改动确认、安全删文件、本地 Git、验证 0 跳过与防乱码 | 跨项目常驻生效，按需微调 |
| [初始开场白-模板.md](./初始开场白-模板.md) | 留在本地模板目录，每次开新项目复制填写作为第一条消息 | 强制 AI 先执行「第一拍（调研/缺口/草图/选型问答）」停下等拍板，再执行「第二拍（建仓/裁剪文档/落设计规范）」 | 每次新建或二开项目按需填空使用 |
| [决策记录-通用.md](./决策记录-通用.md) | 留在本地模板目录，技术选型定稿后复制到新项目 `docs/决策记录.md` | 把高频工程坑沉淀成可检查的判据：上篇 4 章全形态必看，下篇 5 套选配包（GUI / PC 中后台 / 移动与小程序 / 多账号服务端 / CLI）按项目形态整块裁剪 | 复制进项目后一次性裁剪顺号，之后只以项目内 `docs/决策记录.md` 为权威 |

---

## 3 步快速上手

### 第 1 步：克隆本仓库到本地模板目录

```bash
git clone https://github.com/mmingji/ai-coding-starter-kit.git <你的通用模板目录>
```

### 第 2 步：接入全局规约并按个人背景微调

1. 将本仓库的 [AGENTS.md](./AGENTS.md) 复制到你所用 AI 工具的全局规则位置（例如 Antigravity 的 `~/.gemini/AGENTS.md`，或 Claude Code 的 `~/.claude/CLAUDE.md`）。
2. 检查并按需修改 `AGENTS.md` 中「代码与注释」第 1 条（标注了 `【按个人技术背景按需修改】` 的背景描述），让 AI 精准知道你擅长什么、哪一层需要它讲得更细。
3. **强烈建议配套安装安全删除技能**：`AGENTS.md` 改动流程第 8 条已预置强制安全删除红线，配合 **[agent-safe-delete](https://github.com/mmingji/agent-safe-delete)** 可确保 AI 任何删除操作均走「工作区围栏 + 6 道熔断 + 系统回收站」，彻底杜绝误删盘符根目录的风险。

### 第 3 步：启动一个新项目

1. 复制 [初始开场白-模板.md](./初始开场白-模板.md)，填好顶部的「工作区、项目背景、现状与运行环境、硬约束、本期边界」，并将模板内的 `<你的通用模板目录>` 替换为你第 1 步的真实本地路径。
2. 将整段开场白发给 AI，先完成**第一拍**（不写正式代码，只看缺口表、方案草图与选型问答）。
3. 勾选拍板后，让 AI 执行**第二拍**（初始化 Git、复制并整块裁剪 `决策记录-通用.md` 顺号、落齐文档骨架），再进入编码阶段。

---

## 配套项目

- **[agent-safe-delete](https://github.com/mmingji/agent-safe-delete)**：跨 Agent 通用安全删除技能与零依赖守护脚本（工作区围栏 + 6 道硬熔断 + `plan`/`apply` 防篡改校验令牌 + 操作系统回收站），与本仓库 `AGENTS.md` 第 8 条无缝联动。

## 仓库目录结构

```text
ai-coding-starter-kit/
├── AGENTS.md                   # 全局 AI 协作规约（含安全删除红线）
├── 初始开场白-模板.md           # 新项目两拍启动提示词模板
├── 决策记录-通用.md             # 跨项目形态可裁剪通用决策母版
├── README.md                   # 简体中文说明
├── README.en.md                # English documentation
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE                     # MIT License
└── .github/
    └── ISSUE_TEMPLATE/         # Issue 模板
```

## License

[MIT](./LICENSE) © 2026 mmingji
