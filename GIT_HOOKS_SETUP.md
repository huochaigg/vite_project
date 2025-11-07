# Git Hooks 配置说明

## ✅ 已安装的工具

1. **Lefthook** - 快速的 Git Hooks 管理工具
2. **Commitlint** - Git 提交信息规范检查

## 📦 已创建的文件

1. ✅ `lefthook.yml` - Lefthook 配置文件
2. ✅ `commitlint.config.js` - Commitlint 配置文件
3. ✅ 更新了 `package.json` 脚本

## 🎯 工作流程

### 提交代码时会自动执行：

```bash
git add .
git commit -m "feat: 添加新功能"
```

**自动触发的检查：**

#### 1. **pre-commit（提交前）**

并行执行以下检查：

- ✅ 格式化和检查 `.vue` 文件（Prettier + ESLint）
- ✅ 格式化和检查 `.ts/.js` 文件（Prettier + ESLint）
- ✅ 格式化 `.json` 文件（Prettier）
- ✅ 格式化 `.md` 文件（Prettier）
- ✅ 格式化 `.css/.scss` 文件（Prettier）

#### 2. **commit-msg（提交信息检查）**

- ✅ 检查提交信息是否符合约定式提交规范

#### 3. **post-merge（合并后）**

- ✅ 自动运行 `pnpm install`（如果 package.json 有变更）

## 📝 提交信息规范

使用**约定式提交**（Conventional Commits）规范：

### 基本格式

```
<type>: <subject>

[可选的正文]

[可选的脚注]
```

### Type 类型

| Type       | 说明                   | 示例                      |
| ---------- | ---------------------- | ------------------------- |
| `feat`     | 新功能                 | `feat: 添加用户登录功能`  |
| `fix`      | 修复 bug               | `fix: 修复登录失败的问题` |
| `docs`     | 文档变更               | `docs: 更新 README`       |
| `style`    | 代码格式（不影响运行） | `style: 格式化代码`       |
| `refactor` | 重构                   | `refactor: 重构用户模块`  |
| `perf`     | 性能优化               | `perf: 优化列表渲染性能`  |
| `test`     | 测试相关               | `test: 添加登录测试用例`  |
| `build`    | 构建系统或依赖变更     | `build: 升级 vite 到 5.0` |
| `ci`       | CI 配置变更            | `ci: 添加 GitHub Actions` |
| `chore`    | 其他变更               | `chore: 更新依赖`         |
| `revert`   | 回滚 commit            | `revert: 回滚上次提交`    |

### ✅ 正确的提交信息示例

```bash
# 简单提交
git commit -m "feat: 添加用户注册功能"

# 带详细说明
git commit -m "fix: 修复登录按钮点击失效

问题描述：
- 登录按钮在某些情况下无法点击
- 表单验证失败时按钮状态异常

解决方案：
- 添加按钮禁用状态判断
- 修复表单验证逻辑"

# 中文提交（支持）
git commit -m "feat: 添加暗黑模式"
git commit -m "fix: 修复样式问题"
```

### ❌ 错误的提交信息示例

```bash
# ❌ 缺少 type
git commit -m "添加新功能"

# ❌ type 不在允许的列表中
git commit -m "add: 添加新功能"

# ❌ 提交信息为空
git commit -m ""

# ❌ 主题过长（超过 100 字符）
git commit -m "feat: 这是一个非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常长的提交信息"
```

## 🔧 配置详解

### 1. lefthook.yml

```yaml
pre-commit:
  parallel: true # 并行执行，更快
  commands:
    lint-vue:
      glob: '*.vue' # 只检查 .vue 文件
      run: pnpm prettier --write {staged_files} && pnpm eslint --cache --fix {staged_files}
```

**特点：**

- ✅ 只检查**暂存区**的文件（staged files）
- ✅ **并行执行**多个检查任务
- ✅ 自动修复可以修复的问题
- ✅ 如果有错误无法修复，会**阻止提交**

### 2. commitlint.config.js

```javascript
rules: {
  'type-enum': [2, 'always', ['feat', 'fix', ...]], // 允许的 type
  'subject-empty': [2, 'never'],  // 主题不能为空
  'type-empty': [2, 'never'],     // type 不能为空
  'subject-max-length': [2, 'always', 100],  // 主题最大 100 字符
  'subject-case': [0],  // 允许中文
}
```

## 🧪 测试 Git Hooks

### 测试 1: 提交不规范的代码

