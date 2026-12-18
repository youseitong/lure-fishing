<template>
  <div class="pt-16">
    <section class="page-hero">
      <div class="page-container">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">装备指南</h1>
        <p class="text-white/80">从新手到高手，帮你选择最适合的路亚装备</p>
      </div>
    </section>

    <section class="py-6 bg-white border-b border-gray-100">
      <div class="page-container">
        <div class="flex overflow-x-auto gap-3 pb-2">
          <button 
            v-for="category in categories" 
            :key="category.id"
            @click="activeCategory = category.id"
            class="filter-button"
            :class="activeCategory === category.id 
              ? 'bg-primary text-white shadow-sm' 
              : 'bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary'"
          >
            {{ category.name }}
          </button>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <p v-if="filteredEquipmentList.length === 0" class="text-center text-gray-500 py-12">{{ emptyCategoryHint }}</p>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="item in filteredEquipmentList" 
            :key="item.id"
            class="surface-card surface-card-hover overflow-hidden"
          >
            <img :src="item.image" :alt="item.name" class="w-full h-48 object-cover" loading="lazy" decoding="async" />
            <div class="p-4">
              <h3 class="text-lg font-semibold text-gray-800 mb-2">{{ item.name }}</h3>
              <p class="muted-copy mb-3">{{ item.description }}</p>
              <div class="flex flex-wrap gap-2 mb-3">
                <span 
                  v-for="tag in item.tags" 
                  :key="tag"
                  class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
              <div class="flex items-center justify-between gap-3">
                <span class="text-secondary font-semibold">{{ item.price }}</span>
                <span class="text-xs text-gray-400">参考预算区间</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-white">
      <div class="page-container">
        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">新手套装推荐</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            v-for="set in starterSets" 
            :key="set.id"
            class="bg-gradient-to-br rounded-lg p-6 text-white relative overflow-hidden shadow-sm"
            :class="set.gradient"
          >
            <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div class="relative">
              <span class="inline-block px-3 py-1 bg-white/20 rounded-full text-sm mb-3">
                {{ set.level }}
              </span>
              <h3 class="text-xl font-bold mb-2">{{ set.name }}</h3>
              <ul class="space-y-2 mb-4">
                <li v-for="item in set.includes" :key="item" class="flex items-center text-sm">
                  <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  {{ item }}
                </li>
              </ul>
              <p class="text-2xl font-bold">{{ set.price }}</p>
              <p class="text-white/80 text-xs mt-2">配置思路仅供参考，按当地行情选购即可。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <h2 class="text-2xl font-bold text-gray-800 mb-8">选购建议</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div 
            v-for="tip in tips" 
            :key="tip.id"
            class="surface-card p-6"
          >
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path v-if="tip.icon === 'fish'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                  <path v-else-if="tip.icon === 'scale'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                  <path v-else-if="tip.icon === 'reel'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-800 mb-2">{{ tip.title }}</h3>
                <p class="text-gray-500 text-sm">{{ tip.content }}</p>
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

const categories = [
  { id: 'all', name: '全部' },
  { id: 'rod', name: '鱼竿' },
  { id: 'reel', name: '渔轮' },
  { id: 'line', name: '鱼线' },
  { id: 'lure', name: '假饵' },
  { id: 'accessory', name: '配件' }
]

const emptyCategoryHint = '该分类暂无条目，可先看「全部」。'

