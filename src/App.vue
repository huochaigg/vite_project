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

<style scoped>
.container {
  text-align: center;
  padding: 2rem;
}

h1 {
  color: #42b883;
  font-size: 3rem;
  margin-bottom: 1rem;
}

.subtitle {
  color: #666;
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.card {
  background: #f9f9f9;
  border-radius: 8px;
  padding: 2rem;
  margin: 2rem auto;
  max-width: 400px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

button {
  background: #42b883;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

button:hover {
  background: #35a372;
}

code {
  background: #f3f3f3;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}

.tip {
  color: #888;
  margin-top: 2rem;
}
</style>


