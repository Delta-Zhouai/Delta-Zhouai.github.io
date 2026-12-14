import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

const routes = [
  { path: '/', name: '首页', component: () => import('./views/Home.vue'), meta: { title: '任飞 · Personal Tech Portfolio' } },
  { path: '/about', name: '关于我', component: () => import('./views/About.vue'), meta: { title: '关于我 · 任飞' } },
  { path: '/projects', name: '项目作品', component: () => import('./views/Projects.vue'), meta: { title: '项目作品 · 任飞' } },
  { path: '/lab', name: '数据实验室', component: () => import('./views/DataLab.vue'), meta: { title: '数据实验室 · 任飞' } },
  { path: '/contact', name: '联系我', component: () => import('./views/Contact.vue'), meta: { title: '联系我 · 任飞' } },
  // 兼容旧导航链接，统一重定向至关于页
  { path: '/skills', redirect: '/about' },
  { path: '/awards', redirect: '/about' },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.afterEach((to) => {
  document.title = to.meta?.title || '任飞 · Personal Tech Portfolio'
})

createApp(App).use(router).mount('#app')
