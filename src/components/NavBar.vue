<template>
  <nav class="bg-white/95 shadow-sm ring-1 ring-gray-900/5 backdrop-blur fixed top-0 left-0 right-0 z-50">
    <div class="page-container">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center">
          <router-link to="/" class="flex items-center space-x-2">
            <svg class="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3-8c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z"/>
            </svg>
            <span class="text-xl font-bold text-primary">路亚钓鱼</span>
          </router-link>
        </div>

        <div class="hidden md:flex space-x-8">
          <router-link 
            v-for="item in navItems" 
            :key="item.name"
            :to="item.path"
            class="nav-link"
            active-class="text-primary"
            exact-active-class="text-primary"
          >
            {{ item.label }}
          </router-link>
        </div>

        <button 
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden min-h-10 min-w-10 p-2 rounded-lg text-gray-600 hover:text-primary hover:bg-primary/5 transition-colors"
          :aria-label="mobileMenuOpen ? '关闭导航菜单' : '打开导航菜单'"
          :aria-expanded="mobileMenuOpen"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="md:hidden bg-white border-t border-gray-100 shadow-lg">
      <div class="px-2 pt-2 pb-3 space-y-1">
        <router-link 
          v-for="item in navItems" 
          :key="item.name"
          :to="item.path"
          @click="mobileMenuOpen = false"
          class="block min-h-10 px-3 py-2 rounded-lg text-gray-700 hover:text-primary hover:bg-primary/5"
          :class="{ 'text-primary bg-primary/5 font-medium': $route.path === item.path }"
        >
          {{ item.label }}
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const navItems = [
  { name: 'Home', path: '/', label: '首页' },
  { name: 'Equipment', path: '/equipment', label: '装备指南' },
  { name: 'Skills', path: '/skills', label: '钓鱼技巧' },
  { name: 'Fish', path: '/fish', label: '鱼种图鉴' },
  { name: 'Spots', path: '/spots', label: '钓点分享' },
  { name: 'Catches', path: '/catches', label: '钓获记录' }
]
</script>

<style scoped>
.nav-link {
  @apply relative text-gray-600 hover:text-primary transition-colors duration-200 font-medium after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full;
}
</style>
