# 从资源到生活 · 石奉艳

[GitHub Pages 线上版本](https://cynthia5810.github.io/personal-web/)

这是一份以技能包为主线的个人作品集。首页沿用可持续世界插画，六个主题可打开说明并进入具体项目。访客也可以直接从化工研究、技术尽调、产品设计和手工制作四个方向浏览。

## 预览和检查

项目使用 React、React Router、Vite 和 Tailwind CSS。本地已用 Node.js 20.20.2 验证。

```sh
npm ci
npm run dev
```

打开终端显示的地址，路径为 /personal-web/。以下命令分别检查代码、内容关联和生产构建。

```sh
npm run lint
node --test
npm run build
npm run preview
```

## 内容维护

| 文件 | 用途 |
| --- | --- |
| src/data/topics.js | 首页主题的位置、说明、关联项目 ID |
| src/data/projects.js | 技能包、项目阶段、介绍和详情 |
| src/data/timeline.js | 成长经历与项目入口 |
| src/pages/Home.jsx | 首页图谱与自我介绍 |
| src/pages/Projects.jsx | 项目筛选、详情与 PetWatch 模拟状态 |
| src/components/WorldMap.jsx | 城市足迹，按项目的 city 字段匹配 |
| src/assets/world.webp | 由 public/sustainable-world.png 压缩得到的首页插画 |

项目 ID 用于已有链接，增加项目时请分配新的 ID。地图使用 world-atlas 的陆地数据，随地图组件按需加载。页面使用系统字体。显示在 PetWatch 示例中的状态只在本地切换。

## 发布

路由采用 HashRouter，保留了 /、/portfolio、/projects、/projects/:id、/timeline。推送 main 会触发 GitHub Actions 构建并部署至 GitHub Pages。公开前请核对个人经历、项目阶段和联系方式。
