---
title: "现代CSS技巧与最佳实践"
excerpt: "探索现代CSS的强大功能，包括Grid布局、Flexbox、CSS变量、容器查询等前沿技术，提升Web开发效率和用户体验。"
author: "李八"
createdAt: "2024-01-04T14:30:00.000Z"
updatedAt: "2024-01-04T14:30:00.000Z"
category: "design"
tags: ["css", "layout", "responsive", "modern-web", "best-practices"]
featured: false
published: true
readingTime: 18
views: 2800
likes: 189
cover: "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20css%20code%20editor%20with%20colorful%20syntax%20highlighting%20grid%20flexbox%20layouts%20responsive%20design%20elements&image_size=landscape_16_9"
seo:
  title: "现代CSS技巧与最佳实践 - 提升Web开发效率"
  description: "学习现代CSS的最新特性和最佳实践，包括Grid布局、Flexbox、CSS变量、容器查询等，构建响应式和高性能的Web界面。"
  keywords: ["现代CSS", "CSS Grid", "Flexbox", "CSS变量", "响应式设计", "Web开发"]
---

# 现代CSS技巧与最佳实践

CSS在过去几年中发生了巨大的变化，新的特性和技术让我们能够创建更加灵活、高效和美观的Web界面。本文将深入探讨现代CSS的核心技术和最佳实践，帮助开发者掌握前沿的CSS技能。

## CSS Grid布局

### 基础Grid布局

```css
/* 基础网格容器 */
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 20px;
  padding: 20px;
}

/* 响应式网格 */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

/* 复杂布局示例 */
.complex-layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main aside"
    "footer footer footer";
  grid-template-columns: 200px 1fr 150px;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
  gap: 1rem;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }

/* 响应式调整 */
@media (max-width: 768px) {
  .complex-layout {
    grid-template-areas:
      "header"
      "main"
      "sidebar"
      "aside"
      "footer";
    grid-template-columns: 1fr;
  }
}
```

### 高级Grid技巧

```css
/* 子网格 (Subgrid) */
.parent-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

.child-grid {
  display: grid;
  grid-column: span 2;
  grid-template-columns: subgrid;
  gap: inherit;
}

/* 网格线命名 */
.named-grid {
  display: grid;
  grid-template-columns: 
    [sidebar-start] 200px 
    [sidebar-end main-start] 1fr 
    [main-end aside-start] 150px 
    [aside-end];
  grid-template-rows: 
    [header-start] auto 
    [header-end content-start] 1fr 
    [content-end footer-start] auto 
    [footer-end];
}

.main-content {
  grid-column: main-start / main-end;
  grid-row: content-start / content-end;
}

/* 隐式网格 */
.implicit-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 200px;
  grid-auto-flow: row dense;
  gap: 1rem;
}

/* 网格项对齐 */
.grid-alignment {
  display: grid;
  grid-template-columns: repeat(3, 200px);
  grid-template-rows: repeat(2, 150px);
  justify-content: center; /* 水平对齐网格 */
  align-content: center;   /* 垂直对齐网格 */
  justify-items: stretch;  /* 水平对齐网格项 */
  align-items: center;     /* 垂直对齐网格项 */
  gap: 1rem;
  height: 100vh;
}

.grid-item {
  justify-self: end;  /* 单个项目水平对齐 */
  align-self: start;  /* 单个项目垂直对齐 */
}
```

## Flexbox高级应用

### 灵活的Flex布局

```css
/* 完美居中 */
.perfect-center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* 等高列布局 */
.equal-height-columns {
  display: flex;
  gap: 1rem;
}

.column {
  flex: 1;
  padding: 1rem;
  background: #f5f5f5;
}

/* 自适应导航 */
.nav-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
}

.nav-links {
  display: flex;
  gap: 2rem;
  margin-left: auto;
}

.nav-toggle {
  display: none;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: white;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    padding: 1rem;
  }
  
  .nav-links.active {
    display: flex;
  }
  
  .nav-toggle {
    display: block;
  }
}

/* 卡片布局 */
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem;
}

.card {
  flex: 1 1 300px; /* grow shrink basis */
  max-width: 400px;
  min-width: 250px;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.card-content {
  flex: 1;
  padding: 1rem;
  display: flex;
  flex-direction: column;
}

.card-actions {
  margin-top: auto;
  padding-top: 1rem;
}
```

