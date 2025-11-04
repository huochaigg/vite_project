# Sass 使用指南

## 文件结构

```
src/styles/
├── main.scss       # 主样式文件（全局样式）
├── variables.scss  # 变量定义
├── mixins.scss     # 混合宏定义
└── README.md       # 使用说明
```

## 在 Vue 组件中使用 Sass

### 1. 使用 scoped 样式

```vue
<template>
  <div class="my-component">
    <h1 class="title">Hello World</h1>
  </div>
</template>

<script setup lang="ts">
// 组件逻辑
</script>

<style scoped lang="scss">
// 导入变量和混合
@import './styles/variables.scss';
@import './styles/mixins.scss';

.my-component {
  padding: $spacing-lg;
  
  .title {
    color: $primary-color;
    @include text-ellipsis(2);
  }
}
</style>
```

### 2. 使用嵌套和父选择器

```scss
.button {
  padding: $spacing-md;
  background-color: $primary-color;
  
  &:hover {
    opacity: 0.8;
  }
  
  &--large {
    padding: $spacing-lg;
  }
  
  &--small {
    padding: $spacing-sm;
  }
}
```

### 3. 使用变量

所有变量定义在 `variables.scss` 中：

```scss
.card {
  border-radius: $border-radius-lg;
  padding: $spacing-lg;
  background-color: $primary-color;
}
```

### 4. 使用混合宏

所有混合宏定义在 `mixins.scss` 中：

```scss
.container {
  @include flex-center;
  
  @include respond-to('md') {
    flex-direction: column;
  }
}

.text {
  @include text-ellipsis(3); // 3行省略
}
```

## 可用的变量

### 颜色
- `$primary-color`
- `$success-color`
- `$warning-color`
- `$danger-color`
- `$info-color`

### 间距
- `$spacing-xs`: 4px
- `$spacing-sm`: 8px
- `$spacing-md`: 16px
- `$spacing-lg`: 24px
- `$spacing-xl`: 32px

### 边框圆角
- `$border-radius-sm`: 2px
- `$border-radius-md`: 4px
- `$border-radius-lg`: 8px

## 可用的混合宏

### 布局相关
- `@include flex-center` - 水平垂直居中
- `@include flex-between` - 两端对齐
- `@include clearfix` - 清除浮动

### 文字相关
- `@include text-ellipsis($lines)` - 文字省略

### 响应式
- `@include respond-to('xs')` - 小于 480px
- `@include respond-to('sm')` - 小于 768px
- `@include respond-to('md')` - 小于 992px
- `@include respond-to('lg')` - 小于 1200px

## 注意事项

1. 在 Vue 组件中使用 `<style lang="scss">` 来启用 Sass
2. 使用 `scoped` 属性来限定样式作用域
3. 可以根据项目需求自定义 `variables.scss` 和 `mixins.scss`
4. Vite 已经内置了对 Sass 的支持，无需额外配置

