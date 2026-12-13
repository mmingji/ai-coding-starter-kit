/**
 * ai-coding-starter-kit 文档与模板完整性零依赖校验脚本
 *
 * 职责：
 * 1. 校验全部核心模板、索引与视觉流程图资产完整存在；
 * 2. 校验全仓 Markdown 文件采用 UTF-8 无 BOM 编码；
 * 3. 校验全部 ./ 相对链接均指向真实存在的文件；
 * 4. 校验中英文 README 无未替换占位符、无原始 Mermaid 框图残留。
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..", "..");

const REQUIRED_FILES = [
  "README.md",
  "README.en.md",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "LICENSE",
  "skills/README.md",
  "templates/AGENTS.md",
  "templates/首次配置引导-提示词.md",
  "templates/初始开场白-模板.md",
  "templates/决策记录-精简母版.md",
  "templates/界面规范-模板.md",
  "templates/工程与交互避坑清单.md",
  "assets/four-layer-architecture.png",
  "assets/two-phase-bootstrap-flow.png",
];

function walkMarkdownFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkMarkdownFiles(full, out);
    } else if (entry.name.endsWith(".md")) {
      out.push(full);
    }
  }
  return out;
}

function hasUtf8Bom(filePath) {
  const buf = fs.readFileSync(filePath);
  return buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
}

const errors = [];

// 1. 必选文件与视觉资产存在性
for (const rel of REQUIRED_FILES) {
  const abs = path.join(REPO_ROOT, rel);
  if (!fs.existsSync(abs)) {
    errors.push(`缺少必选文件：${rel}`);
  }
}

// 2. 全仓 Markdown 编码与相对链接检查
const mdFiles = walkMarkdownFiles(REPO_ROOT);
let linkCount = 0;
for (const filePath of mdFiles) {
  const relFile = path.relative(REPO_ROOT, filePath);
  if (hasUtf8Bom(filePath)) {
    errors.push(`发现 UTF-8 BOM：${relFile}`);
  }
  const content = fs.readFileSync(filePath, "utf8");
  const matches = content.matchAll(/\]\(\.\/([^)#]+)/g);
  for (const m of matches) {
    linkCount++;
    const target = decodeURIComponent(m[1]);
    const resolved = path.resolve(path.dirname(filePath), target);
    if (!fs.existsSync(resolved)) {
      errors.push(`相对链接失效：${relFile} -> ./${m[1]}`);
    }
  }
}

// 3. 中英文 README 专项检查（无占位符、无原始 Mermaid 框图残留）
for (const readme of ["README.md", "README.en.md"]) {
  const content = fs.readFileSync(path.join(REPO_ROOT, readme), "utf8");
  if (content.includes("<your-skills-repo>")) {
    errors.push(`${readme} 残留未替换占位符 <your-skills-repo>`);
  }
  if (/```mermaid/i.test(content)) {
    errors.push(`${readme} 残留原始 Mermaid 代码块，请统一使用 assets/ 高清图`);
  }
}

if (errors.length > 0) {
  console.error("[ERR] 文档校验未通过：");
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `[OK] 校验通过：必需文件 ${REQUIRED_FILES.length}/${REQUIRED_FILES.length}，Markdown ${mdFiles.length} 份（0 BOM），相对链接 ${linkCount} 条全部有效。`
);