### Flex高级技巧

```css
/* 粘性页脚 */
.page-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
}

.footer {
  margin-top: auto;
}

/* 响应式间距 */
.responsive-spacing {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(1rem, 4vw, 2rem);
}

/* 文本截断 */
.text-truncate {
  display: flex;
  align-items: center;
}

.text-truncate span {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 比例控制 */
.ratio-container {
  display: flex;
  gap: 1rem;
}

.sidebar {
  flex: 0 0 250px; /* 固定宽度 */
}

.main {
  flex: 1; /* 占据剩余空间 */
}

.aside {
  flex: 0 0 200px; /* 固定宽度 */
}
```

## CSS变量与自定义属性

### 基础CSS变量

```css
/* 全局变量定义 */
:root {
  /* 颜色系统 */
  --primary-color: #3b82f6;
  --primary-dark: #1d4ed8;
  --primary-light: #93c5fd;
  
  --secondary-color: #64748b;
  --accent-color: #f59e0b;
  
  --text-primary: #1f2937;
  --text-secondary: #6b7280;
  --text-muted: #9ca3af;
  
  --bg-primary: #ffffff;
  --bg-secondary: #f9fafb;
  --bg-tertiary: #f3f4f6;
  
  /* 间距系统 */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;
  --space-2xl: 3rem;
  
  /* 字体系统 */
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  
  /* 阴影系统 */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  /* 边框半径 */
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-full: 9999px;
  
  /* 过渡动画 */
  --transition-fast: 150ms ease-in-out;
  --transition-normal: 250ms ease-in-out;
  --transition-slow: 350ms ease-in-out;
}

/* 深色主题 */
[data-theme="dark"] {
  --primary-color: #60a5fa;
  --text-primary: #f9fafb;
  --text-secondary: #d1d5db;
  --text-muted: #9ca3af;
  --bg-primary: #111827;
  --bg-secondary: #1f2937;
  --bg-tertiary: #374151;
}

/* 使用变量 */
.button {
  background-color: var(--primary-color);
  color: var(--bg-primary);
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-fast);
  border: none;
  cursor: pointer;
}

.button:hover {
  background-color: var(--primary-dark);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.button:active {
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
}
```

### 动态CSS变量

```css
/* 响应式变量 */
:root {
  --container-padding: 1rem;
  --grid-columns: 1;
}

@media (min-width: 640px) {
  :root {
    --container-padding: 1.5rem;
    --grid-columns: 2;
  }
}

@media (min-width: 1024px) {
  :root {
    --container-padding: 2rem;
    --grid-columns: 3;
  }
}

.container {
  padding: var(--container-padding);
}

.grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), 1fr);
  gap: var(--space-lg);
}

/* 计算属性 */
.progress-bar {
  --progress: 0;
  width: 100%;
  height: 8px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress-bar::before {
  content: '';
  display: block;
  height: 100%;
  width: calc(var(--progress) * 1%);
  background: linear-gradient(90deg, var(--primary-color), var(--primary-light));
  transition: width var(--transition-normal);
}

/* JavaScript控制 */
/* 
document.querySelector('.progress-bar').style.setProperty('--progress', 75);
*/

/* 主题切换 */
.theme-switcher {
  --thumb-size: 20px;
  --track-width: 50px;
  --track-height: 24px;
  
  position: relative;
  width: var(--track-width);
  height: var(--track-height);
  background: var(--bg-tertiary);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: background-color var(--transition-normal);
}

.theme-switcher::before {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: var(--thumb-size);
  height: var(--thumb-size);
  background: var(--bg-primary);
  border-radius: 50%;
  transition: transform var(--transition-normal);
  box-shadow: var(--shadow-sm);
}

.theme-switcher.active {
  background: var(--primary-color);
}

.theme-switcher.active::before {
  transform: translateX(calc(var(--track-width) - var(--thumb-size) - 4px));
}
```

## 容器查询

