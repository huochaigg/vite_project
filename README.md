# Vite + Vue3 项目

这是一个基于 Vite 和 Vue3 的简易项目框架。

## 技术栈

- Vue 3
- Vite 5
- TypeScript
- vue-tsc (Vue TypeScript 类型检查)

## 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

项目将在 http://localhost:3000 启动

### 类型检查

```bash
npm run type-check
```

### 构建生产版本

```bash
npm run build
```

构建时会自动进行类型检查

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
vite-vue3-elementui-project/
├── src/
│   ├── App.vue          # 根组件
│   ├── main.ts          # 入口文件
│   ├── style.css        # 全局样式
│   └── vite-env.d.ts    # TypeScript 类型声明
├── index.html           # HTML 模板
├── vite.config.ts       # Vite 配置
├── tsconfig.json        # TypeScript 配置
├── tsconfig.node.json   # Node 端 TypeScript 配置
└── package.json         # 项目配置
```

## 下一步

准备集成 Element Plus 组件库


