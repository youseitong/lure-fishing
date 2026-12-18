import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { title: '首页', description: '路亚钓鱼新手入门：装备、技巧、鱼种、钓点思路与示例钓获' }
  },
  {
    path: '/equipment',
    name: 'Equipment',
    component: () => import('../views/Equipment.vue'),
    meta: { title: '装备选购', description: '路亚竿、轮、线、假饵新手选购清单，可跳转电商比价下单' }
  },
  {
    path: '/skills',
    name: 'Skills',
    component: () => import('../views/Skills.vue'),
    meta: { title: '钓鱼技巧', description: '抛投、操控、标点与水层等路亚基础技巧' }
  },
  {
    path: '/fish',
    name: 'Fish',
    component: () => import('../views/Fish.vue'),
    meta: { title: '鱼种图鉴', description: '常见路亚目标鱼种习性与钓法简介' }
  },
  {
    path: '/spots',
    name: 'Spots',
    component: () => import('../views/Spots.vue'),
    meta: { title: '钓点思路', description: '水库、河流、溪流等路亚标点与场景思路（示例内容）' }
  },
  {
    path: '/catches',
    name: 'Catches',
    component: () => import('../views/Catches.vue'),
    meta: { title: '示例钓获', description: '路亚场景与钓获示例，帮助理解目标鱼种与场景' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
    meta: { title: '页面不存在', description: '找不到该页面' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  linkActiveClass: 'router-link-active',
  linkExactActiveClass: 'router-link-exact-active'
})

router.afterEach((to) => {
  const base = '路亚钓鱼'
  const page = to.meta?.title
  document.title = page ? `${page} · ${base}` : `${base} - 新手入门指南`
  const desc = to.meta?.description
  if (desc) {
    let el = document.querySelector('meta[name="description"]')
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute('name', 'description')
      document.head.appendChild(el)
    }
    el.setAttribute('content', desc)
  }
})

export default router
