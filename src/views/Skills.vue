<template>
  <div class="pt-16">
    <section class="page-hero">
      <div class="page-container">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">钓鱼技巧</h1>
        <p class="text-white/80">掌握路亚技巧，提升钓鱼成功率</p>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div class="lg:col-span-2 space-y-6">
            <p v-if="filteredArticles.length === 0" class="surface-card p-8 text-center text-gray-500">
              该分类暂无条目。季节攻略后续补充，可先看抛投、标点、水层与操作手法。
            </p>
            <article 
              v-for="article in filteredArticles" 
              :key="article.id"
              class="surface-card p-6"
            >
              <div class="flex flex-col md:flex-row gap-4">
                <img :src="article.image" :alt="article.title" class="w-full md:w-48 h-32 object-cover rounded-lg flex-shrink-0" loading="lazy" decoding="async" />
                <div class="flex-1">
                  <span class="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full mb-2">
                    {{ article.category }}
                  </span>
                  <h3 class="text-xl font-semibold text-gray-800 mb-2">
                    {{ article.title }}
                  </h3>
                  <p class="muted-copy mb-3">{{ article.summary }}</p>
                  <p class="text-sm text-gray-400">{{ article.date }}</p>
                </div>
              </div>
            </article>
          </div>

          <div class="space-y-6">
            <div class="surface-card p-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4">技巧分类</h3>
              <ul class="space-y-2">
                <li v-for="category in skillCategories" :key="category.id">
                  <button 
                    @click="activeCategory = category.id"
                    class="w-full min-h-10 flex items-center justify-between p-3 rounded-lg transition-colors"
                    :class="activeCategory === category.id 
                      ? 'bg-primary/10 text-primary' 
                      : 'hover:bg-gray-50 text-gray-600'"
                  >
                    <span>{{ category.name }}</span>
                    <span class="text-sm opacity-75">{{ category.count }}</span>
                  </button>
                </li>
              </ul>
            </div>

            <div class="surface-card p-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4">热门技巧</h3>
              <ul class="space-y-3">
                <li v-for="(tip, index) in hotTips" :key="index" class="flex items-start space-x-3">
                  <span class="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {{ index + 1 }}
                  </span>
                  <div>
                    <p class="text-gray-800 text-sm font-medium">
                      {{ tip.title }}
                    </p>
                    <p class="text-gray-400 text-xs">{{ tip.hint }}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-white">
      <div class="page-container">
        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">抛投技巧图解</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="step in castSteps" 
            :key="step.id"
            class="text-center p-6 bg-gray-50 rounded-lg border border-gray-100"
          >
            <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <span class="text-2xl font-bold text-primary">{{ step.step }}</span>
            </div>
            <h4 class="font-semibold text-gray-800 mb-2">{{ step.title }}</h4>
            <p class="text-gray-500 text-sm">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">标点选择指南</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div 
            v-for="spot in spots" 
            :key="spot.id"
            class="surface-card overflow-hidden"
          >
            <img :src="spot.image" :alt="spot.name" class="w-full h-40 object-cover" loading="lazy" decoding="async" />
            <div class="p-4">
              <h3 class="font-semibold text-gray-800 mb-2">{{ spot.name }}</h3>
              <p class="muted-copy mb-3">{{ spot.description }}</p>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="tag in spot.tags" 
                  :key="tag"
                  class="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const activeCategory = ref('all')

