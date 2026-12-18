# 路亚钓鱼

面向新手钓友的淡水路亚科普站：装备选择、抛投与控饵、标点思路、目标鱼种与示例场景。内容为公开入门知识整理，非电商导购，也不提供用户投稿社区。

## 功能

- **装备选购**：竿、轮、线、假饵与套装清单，可跳转京东/淘宝（支持联盟计佣）
- **钓鱼技巧**：抛投步骤、控饵节奏、标点与水层
- **鱼种图鉴**：常见淡水路亚目标鱼习性与钓法要点
- **钓点思路**：用示例场景讲解结构标点（非真实用户分享）
- **示例钓获**：场景与饵种对照，帮助理解目标与手法

## 联盟导购配置

1. 在京东联盟 / 淘宝联盟创建推广位，拿到 `jdUnionId` 或淘宝 `pid`。
2. 编辑 [`src/config/affiliateConfig.js`](src/config/affiliateConfig.js) 填入上述 ID；或在 [`src/data/shopCatalog.js`](src/data/shopCatalog.js) 为每个商品填写 `buyLinks.jd` / `buyLinks.tb` 短链（推荐，佣金更稳）。
3. 重新 `build` 并发布。未配置时按钮仍会打开关键词搜索，便于验流程，但不计佣。

## 技术栈

- Vue 3 + Vite
- Tailwind CSS 3
- Vue Router（History 模式，部署需 SPA 回退，见 `vercel.json`）

## 快速开始

```bash
npm install
npm run dev
npm run build
npm run preview
```

## 项目结构

```
src/
├── components/     # NavBar、Footer
├── views/          # 各页面
├── router/         # 路由与页面 meta
└── style.css       # Tailwind 与设计变量
public/
├── media/          # 图片与短视频
├── robots.txt
└── sitemap.xml
```

## 部署说明

`npm run build` 产出 `dist/`。静态托管需将所有路径回退到 `index.html`（本仓库已提供 `vercel.json`）。也可通过 Cursor / Grok Build 的 `publish-app` 发布。
