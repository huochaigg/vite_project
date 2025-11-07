# 项目结构说明

## 📦 当前项目结构

```
vite-vue3-component-library/
├── src/                        # 源代码
│   ├── App.vue
│   ├── main.ts
│   └── styles/                 # 样式文件
│
├── internal/                   # 内部配置包
│   ├── eslint-config/          # ESLint 共享配置
│   │   ├── index.mjs
│   │   └── package.json
│   └── commitlint-config/      # Commitlint 共享配置
│       ├── index.mjs
│       └── package.json
│
├── .vscode/                    # VSCode 配置
│   ├── settings.json
│   └── extensions.json
│
├── eslint.config.mjs           # ESLint 配置（简洁引用）
├── commitlint.config.js        # Commitlint 配置（简洁引用）
├── lefthook.yml                # Git Hooks 配置
├── .prettierrc.json            # Prettier 配置
├── .prettierignore             # Prettier 忽略文件
├── pnpm-workspace.yaml         # pnpm workspace 配置
├── tsconfig.json               # TypeScript 配置
├── vite.config.ts              # Vite 配置
└── package.json                # 项目配置
```

## 🎯 设计理念

### 1. **配置包化设计**

将 ESLint 和 Commitlint 配置抽离到 `internal/` 目录，便于：

- ✅ 在 monorepo 中多个包之间共享配置
- ✅ 统一管理和维护代码规范
- ✅ 快速复制到其他项目

### 2. **极简的根配置文件**

```javascript
// eslint.config.mjs（仅 3 行）
import { defineConfig } from './internal/eslint-config/index.mjs';
export default defineConfig();

// commitlint.config.js（仅 1 行）
export { default } from './internal/commitlint-config/index.mjs';
```

### 3. **完整的代码质量保障体系**

```
编辑器实时检查 (VSCode + Volar + ESLint)
         ↓
Git 提交前检查 (Lefthook + Prettier + ESLint)
         ↓
提交信息检查 (Commitlint)
         ↓
CI/CD 检查（可选）
```

## 🚀 未来扩展路径

### 路径 1: 扩展为 Monorepo 组件库

```
vite-vue3-component-library/
├── packages/                   # 📦 组件库包
│   ├── components/             # 组件库核心
│   │   ├── src/
│   │   │   ├── button/
│   │   │   ├── input/
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── vite.config.ts
│   │
│   ├── utils/                  # 工具函数
│   │   ├── src/
│   │   └── package.json
│   │
│   ├── hooks/                  # 自定义 Hooks
│   │   ├── src/
│   │   └── package.json
│   │
│   └── theme/                  # 主题配置
│       ├── src/
│       └── package.json
│
├── apps/                       # 📱 应用示例
│   ├── docs/                   # 文档站点 (VitePress)
│   │   ├── .vitepress/
│   │   ├── components/
│   │   └── package.json
│   │
│   ├── playground/             # 在线演示
│   │   ├── src/
│   │   └── package.json
│   │
│   └── demo/                   # 示例项目
│       ├── src/
│       └── package.json
│
├── internal/                   # ⚙️ 内部配置（所有包共享）
│   ├── eslint-config/
│   ├── commitlint-config/
│   ├── tsconfig/               # ← 新增共享 TS 配置
│   └── vite-config/            # ← 新增共享 Vite 配置
│
└── pnpm-workspace.yaml         # 已配置好
```

**配置示例：**

每个包的 `eslint.config.mjs`：

```javascript
import { defineConfig } from '@internal/eslint-config';
export default defineConfig();
```

每个包的 `commitlint.config.js`：

```javascript
export { default } from '@internal/commitlint-config';
```

### 路径 2: 改为普通多应用项目

```
your-project/
├── apps/
│   ├── admin/              # 后台管理系统
│   ├── mobile/             # 移动端 H5
│   ├── website/            # 官网
│   └── server/             # Node.js 后端
│
├── packages/               # 共享代码
│   ├── shared/             # 共享工具
│   ├── types/              # 类型定义
│   └── api/                # API 封装
│
└── internal/               # 配置包（保持不变）
    ├── eslint-config/
    └── commitlint-config/
```

### 路径 3: 发布为 npm 包

如果配置非常成熟，可以发布到 npm：

```json
// internal/eslint-config/package.json
{
  "name": "@yourname/eslint-config",
  "version": "1.0.0",
  "private": false, // 改为 false
  "publishConfig": {
    "access": "public"
  }
}
```

然后其他项目可以这样使用：

```bash
npm install @yourname/eslint-config -D
```

```javascript
// 其他项目的 eslint.config.mjs
import { defineConfig } from '@yourname/eslint-config';
export default defineConfig();
```

## 📝 当前可用的脚本命令

```bash
# 开发
pnpm dev                # 启动开发服务器

# 构建
pnpm build              # 快速构建（不检查类型）
pnpm build:check        # 完整构建（先检查类型）

# 代码检查
pnpm lint               # ESLint 检查
pnpm lint:fix           # ESLint 自动修复
pnpm format             # Prettier 格式化
pnpm type-check         # TypeScript 类型检查
pnpm check              # 完整检查（类型 + ESLint）

# Git Hooks
pnpm prepare            # 安装 Git Hooks
```

## 🎨 配置特点

### 1. **类型检查分离**

- 开发和构建默认不执行类型检查（速度快）
- 提交前不执行类型检查（速度快）
- 可选的 `build:check` 用于生产环境

### 2. **自动化检查**

- **提交前**：自动格式化 + ESLint 修复
- **提交时**：检查提交信息格式
- **合并后**：自动安装依赖

### 3. **灵活的配置系统**

```javascript
// 可以在根配置文件中扩展
import { defineConfig } from './internal/eslint-config/index.mjs';

export default defineConfig([
  {
    // 添加项目特定的规则
    rules: {
      'vue/multi-word-component-names': 'error',
    },
  },
]);
```

## 🛠️ 下一步建议

### 如果要做组件库：

1. **创建组件库结构**

```bash
mkdir -p packages/components/src
mkdir -p apps/docs
```

2. **添加构建配置**

```bash
# 安装组件库打包工具
pnpm add -D @vitejs/plugin-vue-jsx
pnpm add -D vite-plugin-dts
```

3. **配置 package.json 的 exports**

```json
{
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./style.css": "./dist/style.css"
  }
}
```

### 如果要做多应用项目：

1. **创建应用结构**

```bash
mkdir -p apps/admin
mkdir -p apps/mobile
mkdir -p apps/website
```

2. **更新 pnpm-workspace.yaml**

```yaml
packages:
  - 'internal/*'
  - 'apps/*'
  - 'packages/*'
```

3. **配置共享依赖**

```json
// 根 package.json
{
  "dependencies": {
    "vue": "^3.4.0" // 所有子包共享
  }
}
```

## 📚 参考资料

- [Vben Admin 源码](https://github.com/vbenjs/vue-vben-admin) - Monorepo 最佳实践
- [Element Plus 源码](https://github.com/element-plus/element-plus) - 组件库参考
- [pnpm Workspaces](https://pnpm.io/workspaces) - Monorepo 工具
- [Turbo](https://turbo.build/) - Monorepo 构建工具（可选）

## 🎯 总结

当前项目已经具备：

- ✅ 完整的代码质量保障体系
- ✅ 灵活的配置包结构
- ✅ 可扩展为 Monorepo 的基础
- ✅ 适合作为组件库或多应用模板

**无论将来发展为组件库还是多应用项目，当前的配置结构都能很好地支持！** 🚀
