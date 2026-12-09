<template>
  <div class="pt-16">
    <section
      class="relative h-[400px] md:h-[560px] overflow-hidden bg-slate-900"
      @mouseenter="pauseAutoplay"
      @mouseleave="resumeAutoplay"
      @focusin="pauseAutoplay"
      @focusout="resumeAutoplay"
      aria-roledescription="carousel"
      :aria-label="`首页轮播，第 ${currentSlide + 1} / ${slides.length} 屏`"
    >
      <div
        v-for="(slide, index) in slides"
        :key="index"
        class="absolute inset-0 transition-opacity duration-500"
        :class="currentSlide === index ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'"
        :aria-hidden="currentSlide !== index"
      >
        <!-- 仅挂载当前与相邻视频，避免双视频同时解码 -->
        <template v-if="slide.type === 'video'">
          <video
            v-if="shouldMountVideo(index)"
            :ref="(el) => setVideoRef(index, el)"
            class="w-full h-full object-cover"
            muted
            loop
            playsinline
            preload="metadata"
            :poster="slide.poster"
          >
            <source :src="slide.src" type="video/mp4" />
          </video>
          <img
            v-else
            :src="slide.poster"
            :alt="slide.title"
            class="w-full h-full object-cover"
          />
        </template>
        <img
          v-else
          :src="slide.image"
          :alt="slide.title"
          class="w-full h-full object-cover"
          :loading="index === 0 ? 'eager' : 'lazy'"
          decoding="async"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div class="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <h2 class="text-2xl md:text-4xl font-bold text-white mb-2">{{ slide.title }}</h2>
          <p class="text-gray-200 text-sm md:text-lg">{{ slide.description }}</p>
        </div>
      </div>

      <button
        type="button"
        class="absolute left-3 top-1/2 -translate-y-1/2 z-10 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/50"
        aria-label="上一张"
        @click="prevSlide"
      >
        ‹
      </button>
      <button
        type="button"
        class="absolute right-3 top-1/2 -translate-y-1/2 z-10 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/50"
        aria-label="下一张"
        @click="nextSlide"
      >
        ›
      </button>

      <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        <button
          v-for="(slide, index) in slides"
          :key="index"
          type="button"
          @click="goTo(index)"
          class="w-3 h-3 rounded-full transition-colors"
          :class="currentSlide === index ? 'bg-primary' : 'bg-white/50 hover:bg-white/70'"
          :aria-label="`切换到：${slide.title}`"
          :aria-current="currentSlide === index ? 'true' : undefined"
        ></button>
      </div>
    </section>

    <section class="py-12 bg-white">
      <div class="page-container">
        <h2 class="text-2xl font-bold text-center text-gray-800 mb-8">快速导航</h2>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <router-link
            v-for="item in quickNavItems"
            :key="item.name"
            :to="item.path"
            class="flex flex-col items-center p-4 rounded-lg hover:bg-primary/5 transition-all duration-200 hover:-translate-y-0.5 group"
          >
            <div class="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:scale-110 transition-all duration-200">
              <svg v-if="item.icon === 'rod'" class="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
              <svg v-else-if="item.icon === 'skill'" class="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/>
              </svg>
              <svg v-else-if="item.icon === 'fish'" class="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
              </svg>
              <svg v-else-if="item.icon === 'spot'" class="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <svg v-else-if="item.icon === 'catch'" class="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              <svg v-else class="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </div>
            <span class="text-sm font-medium text-gray-700">{{ item.label }}</span>
          </router-link>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-2xl font-bold text-gray-800">热门内容</h2>
          <router-link to="/skills" class="text-primary hover:text-primary/80 text-sm font-medium">查看更多</router-link>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <router-link
            v-for="article in articles"
            :key="article.id"
            :to="article.link"
            class="surface-card surface-card-hover overflow-hidden block"
          >
            <img
              :src="article.image"
              :alt="article.title"
              class="w-full h-48 object-cover"
              loading="lazy"
              decoding="async"
            />
            <div class="p-4">
              <span class="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full mb-2">
                {{ article.category }}
              </span>
              <h3 class="text-lg font-semibold text-gray-800 mb-2 group-hover:text-primary transition-colors">
                {{ article.title }}
              </h3>
              <p class="muted-copy line-clamp-2">{{ article.summary }}</p>
              <div class="flex items-center mt-4 text-xs text-gray-400">
                <span>{{ article.date }}</span>
                <span class="mx-2">·</span>
                <span>{{ article.views }} 阅读</span>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <section class="section-band bg-white">
      <div class="page-container">
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-2xl font-bold text-gray-800">最新钓获</h2>
          <router-link to="/catches" class="text-primary hover:text-primary/80 text-sm font-medium">查看更多</router-link>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <router-link
            v-for="catchItem in catches"
            :key="catchItem.id"
            to="/catches"
            class="relative aspect-square rounded-lg overflow-hidden group shadow-sm block"
          >
            <img
              :src="catchItem.image"
              :alt="catchItem.title"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              loading="lazy"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
              <div class="absolute bottom-0 left-0 right-0 p-3">
                <p class="text-white text-sm font-medium">{{ catchItem.title }}</p>
                <p class="text-gray-300 text-xs">{{ catchItem.weight }}</p>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'

const currentSlide = ref(0)
const autoplayPaused = ref(false)
const reducedMotion = ref(false)
let slideInterval = null
const videoRefs = {}

