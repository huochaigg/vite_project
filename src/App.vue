<template>
  <div id="app">
    <div class="container">
      <h1>欢迎使用 Vite + Vue3</h1>
      <p class="subtitle">这是一个简易的 Vite 项目框架</p>
      <div class="card">
        <p>点击次数: {{ count }}</p>
        <button @click="count++">点击我</button>
      </div>
      <p class="tip">
        编辑 <code>src/App.vue</code> 文件即可开始开发
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref<number>(0)
</script>

<style scoped lang="scss">
.container {
  text-align: center;
  padding: $spacing-xl;
  // 测试 PostCSS - 以下属性需要浏览器前缀
  display: flex;
  flex-direction: column;
  align-items: center;
  user-select: none;
  backdrop-filter: blur(10px);
}

h1 {
  color: $success-color;
  font-size: 3rem;
  margin-bottom: $spacing-md;
}

.subtitle {
  color: #666;
  font-size: 1.2rem;
  margin-bottom: $spacing-xl;
}

.card {
  background: #f9f9f9;
  border-radius: $border-radius-lg;
  padding: $spacing-xl;
  margin: $spacing-xl auto;
  max-width: 400px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  // 使用嵌套和伪类
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
  
  p {
    margin-bottom: $spacing-md;
  }
}

button {
  background: $success-color;
  color: white;
  border: none;
  padding: $spacing-md $spacing-lg;
  border-radius: $border-radius-md;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  
  // 使用嵌套选择器
  &:hover {
    background: color.adjust($success-color, $lightness: -10%);
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.98);
  }
}

code {
  background: #f3f3f3;
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-md;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}

.tip {
  color: $info-color;
  margin-top: $spacing-xl;
}
</style>


