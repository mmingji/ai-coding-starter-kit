# 配套按需技能（Companion Skills）

本目录用于索引与 `ai-coding-starter-kit` 配合使用的**按需加载技能（Skills）**。

## 为什么要把这些能力从 `AGENTS.md` 拆成独立 Skills？

在主流 AI 编程工具（Antigravity、DSH / DeepSeek Harness、Claude Code、Codex、Cursor 等）中，`AGENTS.md` 是**每轮常驻**的全局上下文，而 Skills 遵循 **Progressive Disclosure（渐进式披露）** 机制——平时仅保留极简名称与触发说明，只有在明确用到对应场景时才加载完整作业流程。

将低频专题流程、带脚本工具和长篇巡检指令拆到独立 Skills 仓库后：
- `templates/AGENTS.md` 保持精干聚焦，核心安全红线不会被低频细则稀释；
- 所有跨项目复用的 Skills（含安全删除脚本、本地备份与纯提示词工作流）统一归口到独立的 Skills 仓库维护与版本演进，本仓库只保留清单与引用。

---

## 独立 Skills 仓库引用

> **配套 Skills 仓库**：[mmingji/ai-coding-skills](https://github.com/mmingji/ai-coding-skills)（统一维护以下全部 9 个可安装 Skill，含零依赖 Node.js 安全删除脚本与回归测试；克隆该仓库即可按需或一键装齐。）

### 配套 Skills 清单（9 项：4 项自动触发 + 5 项 `mx-*` 仅手动触发）

| Skill 名称 | 触发方式 | 权限属性 | 职责与核心能力 | 建议触发时机 | 仓库位置 |
| --- | --- | --- | --- | --- | --- |
| `safe-delete` | 自动触发（规则绑定） | 写操作（回收站 + 熔断） | 零依赖 Node.js 守护脚本，提供工作区围栏、6 道硬熔断、`plan`/`apply` 防篡改校验令牌与操作系统回收站删除，与 `templates/AGENTS.md` 删除红线直接联动 | 任意文件或目录删除时强制触发 | [`skills/safe-delete`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/safe-delete) |
| `session-handoff` | 自动触发（规则绑定） | 只读生成交接稿 | **会话交接开场白**：按标准结构生成简洁、可粘贴的下一会话开场白（工作区路径与状态、分支/最新提交、必读文档顺序、当前基线、待办遗留、本轮任务） | 长会话切换主题、上下文变重或跨天续作前 | [`skills/session-handoff`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/session-handoff) |
| `ui-proposal-visuals` | 自动触发（规则绑定） | **只读出图** | **界面方案按体量可视化出图**：先只读取证真实设计 Token 与源码基线，再按改动体量分级产出多版本可视化对比——**L1 局部微调**（图标/角标/明度梯度/单行控件）出紧凑局部对比卡、**L2 页面级改造**出多方案完整设备屏展板、**L3 体系级重构**出可交互多页完整原型；严守“精确 UI/色值/SVG 用 HTML+CSS+SVG 渲染，仅非几何插画用生图工具”红线，兼容多 Agent 交付（非内嵌画板/独立页交付 L1 时正文附静态对比截图） | 提出界面、配色、图标、组件、页面瘦身或 UI 重构方案前 | [`skills/ui-proposal-visuals`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/ui-proposal-visuals) |
| `ui-copy-trim` | 自动触发（规则绑定） | 两拍读写审查（改前须确认） | **界面文案瘦身与审查**：提供界面文案 8 条删减准则（直接命名动作、不写实现口径/后台机制与验收指标目标值、只留关键不可逆后果、不解释可逆操作、不复读标题、用控件替代说明段落等）；存量清理分两拍——第一拍只读扫描输出「改前/改后」Markdown 对照表（删整块说明容器或影响留白时按需联动 `ui-proposal-visuals` 附对比图）与受影响测试清单，确认后第二拍最小改动落地并将脆弱字面断言迁移为行为与数据结果断言 | 编写/改版 UI 文案、存量说明文字瘦身或解耦文案脆弱断言时 | [`skills/ui-copy-trim`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/ui-copy-trim) |
| `mx-backup` | **仅手动触发**（`/mx-backup`） | 只读打包归档 | 校验工作区状态后使用 `git bundle` 打包完整提交历史，盘点 `.gitignore` 中的重要素材并提示敏感文件加密（含 `disable-model-invocation: true`） | 项目阶段归档、迁移或本地冷备份时显式点名 | [`skills/mx-backup`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/mx-backup) |
| `mx-audit` | **仅手动触发**（`/mx-audit`） | **严格只读** | **全盘交互巡检（双轨并行、分开汇报、不擅自改代码）**：<br>① **轨道 A（存量实现全链路排雷）**：按真实用户多步路径逐模块源码取证走查跨页/跨接口联动、增删改切同步与残留、空态/极值/时区/取消与弱网回滚/并发重入/遮挡滚动冲突与统计口径一致性，分级附源码依据与修复选项；<br>② **轨道 B（脱离现状的业务场景与体验缺口审视）**：主动剥离既有页面结构与历史“暂不做”惯性，结合项目行业背景与领域惯例，沿“首次上手 → 日常高频 → 长期留存”全周期从领域惯例与遗漏业务场景、高频可达与减步、归属感与首次引导、结果解释与正反馈、容错与资产安全感、长期维护成本 6 个维度，按「用户痛点 + 建议方案 + 影响面与改动量级（小/中/大）」单列供拍板（仅提醒不擅扩范围；含 `disable-model-invocation: true`） | 核心功能跑通后、提测前或评估体验断层时显式点名 | [`skills/mx-audit`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/mx-audit) |
| `mx-cleanup` | **仅手动触发**（`/mx-cleanup`） | 读写清理（删文件走确认） | **全项目扫一遍**：清理无用文件（经 `safe-delete` 确认）、过时/重复/矛盾注释、死代码、空函数与乱码，补齐缺失关键注释，精炼常规项目文档、盘点停更/已冻结过程台账并对齐全库口径（面向 AI 规则代码化下沉请用 `/mx-noprose`；含 `disable-model-invocation: true`） | 大重构收尾、阶段合并或清理代码债时显式点名 | [`skills/mx-cleanup`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/mx-cleanup) |
| `mx-swagger` | **仅手动触发**（`/mx-swagger`） | 调研与建档 | **上游对接与调研**：适用于 Swagger / OpenAPI 及各类第三方接口文档包；全量盘点本次实需接口 vs 上游全量并产出接口清单（路径/方法/已读/未读，不靠猜名检索，无关模块只记目录不通读），遇修订措辞回溯旧文不跳整篇，按四类差异对照表（双方都有 / 上游有我方未接 / 我方有上游没有 / 都没有）维护并定期瘦身《对接说明》（含 `disable-model-invocation: true`） | 接入第三方系统或上游接口包更新时显式点名 | [`skills/mx-swagger`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/mx-swagger) |
| `mx-noprose` | **仅手动触发**（`/mx-noprose`） | 两拍读写治理（先守护再删文） | **规则代码化与指令瘦身**：跨 Agent 盘点 `AGENTS.md`/Skills/`docs/**` 等给 AI 看的非结构化文本，将可机械校验的规则下沉为类型、Lint、静态守护测试或校验脚本并做红灯负向验证，清理重复废话与停更过程台账（经 `safe-delete`），去双写并将人类决策记忆移出 AI 热路径（常规源码清理请用 `/mx-cleanup`；含 `disable-model-invocation: true`） | 规则文档膨胀、教训反复重说或治理 AI 上下文热路径时显式点名 | [`skills/mx-noprose`](https://github.com/mmingji/ai-coding-skills/tree/main/skills/mx-noprose) |

---

## 跨 Agent 安装与目录约定

克隆 [ai-coding-skills](https://github.com/mmingji/ai-coding-skills) 后，推荐直接复制其根目录 [`SETUP-PROMPT.md`](https://github.com/mmingji/ai-coding-skills/blob/main/SETUP-PROMPT.md) 引导 AI 自动完成安装、本机路径实填与验证；也可手动将 `skills/` 下全部或需要的技能目录（每个目录包含 `SKILL.md` 及可选 `scripts/`）复制到对应位置自动发现：

- **全局生效（推荐）**：`~/.agents/skills/<skill-name>/`（Windows 下为 `%USERPROFILE%\.agents\skills\<skill-name>\`，Antigravity、DSH 等主流工具均直接自动发现；DSH 亦支持 `~/.dsh/skills/<skill-name>/`）
- **单项目生效**：`<你的项目根目录>/.agents/skills/<skill-name>/`（DSH 亦支持 `<项目根目录>/.dsh/skills/<skill-name>/`）