```css
/* 容器查询基础 */
.card-container {
  container-type: inline-size;
  container-name: card;
}

.card {
  padding: 1rem;
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

/* 基于容器宽度的样式 */
@container card (min-width: 300px) {
  .card {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 1rem;
    align-items: center;
  }
  
  .card-image {
    width: 80px;
    height: 80px;
  }
}

@container card (min-width: 500px) {
  .card {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .card-image {
    width: 120px;
    height: 120px;
    margin: 0 auto 1rem;
  }
  
  .card-title {
    font-size: var(--font-size-xl);
  }
}

/* 复杂容器查询 */
.sidebar {
  container-type: inline-size;
  container-name: sidebar;
}

.widget {
  padding: var(--space-md);
  margin-bottom: var(--space-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
}

@container sidebar (max-width: 200px) {
  .widget {
    padding: var(--space-sm);
  }
  
  .widget-title {
    font-size: var(--font-size-sm);
  }
  
  .widget-content {
    display: none;
  }
}

@container sidebar (min-width: 300px) {
  .widget {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-md);
    align-items: center;
  }
}
```

## 现代CSS选择器

```css
/* :is() 选择器 */
:is(h1, h2, h3, h4, h5, h6) {
  font-weight: var(--font-weight-bold);
  line-height: 1.2;
  margin-bottom: var(--space-md);
}

:is(.button, .link):hover {
  transform: translateY(-2px);
  transition: transform var(--transition-fast);
}

/* :where() 选择器 (低优先级) */
:where(ul, ol) {
  padding-left: var(--space-lg);
}

:where(.card, .panel) {
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

/* :has() 选择器 */
.card:has(img) {
  display: grid;
  grid-template-rows: auto 1fr;
}

.form-group:has(input:invalid) {
  border-color: #ef4444;
}

.article:has(h2) {
  border-left: 4px solid var(--primary-color);
  padding-left: var(--space-lg);
}

/* :not() 增强 */
.button:not(.button--outline, .button--ghost) {
  background-color: var(--primary-color);
  color: white;
}

input:not([type="checkbox"], [type="radio"]) {
  padding: var(--space-sm);
  border: 1px solid var(--bg-tertiary);
  border-radius: var(--radius-sm);
}

/* 属性选择器增强 */
[data-state="loading"] {
  opacity: 0.6;
  pointer-events: none;
}

[data-size="sm"] {
  font-size: var(--font-size-sm);
  padding: var(--space-xs) var(--space-sm);
}

[data-size="lg"] {
  font-size: var(--font-size-lg);
  padding: var(--space-md) var(--space-xl);
}

/* 伪类组合 */
.list-item:nth-child(odd):hover {
  background-color: var(--bg-secondary);
}

.grid-item:nth-child(3n+1) {
  grid-column: span 2;
}
```

## CSS逻辑属性

```css
/* 传统属性 vs 逻辑属性 */
.traditional {
  margin-left: var(--space-md);
  margin-right: var(--space-md);
  padding-top: var(--space-sm);
  padding-bottom: var(--space-sm);
  border-left: 2px solid var(--primary-color);
}

/* 逻辑属性 (支持RTL) */
.logical {
  margin-inline: var(--space-md);
  padding-block: var(--space-sm);
  border-inline-start: 2px solid var(--primary-color);
}

/* 完整的逻辑属性示例 */
.card {
  /* 块方向 (垂直) */
  margin-block-start: var(--space-lg);
  margin-block-end: var(--space-lg);
  padding-block: var(--space-md);
  
  /* 内联方向 (水平) */
  margin-inline: auto;
  padding-inline: var(--space-lg);
  
  /* 边框 */
  border-block-start: 1px solid var(--bg-tertiary);
  border-inline-end: 4px solid var(--primary-color);
  
  /* 尺寸 */
  inline-size: 100%;
  max-inline-size: 600px;
  block-size: auto;
  min-block-size: 200px;
}

/* 文本对齐 */
.text-start {
  text-align: start; /* 而不是 left */
}

.text-end {
  text-align: end; /* 而不是 right */
}

/* 浮动 */
.float-start {
  float: inline-start; /* 而不是 left */
}

.float-end {
  float: inline-end; /* 而不是 right */
}
```

## 高级动画技巧

