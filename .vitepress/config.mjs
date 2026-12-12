import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/6zblog/',
  lang: 'zh-CN',
  title: 'Zehao.L',
  description: '写写代码，记记生活',
  head: [['link', { rel: 'icon', href: '/6zblog/sun.svg' }]],
  srcExclude: ['api-examples.md', 'markdown-examples.md']
})
