<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Mail, Github, MessageCircle, ShieldCheck, Copy, Check } from 'lucide-vue-next'
import { profile } from '../data/profile'

const copied = ref(false)
let copyTimer

async function copyEmail() {
  if (!profile.email) return
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copied.value = false }, 2200)
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}
</script>

<template>
  <div class="contact-page">
    <section class="contact-hero section-wrap">
      <span class="section-index">CONTACT / LET'S CONNECT</span>
      <p class="about-kicker">OPEN TO COMMUNICATION</p>
      <h1>保持联系<span class="gradient-text">.</span></h1>
      <p class="contact-lead">欢迎围绕运动数据分析、大数据处理、数据可视化与专业实践进行交流。</p>
    </section>

    <section class="section-wrap contact-content">
      <article class="contact-card contact-primary-card">
        <div class="contact-card-icon"><Mail :size="22" /></div>
        <span class="lab-panel-label">EMAIL</span>
        <h2>电子邮箱</h2>
        <p v-if="profile.email">{{ profile.email }}</p>
        <p v-else class="contact-pending">待补充正式邮箱</p>
        <div v-if="profile.email" class="contact-card-actions">
          <a class="text-link" :href="`mailto:${profile.email}`">发送邮件 <ArrowUpRight :size="15" /></a>
          <button type="button" class="copy-btn" @click="copyEmail">
            <Check v-if="copied" :size="13" />
            <Copy v-else :size="13" />
            {{ copied ? '已复制' : '复制邮箱' }}
          </button>
        </div>
        <small v-else>点击上方链接可直接发送邮件。</small>
      </article>
      <article class="contact-card">
        <div class="contact-card-icon"><Github :size="22" /></div>
        <span class="lab-panel-label">GITHUB / CODE</span>
        <h2>代码与作品</h2>
        <p v-if="profile.githubUrl">查看代码仓库与技术实践。</p>
        <p v-else class="contact-pending">GitHub 地址待补充</p>
        <a v-if="profile.githubUrl" class="text-link" :href="profile.githubUrl" target="_blank" rel="noreferrer">访问 GitHub <ArrowUpRight :size="15" /></a>
        <small v-else>可查看公开代码与项目实践。</small>
      </article>
      <article class="contact-card">
        <div class="contact-card-icon"><MessageCircle :size="22" /></div>
        <span class="lab-panel-label">COMMUNICATION</span>
        <h2>交流方向</h2>
        <p>运动表现数据分析、体能测试数据处理、可穿戴设备数据应用与大数据技术实践。</p>
        <RouterLink class="text-link" to="/projects">查看项目作品 <ArrowUpRight :size="15" /></RouterLink>
      </article>
    </section>

    <p class="section-wrap contact-privacy-note"><ShieldCheck :size="14" /> 邮箱与 GitHub 为本人提供的公开联系渠道；页面不会收集或上传访客信息。</p>
  </div>
</template>
