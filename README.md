# 何沛阳个人作品集

基于 Astro 构建的双语个人作品集网站，用于展示开发项目、视觉作品、简历经历和联系方式。

## 功能

- 中英文双语页面：`/` 与 `/en/`
- 开发项目卡片：支持在线链接、源码链接、H5 二维码预览
- 视觉作品画廊：分类筛选、GLightbox 大图浏览、多图分组
- 简历板块：教育与项目时间线、技能条、PDF 简历下载与在线生成
- 响应式导航：移动端菜单、滚动进度、当前板块高亮
- SEO 基础信息：canonical、Open Graph、Twitter Card

## 技术栈

- Astro
- Tailwind CSS
- GSAP + ScrollTrigger
- GLightbox
- html2pdf.js

## 目录

```text
src/
  components/        页面组件
  content/projects/  开发项目内容
  content/works/     设计作品内容
  i18n/              中英文文案
  layouts/           基础布局
  pages/             中英文页面入口
public/
  images/            图片素材
  resume/            PDF 简历
```

## 本地运行

```sh
npm install
npm run dev
```

常用命令：

```sh
npm run build
npm run preview
npm run astro check
```

## 内容维护

新增开发项目：在 `src/content/projects/` 下新增 Markdown 文件，并补齐 `title`、`title_en`、`description`、`description_en`、`techStack`、`screenshot`、`order` 等字段。

新增设计作品：在 `src/content/works/` 下新增 Markdown 文件，设置 `category` 为 `brand`、`creative`、`poster` 或 `aigc`，并在 `images` 中填写图片路径。

全站文案：修改 `src/i18n/zh.json` 与 `src/i18n/en.json`。
