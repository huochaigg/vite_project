import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tsconfigPaths from 'vite-tsconfig-paths'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import autoprefixer from 'autoprefixer'
import postcssPresetEnv from 'postcss-preset-env'
import cssnano from 'cssnano'

// 获取当前文件的目录路径
const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tsconfigPaths(),
  ],
  server: {
    port: 3000,
    open: true
  },
  resolve: {
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 自动导入全局变量和 mixins， Sass 编译器有自己独立的模块解析系统，不读取 tsconfig.json
        additionalData: `
          @use "sass:math";   // 数学函数
          @use "sass:color";  // 颜色函数
          @use "${path.resolve(__dirname, 'src/styles/variables.scss').replace(/\\/g, '/')}" as *;
          @use "${path.resolve(__dirname, 'src/styles/mixins.scss').replace(/\\/g, '/')}" as *;
        `,
        // 使用新的 sass API（推荐）
        api: 'modern-compiler'
      }
    },
    // PostCSS 配置
    postcss: {
      plugins: [
        autoprefixer({
          // 支持的浏览器范围
          overrideBrowserslist: [
            '> 1%',
            'last 2 versions',
            'not dead',
            'not ie <= 11'
          ]
        }),
        postcssPresetEnv({
          stage: 3,
          features: {
            'nesting-rules': true
          }
        }),
        // 生产环境压缩
        ...(process.env.NODE_ENV === 'production' ? [
          cssnano({
            preset: ['default', {
              discardComments: { removeAll: true }
            }]
          })
        ] : [])
      ]
    }
  }
})

