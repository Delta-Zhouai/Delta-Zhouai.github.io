<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ArrowUpRight, ArrowDown, Database, Activity, ScanLine, Code2, Workflow, BarChart3, Clock3, X, CheckCircle2, CircleDashed } from 'lucide-vue-next'

const activeFilter = ref('全部')
const selectedProject = ref(null)
const filters = ['全部', '大数据开发', '运动数据分析', '运动科技']

const projects = [
  {
    id: 'P01',
    category: '大数据开发',
    categoryEn: 'BIG DATA DEVELOPMENT',
    title: '电商大数据实时与离线分析实践',
    subtitle: '从数据采集到可视化呈现的完整数据链路',
    status: '竞赛实践',
    statusType: 'award',
    year: '2025',
    summary: '围绕电商业务数据处理场景，梳理数据采集、实时处理、离线分析、数据存储与可视化展示的技术流程。该项目方向对应河北省职业院校技能大赛“大数据应用开发”赛项要求。',
    problem: '业务数据来源多、数据处理链路长，需要结合不同组件完成数据采集、实时计算、离线计算与分析结果展示。',
    solution: [
      '数据采集：理解 Spark 离线抽取，以及 Flume、Maxwell、Kafka 实时采集链路。',
      '实时处理：围绕 Flink 与 Kafka 的数据流，设计实时计算及结果写入流程。',
      '数据抽取：从业务数据源中提取目标数据，整理数据字段与数据结构，为后续处理建立数据基础。',
      '离线数据处理：对抽取后的数据进行清洗、去重、转换、整合与统计分析。',
      '特征工程与数据挖掘：围绕分析目标开展特征提取、筛选和转换，并通过数据分析挖掘数据中的规律与潜在价值。',
      '结果存储与展示：结合 MySQL、HBase、Redis、ClickHouse 等组件，以及 Vue.js、ECharts 展示分析结果。'
    ],
    stack: ['Hadoop', 'Spark', 'Flink', 'Kafka', 'Flume', 'Maxwell', 'Hive', 'HBase', 'Redis', 'ClickHouse', 'MySQL', 'Java', 'Scala', 'Vue.js', 'ECharts'],
    contribution: '本人主要负责离线数据处理、数据抽取、数据挖掘和特征工程相关工作，围绕业务分析需求完成数据提取与整理、离线数据清洗和处理，并开展特征提取、筛选与转换，进一步分析数据特征、挖掘数据规律，为后续数据分析与结果呈现提供支持。',
    outcome: '获得河北省职业技能大赛三等奖。赛项规程包含平台环境搭建、数据采集、实时数据处理、离线数据处理、数据可视化和综合分析报告等考核环节。',
    evidence: ['竞赛获奖证书', '本人负责模块说明', '项目流程 / 架构图', '实际操作或系统截图'],
    icon: Database,
    accent: 'mint'
  },
  {
    id: 'P02',
    category: '运动数据分析',
    categoryEn: 'SPORTS DATA ANALYTICS',
    title: '运动表现与体能数据分析',
    subtitle: '用数据理解训练状态与运动表现',
    status: '专业实践方向',
    statusType: 'planned',
    year: '2026',
    summary: '结合运动数据分析专业学习，围绕体能测试与训练过程中的指标，探索数据整理、统计分析、对比评价和可视化表达。',
    problem: '单次测试数据难以直观呈现个体差异与训练变化，需要通过统一指标和可视化方式辅助理解运动表现。',
    solution: [
      '建立体能指标数据表，整理测试项目、测试时间与个体数据。',
      '使用 Python、Pandas 对数据进行清洗、缺失值检查和描述性统计。',
      '通过分组对比、趋势分析等方法观察指标变化。',
      '使用 ECharts 展示指标分布、个体对比和阶段变化。'
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'SQL', 'ECharts', '数据分析'],
    contribution: '围绕专业课程与数据实验室模块，持续完善体能指标清洗、统计汇总与前端交互式图表展示方案。',
    outcome: '目前已在“数据实验室”页面落地本地 CSV/Excel 解析与趋势可视化原型，后续将结合更多真实脱敏样本持续迭代。',
    evidence: ['脱敏后的样例数据', '数据清洗代码', '分析报告', '可视化图表'],
    icon: BarChart3,
    accent: 'blue'
  },
  {
    id: 'P03',
    category: '运动科技',
    categoryEn: 'SPORTS TECHNOLOGY',
    title: '可穿戴设备与花样滑冰表现研究',
    subtitle: '生物识别数据在训练监测中的应用探索',
    status: '实验设计方向',
    statusType: 'planned',
    year: '2026',
    summary: '围绕“生物识别技术与可穿戴设备提升花样滑冰运动表现”主题，设计训练数据采集与分析框架。',
    problem: '训练过程中的运动负荷和生理状态不易仅凭主观感受量化，需要结合可穿戴设备采集连续数据。',
    solution: [
      '明确采集指标，例如心率、运动时长、训练强度及动作阶段标记。',
      '制定训练前、训练中和训练后的数据记录流程。',
      '整理数据并分析训练负荷与主观感受、动作表现之间的关系。',
      '通过趋势图和区间图辅助呈现训练过程变化。'
    ],
    stack: ['可穿戴设备', '生物识别', '心率监测', 'Python', '数据可视化'],
    contribution: '负责调研运动监测指标体系，设计训练前后数据采集规范与后续可视化分析框架。',
    outcome: '当前处于实验设计与方案探索阶段，坚持客观记录，不虚构实验样本与测量结果。',
    evidence: ['实验方案', '设备与指标说明', '匿名化采集记录', '分析图表'],
    icon: Activity,
    accent: 'violet'
  }
]

