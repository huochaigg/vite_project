# .gitignore 配置说明

## ✅ 已配置忽略的文件和目录

### 📦 依赖和包管理

```
node_modules/           # npm/pnpm 依赖
**/node_modules/        # 子目录的依赖
.pnpm-store/            # pnpm 全局存储
```

### 🏗️ 构建产物

```
dist/                   # Vite 构建输出
dist-ssr/               # SSR 构建输出
dist.zip                # 打包的压缩文件
.output/                # Nitro/Nuxt 输出
.nuxt/                  # Nuxt 缓存
.next/                  # Next.js 输出
.vercel/                # Vercel 部署文件
```

### 💾 缓存文件

```
.vitepress/cache/       # VitePress 缓存
.vitepress/dist/        # VitePress 构建输出
.turbo/                 # Turbo 缓存
.cache/                 # 通用缓存
.eslintcache            # ESLint 缓存 ⭐ 重要
.prettiercache          # Prettier 缓存
*.tsbuildinfo           # TypeScript 增量编译缓存
```

### 🧪 测试相关

```
coverage/               # 测试覆盖率报告
*.lcov                  # LCOV 格式覆盖率
.nyc_output/            # NYC 测试输出
```

### 📝 编辑器配置

```
.vscode/*               # VSCode 配置
!.vscode/settings.json  # ✅ 保留工作区设置
!.vscode/extensions.json # ✅ 保留推荐插件列表
.idea/                  # JetBrains IDE
```

### 🔐 环境变量

```
.env                    # 环境变量
.env.local              # 本地环境变量
.env.*.local            # 各环境的本地配置
.env.development.local
.env.test.local
.env.production.local
```

### 💻 操作系统文件

```
.DS_Store               # macOS
Thumbs.db               # Windows
*.swp, *.swo           # Vim
```

### 📋 日志文件

```
logs/
*.log
npm-debug.log*
pnpm-debug.log*
```

## ⚠️ 不应该被忽略的文件

这些文件**应该提交**到版本控制：

### ✅ 配置文件

```
.vscode/settings.json       # VSCode 工作区设置
.vscode/extensions.json     # 推荐插件
.prettierrc.json           # Prettier 配置
.prettierignore            # Prettier 忽略
eslint.config.mjs          # ESLint 配置
commitlint.config.js       # Commitlint 配置
lefthook.yml               # Git Hooks 配置
tsconfig.json              # TypeScript 配置
vite.config.ts             # Vite 配置
pnpm-workspace.yaml        # pnpm workspace 配置
```

### ✅ 内部配置包

```
internal/eslint-config/
internal/commitlint-config/
```

### ✅ 文档

```
README.md
*.md                       # 所有 Markdown 文档
```

## 🔧 常见问题

### Q1: 如果文件已经被 Git 追踪怎么办？

如果某个应该被忽略的文件已经被提交了：

```bash
# 从 Git 中移除但保留本地文件
git rm --cached <file>

# 例如：
git rm --cached .eslintcache
git rm --cached .env

# 提交
git commit -m "chore: 移除不应追踪的文件"
```

### Q2: 如何查看哪些文件被忽略？

```bash
# 查看被忽略的文件
git status --ignored

# 查看特定文件是否被忽略
git check-ignore -v .eslintcache
```

### Q3: 如何强制添加被忽略的文件？

```bash
# 不推荐，但如果确实需要：
git add -f <file>
```

### Q4: 为什么 .vscode/settings.json 没有被忽略？

因为我们使用了：

```gitignore
.vscode/*                    # 忽略所有
!.vscode/settings.json      # 但保留这个
!.vscode/extensions.json    # 但保留这个
```

这样可以在团队中共享统一的编辑器配置。

### Q5: dist/ 被忽略了，如何部署？

构建产物不应该提交到 Git，而是：

- 在 CI/CD 中重新构建
- 或者使用专门的部署分支（如 gh-pages）

## 📊 .gitignore 优先级

```
.gitignore (根目录)         # 最高优先级
↓
.gitignore (子目录)         # 局部优先级
↓
.git/info/exclude           # 个人忽略规则（不提交）
↓
全局 .gitignore             # 最低优先级
```

## 🎯 最佳实践

### 1. **缓存文件一律忽略**

```gitignore
.eslintcache
.prettiercache
*.tsbuildinfo
.turbo
```

### 2. **构建产物一律忽略**

```gitignore
dist/
dist-ssr/
.output/
```

### 3. **依赖目录一律忽略**

```gitignore
node_modules/
.pnpm-store/
```

### 4. **环境变量保护**

```gitignore
.env
.env.local
.env.*.local
```

但提供示例文件：

```bash
# 提交示例文件
git add .env.example
```

### 5. **团队协作配置保留**

```gitignore
# 保留 VSCode 配置
!.vscode/settings.json
!.vscode/extensions.json
```

## 🚀 验证配置

### 检查当前被忽略的文件

```bash
git status --ignored
```

### 检查特定文件

```bash
# 查看 .eslintcache 是否被正确忽略
git check-ignore -v .eslintcache

# 输出应该类似：
# .gitignore:34:.eslintcache    .eslintcache
```

### 清理已追踪的应该忽略的文件

```bash
# 查找所有缓存文件
git ls-files | grep -E "cache|tsbuildinfo"

# 批量移除
git rm --cached $(git ls-files | grep -E "cache|tsbuildinfo")
```

## 📝 个人忽略规则

如果有个人特定的文件不想提交，但不适合加入项目 `.gitignore`：

```bash
# 编辑个人忽略规则
nano .git/info/exclude

# 添加规则（不会被提交）
my-notes.txt
*.test.local.*
```

## 🔗 相关资源

- [Git 官方文档 - .gitignore](https://git-scm.com/docs/gitignore)
- [GitHub .gitignore 模板](https://github.com/github/gitignore)
- [gitignore.io](https://www.toptal.com/developers/gitignore) - 在线生成工具

---

**当前配置已经优化，适合组件库模板项目！** 🎉
