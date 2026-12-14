<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { ArrowDown, ArrowUpRight, Github, Mail, Database, ChartNoAxesCombined, Activity, Code2, ExternalLink, MoveRight } from 'lucide-vue-next'
import { echarts, LinearGradient } from '../utils/echarts'
import { profile, sharedSkills } from '../data/profile'

const chartEl = ref(null)
let chart

const projects = [
  { no: '01', category: 'BIG DATA · ANALYTICS', title: '大数据应用开发实践', desc: '围绕数据采集、离线与实时处理、数据存储及可视化，呈现大数据应用开发的完整链路。', tags: ['Hadoop', 'Spark', 'Flink', 'Hive'], tone: 'blue', status: '竞赛 / 实践方向' },
  { no: '02', category: 'SPORTS · DATA ANALYSIS', title: '运动表现数据分析', desc: '结合运动数据分析专业背景，对体能指标、训练负荷与运动表现进行统计分析和可视化表达。', tags: ['Python', 'Pandas', 'ECharts'], tone: 'green', status: '专业项目方向' },
  { no: '03', category: 'SPORTS TECH · WEARABLES', title: '可穿戴设备与运动表现', desc: '探索心率、运动状态等数据在训练监测中的应用，关联花样滑冰训练场景与实验设计。', tags: ['Wearables', 'Biometrics', 'Analysis'], tone: 'violet', status: '研究 / 实验方向' }
]

const metrics = [
  { value: '01 / 43', label: '专业排名', note: '专业成绩排名第一' },
  { value: '92.4', label: '平均成绩', note: '学习表现' },
  { value: '3rd', label: '省级竞赛', note: '职业技能大赛三等奖' }
]

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function resizeChart() {
  chart?.resize()
}

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption({
    animationDuration: 1200,
    grid: { left: 8, right: 12, top: 18, bottom: 8, containLabel: true },
    tooltip: { trigger: 'axis', backgroundColor: 'rgba(28, 28, 30, 0.94)', borderColor: 'rgba(255, 255, 255, 0.14)', textStyle: { color: '#f5f5f7', fontSize: 12 } },
    xAxis: { type: 'category', boundaryGap: false, data: ['采集', '清洗', '处理', '分析', '展示'], axisLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.12)' } }, axisLabel: { color: '#86868b' } },
    yAxis: { type: 'value', show: false, max: 100 },
    series: [{
      name: '数据流程示意',
      type: 'line',
      smooth: true,
      symbolSize: 7,
      data: [28, 48, 65, 78, 94],
      lineStyle: { width: 3, color: '#2997ff' },
      itemStyle: { color: '#64d2ff', borderWidth: 2, borderColor: '#000000' },
      areaStyle: {
        color: new LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(41, 151, 255, 0.28)' },
          { offset: 1, color: 'rgba(41, 151, 255, 0)' }
        ])
      }
    }]
  })
  window.addEventListener('resize', resizeChart)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart)
  chart?.dispose()
})
</script>

