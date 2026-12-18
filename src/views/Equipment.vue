<template>
  <div class="pt-16">
    <section class="page-hero">
      <div class="page-container">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">装备选购清单</h1>
        <p class="text-white/80">按预算点选购：竿轮线饵一次配齐，少走冤枉路</p>
      </div>
    </section>

    <section class="py-6 bg-white border-b border-gray-100">
      <div class="page-container space-y-4">
        <AffiliateDisclosure />
        <div class="flex overflow-x-auto gap-3 pb-2">
          <button
            v-for="category in categories"
            :key="category.id"
            type="button"
            class="filter-button"
            :class="activeCategory === category.id
              ? 'bg-primary text-white shadow-sm'
              : 'bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary'"
            @click="activeCategory = category.id"
          >
            {{ category.name }}
          </button>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <div class="section-head">
          <div>
            <h2 class="section-title">新手最推荐</h2>
            <p class="section-sub">淡水泛用黄金套：一次配齐，优先点这套</p>
          </div>
        </div>
        <div
          v-for="kit in featuredKits"
          :key="kit.id"
          class="surface-card overflow-hidden mb-6 border-2 border-secondary/30"
        >
          <div class="flex flex-col lg:flex-row">
            <img
              :src="kit.image"
              :alt="kit.name"
              class="w-full lg:w-2/5 h-52 lg:h-auto object-cover"
              loading="lazy"
              decoding="async"
            >
            <div class="flex-1 p-5 md:p-6">
              <div class="flex flex-wrap items-center gap-2 mb-2">
                <span class="text-xs font-semibold px-2 py-1 rounded-full bg-secondary/15 text-secondary">最推荐</span>
                <span class="text-secondary font-bold text-lg">{{ kit.price }}</span>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">{{ kit.name }}</h3>
              <p class="muted-copy mb-3">{{ kit.description }}</p>
              <ul v-if="kit.includes" class="grid sm:grid-cols-2 gap-1 text-sm text-gray-600 mb-4">
                <li v-for="line in kit.includes" :key="line" class="flex items-start gap-2">
                  <span class="text-primary mt-0.5">✓</span>
                  <span>{{ line }}</span>
                </li>
              </ul>
              <div class="flex flex-wrap gap-2">
                <button type="button" class="primary-action min-h-11 px-4" @click="buy(kit, 'jd')">
                  京东选购
                </button>
                <button
                  type="button"
                  class="min-h-11 px-4 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium"
                  @click="buy(kit, 'tb')"
                >
                  淘宝选购
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-white">
      <div class="page-container">
        <div class="section-head">
          <div>
            <h2 class="section-title">单品清单</h2>
            <p class="section-sub">已有部分装备时，按缺什么补什么</p>
          </div>
        </div>
        <p v-if="filteredProducts.length === 0" class="text-center text-gray-500 py-12">
          该分类暂无条目，可先看「全部」。
        </p>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article
            v-for="item in filteredProducts"
            :key="item.id"
            class="surface-card surface-card-hover overflow-hidden flex flex-col"
          >
            <img
              :src="item.image"
              :alt="item.name"
              class="w-full h-48 object-cover"
              loading="lazy"
              decoding="async"
            >
            <div class="p-4 flex flex-col flex-1">
              <div class="flex items-start justify-between gap-2 mb-2">
                <h3 class="text-lg font-semibold text-gray-800">{{ item.name }}</h3>
                <span class="text-secondary font-semibold whitespace-nowrap">{{ item.price }}</span>
              </div>
              <p class="muted-copy mb-2">{{ item.description }}</p>
              <p v-if="item.why" class="text-xs text-primary/90 mb-3">{{ item.why }}</p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span
                  v-for="tag in item.tags"
                  :key="tag"
                  class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
              <div class="mt-auto flex flex-wrap gap-2">
                <button type="button" class="primary-action" @click="buy(item, 'jd')">
                  京东选购
                </button>
                <button
                  type="button"
                  class="min-h-10 px-3 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm"
                  @click="buy(item, 'tb')"
                >
                  淘宝
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section-band bg-bg">
      <div class="page-container">
        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">其他套装</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="set in otherKits"
            :key="set.id"
            class="bg-gradient-to-br rounded-lg p-6 text-white relative overflow-hidden shadow-sm"
            :class="kitGradient(set.id)"
          >
            <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div class="relative">
              <span class="inline-block px-3 py-1 bg-white/20 rounded-full text-sm mb-3">
                {{ set.tags[0] || '套装' }}
              </span>
              <h3 class="text-xl font-bold mb-2">{{ set.name }}</h3>
              <ul v-if="set.includes" class="space-y-2 mb-4">
                <li v-for="line in set.includes" :key="line" class="flex items-center text-sm">
                  <svg class="w-4 h-4 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
                  {{ line }}
                </li>
              </ul>
              <p class="text-2xl font-bold mb-3">{{ set.price }}</p>
              <div class="flex flex-wrap gap-2">
                <button
                  type="button"
                  class="min-h-10 px-4 py-2 bg-white text-primary rounded-lg hover:bg-white/90 transition-colors text-sm font-medium"
                  @click="buy(set, 'jd')"
                >
                  京东选购
                </button>
                <button
                  type="button"
                  class="min-h-10 px-4 py-2 bg-white/15 hover:bg-white/25 rounded-lg transition-colors text-sm font-medium"
                  @click="buy(set, 'tb')"
                >
                  淘宝选购
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-band bg-white">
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
                  <path v-if="tip.icon === 'fish'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  <path v-else-if="tip.icon === 'scale'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  <path v-else-if="tip.icon === 'reel'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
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
import AffiliateDisclosure from '../components/AffiliateDisclosure.vue'
import { shopCategories, shopProducts, shopTips } from '../data/shopCatalog.js'
import { openAffiliateBuy } from '../lib/affiliate.js'

const activeCategory = ref('all')
const categories = shopCategories
const tips = shopTips

const featuredKits = computed(() => shopProducts.filter((p) => p.featured))

const otherKits = computed(() =>
  shopProducts.filter((p) => p.categoryId === 'kit' && !p.featured)
)

const filteredProducts = computed(() => {
  const singles = shopProducts.filter((p) => p.categoryId !== 'kit')
  if (activeCategory.value === 'all') return singles
  if (activeCategory.value === 'kit') {
    return shopProducts.filter((p) => p.categoryId === 'kit')
  }
  return singles.filter((p) => p.categoryId === activeCategory.value)
})

function buy(product, platform) {
  openAffiliateBuy(product, platform)
}

function kitGradient(id) {
  if (id === 'kit-stream') return 'from-blue-500 to-blue-600'
  if (id === 'kit-advanced') return 'from-slate-700 to-slate-900'
  return 'from-secondary to-orange-600'
}
</script>
