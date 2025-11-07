# Git Hooks 测试指南

## ✅ 配置已完成

Git Hooks 已经成功配置！lefthook 已安装并激活。

## 🧪 如何测试

### 测试 1: 测试正确的提交

```bash
# 1. 创建一个测试文件
echo "const test = 1;" > test-hooks.js

# 2. 添加到暂存区
git add test-hooks.js

# 3. 使用正确的提交信息
git commit -m "feat: 测试 Git Hooks"

# 预期结果：
# ✅ 自动运行 Prettier 格式化
# ✅ 自动运行 ESLint 检查
# ✅ Commitlint 检查通过
# ✅ 提交成功
```

### 测试 2: 测试不规范的代码

```bash
# 1. 创建一个有问题的文件
echo "var test = 1" > test-bad.js

# 2. 添加到暂存区
git add test-bad.js

# 3. 提交
git commit -m "feat: 测试自动修复"

# 预期结果：
# ✅ Lefthook 自动将 var 改为 const
# ✅ Prettier 自动添加分号
# ✅ 文件被自动修复
# ✅ 提交成功
```

### 测试 3: 测试错误的提交信息

```bash
# 尝试使用不规范的提交信息
git commit -m "添加新功能"

# 预期结果：
# ❌ Commitlint 报错
# ❌ 提交被阻止
# 提示需要使用 type: subject 格式
```

### 测试 4: 测试 Vue 文件

```bash
# 修改 src/App.vue，故意写不规范的代码：
# var name = "test"

# 添加并提交
git add src/App.vue
git commit -m "fix: 修复代码问题"

# 预期结果：
# ✅ var 自动改为 const
# ✅ 双引号自动改为单引号
# ✅ 提交成功
```

## 📝 提交信息格式

### ✅ 正确格式

```bash
git commit -m "feat: 添加用户登录功能"
git commit -m "fix: 修复登录按钮无效"
git commit -m "docs: 更新 README"
git commit -m "style: 格式化代码"
git commit -m "refactor: 重构用户模块"
git commit -m "perf: 优化列表性能"
git commit -m "test: 添加单元测试"
git commit -m "chore: 更新依赖"
```

### ❌ 错误格式

```bash
git commit -m "添加功能"          # ❌ 缺少 type
git commit -m "add: 添加功能"     # ❌ type 不正确（应该用 feat）
git commit -m ""                  # ❌ 空信息
git commit -m "feat:"             # ❌ 缺少 subject
```

## 🎯 实际演示

### 完整的工作流程

```bash
# 1. 初始化 Git 仓库（如果还没有）
git init

# 2. 添加所有文件
git add .

# 3. 首次提交
git commit -m "chore: 初始化项目"

# 如果提示历史提交信息不规范，可以修改最后一次提交：
git commit --amend -m "chore: 初始化项目"

# 4. 测试修改代码
echo "var test = 1" > test.js
git add test.js
git commit -m "feat: 添加测试文件"

# 5. 查看文件是否被自动修复
cat test.js
# 应该显示: const test = 1;
```

## 🔍 查看 Hooks 运行日志

Lefthook 会在运行时显示详细信息：

```bash
git commit -m "feat: 测试"

# 输出示例：
# ⏳ Lefthook v2.0.0
#
# 🔨 Running: pre-commit
#   ✔️ lint-vue (0.2s)
#   ✔️ lint-ts (0.3s)
#   ✔️ lint-json (0.1s)
#
# 🔨 Running: commit-msg
#   ✔️ commitlint (0.1s)
#
# ✅ All checks passed
```

## 💡 跳过 Hooks（紧急情况）

```bash
# 如果确实需要跳过检查（不推荐）
git commit -m "紧急修复" --no-verify

# 或者使用环境变量
LEFTHOOK=0 git commit -m "紧急修复"
```

## 🐛 故障排查

### 问题 1: Hooks 没有运行

```bash
# 重新安装 hooks
pnpm lefthook install

# 检查 hooks 是否存在
ls -la .git/hooks/
```

### 问题 2: Commitlint 检查失败

```bash
# 检查提交信息格式
# 确保使用: type: subject 格式
# type 必须是允许的类型之一

# 查看允许的类型
cat commitlint.config.js
```

### 问题 3: ESLint 修复失败

```bash
# 手动运行 ESLint
pnpm lint:fix

# 查看具体错误
pnpm eslint src/App.vue
```

## 📊 配置的 Hooks

当前配置了以下 Git Hooks：

| Hook           | 触发时机               | 作用             |
| -------------- | ---------------------- | ---------------- |
| **pre-commit** | 执行 `git commit` 之前 | 格式化和检查代码 |
| **commit-msg** | 编写提交信息之后       | 检查提交信息格式 |
| **post-merge** | 执行 `git merge` 之后  | 自动安装依赖     |

## ✨ 预期效果

每次提交时：

1. ⚡ **自动格式化** - Prettier 统一代码风格
2. 🔍 **自动检查** - ESLint 发现代码问题
3. 🔧 **自动修复** - 自动修复可以修复的问题
4. 📝 **规范提交** - Commitlint 确保提交信息规范
5. 🚫 **阻止错误** - 有错误时阻止提交

**代码质量得到保障，团队协作更顺畅！** 🎉
