# Vite Vue3 组件库模板

一个开箱即用的 Vue3 组件库开发模板，集成了完整的代码质量保障体系。

## ✨ 特性

- ⚡️ **Vite 5** - 极速的开发体验
- 🖖 **Vue 3** - Composition API + `<script setup>`
- 🎨 **TypeScript** - 类型安全
- 📦 **pnpm Workspace** - Monorepo 支持
- 🔧 **ESLint + Prettier** - 代码规范和格式化
- 🐶 **Lefthook + Commitlint** - Git 提交规范
- 🎯 **配置包化** - 可复用的配置结构
- 🚀 **类型检查分离** - 极速的构建体验

## 📦 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发

```bash
pnpm dev
```

### 构建

```bash
# 快速构建（不检查类型）
pnpm build

# 完整构建（先检查类型）
pnpm build:check
```

### 代码检查

```bash
# ESLint 检查
pnpm lint

# ESLint 自动修复
pnpm lint:fix

# Prettier 格式化
pnpm format

# TypeScript 类型检查
pnpm type-check

# 完整检查（类型 + ESLint）
pnpm check
```

## 📂 项目结构

```
├── src/                    # 源代码
├── internal/               # 内部配置包
│   ├── eslint-config/      # ESLint 共享配置
│   └── commitlint-config/  # Commitlint 共享配置
├── .vscode/                # VSCode 配置
├── eslint.config.mjs       # ESLint 配置（简洁）
├── commitlint.config.js    # Commitlint 配置（简洁）
├── lefthook.yml            # Git Hooks 配置
└── pnpm-workspace.yaml     # pnpm workspace 配置
```

详细结构说明请查看 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)

## 🎯 配置特点

### 1. 配置包化设计

ESLint 和 Commitlint 配置被抽离到 `internal/` 目录，便于：

- 在 Monorepo 中多个包之间共享
- 统一管理和维护代码规范
- 快速复制到其他项目

```javascript
// eslint.config.mjs（仅 3 行）
import { defineConfig } from './internal/eslint-config/index.mjs';
export default defineConfig();
```

### 2. 类型检查分离

- 开发和构建默认**不执行**类型检查（速度快 5-10 倍）
- 依赖编辑器的实时类型检查（VSCode + Volar）
- 提供独立的类型检查命令：`pnpm type-check`
- 提交前不执行类型检查，保持提交流畅

### 3. 自动化 Git Hooks

使用 Lefthook（比 Husky 更快）自动化代码检查：

- **pre-commit**：自动格式化 + ESLint 修复
- **commit-msg**：检查提交信息格式
- **post-merge**：自动安装依赖

### 4. 提交信息规范

使用约定式提交（Conventional Commits）规范：

```bash
# ✅ 正确的提交信息
git commit -m "feat: 添加用户登录功能"
git commit -m "fix: 修复登录按钮无效"
git commit -m "docs: 更新 README"

# ❌ 错误的提交信息
git commit -m "添加功能"  # 缺少 type
```

## 🚀 扩展为 Monorepo

当前项目已经配置好 `pnpm-workspace.yaml`，可以轻松扩展为 Monorepo：

### 组件库模式

```
├── packages/
│   ├── components/     # 组件库核心
│   ├── utils/          # 工具函数
│   ├── hooks/          # 自定义 Hooks
│   └── theme/          # 主题配置
├── apps/
│   ├── docs/           # 文档站点
│   ├── playground/     # 在线演示
│   └── demo/           # 示例项目
└── internal/           # 共享配置
```

### 多应用模式

```
├── apps/
│   ├── admin/          # 后台管理
│   ├── mobile/         # 移动端
│   └── website/        # 官网
├── packages/
│   ├── shared/         # 共享代码
│   └── types/          # 类型定义
└── internal/           # 共享配置
```

详细扩展说明请查看 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)

## 📚 文档

- [ESLINT_SETUP.md](./ESLINT_SETUP.md) - ESLint 配置说明
- [GIT_HOOKS_SETUP.md](./GIT_HOOKS_SETUP.md) - Git Hooks 配置说明
- [TEST_GIT_HOOKS.md](./TEST_GIT_HOOKS.md) - Git Hooks 测试指南
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - 项目结构和扩展路径

## 🔧 VSCode 插件推荐

项目已配置推荐插件列表（`.vscode/extensions.json`）：

- Vue - Official (Volar) - Vue 3 支持
- ESLint - 代码检查
- Prettier - 代码格式化
- i18n Ally - 国际化支持（可选）
- Iconify - 图标预览（可选）

## 📝 最佳实践

### 开发流程

```bash
# 1. 启动开发
pnpm dev

# 2. 编写代码（编辑器实时检查）

# 3. 提交代码（自动格式化和检查）
git add .
git commit -m "feat: 添加新功能"

# 4. 推送前检查（可选）
pnpm check
```

### CI/CD 集成

```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3

      - run: pnpm install
      - run: pnpm check # 类型检查 + ESLint
      - run: pnpm build # 构建
```

## 🎯 设计理念

1. **配置包化** - 便于多项目复用和 Monorepo 扩展
2. **类型检查分离** - 提升开发和构建速度
3. **自动化优先** - 减少手动检查，提高效率
4. **渐进式增强** - 可以逐步扩展为组件库或多应用

## 📄 License

MIT

## 🙏 参考项目

- [Vben Admin](https://github.com/vbenjs/vue-vben-admin) - Monorepo 最佳实践
- [Element Plus](https://github.com/element-plus/element-plus) - 组件库参考

---

**开箱即用的 Vue3 组件库模板，专为高质量组件库和企业级项目设计！** 🚀
