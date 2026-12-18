/**
 * 可转化选购清单。
 * buyLinks.jd / buyLinks.tb 填联盟短链后可直接计佣；留空则跳转关键词搜索。
 */
export const shopCategories = [
  { id: 'all', name: '全部' },
  { id: 'rod', name: '鱼竿' },
  { id: 'reel', name: '渔轮' },
  { id: 'line', name: '鱼线' },
  { id: 'lure', name: '假饵' },
  { id: 'accessory', name: '配件' },
  { id: 'kit', name: '套装' }
]

export const shopProducts = [
  {
    id: 'rod-ml',
    name: 'ML 直柄路亚竿 1.98–2.1m',
    description: '新手首选：中轻调，适投范围广，江河湖库通用。先别急着上枪柄。',
    tags: ['直柄', 'ML', '新手必选'],
    categoryId: 'rod',
    price: '¥200–300',
    image: '/media/lure_cast_sunset.jpg',
    keyword: '路亚竿 ML 直柄 2.1米 纺车',
    why: '把预算优先砸在竿感上，比囤假饵更划算。',
    buyLinks: { jd: '', tb: '' }
  },
  {
    id: 'reel-spin',
    name: '2000–2500 纺车轮',
    description: '出线顺、几乎不炸线。等你能连续抛 10 次不乱线，再考虑水滴轮。',
    tags: ['纺车轮', '防炸线'],
    categoryId: 'reel',
    price: '¥200–280',
    image: '/media/lure_gear.jpg',
    keyword: '路亚 纺车轮 2000 2500',
    why: '新手第一台轮，省下解线时间用来练控饵。',
    buyLinks: { jd: '', tb: '' }
  },
  {
    id: 'reel-bait',
    name: '水滴轮（进阶）',
    description: '精度高但要调刹车，新手十抛九炒粉。练熟纺车后再上。',
    tags: ['水滴轮', '进阶'],
    categoryId: 'reel',
    price: '¥300+',
    image: '/media/lure_underwater.jpg',
    keyword: '路亚 水滴轮 入门',
    why: '进阶项，不进新手套必买清单。',
    buyLinks: { jd: '', tb: '' }
  },
  {
    id: 'line-pe',
    name: 'PE 0.8–1.2 号 + 碳前导',
    description: '主线用 PE 求灵敏远投；前导 2–3 号碳线约 1m，防磨、更隐蔽。',
    tags: ['PE', '前导'],
    categoryId: 'line',
    price: '¥90–150',
    image: '/media/lure_night.jpg',
    keyword: '路亚 PE线 1.0号 碳素前导线',
    why: '线组便宜但决定手感与断线率。',
    buyLinks: { jd: '', tb: '' }
  },
  {
    id: 'lure-hard',
    name: '亮片 + 米诺入门组',
    description: '3–7g 亮片匀收搜鱼；6–10g 浅潜米诺匀收加小抽，专攻中上层。',
    tags: ['硬饵', '中上层'],
    categoryId: 'lure',
    price: '¥80–150',
    image: '/media/lure_tackle_close.jpg',
    keyword: '路亚 亮片 米诺 套装 新手',
    why: '两种饵覆盖白天中上层大部分场景。',
    buyLinks: { jd: '', tb: '' }
  },
  {
    id: 'lure-soft',
    name: '铅头钩 + T 尾软虫',
    description: '3.5–5g 摸底层，跳底停顿，鳜鲈鲶常中。容错高、耐用。',
    tags: ['软饵', '底层'],
    categoryId: 'lure',
    price: '¥40–80',
    image: '/media/lure_stream.jpg',
    keyword: '路亚 铅头钩 T尾 软虫',
    why: '练跳底的性价比之王。',
    buyLinks: { jd: '', tb: '' }
  },
  {
    id: 'acc-pliers',
    name: '路亚钳 + 别针套装',
    description: '剪线、开环、取钩三件套。新手别手拧别针，省力也更安全。',
    tags: ['工具', '安全'],
    categoryId: 'accessory',
    price: '¥40–80',
    image: '/media/lure_gear.jpg',
    keyword: '路亚钳 别针 路亚配件',
    why: '小配件不贵，省手指也少挂底尴尬。',
    buyLinks: { jd: '', tb: '' }
  },
  {
    id: 'acc-box',
    name: '路亚盒 + 摘钩器',
    description: '假饵分类收纳，中鱼后快速摘钩，减少对鱼与自己的伤害。',
    tags: ['收纳', '摘钩'],
    categoryId: 'accessory',
    price: '¥40–70',
    image: '/media/lure_tackle_close.jpg',
    keyword: '路亚盒 摘钩器',
    why: '出门少翻包，收纳一眼找得到。',
    buyLinks: { jd: '', tb: '' }
  },
  {
    id: 'kit-stream',
    name: '微物/溪流起步套',
    description: 'UL/L–ML 直柄 + 小纺车 + PE0.8 + 轻量亮片/软虫，适合溪流与城市河道。',
    tags: ['套装', '预算友好'],
    categoryId: 'kit',
    price: '¥300–500',
    image: '/media/lure_stream.jpg',
    keyword: '路亚 微物 套装 纺车 新手',
    why: '预算紧时先买齐「能抛能收」的最小集合。',
    buyLinks: { jd: '', tb: '' },
    includes: ['UL/L–ML 直柄 1.98m', '1000–2000 纺车', 'PE 0.8 + 碳前导', '3–5g 亮片', '铅头+软虫']
  },
  {
    id: 'kit-allround',
    name: '淡水泛用黄金套',
    description: 'ML/M 直柄 + 2000–2500 纺车 + 三饵齐备，新手最推荐的一站式配置。',
    tags: ['套装', '最推荐'],
    categoryId: 'kit',
    price: '¥700–1100',
    image: '/media/lure_hero.jpg',
    keyword: '路亚竿轮线饵 套装 新手 纺车',
    why: '一次配齐，少踩「先买水滴再退货」的坑。',
    buyLinks: { jd: '', tb: '' },
    includes: ['ML/M 直柄 2.1m', '2000–2500 纺车', 'PE 1.0 + 碳前导', '亮片+米诺+软虫', '钳/别针/路亚盒'],
    featured: true
  },
  {
    id: 'kit-advanced',
    name: '水库远投进阶套',
    description: '更长竿、可选水滴、加重搜索饵，适合有基础后再升级。',
    tags: ['套装', '进阶'],
    categoryId: 'kit',
    price: '¥1000+',
    image: '/media/lure_cast_sunset.jpg',
    keyword: '路亚 远投 水滴轮 套装',
    why: '有稳定中鱼再上，避免新手预算打水漂。',
    buyLinks: { jd: '', tb: '' },
    includes: ['M 调 2.1–2.4m', '可选手柄水滴', 'PE 1.0–1.5', '加重米诺/复合亮片', '控鱼器+路亚箱']
  }
]

export const shopTips = [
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
