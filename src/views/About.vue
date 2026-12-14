<script setup>
import { ArrowDown, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, CheckCircle2, GraduationCap, Medal, Users } from 'lucide-vue-next'
import { profile, sharedSkills } from '../data/profile'

const honors = [
  { title: '河北省职业技能大赛三等奖', sub: '大数据应用开发相关竞赛实践', year: '2025', icon: Award },
  { title: '专业排名第一', sub: `排名 ${profile.rank}，平均成绩 ${profile.score}`, year: '在校期间', icon: Medal },
  { title: '普通话水平测试证书', sub: '语言表达与沟通能力认证', year: '证书', icon: BookOpen }
]

const experiences = [
  { role: '篮球社社长', desc: '参与社团组织与日常活动协调，承担社团管理工作。', icon: Users },
  { role: '班级心理委员', desc: '协助开展班级心理健康相关工作，关注同学状态并做好沟通反馈。', icon: BriefcaseBusiness }
]

function scrollToResume() {
  document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="about-page">
    <section class="about-hero section-wrap">
      <div>
        <span class="section-index">PROFILE / RESUME</span>
        <p class="about-kicker">ABOUT ME · DATA ANALYSIS</p>
        <h1>关于我<span class="gradient-text">.</span></h1>
        <p class="about-lead">我是一名运动数据分析专业学生，关注大数据处理、数据分析与运动科技应用。希望将数据思维与专业场景结合，用清晰的方法解决实际问题。</p>
        <div class="about-actions">
          <button type="button" class="btn btn-primary" @click="scrollToResume">查看履历 <ArrowDown :size="16" /></button>
          <RouterLink to="/projects" class="btn btn-ghost">项目经历 <ArrowUpRight :size="16" /></RouterLink>
          <RouterLink to="/lab" class="btn btn-ghost">数据实验室 <ArrowUpRight :size="16" /></RouterLink>
        </div>
      </div>
      <div class="about-profile-card">
        <div class="profile-card-top"><span>PERSONAL PROFILE</span><span>RF / 2026</span></div>
        <div class="profile-monogram">RF<span>.</span></div>
        <h2>{{ profile.name }}</h2>
        <p>{{ profile.major }} · 在校学生</p>
        <div class="profile-card-line"></div>
        <div class="profile-card-stats">
          <div><strong>01/43</strong><small>专业排名</small></div>
          <div><strong>{{ profile.score }}</strong><small>平均成绩</small></div>
          <div><strong>2027</strong><small>预计毕业</small></div>
        </div>
      </div>
    </section>

    <section id="resume" class="section-wrap resume-section">
      <div class="resume-heading"><div><span class="section-index">01 / EDUCATION</span><h2>教育<span class="gradient-text">背景</span></h2></div><span class="resume-code">RESUME / 001</span></div>
      <article class="resume-education">
        <div class="resume-icon"><GraduationCap :size="24" /></div>
        <div class="resume-education-main"><h3>{{ profile.school }}</h3><p>{{ profile.major }}</p><span>{{ profile.period }}</span></div>
        <div class="resume-education-metrics"><div><strong>{{ profile.rank }}</strong><small>专业排名</small></div><div><strong>{{ profile.score }}</strong><small>平均成绩</small></div></div>
      </article>
    </section>

    <section class="section-wrap resume-section">
      <div class="resume-heading"><div><span class="section-index">02 / TECHNICAL SKILLS</span><h2>专业技能<span class="gradient-text">与工具</span></h2></div><p>按当前实际掌握程度客观整理</p></div>
      <div class="resume-skills-grid">
        <article v-for="(skill, index) in sharedSkills" :key="skill.name">
          <span class="resume-skill-index">0{{ index + 1 }}</span>
          <div><h3>{{ skill.name }}</h3><p>{{ skill.detail }}</p></div>
          <span class="resume-level">{{ skill.level }}</span>
        </article>
      </div>
      <p class="resume-honesty-note"><CheckCircle2 :size="14" /> 技能水平坚持实事求是，随实际项目与竞赛实践持续精进。</p>
    </section>

    <section class="resume-awards-band">
      <div class="section-wrap resume-section">
        <div class="resume-heading"><div><span class="section-index">03 / HONORS & AWARDS</span><h2>竞赛与<span class="gradient-text">荣誉</span></h2></div></div>
        <div class="resume-honors-grid">
          <article v-for="item in honors" :key="item.title">
            <component :is="item.icon" :size="21" /><span>{{ item.year }}</span><h3>{{ item.title }}</h3><p>{{ item.sub }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-wrap resume-section resume-experience-section">
      <div class="resume-heading"><div><span class="section-index">04 / CAMPUS EXPERIENCE</span><h2>校园<span class="gradient-text">经历</span></h2></div></div>
      <div class="resume-experience-grid">
        <article v-for="item in experiences" :key="item.role">
          <component :is="item.icon" :size="22" /><div><h3>{{ item.role }}</h3><p>{{ item.desc }}</p></div>
        </article>
      </div>
    </section>

    <section class="section-wrap resume-section resume-project-section">
      <div class="resume-heading"><div><span class="section-index">05 / PROJECT EXPERIENCE</span><h2>项目<span class="gradient-text">经历</span></h2></div><RouterLink to="/projects" class="text-link">查看项目详情 <ArrowUpRight :size="15" /></RouterLink></div>
      <article class="resume-project-item">
        <span class="resume-project-label">COMPETITION PRACTICE · 2025</span>
        <h3>大数据应用开发竞赛实践</h3>
        <p>参与河北省职业技能大赛大数据应用开发相关实践，个人主要负责离线数据处理、数据抽取、数据挖掘和特征工程，围绕业务分析需求开展数据提取、整理、清洗处理及特征分析工作。</p>
        <div class="lab-tags"><span>Spark</span><span>Hive</span><span>数据抽取</span><span>离线数据处理</span><span>数据挖掘</span><span>特征工程</span></div>
        <small>竞赛获奖：河北省职业技能大赛三等奖</small>
      </article>
      <article class="resume-project-item secondary">
        <span class="resume-project-label">PROFESSIONAL INTERESTS</span>
        <h3>运动表现与体能数据分析 / 可穿戴设备研究</h3>
        <p>结合运动数据分析专业背景，关注体能测试数据统计、训练状态监测，以及生物识别技术和可穿戴设备在花样滑冰训练中的应用，作为专业实践与实验设计方向持续推进。</p>
        <div class="lab-tags"><span>运动数据分析</span><span>可穿戴设备</span><span>生物识别</span><span>数据可视化</span></div>
        <small>状态：专业学习与实验设计方向</small>
      </article>
    </section>

    <section class="section-wrap about-note">
      <p>如需更完整的个人履历、项目材料或实习交流，欢迎通过联系页面与我取得沟通。</p>
      <RouterLink to="/contact" class="btn btn-primary">联系交流 <ArrowUpRight :size="15" /></RouterLink>
    </section>
  </div>
</template>
