<template>
  <div
    class="rounded-lg border px-4 py-3 text-sm"
    :class="configured
      ? 'border-amber-200 bg-amber-50 text-amber-900'
      : 'border-sky-200 bg-sky-50 text-sky-900'"
  >
    <p class="font-medium mb-1">{{ configured ? '含推广链接说明' : '示例导购模式' }}</p>
    <p class="leading-relaxed opacity-90">
      <template v-if="configured">
        本页部分「去选购」按钮为联盟推广链接，你下单我们可能获得佣金，价格与你自行搜索相同。请以电商平台实时价与评价为准。
      </template>
      <template v-else>
        尚未填写京东/淘宝联盟 ID，点击将打开电商关键词搜索（不计佣）。把联盟推广位写入
        <code class="text-xs bg-white/80 px-1 rounded">src/config/affiliateConfig.js</code>
        或为商品填入短链后重新发布即可计佣。
      </template>
    </p>
  </div>
</template>

<script setup>
import { isAffiliateConfigured } from '../lib/affiliate.js'

const configured = isAffiliateConfigured()
</script>
