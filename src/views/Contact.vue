<script setup>
import { ArrowUpRight, Download, Mail, Github, FileText, MessageCircle, ShieldCheck } from 'lucide-vue-next'

// 请在拿到正式联系方式后填写；空值时页面会明确显示“待补充”，不会展示虚构地址。
const contactEmail = '15530780656@163.com'
const githubUrl = 'https://github.com/Delta-Zhouai/'
</script>

<template>
  <div class="contact-page">
    <section class="contact-hero section-wrap">
      <span class="section-index">CONTACT / LET'S CONNECT</span>
      <p class="about-kicker">OPEN TO COMMUNICATION</p>
      <h1>保持联系<span class="gradient-text">.</span></h1>
      <p class="contact-lead">欢迎围绕运动数据分析、大数据处理、数据可视化与专业实践进行交流。</p>
      <a class="btn btn-primary" href="/resume.pdf" download="任飞-个人简历.pdf"><Download :size="16"/> 下载个人简历</a>
    </section>

    <section class="section-wrap contact-content">
      <article class="contact-card contact-primary-card">
        <div class="contact-card-icon"><Mail :size="22"/></div>
        <span class="lab-panel-label">EMAIL</span>
        <h2>电子邮箱</h2>
        <p v-if="contactEmail">{{ contactEmail }}</p>
        <p v-else class="contact-pending">待补充正式邮箱</p>
        <a v-if="contactEmail" class="text-link" :href="`mailto:${contactEmail}`">发送邮件 <ArrowUpRight :size="15"/></a>
        <small v-else>点击上方链接可直接发送邮件。</small>
      </article>
      <article class="contact-card">
        <div class="contact-card-icon"><Github :size="22"/></div>
        <span class="lab-panel-label">GITHUB / CODE</span>
        <h2>代码与作品</h2>
        <p v-if="githubUrl">查看代码仓库与技术实践。</p>
        <p v-else class="contact-pending">GitHub 地址待补充</p>
        <a v-if="githubUrl" class="text-link" :href="githubUrl" target="_blank" rel="noreferrer">访问 GitHub <ArrowUpRight :size="15"/></a>
        <small v-else>可查看公开代码与项目实践。</small>
      </article>
      <article class="contact-card">
        <div class="contact-card-icon"><MessageCircle :size="22"/></div>
        <span class="lab-panel-label">COMMUNICATION</span>
        <h2>交流方向</h2>
        <p>运动表现数据分析、体能测试数据处理、可穿戴设备数据应用与大数据技术实践。</p>
        <RouterLink class="text-link" to="/projects">查看项目作品 <ArrowUpRight :size="15"/></RouterLink>
      </article>
    </section>

    <section class="section-wrap contact-resume-strip">
      <div class="contact-card-icon"><FileText :size="22"/></div>
      <div><span class="lab-panel-label">RESUME / PDF</span><h2>需要了解我的学习与项目经历？</h2><p>简历包含教育背景、专业技能、竞赛经历与项目实践。</p></div>
      <a class="btn btn-primary" href="/resume.pdf" download="任飞-个人简历.pdf"><Download :size="15"/> 下载简历</a>
    </section>
    <p class="section-wrap contact-privacy-note"><ShieldCheck :size="14"/> 邮箱与 GitHub 为本人提供的公开联系渠道；页面不会收集或上传访客信息。</p>
  </div>
</template>