```bash
# 1. 创建一个有问题的文件
echo "var test = 1;" > test.js

# 2. 添加到暂存区
git add test.js

# 3. 尝试提交
git commit -m "feat: 测试"

# 结果：lefthook 会自动修复 var -> const
# 文件会被自动修复并重新添加到暂存区
```

### 测试 2: 提交不规范的信息

```bash
# ❌ 错误的提交信息
git commit -m "添加新功能"

# 结果：commitlint 会阻止提交并提示错误
# ✅ 正确的提交信息
git commit -m "feat: 添加新功能"
```

### 测试 3: 跳过 hooks（不推荐）

```bash
# 如果确实需要跳过检查（紧急情况）
git commit -m "feat: 紧急修复" --no-verify
```

## 📊 实际工作流程示例

```bash
# 1. 修改代码
# 修改 src/App.vue，故意写不规范的代码：
# var name = "test"  // 不规范

# 2. 添加到暂存区
git add src/App.vue

# 3. 提交代码
git commit -m "feat: 添加用户列表"

# 4. Lefthook 自动执行：
#    ✅ 运行 Prettier 格式化
#    ✅ 运行 ESLint 修复（var -> const, 单引号等）
#    ✅ 检查提交信息
#    ✅ 如果都通过，完成提交

# 5. 如果有错误：
#    ❌ ESLint 报错无法自动修复 -> 阻止提交
#    ❌ 提交信息不规范 -> 阻止提交
```

## 🚀 优势

与 Husky 对比：

| 特性         | Lefthook           | Husky               |
| ------------ | ------------------ | ------------------- |
| **速度**     | ⚡ 超快（Go 编写） | 🐌 慢（Node.js）    |
| **配置**     | ✅ YAML 文件       | 📝 Shell 脚本       |
| **并行执行** | ✅ 原生支持        | ❌ 需要额外工具     |
| **文件过滤** | ✅ 内置 glob 支持  | ❌ 需要手动处理     |
| **跨平台**   | ✅ 完美支持        | ⚠️ Windows 需要配置 |

## 🎯 常用命令

```bash
# 安装/重新安装 hooks
pnpm lefthook install

# 卸载 hooks
pnpm lefthook uninstall

# 运行指定的 hook（测试用）
pnpm lefthook run pre-commit

# 查看 hooks 状态
pnpm lefthook list

# 手动运行 commitlint
pnpm commitlint --edit

# 跳过 hooks 提交（不推荐）
git commit --no-verify
```

## 💡 最佳实践

### 1. 团队协作

确保团队成员都安装了 hooks：

```bash
# 克隆仓库后
git clone <repo>
cd <repo>
pnpm install  # 自动运行 lefthook install
```

### 2. CI/CD 集成

在 CI 中也运行相同的检查：

```yaml
# .github/workflows/ci.yml
- name: Lint
  run: pnpm lint

- name: Type Check
  run: pnpm type-check

- name: Check Commit Messages
  run: pnpm commitlint --from HEAD~1 --to HEAD --verbose
```

### 3. 提交信息模板

创建 `.gitmessage` 模板：

```bash
# 设置提交信息模板
git config commit.template .gitmessage
```

`.gitmessage` 内容：

```
# type: subject

# type 可选值:
# feat:     新功能
# fix:      修复 bug
# docs:     文档变更
# style:    代码格式
# refactor: 重构
# perf:     性能优化
# test:     测试
# build:    构建
# ci:       CI 配置
# chore:    其他变更
# revert:   回滚

# 示例:
# feat: 添加用户登录功能
# fix: 修复登录按钮点击无效的问题
```

## 🔧 自定义配置

如果需要修改规则，编辑 `lefthook.yml`：

```yaml
pre-commit:
  parallel: true
  commands:
    # 添加类型检查
    type-check:
      glob: '*.{ts,tsx,vue}'
      run: pnpm type-check

    # 添加单元测试
    test:
      glob: '*.{test,spec}.{ts,js}'
      run: pnpm test:unit
```

## 📚 相关链接

- [Lefthook 官方文档](https://github.com/evilmartians/lefthook)
- [Commitlint 官方文档](https://commitlint.js.org/)
- [约定式提交规范](https://www.conventionalcommits.org/zh-hans/)
- [Vben Admin 源码参考](https://github.com/vbenjs/vue-vben-admin)

---

**总结：每次 commit 时会自动格式化代码、运行 ESLint、检查提交信息，确保代码质量！** 🎉
