<template>
  <div class="pt-16">
    <section class="page-hero">
      <div class="page-container">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">示例钓获</h1>
        <p class="text-white/80">场景示意与目标鱼种对照，帮助理解「什么饵、什么水」</p>
      </div>
    </section>

    <section class="py-6 bg-white border-b border-gray-100">
      <div class="page-container">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex flex-wrap gap-3">
            <button 
              v-for="filter in filters" 
              :key="filter.id"
              type="button"
              @click="activeFilter = filter.id"
              class="filter-button"
              :class="activeFilter === filter.id 
                ? 'bg-primary text-white shadow-sm' 
                : 'bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary'"
            >
              {{ filter.name }}
            </button>
          </div>
          <p class="text-sm text-gray-500">以下为科普示例，非用户实时投稿</p>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <p v-if="filteredCatches.length === 0" class="text-center text-gray-500 py-12">该筛选暂无示例，可切换其他鱼种查看。</p>
        <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <article 
            v-for="catchItem in filteredCatches" 
            :key="catchItem.id"
            class="surface-card overflow-hidden group"
          >
            <div class="relative aspect-square overflow-hidden">
              <img 
                :src="catchItem.image" 
                :alt="catchItem.title" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90"></div>
              <div class="absolute bottom-0 left-0 right-0 p-3">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-white text-sm font-medium">{{ catchItem.title }}</span>
                  <span class="text-white/80 text-xs whitespace-nowrap">{{ catchItem.weight }}</span>
                </div>
              </div>
            </div>
            <div class="p-3">
              <p class="text-sm text-gray-700 font-medium">{{ catchItem.scene }}</p>
              <p class="text-xs text-gray-400 mt-1">{{ catchItem.lure }} · {{ catchItem.location }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section-band bg-white">
      <div class="page-container">
        <h2 class="text-2xl font-bold text-gray-800 mb-2 text-center">典型场景速览</h2>
        <p class="text-center text-gray-500 text-sm mb-8">把「饵 + 水层 + 时段」记牢，比追排行更有用</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article 
            v-for="(highlight, index) in highlights" 
            :key="highlight.title"
            class="relative rounded-lg overflow-hidden shadow-sm"
            :class="index === 0 ? 'md:col-span-2' : ''"
          >
            <img :src="highlight.image" :alt="highlight.title" class="w-full h-64 object-cover" loading="lazy" decoding="async" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <div class="absolute bottom-0 left-0 right-0 p-6">
                <div class="flex items-center space-x-2 mb-2">
                  <span class="px-3 py-1 rounded-full text-sm font-medium bg-white/20 text-white">
                    {{ highlight.tag }}
                  </span>
                </div>
                <h3 class="text-xl font-bold text-white mb-1">{{ highlight.title }}</h3>
                <p class="text-white/80 text-sm mb-3">{{ highlight.description }}</p>
                <p class="text-white/70 text-sm">{{ highlight.weight }} · {{ highlight.location }}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <h2 class="text-2xl font-bold text-gray-800 mb-2 text-center">新手练级路线</h2>
        <p class="text-center text-gray-500 text-sm mb-8">按难度循序渐进，别一上来就冲巨物</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(rank, index) in practicePath" 
            :key="rank.name"
            class="surface-card p-6 text-center"
          >
            <div 
              class="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              :class="index === 0 ? 'bg-secondary text-white' : index === 1 ? 'bg-primary text-white' : index === 2 ? 'bg-cyan-600 text-white' : 'bg-gray-100 text-gray-600'"
            >
              <span class="text-2xl font-bold">{{ index + 1 }}</span>
            </div>
            <h3 class="font-semibold text-gray-800 mb-1">{{ rank.name }}</h3>
            <p class="text-gray-400 text-sm mb-3">{{ rank.focus }}</p>
            <p class="text-sm text-gray-600">{{ rank.tip }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const activeFilter = ref('all')

const filters = [
  { id: 'all', name: '全部' },
  { id: 'bass', name: '鲈鱼' },
  { id: 'culter', name: '翘嘴' },
  { id: 'mandarin', name: '鳜鱼' },
  { id: 'catfish', name: '鲶鱼' },
  { id: 'other', name: '其他' }
]

const catches = [
  {
    id: 1,
    title: '鲈鱼追亮片',
    weight: '示例 1–3kg 级',
    scene: '障碍区搜索',
    location: '湖库 / 黑坑',
    lure: '复合亮片',
    fishType: 'bass',
    image: '/media/lure_cast_sunset.jpg'
  },
  {
    id: 2,
    title: '翘嘴追米诺',
    weight: '示例中上层',
    scene: '清晨开阔水面',
    location: '江河 / 湖库',
    lure: '浮水米诺',
    fishType: 'culter',
    image: '/media/lure_underwater.jpg'
  },
  {
    id: 3,
    title: '鳜鱼跳底',
    weight: '示例底层',
    scene: '桥墩石缝',
    location: '有结构水域',
    lure: '铅头软虫',
    fishType: 'mandarin',
    image: '/media/lure_tackle_close.jpg'
  },
  {
    id: 4,
    title: '夜钓鲶鱼',
    weight: '示例底层',
    scene: '深坑障碍',
    location: '湖库夜钓',
    lure: '蛙饵 / 软饵',
    fishType: 'catfish',
    image: '/media/lure_night.jpg'
  },
  {
    id: 5,
    title: '红尾鲌匀收',
    weight: '示例中上层',
    scene: '缓流搜索',
    location: '湖库',
    lure: '亮片',
    fishType: 'culter',
    image: '/media/lure_catch.jpg'
  },
  {
    id: 6,
    title: '鳡鱼远投',
    weight: '示例高速掠食',
    scene: '开阔追鱼群',
    location: '大型湖库',
    lure: '铅笔 / 铁板',
    fishType: 'other',
    image: '/media/lure_stream.jpg'
  },
  {
    id: 7,
    title: '黑鱼雷强',
    weight: '示例障碍',
    scene: '水草区',
    location: '湿地 / 沟渠',
    lure: '雷蛙',
    fishType: 'other',
    image: '/media/lure_hero.jpg'
  },
  {
    id: 8,
    title: '马口微物',
    weight: '示例入门',
    scene: '清澈溪流',
    location: '山涧小河',
    lure: '小型亮片',
    fishType: 'other',
    image: '/media/lure_gear.jpg'
  }
]

const filteredCatches = computed(() => {
  if (activeFilter.value === 'all') {
    return catches
  }

  return catches.filter((catchItem) => catchItem.fishType === activeFilter.value)
})

const highlights = [
  {
    title: '底层夜钓思路',
    description: '深坑、障碍、气味与慢节奏，适合理解鲶鱼一类底栖目标。',
    weight: '底层 · 夜钓',
    location: '湖库',
    tag: '场景',
    image: '/media/lure_cast_sunset.jpg'
  },
  {
    title: '湖库鲈鱼搜索',
    description: '复合亮片全水层搜索，障碍区放慢，开阔区加速。',
    weight: '全水层',
    location: '湖库',
    tag: '鲈鱼',
    image: '/media/lure_underwater.jpg'
  },
  {
    title: '高速掠食练习',
    description: '远投、大搜索范围，铅笔制造水花，适合理解鳡鱼一类目标。',
    weight: '中上层',
    location: '开阔水面',
    tag: '进阶',
    image: '/media/lure_tackle_close.jpg'
  }
]

const practicePath = [
  { name: '马口 / 青稍', focus: '入门手感', tip: '轻量亮片，练抛投与匀收' },
  { name: '翘嘴 / 鲈鱼', focus: '主练目标', tip: '米诺与亮片覆盖中上层' },
  { name: '鳜鱼', focus: '精细底层', tip: '结构点 + 跳底停顿' },
  { name: '鲶 / 鳡', focus: '进阶挑战', tip: '夜钓或远投大搜索' }
]
</script>