<template>
  <div class="home-page">
    <section class="hero section-wrap">
      <div class="hero-copy">
        <div class="eyebrow"><span class="pulse"></span> PERSONAL TECH PORTFOLIO <i>2026</i></div>
        <p class="hero-kicker">DATA ANALYSIS <b>×</b> BIG DATA <b>×</b> SPORTS TECHNOLOGY</p>
        <h1>你好，我是<span class="gradient-text">{{ profile.name }}</span><em>.</em></h1>
        <h2>让数据说话，让技术落地。</h2>
        <p class="hero-desc">运动数据分析专业背景，关注数据分析、大数据开发与运动科技应用。<br class="desktop-only">持续把专业知识转化为可展示、可验证的技术成果。</p>
        <div class="hero-actions">
          <RouterLink to="/projects" class="btn btn-primary">探索项目 <ArrowUpRight :size="17" /></RouterLink>
          <RouterLink to="/about" class="btn btn-ghost">了解我 <ArrowDown :size="16" /></RouterLink>
        </div>
        <div class="hero-social">
          <a :href="`mailto:${profile.email}`"><Mail :size="15" /> 邮件联系</a>
          <a :href="profile.githubUrl" target="_blank" rel="noreferrer"><Github :size="15" /> GitHub <ExternalLink :size="12" /></a>
        </div>
      </div>
      <div class="hero-visual">
        <div class="visual-glow"></div>
        <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
        <div class="data-card">
          <div class="data-card-top"><span><i class="live-dot"></i> DATA WORKFLOW</span><span class="mono">RF / 001</span></div>
          <div class="data-icon-grid">
            <div class="data-node"><Database :size="21" /><small>COLLECT</small></div>
            <div class="node-line"></div>
            <div class="data-node"><Code2 :size="21" /><small>PROCESS</small></div>
            <div class="node-line"></div>
            <div class="data-node"><ChartNoAxesCombined :size="21" /><small>INSIGHT</small></div>
          </div>
          <div class="chart-heading"><span>数据处理流程示意</span><span class="chart-chip">LIVE VIEW</span></div>
          <div ref="chartEl" class="mini-chart"></div>
          <div class="data-card-bottom"><span>DATA → VALUE</span><span>持续探索中 <i class="live-dot"></i></span></div>
        </div>
        <div class="float-label float-top"><Activity :size="15" /> SPORTS DATA</div>
        <div class="float-label float-bottom"><span class="tiny-bars"><i></i><i></i><i></i><i></i><i></i></span> ANALYTICS MINDSET</div>
        <div class="visual-index mono">SPORTS ANALYTICS / DATA LAB</div>
      </div>
      <button type="button" class="scroll-cue" @click="scrollToSection('highlights')"><span></span> SCROLL TO EXPLORE</button>
    </section>

    <section id="highlights" class="section-wrap stats-section">
      <div class="section-heading"><div><span class="section-index">01 / HIGHLIGHTS</span><h2>用事实，展示<span class="gradient-text">实力。</span></h2></div><p>学业表现与竞赛经历<br>是持续学习和实践的阶段性记录。</p></div>
      <div class="stats-grid">
        <article v-for="(item, index) in metrics" :key="item.label" class="stat-card">
          <span class="stat-no">0{{ index + 1 }}</span><strong>{{ item.value }}</strong><h3>{{ item.label }}</h3><p>{{ item.note }}</p>
        </article>
      </div>
    </section>

    <section class="section-wrap skills-section">
      <div class="section-heading"><div><span class="section-index">02 / TECH STACK</span><h2>技术能力，<span class="gradient-text">持续构建。</span></h2></div><RouterLink to="/about" class="text-link">查看详细技能 <MoveRight :size="16" /></RouterLink></div>
      <div class="skills-grid">
        <article v-for="skill in sharedSkills" :key="skill.name" class="skill-card">
          <span>{{ skill.group }}</span><h3>{{ skill.name }}</h3><small>{{ skill.level }}</small><div class="skill-arrow"><ArrowUpRight :size="16" /></div>
        </article>
      </div>
      <p class="skill-note">技术标签依据当前学习与竞赛实践整理，随项目深入持续演进。</p>
    </section>

    <section class="projects-band">
      <div class="section-wrap">
        <div class="section-heading"><div><span class="section-index">03 / SELECTED WORK</span><h2>让项目，成为<span class="gradient-text">能力证明。</span></h2></div><RouterLink to="/projects" class="text-link">全部项目 <MoveRight :size="16" /></RouterLink></div>
        <div class="project-list">
          <article v-for="project in projects" :key="project.no" class="project-card" :class="project.tone">
            <div class="project-number">{{ project.no }}</div>
            <div class="project-main"><span class="project-category">{{ project.category }}</span><h3>{{ project.title }}</h3><p>{{ project.desc }}</p><div class="tag-list"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div></div>
            <div class="project-side"><span>{{ project.status }}</span><RouterLink to="/projects" aria-label="查看项目"><ArrowUpRight :size="21" /></RouterLink></div>
          </article>
        </div>
        <p class="disclaimer">注：以上涵盖已获奖的竞赛实践与持续探索中的专业应用方向，欢迎进入项目页查看技术方案与分工细节。</p>
      </div>
    </section>

    <section class="section-wrap closing-section">
      <div class="closing-card"><div><span class="section-index">04 / LET'S CONNECT</span><h2>下一份成果，<br><span class="gradient-text">从一次交流开始。</span></h2><p>欢迎技术交流、项目合作与实习机会。</p></div><RouterLink to="/contact" class="btn btn-primary">联系我 <ArrowUpRight :size="17" /></RouterLink><div class="closing-decoration">RF<span>.</span></div></div>
    </section>
  </div>
</template>
