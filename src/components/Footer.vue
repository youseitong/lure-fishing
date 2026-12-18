<template>
  <footer class="bg-slate-900 text-white py-8 mt-12">
    <div class="page-container">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="col-span-1 md:col-span-2">
          <div class="flex items-center space-x-2 mb-4">
            <svg class="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3-8c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z"/>
            </svg>
            <span class="text-xl font-bold">路亚钓鱼</span>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed max-w-xl">
            面向新手的淡水路亚科普站：装备选择、抛投与控饵、标点思路、目标鱼种。内容为公开入门知识整理，非商品导购，也不提供用户投稿社区。
          </p>
        </div>
        <div>
          <h3 class="text-lg font-semibold mb-4">快速导航</h3>
          <ul class="space-y-2">
            <li v-for="item in navItems" :key="item.name">
              <router-link :to="item.path" class="text-gray-400 hover:text-white transition-colors">
                {{ item.label }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm space-y-2">
        <p>&copy; {{ year }} 路亚钓鱼 · 新手入门科普</p>
        <p class="text-xs text-gray-500 max-w-2xl mx-auto">
          装备页「选购」可能含电商联盟推广链接；佣金不影响你看到的价格。内容为选购思路，非代言或质保承诺。
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()

const navItems = [
  { name: 'Home', path: '/', label: '首页' },
  { name: 'Equipment', path: '/equipment', label: '装备选购' },
  { name: 'Skills', path: '/skills', label: '钓鱼技巧' },
  { name: 'Fish', path: '/fish', label: '鱼种图鉴' },
  { name: 'Spots', path: '/spots', label: '钓点思路' },
  { name: 'Catches', path: '/catches', label: '示例钓获' }
]
</script>
