<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
defineProps({ page: String, en: String, desc: String })
</script>
<template>
  <section class="section-wrap placeholder-page">
    <span class="section-index">PORTFOLIO / {{ en }}</span>
    <h1>{{ page }}<span class="gradient-text">.</span></h1>
    <p>{{ desc }}</p>
    <div class="placeholder-panel"><div class="placeholder-orb"></div><strong>内容模块已预留</strong><span>下一阶段将补充真实资料、项目截图、技术说明与交互内容。</span><RouterLink to="/" class="text-link">返回首页 <ArrowUpRight :size="15" /></RouterLink></div>
  </section>
</template>