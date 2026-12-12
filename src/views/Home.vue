<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { ArrowDown, ArrowUpRight, Github, Mail, Database, ChartNoAxesCombined, Activity, Code2, ExternalLink, MoveRight } from 'lucide-vue-next'
import * as echarts from 'echarts'

const chartEl = ref(null)
let chart
const skills = [
  { name: 'Python', group: 'PROGRAMMING', level: '实践应用' },
  { name: 'SQL / MySQL', group: 'DATA', level: '实践应用' },
  { name: 'Pandas / NumPy', group: 'ANALYTICS', level: '实践应用' },
  { name: 'Hadoop / Hive', group: 'BIG DATA', level: '项目接触' },
  { name: 'Spark / Flink', group: 'BIG DATA', level: '项目接触' },
  { name: 'Vue.js / ECharts', group: 'VISUALIZATION', level: '项目实践方向' }
]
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
function resizeChart() { chart?.resize() }
onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  chart.setOption({
    animationDuration: 1200,
    grid: { left: 8, right: 12, top: 18, bottom: 8, containLabel: true },
    tooltip: { trigger: 'axis', backgroundColor: '#111c2d', borderColor: '#26364e', textStyle: { color: '#e8f0fb' } },
    xAxis: { type: 'category', boundaryGap: false, data: ['采集', '清洗', '处理', '分析', '展示'], axisLine: { lineStyle: { color: '#26364e' } }, axisLabel: { color: '#7788a2' } },
    yAxis: { type: 'value', show: false, max: 100 },
    series: [{ name: '数据流程示意', type: 'line', smooth: true, symbolSize: 7, data: [28, 48, 65, 78, 94], lineStyle: { width: 3, color: '#55dfc1' }, itemStyle: { color: '#55dfc1', borderWidth: 2, borderColor: '#0b1422' }, areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(85,223,193,.24)' }, { offset: 1, color: 'rgba(85,223,193,0)' }]) } }]
  })
  window.addEventListener('resize', resizeChart)
})
onBeforeUnmount(() => { window.removeEventListener('resize', resizeChart); chart?.dispose() })
</script>

<template>
  <div class="home-page">
    <section class="hero section-wrap">
      <div class="hero-copy">
        <div class="eyebrow"><span class="pulse"></span> PERSONAL TECH PORTFOLIO <i>2026</i></div>
        <p class="hero-kicker">DATA ANALYSIS <b>×</b> BIG DATA <b>×</b> SPORTS TECHNOLOGY</p>
        <h1>你好，我是<span class="gradient-text">任飞</span><em>.</em></h1>
        <h2>让数据说话，让技术落地。</h2>
        <p class="hero-desc">运动数据分析专业背景，关注数据分析、大数据开发与运动科技应用。<br class="desktop-only">持续把专业知识转化为可展示、可验证的技术成果。</p>
        <div class="hero-actions">
          <RouterLink to="/projects" class="btn btn-primary">探索项目 <ArrowUpRight :size="17" /></RouterLink>
          <RouterLink to="/about" class="btn btn-ghost">了解我 <ArrowDown :size="16" /></RouterLink>
        </div>
        <div class="hero-social"><a href="mailto:your.email@example.com"><Mail :size="15" /> 邮件联系</a><a href="https://github.com/" target="_blank" rel="noreferrer"><Github :size="15" /> GitHub <ExternalLink :size="12" /></a></div>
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
        <div class="visual-index mono">31° 12' N&nbsp; / &nbsp;DATA LAB</div>
      </div>
      <a href="#highlights" class="scroll-cue"><span></span> SCROLL TO EXPLORE</a>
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
      <div class="section-heading"><div><span class="section-index">02 / TECH STACK</span><h2>技术能力，<span class="gradient-text">持续构建。</span></h2></div><RouterLink to="/skills" class="text-link">查看技术栈 <MoveRight :size="16" /></RouterLink></div>
      <div class="skills-grid">
        <article v-for="skill in skills" :key="skill.name" class="skill-card">
          <span>{{ skill.group }}</span><h3>{{ skill.name }}</h3><small>{{ skill.level }}</small><div class="skill-arrow"><ArrowUpRight :size="16" /></div>
        </article>
      </div>
      <p class="skill-note">技术标签按现有学习与项目资料整理，熟练程度以实际项目经历为准；后续可补充代码仓库和作品证据。</p>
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
        <p class="disclaimer">说明：以上项目为作品集规划展示项。请在补充实际代码、截图和成果后，将状态更新为已完成项目；不将规划或课程实验表述为已上线成果。</p>
      </div>
    </section>

    <section class="section-wrap closing-section">
      <div class="closing-card"><div><span class="section-index">04 / LET'S CONNECT</span><h2>下一份成果，<br><span class="gradient-text">从一次交流开始。</span></h2><p>欢迎技术交流、项目合作与实习机会。</p></div><RouterLink to="/contact" class="btn btn-primary">联系我 <ArrowUpRight :size="17" /></RouterLink><div class="closing-decoration">RF<span>.</span></div></div>
    </section>
  </div>
</template>