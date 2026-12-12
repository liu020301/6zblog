<script setup>
import { useData, withBase } from 'vitepress'
import Signature from './Signature.vue'

const { frontmatter, page, isDark } = useData()
const projects = [
  ['LiteDB', 'Java'],
  ['Tile2Net-Inspector', 'Python']
]
const notes = [
  ['我当时觉得，AI 也就这样了', '随笔', '/life/ai-and-code.html'],
  ['LiteDB 文档', '技术', '/LiteDB 文档.html'],
  ['为什么', '随笔', '/life/为什么.html'],
  ['随便写写', '随笔', '/life/随便写写.html']
]
const github = 'https://github.com/liu020301'
const about = withBase('/about-me.html')
</script>

<template>
  <header>
    <a class="brand" :href="withBase('/')" aria-label="6z 首页">6z</a>
    <nav>
      <a :href="withBase('/projects.html')">Projects</a>
      <a :href="withBase('/notes.html')">Notes</a>
      <a :href="about">About</a>
      <button class="sun" :aria-label="isDark ? '切换浅色' : '切换深色'" @click="isDark = !isDark"></button>
    </nav>
  </header>
  <main v-if="frontmatter.home">
    <div class="hero">
      <div>
        <Signature />
        <p class="motto">写写代码，记记生活</p>
        <div class="links">
          <a :href="github">GitHub ↗</a>
        </div>
      </div>
      <figure>
        <img :src="withBase('/ascent.png')" width="1448" height="1086" alt="朱红的太阳下，一位背包客独自登坡">
        <figcaption>Fig. 01　A lone hiker on the dune.</figcaption>
      </figure>
    </div>
  </main>
  <main v-else-if="frontmatter.listing" class="listing">
    <section v-if="frontmatter.listing === 'projects'" id="projects">
      <h1>Selected work</h1>
      <a v-for="([name, lang], i) in projects" :key="name" class="row" :href="github + '/' + name">
        <small>0{{ i + 1 }}</small>{{ name }}<span>{{ lang }}　↗</span>
      </a>
    </section>
    <section v-else id="notes">
      <h1>Notes</h1>
      <a v-for="([title, category, url], i) in notes" :key="url" class="row" :href="withBase(url)">
        <small>0{{ i + 1 }}</small>{{ title }}<span>{{ category }}　→</span>
      </a>
    </section>
  </main>
  <main v-else class="article">
    <h1 v-if="page.isNotFound">404 · 没找到这一页</h1>
    <Content v-else />
    <a :href="withBase('/')">← 返回首页</a>
  </main>
  <footer v-if="!frontmatter.home">© Zehao.L <a href="#app">Back to top ↑</a></footer>
</template>