```css
/* CSS动画性能优化 */
.optimized-animation {
  /* 只动画transform和opacity */
  transform: translateX(0);
  opacity: 1;
  transition: transform var(--transition-normal), 
              opacity var(--transition-normal);
  
  /* 启用硬件加速 */
  will-change: transform, opacity;
}

.optimized-animation:hover {
  transform: translateX(10px) scale(1.05);
  opacity: 0.9;
}

/* 复杂关键帧动画 */
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
  }
}

.floating-element {
  animation: float 3s ease-in-out infinite;
}

.pulse-button {
  animation: pulse 2s infinite;
}

/* 滚动驱动动画 */
@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.scroll-reveal {
  animation: slide-in 0.6s ease-out;
  animation-timeline: view();
  animation-range: entry 0% entry 50%;
}

/* 视差滚动效果 */
.parallax-container {
  height: 100vh;
  overflow-x: hidden;
  overflow-y: auto;
  perspective: 1px;
}

.parallax-element {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transform: translateZ(-1px) scale(2);
}

/* 状态机动画 */
.loading-spinner {
  --size: 40px;
  width: var(--size);
  height: var(--size);
  border: 3px solid var(--bg-tertiary);
  border-top: 3px solid var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-dots {
  display: flex;
  gap: 4px;
}

.loading-dots span {
  width: 8px;
  height: 8px;
  background: var(--primary-color);
  border-radius: 50%;
  animation: bounce 1.4s ease-in-out infinite both;
}

.loading-dots span:nth-child(1) { animation-delay: -0.32s; }
.loading-dots span:nth-child(2) { animation-delay: -0.16s; }

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}
```

## 响应式设计进阶

```css
/* 流体排版 */
:root {
  --fluid-min-width: 320;
  --fluid-max-width: 1140;
  
  --fluid-screen: 100vw;
  --fluid-bp: calc(
    (var(--fluid-screen) - var(--fluid-min-width) / 16 * 1rem) /
    (var(--fluid-max-width) - var(--fluid-min-width))
  );
}

@media screen and (min-width: 1140px) {
  :root {
    --fluid-screen: calc(var(--fluid-max-width) * 1px);
  }
}

.fluid-text {
  font-size: calc(
    1rem + (2 - 1) * var(--fluid-bp)
  );
}

/* 使用clamp()的流体设计 */
.responsive-text {
  font-size: clamp(1rem, 2.5vw, 2rem);
  line-height: clamp(1.4, 1.5vw, 1.6);
  margin-bottom: clamp(1rem, 3vw, 2rem);
}

.responsive-container {
  width: clamp(300px, 90vw, 1200px);
  padding: clamp(1rem, 4vw, 3rem);
  margin: 0 auto;
}

/* 容器查询 + 媒体查询结合 */
.adaptive-layout {
  container-type: inline-size;
}

/* 小屏幕 */
@media (max-width: 768px) {
  .adaptive-layout {
    padding: var(--space-sm);
  }
}

/* 容器宽度适配 */
@container (min-width: 400px) {
  .adaptive-content {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: var(--space-lg);
  }
}

@container (min-width: 600px) {
  .adaptive-content {
    grid-template-columns: 1fr 1fr 1fr;
  }
}

/* 高密度屏幕适配 */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .high-dpi-image {
    background-image: url('image@2x.png');
    background-size: 100% 100%;
  }
}

/* 偏好设置适配 */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --text-primary: #f9fafb;
    --bg-primary: #111827;
  }
}

@media (prefers-contrast: high) {
  :root {
    --primary-color: #000000;
    --text-primary: #000000;
    --bg-primary: #ffffff;
  }
}
```

## CSS架构最佳实践

