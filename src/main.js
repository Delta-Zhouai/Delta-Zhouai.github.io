import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import Projects from './views/Projects.vue'
import DataLab from './views/DataLab.vue'
import About from './views/About.vue'
import Placeholder from './views/Placeholder.vue'
import Contact from './views/Contact.vue'
import './style.css'

const routes = [
  { path: '/', name: '首页', component: Home },
  { path: '/about', name: '关于我', component: About },
  { path: '/skills', name: '技术栈', component: Placeholder, props: { page: '技术栈', en: 'SKILLS', desc: '编程语言、数据分析、大数据与可视化技术。' } },
  { path: '/projects', name: '项目作品', component: Projects },
  { path: '/lab', name: '数据实验室', component: DataLab },
  { path: '/awards', name: '竞赛荣誉', component: Placeholder, props: { page: '竞赛与荣誉', en: 'ACHIEVEMENTS', desc: '竞赛经历、学业表现与校园实践。' } },
  { path: '/contact', name: '联系我', component: Contact }
]
const router = createRouter({ history: createWebHashHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
createApp(App).use(router).mount('#app')