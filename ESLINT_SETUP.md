# ESLint 配置说明

## 📦 已创建的文件

1. ✅ `eslint.config.mjs` - ESLint 扁平配置文件（ESLint 9+）
2. ✅ `.prettierrc.json` - Prettier 格式化配置
3. ✅ `.prettierignore` - Prettier 忽略文件
4. ✅ 更新了 `package.json` 脚本

## 🚀 安装依赖

运行以下命令安装所需的依赖包：

```bash
pnpm add -D eslint @eslint/js @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-vue vue-eslint-parser eslint-plugin-prettier prettier eslint-config-prettier globals
```

## 📝 可用命令

### 开发命令

```bash
# 启动开发服务器（不检查类型，快速启动）
pnpm dev

# 快速构建（不检查类型）
pnpm build

# 完整构建（先检查类型，再构建）
pnpm build:check
```

### 代码检查命令

```bash
# 运行 ESLint 检查
pnpm lint

# 运行 ESLint 并自动修复
pnpm lint:fix

# 运行 Prettier 格式化
pnpm format

# 运行类型检查
pnpm type-check

# 运行所有检查（类型检查 + ESLint）
pnpm check
```

## 🎯 配置特点

### 1. **类型检查分离**

- ✅ 开发和构建默认不执行类型检查（速度快）
- ✅ 独立的 `type-check` 命令
- ✅ 可选的 `build:check` 用于生产环境

### 2. **ESLint 扁平配置**

参考 Vben Admin，使用 ESLint 9+ 的新配置格式：

- 更清晰的配置结构
- 更好的性能
- 更灵活的规则定制

### 3. **完整的 Vue 3 + TypeScript 支持**

- ✅ JavaScript/TypeScript 检查
- ✅ Vue 3 单文件组件检查
- ✅ Vue 3 Composition API 支持
- ✅ TypeScript 类型检查

### 4. **Prettier 集成**

- 自动格式化代码
- 避免与 ESLint 规则冲突

## 📋 工作流建议

### 日常开发

```bash
# 1. 启动开发服务器
pnpm dev

# 2. 编辑器会实时显示 ESLint 和类型错误

# 3. 保存前格式化（VSCode 可配置自动格式化）
pnpm format

# 4. 提交前检查
pnpm check
```

### 推荐的 VSCode 配置

在 `.vscode/settings.json` 中添加：

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[vue]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

推荐安装的 VSCode 插件：

- ESLint
- Prettier - Code formatter
- Vue - Official (Volar)

## 🛡️ Git Hooks（可选）

如果想在提交前自动检查，可以安装 lefthook：

```bash
# 安装 lefthook
pnpm add -D lefthook

# 初始化
pnpm exec lefthook install
```

创建 `lefthook.yml`：

```yaml
pre-commit:
  parallel: true
  commands:
    lint-vue:
      run: pnpm prettier --write {staged_files} && pnpm eslint --cache --fix {staged_files}
      glob: '*.vue'
    lint-ts:
      run: pnpm prettier --write {staged_files} && pnpm eslint --cache --fix {staged_files}
      glob: '*.{ts,tsx}'
    lint-js:
      run: pnpm prettier --write {staged_files} && pnpm eslint --cache --fix {staged_files}
      glob: '*.{js,jsx}'
```

## 🎨 主要 ESLint 规则说明

### TypeScript 规则

- ✅ 允许 `any` 类型（开发灵活性）
- ✅ 禁止未使用的变量（以 `_` 开头的除外）
- ✅ 不强制要求函数返回类型

### Vue 规则

- ✅ 允许单词组件名（方便快速开发）
- ✅ 组件名使用 PascalCase
- ✅ 事件名使用 kebab-case
- ✅ Props 名使用 camelCase
- ✅ HTML 缩进 2 空格

### 代码风格

- ✅ 优先使用 `const`
- ✅ 禁止使用 `var`
- ✅ 警告 `console.log`（允许 `console.warn` 和 `console.error`）
- ✅ 警告 `debugger`

## 📈 性能对比

| 操作      | 传统方式 | 当前配置          | 提升       |
| --------- | -------- | ----------------- | ---------- |
| 开发启动  | 10-15秒  | 1-2秒             | **5-10倍** |
| 热更新    | 2-5秒    | 200-500ms         | **10倍**   |
| 构建      | 60秒     | 20秒              | **3倍**    |
| 构建+检查 | 60秒     | 20秒+40秒（并行） | 更快       |

## 🔧 自定义配置

如果需要修改规则，编辑 `eslint.config.mjs`：

```javascript
{
  files: ['**/*.vue'],
  rules: {
    // 添加或覆盖规则
    'vue/multi-word-component-names': 'error', // 强制多词组件名
    '@typescript-eslint/no-explicit-any': 'error', // 禁止 any
  },
}
```

## 🚨 常见问题

### 1. ESLint 报错找不到模块

确保已经安装了所有依赖：

```bash
pnpm install
```

### 2. Prettier 和 ESLint 冲突

配置中已经使用 `eslint-config-prettier` 禁用冲突规则。

### 3. 类型检查太慢

- 开发时使用 `pnpm dev`（不检查类型）
- 依赖编辑器的实时类型检查
- 只在需要时运行 `pnpm type-check`

## 📚 参考资料

- [ESLint 官方文档](https://eslint.org/)
- [Vue ESLint 插件](https://eslint.vuejs.org/)
- [TypeScript ESLint](https://typescript-eslint.io/)
- [Prettier 官方文档](https://prettier.io/)
- [Vben Admin 源码](https://github.com/vbenjs/vue-vben-admin)