```css
/* BEM命名规范 */
.card {
  /* Block */
  display: flex;
  flex-direction: column;
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.card__header {
  /* Element */
  padding: var(--space-lg);
  border-bottom: 1px solid var(--bg-tertiary);
}

.card__title {
  /* Element */
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  margin: 0;
}

.card__content {
  /* Element */
  flex: 1;
  padding: var(--space-lg);
}

.card__footer {
  /* Element */
  padding: var(--space-lg);
  border-top: 1px solid var(--bg-tertiary);
}

.card--featured {
  /* Modifier */
  border: 2px solid var(--primary-color);
}

.card--compact {
  /* Modifier */
  padding: var(--space-sm);
}

.card__title--large {
  /* Element Modifier */
  font-size: var(--font-size-2xl);
}

/* 实用类系统 */
.u-text-center { text-align: center; }
.u-text-left { text-align: left; }
.u-text-right { text-align: right; }

.u-mb-0 { margin-bottom: 0; }
.u-mb-sm { margin-bottom: var(--space-sm); }
.u-mb-md { margin-bottom: var(--space-md); }
.u-mb-lg { margin-bottom: var(--space-lg); }

.u-hidden { display: none; }
.u-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* 组件变体系统 */
.btn {
  /* 基础样式 */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-sm) var(--space-lg);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
  cursor: pointer;
  transition: all var(--transition-fast);
  
  /* 默认变体 */
  background-color: var(--primary-color);
  color: white;
}

.btn:hover {
  background-color: var(--primary-dark);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn:active {
  transform: translateY(0);
}

/* 变体 */
.btn--secondary {
  background-color: var(--secondary-color);
}

.btn--outline {
  background-color: transparent;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);
}

.btn--ghost {
  background-color: transparent;
  color: var(--primary-color);
}

.btn--ghost:hover {
  background-color: var(--bg-secondary);
}

/* 尺寸变体 */
.btn--sm {
  padding: var(--space-xs) var(--space-sm);
  font-size: var(--font-size-sm);
}

.btn--lg {
  padding: var(--space-md) var(--space-xl);
  font-size: var(--font-size-lg);
}

/* 状态变体 */
.btn:disabled,
.btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.btn--loading {
  position: relative;
  color: transparent;
}

.btn--loading::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 16px;
  height: 16px;
  margin: -8px 0 0 -8px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
```

## 性能优化技巧

```css
/* 关键CSS内联 */
/* 将首屏关键样式内联到HTML中 */

/* 非关键CSS延迟加载 */
/*
<link rel="preload" href="styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="styles.css"></noscript>
*/

/* 减少重排重绘 */
.optimized-element {
  /* 使用transform代替改变位置 */
  transform: translateX(0);
  transition: transform var(--transition-fast);
  
  /* 使用opacity代替visibility */
  opacity: 1;
  transition: opacity var(--transition-fast);
  
  /* 启用硬件加速 */
  will-change: transform, opacity;
}

.optimized-element:hover {
  transform: translateX(10px);
}

.optimized-element.hidden {
  opacity: 0;
}

/* 避免昂贵的属性 */
.avoid-expensive {
  /* 避免 */
  /* box-shadow: 0 0 10px rgba(0,0,0,0.5); */
  /* filter: blur(5px); */
  /* border-radius: 50%; */
  
  /* 优化后 */
  box-shadow: var(--shadow-sm); /* 预定义的简单阴影 */
  border-radius: var(--radius-md); /* 适中的圆角 */
}

/* 使用contain属性 */
.contained-element {
  contain: layout style paint;
}

.isolated-component {
  contain: strict;
  height: 200px; /* contain: strict 需要明确的尺寸 */
}

/* 优化字体加载 */
@font-face {
  font-family: 'OptimizedFont';
  src: url('font.woff2') format('woff2');
  font-display: swap; /* 避免FOIT */
  unicode-range: U+0020-007F; /* 只加载需要的字符 */
}

/* 减少CSS文件大小 */
.compressed {
  /* 使用简写属性 */
  margin: var(--space-md) 0;
  padding: var(--space-sm) var(--space-lg);
  background: var(--bg-primary) url('bg.jpg') no-repeat center/cover;
  
  /* 避免重复 */
  border: 1px solid var(--border-color);
  /* 而不是分别设置 border-width, border-style, border-color */
}
```

## 总结

现代CSS为我们提供了强大的工具来创建灵活、高效和美观的Web界面：

1. **布局技术**：Grid和Flexbox提供了强大的布局能力
2. **CSS变量**：实现主题系统和动态样式
3. **容器查询**：真正的组件级响应式设计
4. **现代选择器**：更精确的元素选择和样式应用
5. **逻辑属性**：支持国际化的布局系统
6. **高级动画**：流畅的用户交互体验
7. **响应式设计**：适配各种设备和用户偏好
8. **架构最佳实践**：可维护和可扩展的CSS代码
9. **性能优化**：快速加载和流畅渲染

掌握这些现代CSS技术，能够帮助开发者构建更加专业和用户友好的Web应用。记住，CSS不仅仅是样式工具，更是用户体验的重要组成部分。

---

*现代CSS的发展日新月异，保持学习和实践是掌握这些技术的关键。在实际项目中，要根据浏览器支持情况和项目需求来选择合适的技术。*