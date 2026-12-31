# Changelog

本项目变更遵循 [Semantic Versioning](https://semver.org/) 规范。

## [2.6.3] - 2026-12-31

### Changed
- **补强省略号截断全局兜底、多栏卡片留白边界与滚动条对称留白技巧（`templates/界面规范-模板.md`、`templates/工程与交互避坑清单.md`）**：
  - **省略号截断按需全名提示（全局兜底）**：在 `templates/界面规范-模板.md` 新增二-6 并升级 `templates/工程与交互避坑清单.md` 第二章检查项，覆盖桌面端单行（`scrollWidth - clientWidth > 1`）与多行（`scrollHeight - clientHeight > 1`）溢出测量与 `1px` 亚像素容差，推荐根壳层单一轻量全局事件委托（`pointerover`/`mouseover` + `focusin`，附私有标记属性保护组件显式自定义 `title`）替代全站零散手挂 Hook；
  - **多栏卡片布局与留白边界（修订既有“一律等高”口径）**：在 `templates/界面规范-模板.md` 新增三-6「多栏卡片布局与留白边界【按需选用】」（原移动端与触控规范顺排为三-7），并将 `templates/工程与交互避坑清单.md` 第二章原「并排卡片与头部检索布局」拆分为「多栏卡片布局与防结构性死空」与「头部检索与溢出标签宽度」——明确区分同构等高与异构自然高度、可伸缩主体 `flex: 1` 与离散短卡 `height: auto`、多栏子列数密度配平、水平强关联信息防 `space-between` 两端撕裂，以及同维度并列分组真实数据稀缺的语义性留白豁免；
  - **滚动条预留槽位对称留白技巧**：在 `templates/界面规范-模板.md` 三-4 与 `templates/工程与交互避坑清单.md` 第二章补入固定占位槽宽环境下可将滚动条侧内边距扣减槽宽以保持左右视觉对称、零 JS 获得等效悬浮观感。

## [2.6.2] - 2026-12-31

### Changed
- **补强表格列宽、多级表头、表单聚焦与滚动条 CSS 实现级防呆约束（`templates/界面规范-模板.md`、`templates/工程与交互避坑清单.md`）**：
  - **铺满型表格列宽防宽屏空白荒漠**：在 `templates/界面规范-模板.md` 三-5 与 `templates/工程与交互避坑清单.md` 第二章明确区分铺满容器表格（`width: 100%; table-layout: fixed` 按内容权重分配比例列宽，含固定辅助列时不超宽或仅由长文本主列吸收余宽，禁用“全固定小 `px` + 单个短文本列 `auto`”）与多列可横滚宽表（显式列宽走外层横滚，不强挤 `100%`）；
  - **多级分组表头层级辨识度**：采用通用防过拟合版，明确拉开表头与表体、父分组与子列、组与组三层视觉边界（独立底色、表头强底边如 `2px`、组间加粗竖分割线，需区分业务含义时用低饱和分组色或顶/底细色条且不挪用四态状态色），禁仅靠极细淡线导致浅色主题下糊成一片；
  - **表单输入控件聚焦禁双重边框**：在 `templates/界面规范-模板.md` 三-2 与 `templates/工程与交互避坑清单.md` 第二章按形态区分聚焦态——单选/复选与无实体外框按钮保留 `outline-offset`，有实体边框的文本输入/下拉/多行框统一 `outline: none` 配边框强调色（可选紧贴柔和光晕），禁叠全局 `:focus-visible` 外扩框且禁丢失可见聚焦反馈；
  - **滚动条 CSS 实现级防呆**：在 `templates/界面规范-模板.md` 三-4 与 `templates/工程与交互避坑清单.md` 第二章说明现代 Chromium 已废弃 `overflow: overlay`、禁在 `:hover` 切换 `overflow: hidden`/`auto`，推荐保持 `overflow: auto` 配 `scrollbar-gutter: stable` 与默认透明/悬停或滚动显色（或覆盖式自定义滚动条组件）。

## [2.6.1] - 2026-12-29

### Changed
- **补强弹窗顶边固定防跳变的 CSS 实现级约束（`templates/界面规范-模板.md`、`templates/工程与交互避坑清单.md`）**：
  - 在 `templates/界面规范-模板.md` 三-3 明确动态/多标签弹窗禁用垂直居中（`align-items: center`、`place-items: center`、`top: 50%` 偏移或组件库 `centered`），统一改用 `align-items: flex-start` 配固定距顶留白，并要求 `max-height` 扣除上下留白防矮屏截断；
  - 在 `templates/工程与交互避坑清单.md` 第二章新增「弹窗顶边固定防跳变」自查项，区分大弹窗与简短定高确认窗距顶偏置口径。

## [2.6.0] - 2026-12-28

### Added & Changed
- **新增「需求逐项核对闭环」并按大模型高效执行准则重整 `templates/AGENTS.md`**：
  - 在「核对、验证与收口」新增第 1 条「需求逐项核对闭环」——多条修改意见或按文档改动时先逐条拆解落实，进入验证/提交或下一步前必须回读原指令或文档对照实际改动补齐遗漏，最终汇报交代逐项覆盖结果（严禁静默漏项）；
  - 按执行生命周期与首尾强注意力原则重组为均衡 5 块（顶部总纲与用户背景 + 沟通与决策 3 条 + 改动与文档纪律 5 条 + 核对、验证与收口 4 条 + 安全与硬红线 4 条），顺排收口四步（核对 → 实跑验证 → Git 提交 → 会话交接），将「存量数据保护红线」从复合长句独立提拔至文末硬红线区，全条目统一短主题前缀，原有规则 100% 保留无丢失。
- **同步更新引导提示词、双语 README 与两张 2560px 高清示意图**：
  - `templates/首次配置引导-提示词.md` 将“沟通第 3 条”同步更新为“「沟通与决策」第 3 条”；
  - 更新中英文 `README.md` / `README.en.md` 中第一层说明、文件总览表与图片 alt 版本号至 `v2.6`；
  - 重绘 `assets/four-layer-architecture.png` 与 `assets/two-phase-bootstrap-flow.png` 至 `v2.6`。

## [2.5.3] - 2026-12-28

### Changed & Fixed
- **补齐中后台宽表排版与滚动隔离规范（`templates/界面规范-模板.md`、`templates/工程与交互避坑清单.md`）**：
  - 在 `templates/界面规范-模板.md` 三-5 与 `templates/工程与交互避坑清单.md` 第二章补入「右对齐数值列紧邻左对齐文本/状态列增宽交界留白或窄状态胶囊列居中」「宽表操作列右侧 `sticky` 固定配不透明底色（含悬停与实底叠层选中态、双 `sticky` 右上角表头更高层级）与左侧分割线」「跨全列展开/嵌套子行按视口宽左粘滞防横向滚动混叠」约束；
  - 拆分 `templates/界面规范-模板.md` 三-5 表格长句为 3 条独立子项，修正原表述中“右列 `padding-right`”方向歧义为“右对齐列 `padding-right`”，并将避坑清单中 `≥24px～28px` 统一规范为 `≥ 24px`（建议 `24px` 至 `28px`）。

## [2.5.2] - 2026-12-25

### Changed & Fixed
- **补强全局规约与决策母版细节（`templates/AGENTS.md`、`templates/决策记录-精简母版.md`、`templates/首次配置引导-提示词.md`）**：
  - `templates/AGENTS.md` 沟通第 1 条收紧为“禁止只用内部编号、方案代号或备选选项字母，引用文档条款须带文档名”，第 3 条将半角波浪号口径由“避免使用”统一为“禁用”，第 4 条补回敢于指出“不合理”，改动第 1 条补回“引入系统级运行时”拍板门禁；
  - `templates/决策记录-精简母版.md` 二-6 补回“密钥仅存服务端、不打包进前端或客户端产物”；
  - `templates/首次配置引导-提示词.md` 第三步补充“已安装 `safe-delete` 时将永久删除禁令按当前 OS 具体化”。
- **修复跨模板口径冲突与旧术语残留**：
  - `templates/初始开场白-模板.md` 第 4 条统一「输入需求源版本」单一归属（记录在《方案设计》开头，轻量工具无《方案设计》时再落《决策记录》），与 `决策记录-精简母版.md` 一-1 一致；
  - `README.md` 去除已废除旧术语「四出口裁剪规则」，改为“按需裁剪与跳过边界”；`.github/ISSUE_TEMPLATE/bug_report.md` 补入 `templates/首次配置引导-提示词.md`；`skills/README.md` 对齐 `ai-coding-skills` `v2.1.2` 口径。
- **重绘修正两张 2560px 高清图**：修复 `assets/four-layer-architecture.png` 第三层底部错位文案（去除“第三拍”误写），修复 `assets/two-phase-bootstrap-flow.png` 步骤 4 笔误（“框架自检手动”→“框架自带手段”）并对齐第二拍 4 至 7 四步编号。

## [2.5.1] - 2026-12-24

### Changed & Fixed
- **默认由 `git log` 代替《提交历史》（`templates/决策记录-精简母版.md` 一-1）**：明确迭代进度与变更流水默认直接归口 `git log`，不再单独维护《提交历史》文档（仅无 Git 环境或对外发布版本时按需维护 `CHANGELOG.md`）；《实施计划》仅在跨多周分阶段推进时短期使用，阶段完结后及时清理。
- **同步 `mx-cleanup` 停更过程台账口径**：在 `skills/README.md` 同步补充 `mx-cleanup` 盘点停更/已冻结过程台账的说明。
- **修复 GitHub Actions Node.js 20 废弃告警（`.github/workflows/validate.yml`）**：将 `actions/checkout` 与 `actions/setup-node` 升级至 `@v7` 并将运行版本升至 Node `22`。

## [2.5.0] - 2026-12-24

### Added & Changed
- **对齐 `ai-coding-skills` v2.1.0（9 项技能：4 自动 + 5 `mx-*` 手动）**：在 `skills/README.md` 与中英文 `README.md` / `README.en.md` 中将 `mx-api` 同步更名为 `mx-swagger`，并新增第 9 项仅手动触发技能 **`mx-noprose`**（跨 Agent 通用的规则代码化下沉与 AI 指令/文档瘦身技能）。
- **升级两张 2560px 高清视觉图至 v2.5**：重绘 `assets/four-layer-architecture.png` 与 `assets/two-phase-bootstrap-flow.png`，同步体现第二层 4 项规则联动自动触发技能 + 5 项 `mx-*` 仅手动触发技能（含 `mx-swagger` 与 `mx-noprose`）。

## [2.4.0] - 2026-12-23

### Changed
- **对齐 `ai-coding-skills` v2.0.0 触发分层与 `mx-*` 重命名**：在 `skills/README.md` 与中英文 `README.md` / `README.en.md` 中同步更新 4 项仅手动触发技能的新名称（`local-git-backup` → `mx-backup`、`interaction-audit` → `mx-audit`、`project-cleanup` → `mx-cleanup`、`api-integration` → `mx-api`，均带 `disable-model-invocation: true`），清晰区分「4 项规则联动自动触发技能 + 4 项 `mx-*` 仅手动触发技能」。
- **升级两张 2560px 高清视觉图至 v2.4**：重绘 `assets/four-layer-architecture.png` 与 `assets/two-phase-bootstrap-flow.png`，同步体现第二层 4 项自动触发技能与 4 项 `mx-*` 手动触发技能分工。

## [2.3.0] - 2026-12-21

### Added & Changed
- **全局规约新增“界面文案与测试断言”常驻底线 (`templates/AGENTS.md`)**：在「改动与文档纪律」新增第 7 条，约束界面只写操作者当下需要的字段、数值、状态、校验提示与不可逆操作后果，不写实现口径、数据来源、只读/保存机制或演示边界长句，且自动化测试断言交互行为与数据结果、不逐字锁定解释性长文案（并支持与 `ui-copy-trim` 技能联动）。
- **同步纳入第 8 项配套技能 `ui-copy-trim`**：更新 `skills/README.md`（清单扩至 8 项）、`templates/首次配置引导-提示词.md`（第一步探测与第二步联动问答纳入 `ui-copy-trim`）以及中英文 `README.md` / `README.en.md`。
- **对齐第四层界面规范与测试避坑口径**：在 `templates/界面规范-模板.md`（二-3「界面只放数据与操作」、四-1「自动化防回归」）与 `templates/工程与交互避坑清单.md`（六「稳定语义定位点」）同步补充演示短标识与测试行为断言口径，保持四层文档完全一致。
- **升级两张 2560px 高清视觉图至 v2.3**：重绘 `assets/four-layer-architecture.png` 与 `assets/two-phase-bootstrap-flow.png`，同步展示全部 8 项配套技能（新增 `ui-copy-trim`）及第一层极简界面文案与测试行为断言常驻红线。

## [2.2.1] - 2026-12-20

### Changed
- **对齐 `interaction-audit` 轨道 B 口径与清理多余修饰语**：在 `skills/README.md` 中同步更新 `interaction-audit` 轨道 B 为 6 维度（补齐结合当前项目行业背景与领域惯例的「遗漏业务场景建议」与轨道 A「中途取消」边界），并精简多余的“通用”及冗余括号标题。
- **补齐全局规约开源母版两项高价值底线 (`templates/AGENTS.md`)**：沟通方式第 4 条补回“使用交互式选项面板时，会话正文仍保留简明说明或结论摘要”；改动与文档纪律第 4 条补回“存量真实数据变更字段或存储结构前须先明确兼容或迁移策略，不得静默丢弃旧数据”。
- **对齐 DSH + `open-artifacts` 引导分流与 `ui-proposal-visuals` 交付口径**：在 `templates/首次配置引导-提示词.md` 中补充只读探测 DSH `open-artifacts` 插件并在仅写入 `~/.dsh/AGENTS.md` 时自动细化 `ui-proposal-visuals` → `open-artifacts` 串联规则（不影响其他工具规约）；在 `skills/README.md` 同步补充非内嵌画板交付 L1 时正文附静态对比截图说明。

## [2.2.0] - 2026-12-14

### Added & Changed
- **全局规约新增“界面方案附可视化对比图”轻量化钩子**：在 `templates/AGENTS.md` 沟通方式第 3 条补充 1 句常驻触发规则——涉及界面、配色、图标、组件或布局的优化与改版方案须按改动体量附可视化对比图或交互原型，不只给纯文字（已装 `ui-proposal-visuals` 技能则按其分级出图）。
- **同步纳入第 7 项配套技能 `ui-proposal-visuals`**：更新 `skills/README.md`（清单扩至 7 项）、`templates/首次配置引导-提示词.md`（第一步技能探测与第二步联动问答纳入 `ui-proposal-visuals`）以及中英文 `README.md` / `README.en.md`。
- **升级两张 2560px 高清视觉图至 v2.2**：重绘 `assets/four-layer-architecture.png` 与 `assets/two-phase-bootstrap-flow.png`，全面同步全部 7 项配套技能（新增 `ui-proposal-visuals`）与第一层界面方案出图常驻钩子。
- **补充跨端滚动条按需浮现与防抖动规范**：在 `templates/界面规范-模板.md` 第三章新增第 4 条（默认隐藏、鼠标移入或触屏滑动时浮现、悬浮覆盖防抖动与边缘可滚提示），并同步对齐 `templates/工程与交互避坑清单.md` 对应检查项。

## [2.1.1] - 2026-12-13

### Added & Changed
- **补齐 DSH（DeepSeek Harness）全链路兼容说明**：在双语 README 徽章与正文、`skills/README.md` 及 `templates/首次配置引导-提示词.md` 中完整纳入 DSH（`~/.dsh/AGENTS.md` 与 `~/.agents/skills/` / `~/.dsh/skills/`），同步更新 GitHub 仓库简介与 Topics。
- **统一全仓库视觉图表风格**：新增与流程图同风格的高清四层架构图 `assets/four-layer-architecture.png` 替换默认 Mermaid 框图；同步升级 `assets/two-phase-bootstrap-flow.png` 至 v2.1（补齐 DSH、首次配置引导与第二拍项目根 `AGENTS.md`），并移除英文 README 中重复的 Mermaid 流程图。

## [2.1.0] - 2026-12-13

### Added
- **层级 1 本机个性化引导 (`templates/首次配置引导-提示词.md`)**：新增纯 AI 首次配置引导提示词，由 AI 只读探测本机 OS/Shell、全局规则路径与已装 Skills，经 5 题偏好问答自动生成零假设括号的个性化本地全局规约（不改动仓库内开源母版）。
- **层级 2 项目级 `AGENTS.md` 生成步骤**：在 `templates/初始开场白-模板.md` 第二拍新增可选步骤「生成或对齐项目根 `AGENTS.md`」，基于实测项目环境与第一拍拍板结论实填可执行命令、3 至 5 条项目级硬边界与权威文档指针表，严控百行以内、不抄录全局规约或《决策记录》全文。

### Changed
- 同步更新 `templates/决策记录-精简母版.md` 一-1「文档骨架与单一归属」与双语 `README.md` / `README.en.md`，统一纳入首次配置引导与项目级 `AGENTS.md` 定位。

## [2.0.0] - 2026-12-13

### Changed
- **架构升级为四层分层套件**：将原顶层三份文档统一重整迁入 `templates/`，避免维护本仓库时根目录 `AGENTS.md` 被 AI 误加载为当前项目规则，并彻底消除跨文档重复与职责越界。
- **大幅瘦身全局规约 (`templates/AGENTS.md`)**：体积压缩约 51%（由 10.0 KB / 57 行精简至 4.9 KB / 29 行），仅保留跨项目高频协作与安全硬红线；将「用户背景」独立置顶；开源版 Git 策略改为“默认每次本地 `commit` 前确认，附自动本地提交可选注释”；删除红线解耦私有脚本命令参数，保留策略底线与 `safe-delete` 可选联动。
- **轻量化两拍开场白 (`templates/初始开场白-模板.md`)**：取消“无分叉也要硬凑选择题”；GUI 线框图改为默认页面清单 + Mermaid 流程图（HTML 线框图按需勾选）；视觉风格调研支持与技术选型分步避免单轮过载；移除冗余重复细则与结尾咒语。
- **拆分原 `决策记录-通用.md` 为职责单一的三份模板**：
  - `templates/决策记录-精简母版.md`：仅留约 21 条高价值架构/可靠性判据，并作为文档骨架与单一归属的唯一权威源；
  - `templates/界面规范-模板.md`：统一收口原 `AGENTS.md` 的 GUI 底线与原决策母版的视觉/组件交互约定，增加 Token 映射表与破例登记表；
  - `templates/工程与交互避坑清单.md`：收纳各项目形态高频工程与交互防坑 Checklist，按需查阅，不再强制抄录进项目决策记录。
- 同步更新中英文 `README.md` / `README.en.md`，新增四层架构 Mermaid 图、重绘 v2.0 高清流程图 `assets/two-phase-bootstrap-flow.png`，并在 `templates/AGENTS.md` 保留轻量化会话切换提醒钩子、在 `templates/决策记录-精简母版.md` 保留“框架自带不删判据”与文档卫生防膨纪律。

### Added
- 新增 `skills/README.md`：作为第二层配套按需 Skills 索引并正式链接独立合集仓库 [ai-coding-skills](https://github.com/mmingji/ai-coding-skills)，完整收录 `safe-delete`、`local-git-backup` 以及从原 `AGENTS.md` 拆离的 4 个工作流 Skill（含升级为通用双轨制的 `interaction-audit`、`project-cleanup`、`api-integration`、`session-handoff`）。

### Removed
- 从仓库顶层移除旧版 `AGENTS.md`、`初始开场白-模板.md` 与 `决策记录-通用.md`（内容已分别重构迁入 `templates/` 与 `skills/README.md`，历史版本仍可在 v1.0.0 Git 提交中回溯）。

## [1.0.0] - 2026-12-11

### Added
- 发布 AI 辅助开发项目起手三套核心文档：`AGENTS.md`（全局作业规约）、`初始开场白-模板.md`（两拍启动模板）与 `决策记录-通用.md`（跨项目形态可裁剪决策母版）。
- 内置安全删除约束红线，联动配套安全删除技能（早期独立为 `agent-safe-delete`，v2.0 起已统一整合至 [ai-coding-skills](https://github.com/mmingji/ai-coding-skills)）。
- 提供中英文双语 README、两拍启动 Mermaid 流程图与开源协作标准文件。