const slides = [
  {
    type: 'video',
    src: '/media/lure_promo.mp4',
    poster: '/media/lure_hero.jpg',
    title: '路亚钓鱼入门指南',
    description: '从零开始学习路亚，掌握装备、抛投与标点'
  },
  {
    type: 'video',
    src: '/media/lure_promo2.mp4',
    poster: '/media/lure_cast_sunset.jpg',
    title: '水下诱鱼 · 水面爆口',
    description: '假饵泳姿、中鱼瞬间与黄金时段实战'
  },
  {
    type: 'image',
    image: '/media/lure_cast_sunset.jpg',
    title: '夕阳抛投',
    description: '河流岩石岸边的黄金时段'
  },
  {
    type: 'image',
    image: '/media/lure_underwater.jpg',
    title: '水下视角',
    description: '软虫假饵在水中的泳姿'
  },
  {
    type: 'image',
    image: '/media/lure_stream.jpg',
    title: '溪流作钓',
    description: '山涧清流中的路亚体验'
  },
  {
    type: 'image',
    image: '/media/lure_night.jpg',
    title: '夜钓静岸',
    description: '头灯微光下的夜路亚'
  },
  {
    type: 'image',
    image: '/media/lure_tackle_close.jpg',
    title: '硬饵特写',
    description: '米诺与亮片的细节之美'
  },
  {
    type: 'image',
    image: '/media/lure_catch.jpg',
    title: '获鱼瞬间',
    description: '大口黑鲈的实战记录'
  }
]

const quickNavItems = [
  { name: 'Equipment', path: '/equipment', label: '装备指南', icon: 'rod' },
  { name: 'Skills', path: '/skills', label: '钓鱼技巧', icon: 'skill' },
  { name: 'Fish', path: '/fish', label: '鱼种图鉴', icon: 'fish' },
  { name: 'Spots', path: '/spots', label: '钓点分享', icon: 'spot' },
  { name: 'Catches', path: '/catches', label: '钓获记录', icon: 'catch' },
  { name: 'Home', path: '/', label: '关于我们', icon: 'home' }
]

const articles = [
  {
    id: 1,
    title: '新手路亚装备选择指南',
    summary: '作为路亚新手，如何选择适合自己的第一套装备？本文详细介绍鱼竿、渔轮、鱼线和假饵的选择要点。',
    category: '装备指南',
    image: '/media/lure_tackle_close.jpg',
    date: '2024-01-15',
    views: 3280,
    link: '/equipment'
  },
  {
    id: 2,
    title: '水滴轮抛投技巧详解',
    summary: '水滴轮是路亚钓法中常用的渔轮类型，掌握正确的抛投技巧是入门的关键。本文图文并茂讲解水滴轮抛投方法。',
    category: '钓鱼技巧',
    image: '/media/lure_cast_sunset.jpg',
    date: '2024-01-12',
    views: 2856,
    link: '/skills'
  },
  {
    id: 3,
    title: '翘嘴鲌钓法全攻略',
    summary: '翘嘴鲌是路亚爱好者最喜爱的目标鱼种之一，本文介绍翘嘴鲌的习性、栖息环境和最佳钓法。',
    category: '鱼种图鉴',
    image: '/media/lure_stream.jpg',
    date: '2024-01-10',
    views: 4120,
    link: '/fish'
  }
]

const catches = [
  { id: 1, image: '/media/lure_catch.jpg', title: '巨鲈上钩', weight: '5.2kg' },
  { id: 2, image: '/media/lure_underwater.jpg', title: '凶猛翘嘴', weight: '3.8kg' },
  { id: 3, image: '/media/lure_stream.jpg', title: '桂花鱼', weight: '1.5kg' },
  { id: 4, image: '/media/lure_cast_sunset.jpg', title: '大鲶鱼', weight: '8.0kg' }
]

function shouldMountVideo(index) {
  // 当前 + 相邻，减少同时解码
  const cur = currentSlide.value
  const n = slides.length
  return index === cur || index === (cur + 1) % n || index === (cur - 1 + n) % n
}

function setVideoRef(index, el) {
  if (el) videoRefs[index] = el
  else delete videoRefs[index]
}

async function syncVideos() {
  await nextTick()
  Object.entries(videoRefs).forEach(([idx, el]) => {
    if (!el) return
    const i = Number(idx)
    if (i === currentSlide.value && slides[i]?.type === 'video' && !reducedMotion.value) {
      el.play?.().catch(() => {})
    } else {
      el.pause?.()
    }
  })
}

function goTo(index) {
  currentSlide.value = index
}

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
}

function clearTimer() {
  if (slideInterval) {
    clearInterval(slideInterval)
    slideInterval = null
  }
}

function startTimer() {
  clearTimer()
  if (reducedMotion.value || autoplayPaused.value) return
  slideInterval = setInterval(nextSlide, 5000)
}

function pauseAutoplay() {
  autoplayPaused.value = true
  clearTimer()
}

function resumeAutoplay() {
  autoplayPaused.value = false
  startTimer()
}

watch(currentSlide, () => {
  syncVideos()
})

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  syncVideos()
  startTimer()
})

onUnmounted(() => {
  clearTimer()
  Object.values(videoRefs).forEach((el) => el?.pause?.())
})
</script>
