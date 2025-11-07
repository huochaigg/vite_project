/**
 * Commitlint 配置
 * 参考：https://commitlint.js.org/
 * 约定式提交规范：https://www.conventionalcommits.org/zh-hans/
 */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // type[scope]: subject 格式
    'body-leading-blank': [2, 'always'], // body 前需要空行
    'footer-leading-blank': [1, 'always'], // footer 前需要空行
    'header-max-length': [2, 'always', 108], // 头部最大长度

    // Type 类型枚举
    'type-enum': [
      2,
      'always',
      [
        'feat', // 新功能
        'fix', // 修复 bug
        'docs', // 文档变更
        'style', // 代码格式（不影响代码运行）
        'refactor', // 重构
        'perf', // 性能优化
        'test', // 测试
        'build', // 构建系统或依赖变更
        'ci', // CI 配置
        'chore', // 其他变更
        'revert', // 回滚
        'types', // 类型定义文件变更
        'release', // 发布
      ],
    ],

    // 基础规则
    'type-empty': [2, 'never'], // type 不能为空
    'subject-empty': [2, 'never'], // subject 不能为空
    'subject-case': [0], // subject 允许任意大小写（支持中文）

    // Scope 规则（可选，不强制）
    'scope-enum': [0], // 不限制 scope
    'scope-case': [0], // scope 允许任意大小写
    'scope-empty': [0], // scope 可以为空
  },
};
