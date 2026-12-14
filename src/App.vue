<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, ArrowUpRight, Mail } from 'lucide-vue-next'

const route = useRoute()
const menuOpen = ref(false)
const headerRef = ref(null)

const nav = [
  { label: '首页', en: 'HOME', to: '/' },
  { label: '关于我', en: 'ABOUT', to: '/about' },
  { label: '项目作品', en: 'PROJECTS', to: '/projects' },
  { label: '数据实验室', en: 'DATA LAB', to: '/lab' },
  { label: '联系我', en: 'CONTACT', to: '/contact' }
]

watch(() => route.fullPath, () => {
  menuOpen.value = false
})

function handleKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) menuOpen.value = false
}

function handleOutsideClick(event) {
  if (menuOpen.value && headerRef.value && !headerRef.value.contains(event.target)) {
    menuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  document.addEventListener('click', handleOutsideClick)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('click', handleOutsideClick)
})
</script>

<template>
  <div class="app-shell">
    <header ref="headerRef" class="topbar">
      <div class="topbar-inner">
        <RouterLink to="/" class="brand" @click="menuOpen = false">
          <span class="brand-mark">RF</span>
          <span>REN FEI<span class="brand-dot">.</span><small>PERSONAL PORTFOLIO</small></span>
        </RouterLink>
        <button
          class="mobile-menu"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? '关闭菜单' : '打开菜单'"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
        <nav :class="{ open: menuOpen }">
          <RouterLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            :class="{ active: route.path === item.to }"
            @click="menuOpen = false"
          >
            {{ item.label }}<span>{{ item.en }}</span>
          </RouterLink>
        </nav>
        <RouterLink class="top-contact" to="/contact">联系我 <ArrowUpRight :size="14" /></RouterLink>
      </div>
    </header>

    <main>
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer class="footer">
      <div class="footer-brand">RF<span>.</span></div>
      <p>用数据洞察问题，用技术创造价值。</p>
      <div class="footer-links">
        <RouterLink to="/contact"><Mail :size="15" /> 联系交流</RouterLink>
      </div>
      <small>© 2026 REN FEI · PERSONAL TECH PORTFOLIO</small>
    </footer>
  </div>
</template>
