<template>
  <div class="pt-16">
    <section class="page-hero">
      <div class="page-container">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">钓点思路</h1>
        <p class="text-white/80">用示例场景理解标点结构，不是真实用户投稿社区</p>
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
          <div class="flex items-center space-x-2">
            <label for="spot-sort" class="text-sm text-gray-500">排序:</label>
            <select 
              id="spot-sort"
              v-model="sortBy"
              class="min-h-10 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white"
            >
              <option value="newest">最新整理</option>
              <option value="popular">参考热度</option>
              <option value="rating">评分最高</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 space-y-6">
            <p v-if="visibleSpots.length === 0" class="surface-card p-8 text-center text-gray-500">
              当前筛选暂无示例。溪流与黑坑场景后续会补充，可先看湖泊 / 江河 / 水库。
            </p>
            <article 
              v-for="spot in visibleSpots" 
              :key="spot.id"
              class="surface-card surface-card-hover overflow-hidden"
            >
              <div class="flex flex-col md:flex-row">
                <img :src="spot.image" :alt="spot.name" class="w-full md:w-1/3 h-48 md:h-auto object-cover" loading="lazy" decoding="async" />
                <div class="flex-1 p-4">
                  <div class="flex items-start justify-between mb-2">
                    <div class="min-w-0 pr-4">
                      <h2 class="text-lg font-bold text-gray-800">{{ spot.name }}</h2>
                      <p class="text-sm text-gray-400">{{ spot.location }}</p>
                    </div>
                    <div class="flex items-center space-x-1">
                      <svg class="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                      <span class="text-sm font-medium text-gray-700">{{ spot.rating }}</span>
                    </div>
                  </div>
                  <p class="muted-copy mb-3">{{ spot.description }}</p>
                  <div class="flex flex-wrap gap-2 mb-3">
                    <span 
                      v-for="tag in spot.tags" 
                      :key="tag"
                      class="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                    >
                      {{ tag }}
                    </span>
                  </div>
                  <p class="text-sm text-gray-400">{{ spot.note }}</p>
                </div>
              </div>
            </article>
          </div>

          <aside class="space-y-6">
            <div class="surface-card p-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4">常见优质结构</h3>
              <ul class="space-y-3">
                <li v-for="(spot, index) in hotSpots" :key="spot.name" class="flex items-center space-x-3">
                  <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    :class="index < 3 ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-600'"
                  >
                    {{ index + 1 }}
                  </span>
                  <div class="flex-1 min-w-0">
                    <p class="text-gray-800 text-sm font-medium truncate">{{ spot.name }}</p>
                    <p class="text-gray-400 text-xs">{{ spot.tip }}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div class="surface-card p-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4">选点要点</h3>
              <ul class="space-y-3 text-sm text-gray-600">
                <li v-for="tip in pickTips" :key="tip" class="flex gap-2">
                  <span class="text-primary font-bold">·</span>
                  <span>{{ tip }}</span>
                </li>
              </ul>
            </div>

            <div class="bg-gradient-to-br from-primary to-cyan-500 rounded-lg p-6 text-white shadow-sm">
              <h3 class="text-lg font-semibold mb-2">先懂结构，再谈具体地名</h3>
              <p class="text-white/80 text-sm mb-4">水草边、桥墩、深浅交界、进出水口——把这些标点练熟，比收藏一堆「神秘钓点」更有用。</p>
              <router-link
                to="/skills"
                class="inline-flex w-full min-h-10 items-center justify-center px-4 py-2 bg-white text-primary rounded-lg hover:bg-white/90 transition-colors text-sm font-medium"
              >
                去看标点技巧
              </router-link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const activeFilter = ref('all')
const sortBy = ref('newest')

const filters = [
  { id: 'all', name: '全部' },
  { id: 'lake', name: '湖泊' },
  { id: 'river', name: '江河' },
  { id: 'reservoir', name: '水库' },
  { id: 'stream', name: '溪流' },
  { id: 'blackpit', name: '黑坑' }
]

const spots = [
  {
    id: 1,
    name: '大型湖库开阔区',
    location: '示例：湖库型水域',
    description: '水质较清、岸线长时，优先找岬角、库湾、深浅交界与进出水口。目标常为翘嘴、鲈鱼。',
    tags: ['湖泊', '结构', '翘嘴'],
    rating: 4.8,
    note: '思路示例 · 清晨 / 傍晚窗口更佳',
    date: '2026-01-15',
    views: 3256,
    image: '/media/lure_cast_sunset.jpg'
  },
  {
    id: 2,
    name: '江河缓流支汊',
    location: '示例：江河支流',
    description: '主流太急时转支汊与回水湾。浮水铅笔、米诺搜索中上层，注意行船与安全。',
    tags: ['江河', '缓流', '翘嘴'],
    rating: 4.5,
    note: '思路示例 · 关注水流变化处',
    date: '2026-01-12',
    views: 2180,
    image: '/media/lure_underwater.jpg'
  },
  {
    id: 3,
    name: '城郊湖泊障碍区',
    location: '示例：城市周边湖泊',
    description: '桥墩、码头、水草带是鲈鱼与鳜鱼常见伏击点。复合亮片或软虫精细搜索。',
    tags: ['湖泊', '障碍', '鲈鱼'],
    rating: 4.6,
    note: '思路示例 · 避开禁钓与私人水域',
    date: '2026-01-10',
    views: 1890,
    image: '/media/lure_tackle_close.jpg'
  },
  {
    id: 4,
    name: '中小型水库库尾',
    location: '示例：山丘水库',
    description: '库尾浅滩、淹没林木与沟汊适合休闲路亚。铅头软虫跳底，兼顾鲫鲤偶遇翘嘴。',
    tags: ['水库', '库尾', '休闲'],
    rating: 4.3,
    note: '思路示例 · 遵守当地管理规定',
    date: '2026-01-08',
    views: 1256,
    image: '/media/lure_night.jpg'
  }
]

const filterMap = {
  lake: '湖泊',
  river: '江河',
  reservoir: '水库',
  stream: '溪流',
  blackpit: '黑坑'
}

const visibleSpots = computed(() => {
  const filtered = activeFilter.value === 'all'
    ? spots
    : spots.filter((spot) => spot.tags.includes(filterMap[activeFilter.value]))

  return [...filtered].sort((a, b) => {
    if (sortBy.value === 'popular') {
      return b.views - a.views
    }

    if (sortBy.value === 'rating') {
      return b.rating - a.rating
    }

    return new Date(b.date) - new Date(a.date)
  })
})

const hotSpots = [
  { name: '水草边 / 芦苇带', tip: '伏击与觅食通道' },
  { name: '桥墩与码头', tip: '结构+阴影区' },
  { name: '深浅交界', tip: '洄游必经' },
  { name: '进出水口', tip: '溶氧与饵鱼集中' },
  { name: '岬角 / 库湾', tip: '湖库搜索起点' }
]

const pickTips = [
  '先合法：确认开放水域与当地规定',
  '先结构：障碍、交界、活水优先于盲抛',
  '先窗口：早晚与阴天往往更活跃',
  '先安全：岸边湿滑、注意高压线与行船'
]
</script>