const visibleProjects = computed(() => (activeFilter.value === '全部' ? projects : projects.filter((p) => p.category === activeFilter.value)))

function scrollToProjects() {
  document.getElementById('project-list')?.scrollIntoView({ behavior: 'smooth' })
}

function openProject(project) {
  selectedProject.value = project
}

function closeProject() {
  selectedProject.value = null
}

function handleKeydown(event) {
  if (event.key === 'Escape' && selectedProject.value) closeProject()
}

watch(selectedProject, (project) => {
  document.body.style.overflow = project ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="projects-page">
    <section class="projects-hero section-wrap">
      <div class="projects-hero-copy">
        <span class="section-index">PORTFOLIO / SELECTED WORK</span>
        <p class="projects-kicker">BUILD · ANALYZE · VISUALIZE</p>
        <h1>项目作品<span class="gradient-text">.</span></h1>
        <p class="projects-intro">用项目呈现技术路径，用过程说明解决问题的能力。<br>从大数据开发到运动数据分析，持续积累可验证的实践成果。</p>
        <button type="button" class="btn btn-primary" @click="scrollToProjects">浏览项目 <ArrowDown :size="16" /></button>
      </div>
      <div class="projects-hero-visual">
        <div class="projects-orbit"></div>
        <div class="projects-visual-card">
          <div class="pvc-top"><span><i class="live-dot"></i> PROJECT INDEX</span><span>03 CASES</span></div>
          <div class="pvc-main"><div class="pvc-big">03</div><div><strong>PROJECTS</strong><small>DATA × SPORTS × TECH</small></div></div>
          <div class="pvc-bars"><i v-for="n in 20" :key="n"></i></div>
          <div class="pvc-bottom"><span>CASE STUDIES</span><span>2025 — 2026</span></div>
        </div>
        <div class="projects-float"><Workflow :size="15" /> FROM DATA TO INSIGHT</div>
      </div>
    </section>

    <section class="section-wrap project-overview">
      <div class="project-overview-head"><div><span class="section-index">01 / OVERVIEW</span><h2>实践方向与<span class="gradient-text">项目沉淀</span></h2></div><p>涵盖已获奖的竞赛实践与专业学习应用方向，<br>坚持如实标注各项目当前阶段与个人分工。</p></div>
      <div class="project-count-grid"><div><strong>01</strong><span>竞赛实践经历</span></div><div><strong>02</strong><span>专业应用方向</span></div><div><strong>03</strong><span>项目展示条目</span></div></div>
    </section>

    <section id="project-list" class="section-wrap project-list-section">
      <div class="project-list-toolbar">
        <div><span class="section-index">02 / PROJECT ARCHIVE</span><h2>精选项目</h2></div>
        <div class="project-filters" role="group" aria-label="项目分类筛选">
          <button v-for="filter in filters" :key="filter" type="button" :class="{ active: activeFilter === filter }" @click="activeFilter = filter">{{ filter }}</button>
        </div>
      </div>
      <div class="projects-cards">
        <article v-for="project in visibleProjects" :key="project.id" class="work-card" :class="project.accent">
          <div class="work-card-top"><span class="work-id">{{ project.id }} <i>/</i> {{ project.categoryEn }}</span><span class="work-status" :class="project.statusType"><i></i>{{ project.status }}</span></div>
          <div class="work-card-content">
            <div class="work-icon"><component :is="project.icon" :size="25" /></div>
            <div class="work-copy">
              <h3>{{ project.title }}</h3>
              <h4>{{ project.subtitle }}</h4>
              <p>{{ project.summary }}</p>
              <div class="work-tags"><span v-for="tag in project.stack.slice(0, 7)" :key="tag">{{ tag }}</span><span v-if="project.stack.length > 7">+{{ project.stack.length - 7 }}</span></div>
            </div>
            <button type="button" class="work-open" @click="openProject(project)" :aria-label="`查看${project.title}详情`"><ArrowUpRight :size="20" /></button>
          </div>
          <div class="work-card-bottom"><span><Clock3 :size="13" /> {{ project.year }}</span><span>{{ project.category }}</span><button type="button" @click="openProject(project)">查看项目详情 <ArrowUpRight :size="14" /></button></div>
        </article>
        <div v-if="visibleProjects.length === 0" class="empty-projects">该分类暂时没有项目。</div>
      </div>
      <p class="project-note"><CircleDashed :size="14" /> 状态说明：“竞赛实践”为已有省级获奖经历；“专业实践方向”与“实验设计方向”为持续推进中的研究与实践主题。</p>
    </section>

    <section class="section-wrap workflow-section">
      <div class="section-index">03 / HOW I WORK</div>
      <h2>从问题出发，形成<span class="gradient-text">可交付成果。</span></h2>
      <div class="workflow-grid">
        <div><span>01</span><ScanLine :size="20" /><strong>理解问题</strong><small>明确业务背景与分析目标</small></div>
        <div><span>02</span><Database :size="20" /><strong>处理数据</strong><small>采集、清洗、整理与计算</small></div>
        <div><span>03</span><Code2 :size="20" /><strong>实现方案</strong><small>选择工具并完成技术实现</small></div>
        <div><span>04</span><BarChart3 :size="20" /><strong>呈现结果</strong><small>通过图表与报告传达结论</small></div>
      </div>
    </section>

    <section class="section-wrap project-cta">
      <div><span class="section-index">04 / NEXT STEP</span><h2>每一个项目，<span class="gradient-text">都值得被验证。</span></h2><p>欢迎前往数据实验室体验交互式分析工具，或通过联系页面交流合作与实习机会。</p></div>
      <RouterLink to="/contact" class="btn btn-primary">联系交流 <ArrowUpRight :size="16" /></RouterLink>
    </section>

    <Transition name="modal">
      <div v-if="selectedProject" class="project-modal-backdrop" @click.self="closeProject">
        <section class="project-modal" role="dialog" aria-modal="true" :aria-label="selectedProject.title">
          <button type="button" class="modal-close" @click="closeProject" aria-label="关闭详情"><X :size="20" /></button>
          <span class="section-index">{{ selectedProject.id }} / {{ selectedProject.categoryEn }}</span>
          <div class="modal-title-row"><div><h2>{{ selectedProject.title }}</h2><p>{{ selectedProject.subtitle }}</p></div><span class="work-status" :class="selectedProject.statusType"><i></i>{{ selectedProject.status }}</span></div>
          <div class="modal-section"><h3>项目概述</h3><p>{{ selectedProject.summary }}</p></div>
          <div class="modal-section"><h3>问题与目标</h3><p>{{ selectedProject.problem }}</p></div>
          <div class="modal-section"><h3>技术方案 / 实施流程</h3><ul><li v-for="step in selectedProject.solution" :key="step">{{ step }}</li></ul></div>
          <div class="modal-section"><h3>技术栈</h3><div class="work-tags modal-tags"><span v-for="tag in selectedProject.stack" :key="tag">{{ tag }}</span></div></div>
          <div class="modal-section"><h3>个人负责内容</h3><p>{{ selectedProject.contribution }}</p></div>
          <div class="modal-section"><h3>成果与证明材料</h3><p>{{ selectedProject.outcome }}</p><div class="evidence-list"><span v-for="e in selectedProject.evidence" :key="e"><CheckCircle2 :size="13" /> {{ e }}</span></div></div>
          <div class="modal-foot"><span>YEAR / {{ selectedProject.year }}</span><button type="button" @click="closeProject">关闭详情 <X :size="14" /></button></div>
        </section>
      </div>
    </Transition>
  </div>
</template>
