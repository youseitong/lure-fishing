import { affiliateConfig, isAffiliateConfigured } from '../config/affiliateConfig.js'

const CLICK_KEY = 'lure_affiliate_clicks'

function appendParam(url, key, value) {
  if (!value) return url
  const u = new URL(url)
  u.searchParams.set(key, value)
  return u.toString()
}

/** 京东关键词搜索；有联盟 ID 时附带可追踪参数（具体参数以联盟后台为准） */
export function buildJdSearchUrl(keyword) {
  const base = `https://search.jd.com/Search?keyword=${encodeURIComponent(keyword)}&enc=utf-8`
  return appendParam(base, 'unionId', affiliateConfig.jdUnionId)
}

/** 淘宝关键词搜索 */
export function buildTbSearchUrl(keyword) {
  const base = `https://s.taobao.com/search?q=${encodeURIComponent(keyword)}`
  return appendParam(base, 'pid', affiliateConfig.tbPid)
}

/**
 * 解析商品可点击链接。
 * 优先用商品上配置的联盟短链；否则用关键词搜索页。
 */
export function resolveBuyUrl(product, platform = affiliateConfig.preferredPlatform) {
  const links = product.buyLinks || {}
  if (platform === 'tb') {
    if (links.tb) return links.tb
    return buildTbSearchUrl(product.keyword || product.name)
  }
  if (links.jd) return links.jd
  return buildJdSearchUrl(product.keyword || product.name)
}

export function trackAffiliateClick({ id, name, platform, url }) {
  try {
    const raw = localStorage.getItem(CLICK_KEY)
    const list = raw ? JSON.parse(raw) : []
    list.push({
      id,
      name,
      platform,
      url,
      at: new Date().toISOString()
    })
    localStorage.setItem(CLICK_KEY, JSON.stringify(list.slice(-200)))
  } catch {
    // ignore quota / private mode
  }
}

export function getAffiliateClickCount() {
  try {
    const raw = localStorage.getItem(CLICK_KEY)
    return raw ? JSON.parse(raw).length : 0
  } catch {
    return 0
  }
}

export function openAffiliateBuy(product, platform) {
  const target = platform || affiliateConfig.preferredPlatform
  const url = resolveBuyUrl(product, target)
  trackAffiliateClick({
    id: product.id,
    name: product.name,
    platform: target,
    url
  })
  window.open(url, '_blank', 'noopener,noreferrer')
}

export { isAffiliateConfigured }