const equipmentList = [
  {
    id: 1,
    name: 'ML 直柄路亚竿 1.98–2.1m',
    description: '新手首选：中轻调，适投范围广，江河湖库通用。先别急着上枪柄。',
    tags: ['直柄', 'ML', '新手必选'],
    categoryId: 'rod',
    price: '¥200–300',
    image: '/media/lure_cast_sunset.jpg'
  },
  {
    id: 2,
    name: '2000–2500 纺车轮',
    description: '出线顺、几乎不炸线。等你能连续抛 10 次不乱线，再考虑水滴轮。',
    tags: ['纺车轮', '防炸线'],
    categoryId: 'reel',
    price: '¥200–280',
    image: '/media/lure_gear.jpg'
  },
  {
    id: 3,
    name: '水滴轮（进阶）',
    description: '精度高但要调刹车，新手十抛九炒粉。练熟纺车后再上。',
    tags: ['水滴轮', '进阶'],
    categoryId: 'reel',
    price: '¥300+',
    image: '/media/lure_underwater.jpg'
  },
  {
    id: 4,
    name: 'PE 0.8–1.2 号 + 碳前导',
    description: '主线用 PE 求灵敏远投；前导 2–3 号碳线约 1m，防磨、更隐蔽。',
    tags: ['PE', '前导'],
    categoryId: 'line',
    price: '¥90–150',
    image: '/media/lure_night.jpg'
  },
  {
    id: 5,
    name: '亮片 + 米诺入门组',
    description: '3–7g 亮片匀收搜鱼；6–10g 浅潜米诺匀收加小抽，专攻中上层。',
    tags: ['硬饵', '中上层'],
    categoryId: 'lure',
    price: '¥80–150',
    image: '/media/lure_tackle_close.jpg'
  },
  {
    id: 6,
    name: '铅头钩 + T 尾软虫',
    description: '3.5–5g 摸底层，跳底停顿，鳜鲈鲶常中。容错高、耐用。',
    tags: ['软饵', '底层'],
    categoryId: 'lure',
    price: '¥40–80',
    image: '/media/lure_stream.jpg'
  },
  {
    id: 7,
    name: '路亚钳 + 别针套装',
    description: '剪线、开环、取钩三件套。新手别手拧别针，省力也更安全。',
    tags: ['工具', '安全'],
    categoryId: 'accessory',
    price: '¥40–80',
    image: '/media/lure_gear.jpg'
  },
  {
    id: 8,
    name: '路亚盒 + 摘钩器',
    description: '假饵分类收纳，中鱼后快速摘钩，减少对鱼与自己的伤害。',
    tags: ['收纳', '摘钩'],
    categoryId: 'accessory',
    price: '¥40–70',
    image: '/media/lure_tackle_close.jpg'
  }
]

const filteredEquipmentList = computed(() => {
  if (activeCategory.value === 'all') {
    return equipmentList
  }

  return equipmentList.filter((item) => item.categoryId === activeCategory.value)
})

const starterSets = [
  {
    id: 1,
    name: '微物/溪流起步',
    level: '预算友好',
    includes: ['UL/L–ML 直柄 1.98m', '1000–2000 纺车', 'PE 0.8 + 碳前导', '3–5g 亮片', '铅头+软虫'],
    price: '¥300–500',
    gradient: 'from-blue-500 to-blue-600'
  },
  {
    id: 2,
    name: '淡水泛用黄金套',
    level: '新手最推荐',
    includes: ['ML/M 直柄 2.1m', '2000–2500 纺车', 'PE 1.0 + 碳前导', '亮片+米诺+软虫', '钳/别针/路亚盒'],
    price: '¥700–1100',
    gradient: 'from-secondary to-orange-600'
  },
  {
    id: 3,
    name: '水库远投进阶',
    level: '有基础再上',
    includes: ['M 调 2.1–2.4m', '可选手柄水滴', 'PE 1.0–1.5', '加重米诺/复合亮片', '控鱼器+路亚箱'],
    price: '¥1000+',
    gradient: 'from-purple-500 to-purple-700'
  }
]

const tips = [
  {
    id: 1,
    title: '根据目标鱼种选择',
    content: '不同鱼种需要不同的装备配置。例如钓翘嘴需要远投竿，钓鳜鱼则需要短而硬的竿子。',
    icon: 'fish'
  },
  {
    id: 2,
    title: '调性选择很重要',
    content: 'UL调适合小体型鱼，L调适合综合鱼种，M调适合大体型鱼，MH调适合路亚黑坑。',
    icon: 'scale'
  },
  {
    id: 3,
    title: '渔轮匹配原则',
    content: '纺车轮适合新手和远投，水滴轮适合精准抛投和控鱼。根据竿子的调性匹配渔轮大小。',
    icon: 'reel'
  },
  {
    id: 4,
    title: '线组搭配技巧',
    content: 'PE线适合远投和感知咬口，尼龙线适合新手和低障碍水域，碳线适合防磨和水下隐蔽。',
    icon: 'line'
  }
]
</script>