const articles = [
  {
    id: 1,
    title: '纺车轮过头抛：新手第一课',
    summary: '打开线挡、压线、过头挥杆、松指出线、合挡收线。先求顺畅不乱线，再求距离。',
    category: '抛投技巧',
    categoryId: 'cast',
    image: '/media/lure_cast_sunset.jpg',
    date: '2026-03-01'
  },
  {
    id: 2,
    title: '三种控饵：匀收 / 跳底 / 抽停',
    summary: '让饵「活」起来靠节奏。亮片匀收、软虫跳底停顿、米诺抽停，覆盖大多数淡水口。',
    category: '操作手法',
    categoryId: 'retrieve',
    image: '/media/lure_underwater.jpg',
    date: '2026-03-01'
  },
  {
    id: 3,
    title: '先找结构，再换假饵',
    summary: '水草边、桥墩、深浅交界、进出水口。盲抛开阔水面，再好的饵也难救空军。',
    category: '标点选择',
    categoryId: 'spot',
    image: '/media/lure_stream.jpg',
    date: '2026-02-20'
  },
  {
    id: 4,
    title: '水层对照：上中下怎么搜',
    summary: '亮片/米诺中上，VIB/铁板中层，铅头软虫底层。先判断鱼在哪一层，再决定换饵。',
    category: '水层控制',
    categoryId: 'depth',
    image: '/media/lure_night.jpg',
    date: '2026-02-18'
  },
  {
    id: 5,
    title: '为什么不建议新手先玩水滴',
    summary: '水滴要调刹车和出线速度，新手容易炒粉。纺车练稳抛投与落点，再升级枪柄。',
    category: '抛投技巧',
    categoryId: 'cast',
    image: '/media/lure_tackle_close.jpg',
    date: '2026-02-12'
  }
]

const skillCategories = computed(() => {
  const counts = articles.reduce((acc, article) => {
    acc[article.categoryId] = (acc[article.categoryId] || 0) + 1
    return acc
  }, {})

  return [
    { id: 'all', name: '全部技巧', count: articles.length },
    { id: 'cast', name: '抛投技巧', count: counts.cast || 0 },
    { id: 'spot', name: '标点选择', count: counts.spot || 0 },
    { id: 'depth', name: '水层控制', count: counts.depth || 0 },
    { id: 'retrieve', name: '操作手法', count: counts.retrieve || 0 },
    { id: 'season', name: '季节攻略', count: counts.season || 0 }
  ]
})

const filteredArticles = computed(() => {
  if (activeCategory.value === 'all') {
    return articles
  }
  return articles.filter((article) => article.categoryId === activeCategory.value)
})

const hotTips = [
  { title: '新手先纺车，别急水滴', hint: '抛投基础' },
  { title: '匀收 / 跳底 / 抽停怎么练', hint: '控饵节奏' },
  { title: 'PE 为什么要接前导', hint: '线组搭配' },
  { title: '浑水用亮色，清水用自然色', hint: '假饵配色' },
  { title: '早晚窗口比中午更容易口', hint: '出钓时段' }
]

const castSteps = [
  { id: 1, step: '1', title: '开挡压线', description: '打开纺车线挡，食指轻压线杯上的线，饵下垂预留约 10–15cm' },
  { id: 2, step: '2', title: '过头蓄力', description: '竿尖朝后过头，身体侧对目标，感受竿稍负载' },
  { id: 3, step: '3', title: '挥出松指', description: '向前挥杆，竿过耳侧上方时松开压线手指，让饵飞出' },
  { id: 4, step: '4', title: '合挡开收', description: '饵落水前或刚落水合上线挡，开始按目标水层收线' }
]

const spots = [
  {
    id: 1,
    name: '水草区',
    description: '水草区是鱼类的天然栖息地，适合使用软饵跳底或水面系假饵。',
    tags: ['障碍物', '伏击点', '夏季'],
    image: '/media/lure_stream.jpg'
  },
  {
    id: 2,
    name: '桥墩附近',
    description: '桥墩周围有丰富的饵食和隐蔽空间，是大型鱼类的聚集地。',
    tags: ['结构点', '深水', '全年'],
    image: '/media/lure_hero.jpg'
  },
  {
    id: 3,
    name: '深浅交界处',
    description: '深浅交界处是鱼类觅食的必经之路，适合守株待兔。',
    tags: ['过渡区', '洄游路线', '春秋季'],
    image: '/media/lure_gear.jpg'
  },
  {
    id: 4,
    name: '进出水口',
    description: '水流交汇处氧气充足、饵食丰富，是绝佳的路亚标点。',
    tags: ['活水', '觅食区', '夏季'],
    image: '/media/lure_cast_sunset.jpg'
  }
]
</script>
