<template>
  <div class="pt-16">
    <section
      class="relative h-[380px] md:h-[520px] overflow-hidden bg-slate-900"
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
          <img v-else :src="slide.poster" :alt="slide.title" class="w-full h-full object-cover" />
        </template>
        <img
          v-else
          :src="slide.image"
          :alt="slide.title"
          class="w-full h-full object-cover"
          :loading="index === 0 ? 'eager' : 'lazy'"
          decoding="async"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>
        <div class="absolute inset-0 flex items-end">
          <div class="page-container w-full pb-14 md:pb-16">
            <p class="text-secondary text-sm font-semibold tracking-wide mb-2">新手友好 · 淡水路亚</p>
            <h1 class="text-3xl md:text-5xl font-bold text-white mb-3 max-w-3xl">{{ slide.title }}</h1>
            <p class="text-gray-200 text-sm md:text-lg max-w-2xl">{{ slide.description }}</p>
          </div>
        </div>
      </div>

      <button type="button" class="absolute left-3 top-1/2 -translate-y-1/2 z-10 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/50 text-xl" aria-label="上一张" @click="prevSlide">‹</button>
      <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 z-10 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/50 text-xl" aria-label="下一张" @click="nextSlide">›</button>

      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        <button
          v-for="(slide, index) in slides"
          :key="index"
          type="button"
          @click="goTo(index)"
          class="h-2.5 rounded-full transition-all"
          :class="currentSlide === index ? 'bg-primary w-6' : 'bg-white/50 hover:bg-white/70 w-2.5'"
          :aria-label="`切换到：${slide.title}`"
          :aria-current="currentSlide === index ? 'true' : undefined"
        ></button>
      </div>
    </section>

    <section class="bg-white border-b border-gray-100">
      <div class="page-container py-8 md:py-10">
        <div class="callout-card">
          <div class="flex flex-col lg:flex-row lg:items-center gap-6">
            <div class="flex-1">
              <p class="text-xs font-semibold uppercase tracking-wider text-primary mb-2">直接答案 · 新手黄金公式</p>
              <h2 class="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                直柄 ML 竿 + 2000 纺车轮 + 0.8–1.2 号 PE + 碳前导
              </h2>
              <p class="text-gray-600 text-sm md:text-base leading-relaxed">
                不要一上来就上枪柄 + 水滴轮。纺车轮几乎不炸线，先把抛投和控饵练顺，再升级。假饵先备
                <strong class="text-gray-900">亮片、米诺、铅头钩+软虫</strong> 三种就够覆盖大部分淡水场景。
              </p>
            </div>
            <div class="grid grid-cols-2 gap-3 min-w-[240px]">
              <div class="stat-pill"><span class="stat-label">竿长</span><span class="stat-value">1.98–2.1m</span></div>
              <div class="stat-pill"><span class="stat-label">调性</span><span class="stat-value">ML / M</span></div>
              <div class="stat-pill"><span class="stat-label">轮型</span><span class="stat-value">2000–2500</span></div>
              <div class="stat-pill"><span class="stat-label">预算</span><span class="stat-value">¥300–1000</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <div class="section-head">
          <div>
            <h2 class="section-title">4 步上手路线</h2>
            <p class="section-sub">先会抛、再会搜、再谈进阶</p>
          </div>
        </div>
        <ol class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <li v-for="step in learningPath" :key="step.n" class="surface-card p-5 relative">
            <span class="absolute -top-3 left-5 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shadow">{{ step.n }}</span>
            <h3 class="font-semibold text-gray-900 mt-2 mb-2">{{ step.title }}</h3>
            <p class="muted-copy mb-4">{{ step.desc }}</p>
            <router-link :to="step.to" class="text-primary text-sm font-medium hover:underline">{{ step.cta }} →</router-link>
          </li>
        </ol>
      </div>
    </section>

    <section class="py-10 bg-white">
      <div class="page-container">
        <div class="section-head"><h2 class="section-title">按场景进入</h2></div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <router-link
            v-for="item in quickNavItems"
            :key="item.name"
            :to="item.path"
            class="group rounded-xl border border-gray-100 bg-bg/80 hover:bg-primary hover:border-primary p-4 text-center transition-all"
          >
            <div class="w-12 h-12 mx-auto mb-2 rounded-full bg-white group-hover:bg-white/20 flex items-center justify-center shadow-sm text-lg">{{ item.emoji }}</div>
            <span class="text-sm font-medium text-gray-700 group-hover:text-white">{{ item.label }}</span>
          </router-link>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <div class="section-head">
          <div>
            <h2 class="section-title">新手只要 3 种饵</h2>
            <p class="section-sub">饵不在多，在会用。这三样覆盖上/中/下层</p>
          </div>
          <router-link to="/equipment" class="text-primary text-sm font-medium hidden sm:inline">装备详情 →</router-link>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article v-for="lure in starterLures" :key="lure.name" class="surface-card overflow-hidden">
            <img :src="lure.image" :alt="lure.name" class="w-full h-44 object-cover" loading="lazy" decoding="async" />
            <div class="p-5">
              <div class="flex items-center justify-between mb-2">
                <h3 class="font-bold text-gray-900">{{ lure.name }}</h3>
                <span class="text-xs px-2 py-1 rounded-full bg-secondary/15 text-secondary font-medium">{{ lure.layer }}</span>
              </div>
              <p class="muted-copy mb-3">{{ lure.desc }}</p>
              <div class="flex items-center justify-between text-xs text-gray-500">
                <span>难度 {{ lure.difficulty }}</span>
                <span>{{ lure.spec }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section-band bg-white">
      <div class="page-container">
        <div class="section-head">
          <div>
            <h2 class="section-title">预算怎么花才不冤</h2>
            <p class="section-sub">钱优先给竿轮线手感，假饵初期够用就行</p>
          </div>
        </div>
        <div class="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
          <table class="data-table">
            <thead>
              <tr>
                <th>项目</th>
                <th>建议</th>
                <th>预算</th>
                <th>优先级</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in budgetRows" :key="row.item">
                <td class="font-medium text-gray-900">{{ row.item }}</td>
                <td>{{ row.tip }}</td>
                <td class="text-secondary font-semibold whitespace-nowrap">{{ row.budget }}</td>
                <td><span class="priority-dots">{{ '★'.repeat(row.stars) }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p class="text-xs text-gray-400">参考公开入门文常见区间；下方可跳转电商选购（可能含推广链接）。</p>
          <router-link
            to="/equipment"
            class="inline-flex min-h-10 items-center justify-center px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90"
          >
            打开选购清单
          </router-link>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <div class="section-head">
          <div>
            <h2 class="section-title">三种核心控饵</h2>
            <p class="section-sub">先练节奏，不追求花哨动作</p>
          </div>
          <router-link to="/skills" class="text-primary text-sm font-medium hidden sm:inline">技巧页 →</router-link>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div v-for="t in techniques" :key="t.title" class="surface-card p-6 border-t-4 border-t-primary">
            <h3 class="text-lg font-bold text-gray-900 mb-2">{{ t.title }}</h3>
            <p class="muted-copy mb-4">{{ t.desc }}</p>
            <p class="text-sm text-gray-700"><span class="text-primary font-medium">适合：</span>{{ t.for }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-white">
      <div class="page-container max-w-3xl">
        <div class="section-head justify-center text-center">
          <div>
            <h2 class="section-title">新手常见问题</h2>
            <p class="section-sub">先把这几条搞清楚，少走半年弯路</p>
          </div>
        </div>
        <div class="space-y-3">
          <details v-for="(faq, i) in faqs" :key="i" class="group surface-card open:shadow-md">
            <summary class="cursor-pointer list-none flex items-center justify-between gap-4 p-4 md:p-5 font-medium text-gray-900">
              <span>{{ faq.q }}</span>
              <span class="text-primary text-xl leading-none group-open:rotate-45 transition-transform">+</span>
            </summary>
            <div class="px-4 md:px-5 pb-5 muted-copy border-t border-gray-50 pt-3">{{ faq.a }}</div>
          </details>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <div class="section-head">
            <h2 class="section-title">场景灵感</h2>
          <router-link to="/catches" class="text-primary text-sm font-medium">示例钓获 →</router-link>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <router-link
            v-for="catchItem in catches"
            :key="catchItem.id"
            to="/catches"
            class="relative aspect-square rounded-xl overflow-hidden group shadow-sm"
          >
            <img :src="catchItem.image" :alt="catchItem.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent">
              <div class="absolute bottom-0 left-0 right-0 p-3">
                <p class="text-white text-sm font-medium">{{ catchItem.title }}</p>
                <p class="text-gray-300 text-xs">{{ catchItem.weight }}</p>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <section class="py-12 bg-gradient-to-br from-slate-900 via-primary to-cyan-600 text-white">
      <div class="page-container text-center">
        <h2 class="text-2xl md:text-3xl font-bold mb-3">今天先定一套能抛、能收、能中鱼的配置</h2>
        <p class="text-white/80 mb-6 max-w-xl mx-auto text-sm md:text-base">从装备页抄一份预算表，再到技巧页练过头抛和匀收，比囤一抽屉假饵更有用。</p>
        <div class="flex flex-wrap justify-center gap-3">
          <router-link to="/equipment" class="min-h-11 px-5 py-2.5 rounded-lg bg-white text-primary font-semibold hover:bg-white/90">去选购清单</router-link>
          <router-link to="/fish" class="min-h-11 px-5 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 font-medium">看目标鱼种</router-link>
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
  { type: 'video', src: '/media/lure_promo.mp4', poster: '/media/lure_hero.jpg', title: '路亚新手，从这一套开始', description: '不烧钱、不踩坑：直柄纺车入门，三饵三手法，覆盖淡水大部分场景' },
  { type: 'video', src: '/media/lure_promo2.mp4', poster: '/media/lure_cast_sunset.jpg', title: '让假饵在水里「活」起来', description: '匀收、跳底、抽停——节奏比对的假饵型号更重要' },
  { type: 'image', image: '/media/lure_cast_sunset.jpg', title: '黄金时段更吃香', description: '早晚窗口、有结构的岸边，比盲抛开阔水面效率高得多' },
  { type: 'image', image: '/media/lure_underwater.jpg', title: '先懂水层再换饵', description: '亮片搜中上、米诺诱游层、铅头软虫摸底层' },
  { type: 'image', image: '/media/lure_stream.jpg', title: '溪流与城市河道', description: '轻量 ML 配置更灵活，障碍区注意前导与别针' },
  { type: 'image', image: '/media/lure_catch.jpg', title: '中鱼只是结果', description: '找结构、控节奏、抓活性窗口，比「神秘配方」靠谱' }
]

const learningPath = [
  { n: 1, title: '配一套能抛的装备', desc: '直柄 + 纺车，避开新手水滴炸线坑', to: '/equipment', cta: '装备指南' },
  { n: 2, title: '练稳过头抛', desc: '先求准与顺，不追求一次甩到对岸', to: '/skills', cta: '抛投步骤' },
  { n: 3, title: '认 3 种基础饵', desc: '亮片 / 米诺 / 铅头软虫，各练一种收法', to: '/equipment', cta: '假饵清单' },
  { n: 4, title: '按鱼种选场景', desc: '翘嘴、鲈、鳜习性不同，标点跟着变', to: '/fish', cta: '鱼种图鉴' }
]

const quickNavItems = [
  { name: 'Equipment', path: '/equipment', label: '装备', emoji: '🎣' },
  { name: 'Skills', path: '/skills', label: '技巧', emoji: '📘' },
  { name: 'Fish', path: '/fish', label: '鱼种', emoji: '🐟' },
  { name: 'Spots', path: '/spots', label: '标点', emoji: '📍' },
  { name: 'Catches', path: '/catches', label: '示例', emoji: '📸' },
  { name: 'Faq', path: '/skills', label: '进阶', emoji: '🚀' }
]

const starterLures = [
  { name: '亮片 3–7g', layer: '中上层', difficulty: '★☆☆', spec: '银/金 · 匀收', desc: '路亚「万能饵」。抛出匀速收线即可，翘嘴、马口、青稍都爱追反光。', image: '/media/lure_tackle_close.jpg' },
  { name: '浮水/浅潜米诺', layer: '中上层', difficulty: '★★☆', spec: '6–10g · 匀收+小抽', desc: '模仿小鱼游动。偶尔停顿抽动，针对活性好的翘嘴与鲈鱼。', image: '/media/lure_underwater.jpg' },
  { name: '铅头钩 + T 尾', layer: '底层', difficulty: '★★☆', spec: '3.5–5g · 跳底', desc: '沉底后轻挑竿尖再下落，像小虾逃窜。鳜、鲈、鲶都常中。', image: '/media/lure_gear.jpg' }
]

const budgetRows = [
  { item: '路亚竿', tip: 'ML/M 直柄 1.98–2.1m，导环尽量 SIC', budget: '¥200–300', stars: 5 },
  { item: '纺车轮', tip: '2000–2500 型，顺滑即可，国产入门够用', budget: '¥200–280', stars: 5 },
  { item: 'PE 主线', tip: '0.8–1.2 号，100m', budget: '¥60–100', stars: 4 },
  { item: '碳素前导', tip: '约 1m，2–3 号，防磨防咬', budget: '¥30–50', stars: 4 },
  { item: '拟饵初期', tip: '亮片+米诺+铅头软虫，别一次囤齐', budget: '¥150–250', stars: 4 },
  { item: '小配件', tip: '路亚钳、别针、盒、摘钩器', budget: '¥80–150', stars: 3 }
]

const techniques = [
  { title: '匀速回收', desc: '像呼吸一样平稳摇轮，保持饵在固定水层游动。这是亮片和米诺的基本盘。', for: '白天中上层搜鱼、开阔水面' },
  { title: '小跳底', desc: '饵沉底后，手腕轻抖竿尖让饵跳起再自然下落，停 2–3 秒。咬口常在下落与静止时。', for: '铅头钩软虫、底层鳜鲈' },
  { title: '抽停节奏', desc: '收线中突然短抽 15–20cm，然后完全停 1–2 秒。很多攻击发生在「假死」瞬间。', for: '活性高的掠食鱼、米诺' }
]

const faqs = [
  { q: '新手能不能直接上水滴轮？', a: '不建议。水滴轮对刹车和出线速度敏感，新手十抛九炸线，练的是解线不是钓鱼。先用纺车轮把抛投距离和落点练稳，再换枪柄水滴不迟。' },
  { q: '第一套装备大概要多少钱？', a: '认真配的话，七百到一千一百元可以做出能正常上鱼的淡水入门套；三百到五百也能凑合玩微物/溪流，但竿轮手感会弱一些。别被「必须一步到位」焦虑带偏。' },
  { q: '假饵要买很多种吗？', a: '不用。亮片、米诺、铅头钩+软虫三种先吃透。波爬、铅笔、铁板等对手法要求更高，等你能稳定中鱼再扩展。' },
  { q: '为什么老是空军？', a: '常见原因：盲抛无结构、水层不对、收线过快或过死板、时间不在窗口期。优先找障碍、深浅交界、水流变化处，并放慢节奏。' },
  { q: 'PE 线为什么还要接前导？', a: 'PE 耐磨差、易被岩石和鱼牙磨断，且在清水中更显眼。接一段碳素或氟碳前导，兼顾隐蔽与耐磨。' }
]

const catches = [
  { id: 1, image: '/media/lure_catch.jpg', title: '晨雾获鲈', weight: '示例场景' },
  { id: 2, image: '/media/lure_underwater.jpg', title: '水下追饵', weight: '泳层演示' },
  { id: 3, image: '/media/lure_stream.jpg', title: '溪流轻量', weight: '山涧场景' },
  { id: 4, image: '/media/lure_cast_sunset.jpg', title: '夕阳岸抛', weight: '黄金时段' }
]

function shouldMountVideo(index) {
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
    if (i === currentSlide.value && slides[i]?.type === 'video' && !reducedMotion.value) el.play?.().catch(() => {})
    else el.pause?.()
  })
}
function goTo(index) { currentSlide.value = index }
function nextSlide() { currentSlide.value = (currentSlide.value + 1) % slides.length }
function prevSlide() { currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length }
function clearTimer() { if (slideInterval) { clearInterval(slideInterval); slideInterval = null } }
function startTimer() {
  clearTimer()
  if (reducedMotion.value || autoplayPaused.value) return
  slideInterval = setInterval(nextSlide, 5500)
}
function pauseAutoplay() { autoplayPaused.value = true; clearTimer() }
function resumeAutoplay() { autoplayPaused.value = false; startTimer() }
watch(currentSlide, () => syncVideos())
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
