# 如意国风科技蓝 — 后台管理系统 UI 优化方案

> 版本：v2.0 · 2026-07  
> 技术栈：React 19 + TypeScript + Tailwind CSS v4 + Vite  
> 设计基调：国风科技蓝 · 玻璃拟态 · 3D 微交互 · 渐变光效  
> 目标受众：用户 ince（要求美观、大气、现代化、充满科技感）

---

## 目录

1. [设计趋势研究总结](#1-设计趋势研究总结)
2. [配色方案（HEX 色值）](#2-配色方案hex-色值)
3. [玻璃拟态 CSS 实现参数](#3-玻璃拟态-css-实现参数)
4. [3D 动画交互建议](#4-3d-动画交互建议)
5. [渐变背景方案](#5-渐变背景方案)
6. [浅色/深色主题切换方案](#6-浅色深色主题切换方案)
7. [微交互细节建议](#7-微交互细节建议)
8. [字体和间距优化建议](#8-字体和间距优化建议)
9. [Tailwind 配置变更汇总](#9-tailwind-配置变更汇总)
10. [组件级落地清单](#10-组件级落地清单)

---

## 1. 设计趋势研究总结

基于 2025-2026 年现代后台管理系统 UI 设计趋势的最佳实践研究：

### 1.1 玻璃拟态（Glassmorphism）在后台面板中的应用

**趋势要点：**
- `backdrop-filter: blur()` 已被所有主流浏览器全面支持（Chrome 76+, Firefox 103+, Safari 18+ 原生）
- 后台管理中**克制使用**：仅在导航栏、模态框、悬浮卡片、头部工具栏等关键区域应用，避免大面积使用导致性能下降和可读性问题
- **最佳实践参数**：`blur(12px-20px)` + `background: rgba(255,255,255,0.6-0.75)` + `1px solid rgba(255,255,255,0.18)` 边框 + `1px inset` 高光边
- 2025-2026 趋势从「全磨砂」转向「**局部玻璃 + 光泽边框组合**」，即 glass + subtle gradient border
- **性能考量**：`backdrop-filter` 在低端设备上仍有性能开销，建议在 `@media (prefers-reduced-motion)` 下降级为实色背景

### 1.2 3D 微交互动画和 CSS 3D Transforms

**趋势要点：**
- **卡片悬停**：轻微 `translateY(-4px)` + `scale(1.02)` + 动态阴影变化，搭配 `perspective` 营造空间感
- **页面切换**：React Router 配合 `View Transitions API` 或 `framer-motion` 实现淡入/滑动过渡
- **数据加载**：骨架屏替代 spinner，搭配 `shimmer` 光效扫过的动画
- **图表动画**：SVG `stroke-dashoffset` 动画 + CSS `@keyframes` 实现数据条/饼图入场绘制效果
- **推荐策略**：`transform` + `opacity` 是仅有的两个不触发布局重排的动画属性，所有高频动画应限定在这两者
- 缓动函数趋势：从 `ease-in-out` 转向 `cubic-bezier(0.34, 1.56, 0.64, 1)` 类「弹性」缓动

### 1.3 渐变背景技术（Mesh Gradient, Animated Gradient）

**趋势要点：**
- **Mesh Gradient**：多径向渐变叠加模拟「网格渐变」，2025 年被 Stripe、Linear 等产品广泛采用
- **Animated Gradient**：`background-size: 200% 200%` + `@keyframes gradient-shift` 实现缓慢流动的渐变背景，适用于欢迎横幅
- **深色面板渐变**：侧边栏等深色区域使用 `linear-gradient(180deg, #082f49, #0c4a6e)` 的纵向渐变，比纯色更有层次感
- **渐变边框**技术：`border-image` 或 `padding + mask` 实现渐变描边，替代传统的纯色 border
- **性能优化**：静态渐变用 CSS 直接渲染；动态渐变用 `@property` + `background-image` 而非 JS

### 1.4 深色/浅色主题切换方案

**趋势要点：**
- **CSS 变量驱动**：所有颜色通过 `:root` 和 `:root.dark` 定义的 CSS 自定义属性管理，切换时只改变量值
- **Tailwind v4 方案**：利用 `@custom-variant dark` + `data-theme` 属性，或 `darkMode: 'class'` 经典方案
- **过渡动画**：主题切换时加 `transition: background-color 0.3s, color 0.3s` 避免硬切闪烁
- **持久化**：`localStorage` 存储用户偏好 + `prefers-color-scheme` 作为初始默认值
- **推荐方案**：`data-theme="light|dark"` 属性挂在 `<html>` 上，所有主题色用 CSS 变量

### 1.5 现代配色方案趋势

**趋势要点：**
- **科技蓝仍为主流**：Linear (#5e6ad2)、Stripe (#635bff)、Vercel (blue-600) 等均采用蓝色系，但偏向更深的「海洋蓝/午夜蓝」基调
- **双色温方案**：冷色主色 + 暖色点缀（金/橙），形成视觉张力，2025-2026 年应用广泛
- **色彩饱和度降低**：从 `#0ea5e9`（sky-500）等高饱和度转向 `#0284c7`（sky-600）等更深沉的色调，减少视觉疲劳
- **语义色体系化**：success（emerald）、warning（amber/gold）、danger（rose）、info（sky）形成标准的语义色板
- **深色模式**：不使用纯黑 `#000`，而是 `#0f172a`（slate-900）等带有色相的深色

---

## 2. 配色方案（HEX 色值）

### 2.1 主色系 — 如意蓝（Ruyi Blue）

保持现有 ruyi 色系不变，新增功能色和语义色：

| Token | HEX | 用途 |
|-------|-----|------|
| `ruyi-50` | `#f0f9ff` | 背景浅色、hover 态 |
| `ruyi-100` | `#e0f2fe` | 标签背景、选中态浅 |
| `ruyi-200` | `#bae6fd` | 边框浅色 |
| `ruyi-300` | `#7dd3fc` | 图表色、辅助色 |
| `ruyi-400` | `#38bdf8` | 图标、链接 hover |
| `ruyi-500` | `#0ea5e9` | 主操作色、主图标 |
| `ruyi-600` | `#0284c7` | 按钮、强调元素 |
| `ruyi-700` | `#0369a1` | 按钮 hover |
| `ruyi-800` | `#075985` | 深色区域文字 |
| `ruyi-900` | `#0c4a6e` | 侧边栏渐变中段 |
| `ruyi-950` | `#082f49` | 侧边栏渐变起点、最深色 |

### 2.2 中性色系 — 墨色（Ink）

保持现有 ink 色系，用于文本和背景的层次区分：

| Token | HEX | 用途 |
|-------|-----|------|
| `ink-50` | `#f8fafc` | 页面背景 |
| `ink-100` | `#f1f5f9` | 卡片间隙、分割浅 |
| `ink-200` | `#e2e8f0` | 边框 |
| `ink-300` | `#cbd5e1` | 次级图标、禁用 |
| `ink-400` | `#94a3b8` | 占位符、标签 |
| `ink-500` | `#64748b` | 次级文本 |
| `ink-600` | `#475569` | 正文 |
| `ink-700` | `#334155` | 标题 |
| `ink-800` | `#1e293b` | 主标题 |
| `ink-900` | `#0f172a` | 深色模式背景 |
| `ink-950` | `#020617` | 最深底色 |

### 2.3 点缀色系 — 如意金（Gold）

| Token | HEX | 用途 |
|-------|-----|------|
| `gold-100` | `#fef9c3` | 标签背景 |
| `gold-200` | `#fef08a` | 高亮 |
| `gold-300` | `#fde047` | 活跃菜单文字 |
| `gold-400` | `#facc15` | 活跃指示条、徽章 |
| `gold-500` | `#eab308` | 强调图标 |
| `gold-600` | `#ca8a04` | 按钮 hover |

### 2.4 语义色 — 新增

| Token | HEX | 用途 |
|-------|-----|------|
| `success-500` | `#22c55e` | 成功状态、增长趋势 |
| `success-bg` | `#dcfce7` | 成功标签背景 |
| `warning-500` | `#f59e0b` | 警告状态 |
| `warning-bg` | `#fef3c7` | 警告标签背景 |
| `danger-500` | `#f43f5e` | 错误状态、下降趋势 |
| `danger-bg` | `#ffe4e6` | 错误标签背景 |
| `info-500` | `#0ea5e9` | 信息提示（复用 ruyi-500） |

### 2.5 深色模式色板

| Token | 浅色模式 | 深色模式 | 用途 |
|-------|----------|----------|------|
| `--bg-base` | `#f8fafc` (ink-50) | `#0f172a` (ink-900) | 页面背景 |
| `--bg-surface` | `#ffffff` | `#1e293b` (ink-800) | 卡片背景 |
| `--bg-elevated` | `#ffffff` | `#334155` (ink-700) | 弹窗/悬浮层 |
| `--text-primary` | `#1e293b` (ink-800) | `#f1f5f9` (ink-100) | 主文本 |
| `--text-secondary` | `#64748b` (ink-500) | `#94a3b8` (ink-400) | 次级文本 |
| `--text-tertiary` | `#94a3b8` (ink-400) | `#64748b` (ink-500) | 辅助文本 |
| `--border-default` | `#e2e8f0` (ink-200) | `#334155` (ink-700) | 默认边框 |
| `--border-subtle` | `#f1f5f9` (ink-100) | `#1e293b` (ink-800) | 弱边框 |

---

## 3. 玻璃拟态 CSS 实现参数

### 3.1 基础玻璃效果类（添加到 `index.css` 的 `@layer components`）

#### 浅色模式下 — 用于 Header、悬浮卡片、搜索框

```css
@layer components {
  /* 玻璃面板 — 浅色模式 */
  .glass-light {
    background: rgba(255, 255, 255, 0.72);
    backdrop-filter: blur(16px) saturate(180%);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.6);
    box-shadow:
      0 1px 0 0 rgba(255, 255, 255, 0.5) inset,   /* 顶部内高光 */
      0 4px 24px -8px rgba(0, 0, 0, 0.12);          /* 外投影 */
  }

  /* 玻璃面板 — 深色侧边栏区域 */
  .glass-dark {
    background: rgba(12, 74, 110, 0.42);          /* ruyi-900 with opacity */
    backdrop-filter: blur(20px) saturate(160%);
    -webkit-backdrop-filter: blur(20px) saturate(160%);
    border: 1px solid rgba(125, 211, 252, 0.15);   /* ruyi-300 with low opacity */
    box-shadow:
      0 1px 0 0 rgba(186, 230, 253, 0.1) inset,    /* 顶部蓝色高光 */
      0 4px 20px -6px rgba(0, 0, 0, 0.4);           /* 外投影 */
  }

  /* 玻璃卡片 — 强调态（悬浮/选中时） */
  .glass-card {
    background: rgba(255, 255, 255, 0.65);
    backdrop-filter: blur(12px) saturate(160%);
    -webkit-backdrop-filter: blur(12px) saturate(160%);
    border: 1px solid rgba(255, 255, 255, 0.5);
    box-shadow:
      0 1px 0 0 rgba(255, 255, 255, 0.6) inset,
      0 2px 12px -4px rgba(2, 132, 199, 0.1);
    transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .glass-card:hover {
    background: rgba(255, 255, 255, 0.78);
    box-shadow:
      0 1px 0 0 rgba(255, 255, 255, 0.7) inset,
      0 8px 32px -8px rgba(2, 132, 199, 0.2);
    transform: translateY(-2px);
  }

  /* 玻璃徽章 — 用于小元素（按钮、标签、图标容器） */
  .glass-pill {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(8px) saturate(140%);
    -webkit-backdrop-filter: blur(8px) saturate(140%);
    border: 1px solid rgba(255, 255, 255, 0.25);
  }
}
```

#### 深色模式下 — 自动适配

```css
@layer components {
  [data-theme="dark"] .glass-light {
    background: rgba(30, 41, 59, 0.72);            /* ink-800 */
    border: 1px solid rgba(148, 163, 184, 0.15);
    box-shadow:
      0 1px 0 0 rgba(148, 163, 184, 0.08) inset,
      0 4px 24px -8px rgba(0, 0, 0, 0.4);
  }

  [data-theme="dark"] .glass-card {
    background: rgba(30, 41, 59, 0.60);
    border: 1px solid rgba(148, 163, 184, 0.12);
    box-shadow:
      0 1px 0 0 rgba(148, 163, 184, 0.06) inset,
      0 2px 12px -4px rgba(0, 0, 0, 0.3);
  }

  [data-theme="dark"] .glass-card:hover {
    background: rgba(51, 65, 85, 0.70);            /* ink-700 */
    box-shadow:
      0 1px 0 0 rgba(148, 163, 184, 0.1) inset,
      0 8px 32px -8px rgba(14, 165, 233, 0.15);
  }
}
```

### 3.2 性能降级方案

```css
/* 用户偏好减少动画时，关闭 backdrop-filter 降级为实色 */
@media (prefers-reduced-motion: reduce) {
  .glass-light,
  .glass-dark,
  .glass-card,
  .glass-pill {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
  .glass-light { background: rgba(255, 255, 255, 0.95); }
  .glass-dark { background: rgba(12, 74, 110, 0.95); }
  .glass-card { background: rgba(255, 255, 255, 0.95); }
}
```

### 3.3 各组件应用建议

| 组件 | 玻璃类 | 参数说明 |
|------|--------|----------|
| Header | `glass-light` | blur(16px), 72% 白底，顶部固定时透出滚动内容 |
| Sidebar Logo 区 | `glass-dark` | blur(20px), 42% 深蓝底，叠在侧边栏渐变上 |
| StatCard | `glass-card` | blur(12px), hover 时背景透明度提升 |
| 欢迎横幅 | `glass-dark` | 叠在渐变背景上，增强科技感 |
| 搜索框 | 基础 glass + `focus:ring` | 保留现有 focus 态，增加 backdrop-blur |
| 通知/用户头像 | `glass-pill` | 小圆角容器内使用 |
| 模态框（未来） | `glass-light` | 弹窗背景用玻璃质感 |

### 3.4 渐变光泽边框技术

```css
@layer components {
  /* 渐变发光边框 — 用于活跃菜单项、强调卡片 */
  .glow-border {
    position: relative;
  }
  .glow-border::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(135deg, rgba(14, 165, 233, 0.4), rgba(250, 204, 21, 0.2));
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
}
```

---

## 4. 3D 动画交互建议

### 4.1 卡片悬停 3D 效果（StatCard / 图表卡片）

```css
@layer components {
  /* 3D 透视容器 — 包裹需要 3D 效果的区域 */
  .perspective-1000 {
    perspective: 1000px;
  }

  /* 卡片 3D 悬停效果 */
  .card-3d {
    transform-style: preserve-3d;
    transition:
      transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
      box-shadow 0.4s ease;
  }
  .card-3d:hover {
    transform: translateY(-6px) scale(1.015);
    box-shadow:
      0 20px 40px -12px rgba(2, 132, 199, 0.25),
      0 1px 0 0 rgba(255, 255, 255, 0.6) inset;
  }

  /* 卡片内元素浮起 — 配合卡片 3D 效果 */
  .card-3d:hover .card-3d-float {
    transform: translateZ(30px);
  }
}
```

**StatCard 组件改造建议：**

```tsx
// StatCard 外层包裹
<div className="perspective-1000">
  <div className="card-3d glass-card rounded-xl p-5">
    {/* 图标容器浮起 */}
    <div className="card-3d-float w-11 h-11 rounded-xl ..."
         style={{ transition: 'transform 0.4s ease' }}>
      <Icon name={data.icon} className="text-2xl" />
    </div>
    {/* ... 其他内容 */}
  </div>
</div>
```

### 4.2 页面切换动画

**方案 A：View Transitions API（推荐 — 原生、零依赖）**

```css
@layer base {
  @supports (view-transition-name: none) {
    ::view-transition-old(root) {
      animation: 0.3s ease-out both fade-out;
    }
    ::view-transition-new(root) {
      animation: 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both slide-in;
    }
  }
}

@keyframes fade-out {
  to { opacity: 0; transform: translateY(-8px); }
}

@keyframes slide-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
```

在路由切换处启用：
```tsx
// 使用 startViewTransition 包装路由变化
// React Router v7 的 useNavigate 或 NavLink onClick 中
import { useLocation } from 'react-router-dom';

// 在 Layout 中包裹 Outlet
<main className="flex-1 overflow-y-auto ruyi-scrollbar p-6">
  <div key={location.pathname} className="page-enter">
    <Outlet />
  </div>
</main>
```

```css
@layer components {
  .page-enter {
    animation: page-enter 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  @keyframes page-enter {
    from {
      opacity: 0;
      transform: translateY(16px) scale(0.99);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
}
```

**方案 B：CSS-only 方案（当前推荐 — 无需额外依赖）**

在 `Layout` 的 `<main>` 中给 `Outlet` 加上 `key={location.pathname}` 触发 React 重挂载，配合 CSS 动画类实现过渡。

### 4.3 数据图表入场动画

#### 柱状图（SimpleBarChart）

```css
@layer components {
  /* 柱状图柱子入场动画 */
  .chart-bar-enter {
    transform-origin: bottom;
    animation: bar-grow 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  @keyframes bar-grow {
    from {
      transform: scaleY(0);
      opacity: 0;
    }
    to {
      transform: scaleY(1);
      opacity: 1;
    }
  }
}
```

在 SimpleBarChart 中，每个柱子加入 `animation-delay`：
```tsx
<div
  className={`chart-bar-enter ${...}`}
  style={{
    height: `${heightPercent}%`,
    animationDelay: `${index * 80}ms`,  // 依次入场
  }}
/>
```

#### 饼图（SimplePieChart）

```css
@layer components {
  .chart-pie-enter {
    transform-origin: center;
    animation: pie-draw 1s ease-out both;
  }
  @keyframes pie-draw {
    from {
      opacity: 0;
      transform: scale(0.6) rotate(-30deg);
    }
    to {
      opacity: 1;
      transform: scale(1) rotate(0deg);
    }
  }

  /* 饼图扇区悬停 3D 浮起 */
  .pie-slice {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    transform-origin: center;
  }
  .pie-slice:hover {
    transform: scale(1.06);
  }
}
```

### 4.4 数据加载骨架屏

替换现有的 spinner 加载为骨架屏：

```tsx
function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* 横幅骨架 */}
      <div className="h-28 rounded-2xl shimmer-bg" />
      {/* 统计卡片骨架 */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {[0,1,2,3].map(i => (
          <div key={i} className="h-32 rounded-xl shimmer-bg" />
        ))}
      </div>
      {/* 图表骨架 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 h-80 rounded-xl shimmer-bg" />
        <div className="h-80 rounded-xl shimmer-bg" />
      </div>
    </div>
  );
}
```

```css
@layer components {
  .shimmer-bg {
    background: linear-gradient(
      90deg,
      rgba(241, 245, 249, 0.4) 25%,
      rgba(226, 232, 240, 0.6) 50%,
      rgba(241, 245, 249, 0.4) 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s ease-in-out infinite;
  }
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  [data-theme="dark"] .shimmer-bg {
    background: linear-gradient(
      90deg,
      rgba(30, 41, 59, 0.4) 25%,
      rgba(51, 65, 85, 0.6) 50%,
      rgba(30, 41, 59, 0.4) 75%
    );
    background-size: 200% 100%;
  }
}
```

### 4.5 侧边栏菜单项 3D 滑入指示器

```css
@layer components {
  /* 菜单项活跃态指示器 — 左侧金色条带动画 */
  .nav-indicator {
    position: relative;
  }
  .nav-indicator::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%) scaleY(0);
    width: 3px;
    height: 60%;
    background: linear-gradient(180deg, #facc15, #eab308);
    border-radius: 0 3px 3px 0;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    box-shadow: 0 0 8px rgba(250, 204, 21, 0.5);
  }
  .nav-indicator.active::before {
    transform: translateY(-50%) scaleY(1);
  }
}
```

---

## 5. 渐变背景方案

### 5.1 侧边栏 — 深色纵向渐变 + Mesh 光点

**CSS 实现：**

```css
@layer components {
  .sidebar-gradient {
    background:
      /* Mesh 光点 — 蓝色光斑 */
      radial-gradient(ellipse at 70% 0%, rgba(14, 165, 233, 0.15) 0%, transparent 50%),
      radial-gradient(ellipse at 30% 100%, rgba(7, 89, 133, 0.3) 0%, transparent 50%),
      /* 主纵向渐变 */
      linear-gradient(180deg, #082f49 0%, #0c4a6e 60%, #075985 100%);
  }
}
```

在 `tailwind.config.js` 中添加（或保留现有 `bg-ruyi-gradient` 做横幅用）：

```js
backgroundImage: {
  'ruyi-gradient': 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)',
  'sidebar-gradient': 'linear-gradient(180deg, #082f49 0%, #0c4a6e 60%, #075985 100%)',
  'card-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(240,249,255,0.6) 100%)',
  // Mesh 渐变 — 用于欢迎横幅
  'mesh-ruyi': `
    radial-gradient(at 0% 0%, rgba(14, 165, 233, 0.4) 0px, transparent 50%),
    radial-gradient(at 100% 0%, rgba(250, 204, 21, 0.15) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(7, 89, 133, 0.4) 0px, transparent 50%),
    radial-gradient(at 0% 100%, rgba(2, 132, 199, 0.3) 0px, transparent 50%),
    linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)
  `,
}
```

### 5.2 头部 — 玻璃质感 + 底部光带

```css
@layer components {
  .header-glass {
    background: rgba(255, 255, 255, 0.72);
    backdrop-filter: blur(16px) saturate(180%);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
    border-bottom: 1px solid rgba(226, 232, 240, 0.8);
    /* 底部细光带 */
    box-shadow:
      0 1px 0 0 rgba(255, 255, 255, 0.6) inset,
      0 1px 3px 0 rgba(0, 0, 0, 0.04);
  }

  /* 底部渐变光带 — 加在 header::after */
  .header-glass::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg,
      transparent 0%,
      rgba(14, 165, 233, 0.3) 30%,
      rgba(250, 204, 21, 0.2) 70%,
      transparent 100%
    );
  }

  [data-theme="dark"] .header-glass {
    background: rgba(15, 23, 42, 0.72);
    border-bottom: 1px solid rgba(51, 65, 85, 0.6);
  }
}
```

### 5.3 欢迎横幅 — 动态流动渐变

```css
@layer components {
  .welcome-banner {
    background: linear-gradient(135deg, #082f49, #0c4a6e, #0369a1, #0ea5e9);
    background-size: 300% 300%;
    animation: gradient-flow 8s ease infinite;
    position: relative;
    overflow: hidden;
  }

  @keyframes gradient-flow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  /* 横幅上的光斑装饰 — 模拟 mesh */
  .welcome-banner::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(14, 165, 233, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    animation: float-orb 6s ease-in-out infinite;
    pointer-events: none;
  }

  .welcome-banner::after {
    content: '';
    position: absolute;
    bottom: -30%;
    left: 20%;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(250, 204, 21, 0.12) 0%, transparent 70%);
    border-radius: 50%;
    animation: float-orb 8s ease-in-out infinite reverse;
    pointer-events: none;
  }

  @keyframes float-orb {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(-20px, 20px) scale(1.1); }
  }
}
```

### 5.4 内容区背景 — 微妙网格纹理（可选增强科技感）

```css
@layer base {
  /* 给内容区添加极淡的网格纹理底纹 */
  .grid-bg {
    background-color: #f8fafc;
    background-image:
      linear-gradient(rgba(14, 165, 233, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(14, 165, 233, 0.03) 1px, transparent 1px);
    background-size: 32px 32px;
  }

  [data-theme="dark"] .grid-bg {
    background-color: #0f172a;
    background-image:
      linear-gradient(rgba(14, 165, 233, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(14, 165, 233, 0.04) 1px, transparent 1px);
  }
}
```

---

## 6. 浅色/深色主题切换方案

### 6.1 CSS 变量定义

在 `index.css` 的 `@layer base` 中添加：

```css
@layer base {
  :root,
  [data-theme="light"] {
    --bg-base: #f8fafc;
    --bg-surface: #ffffff;
    --bg-elevated: #ffffff;
    --text-primary: #1e293b;
    --text-secondary: #64748b;
    --text-tertiary: #94a3b8;
    --border-default: #e2e8f0;
    --border-subtle: #f1f5f9;
    --shadow-color: 220, 40%, 50%;
    --glass-bg: rgba(255, 255, 255, 0.72);
    --glass-border: rgba(255, 255, 255, 0.6);
  }

  [data-theme="dark"] {
    --bg-base: #0f172a;
    --bg-surface: #1e293b;
    --bg-elevated: #334155;
    --text-primary: #f1f5f9;
    --text-secondary: #94a3b8;
    --text-tertiary: #64748b;
    --border-default: #334155;
    --border-subtle: #1e293b;
    --shadow-color: 220, 40%, 4%;
    --glass-bg: rgba(30, 41, 59, 0.72);
    --glass-border: rgba(148, 163, 184, 0.15);
  }

  /* 主题切换过渡动画 */
  body {
    transition:
      background-color 0.3s ease,
      color 0.3s ease;
  }
}
```

### 6.2 主题切换 Hook

创建 `src/hooks/useTheme.ts`：

```typescript
import { useState, useEffect, useCallback } from 'react';

type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    // 优先从 localStorage 读取，其次跟随系统偏好
    const saved = localStorage.getItem('theme') as Theme | null;
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme, setTheme };
}
```

### 6.3 Header 主题切换按钮改造

```tsx
import { useTheme } from '../../hooks/useTheme';

// 在 Header 组件中：
const { theme, toggleTheme } = useTheme();

<button
  onClick={toggleTheme}
  className="relative p-2 rounded-full hover:bg-ink-50 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300 transition-all hover:scale-110 active:scale-95"
  aria-label="切换主题"
>
  <Icon
    name={theme === 'light' ? 'dark_mode' : 'light_mode'}
    className="text-xl transition-transform duration-300"
  />
</button>
```

### 6.4 Tailwind v4 深色模式配置

在 `index.css` 头部添加自定义 dark 变体（Tailwind v4 方式）：

```css
@import "tailwindcss";
@config "../tailwind.config.js";

/* Tailwind v4: 用 data-theme 属性驱动 dark: 变体 */
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
```

这样在所有组件中可以直接使用 `dark:` 前缀：

```tsx
<div className="bg-white dark:bg-ink-800 text-ink-800 dark:text-ink-100">
```

---

## 7. 微交互细节建议

### 7.1 通用交互状态规范

#### 按钮类

| 状态 | 效果 | CSS |
|------|------|-----|
| `default` | 基础态 | — |
| `hover` | 上浮 2px + 阴影增强 | `transform: translateY(-2px); box-shadow: shadow-ruyi` |
| `active` | 回弹下沉 + 缩小 | `transform: translateY(0) scale(0.97)` |
| `focus-visible` | 蓝色环 | `outline: 2px solid ruyi-400; outline-offset: 2px` |
| `disabled` | 降低透明度 + 禁止光标 | `opacity: 0.5; cursor: not-allowed` |

```css
@layer components {
  /* 通用按钮交互 */
  .btn-interactive {
    transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .btn-interactive:hover {
    transform: translateY(-2px);
  }
  .btn-interactive:active {
    transform: translateY(0) scale(0.96);
  }
  .btn-interactive:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: 2px;
  }
}
```

#### 卡片类

```css
@layer components {
  .card-interactive {
    transition:
      transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
      box-shadow 0.35s ease,
      border-color 0.2s ease;
  }
  .card-interactive:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px -8px rgba(2, 132, 199, 0.18);
    border-color: rgba(14, 165, 233, 0.25);
  }
  .card-interactive:active {
    transform: translateY(-2px) scale(0.99);
  }
}
```

#### 输入框类

```css
@layer components {
  .input-interactive {
    transition: all 0.25s ease;
  }
  .input-interactive:hover {
    border-color: rgba(14, 165, 233, 0.4);
  }
  .input-interactive:focus {
    border-color: #38bdf8;
    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.15);
    outline: none;
  }
}
```

### 7.2 具体组件微交互

#### 侧边栏菜单项

```css
@layer components {
  .nav-item {
    position: relative;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .nav-item:hover {
    background: rgba(7, 89, 133, 0.6);   /* ruyi-900 */
    padding-left: 1.5rem;                 /* 文字右移效果 */
    transform: translateX(2px);
  }
  .nav-item.active {
    background: linear-gradient(90deg, rgba(14, 165, 233, 0.25), rgba(14, 165, 233, 0.05));
    border-left: 3px solid #facc15;       /* 金色左边框 */
    /* 使用 nav-indicator 类替代可实现动画 */
  }
}
```

#### 快捷入口按钮（Dashboard）

```tsx
// hover 时图标缩放 + 背景变蓝
<button className="
  flex flex-col items-center justify-center p-4 rounded-xl
  bg-ink-50 border border-transparent
  hover:bg-ruyi-50 hover:border-ruyi-200
  hover:shadow-ruyi hover:-translate-y-1
  active:scale-95
  transition-all duration-300
  group
">
  <Icon
    name={action.icon}
    className="text-2xl text-ruyi-600 mb-2
      group-hover:scale-125 group-active:scale-110
      transition-transform duration-300"
  />
  <span className="text-xs text-ink-600 group-hover:text-ruyi-700 transition-colors">
    {action.label}
  </span>
</button>
```

#### 通知项列表

```css
@layer components {
  .notice-item {
    transition: all 0.2s ease;
    border-left: 2px solid transparent;
  }
  .notice-item:hover {
    background: rgba(240, 249, 255, 0.5);    /* ruyi-50/50 */
    border-left-color: #0ea5e9;               /* ruyi-500 */
    transform: translateX(2px);
  }
}
```

#### 图表柱子 hover

```tsx
// 柱状图柱子 hover 时变宽 + tooltip 淡入
<div
  className="w-full max-w-[36px] rounded-t-lg transition-all duration-300
    group-hover:w-full
    hover:brightness-110 hover:shadow-lg"
/>
```

### 7.3 滚动行为增强

```css
@layer base {
  /* 平滑滚动 */
  html {
    scroll-behavior: smooth;
  }

  /* 滚动条美化 — 增强现有 ruyi-scrollbar */
  .ruyi-scrollbar {
    scrollbar-width: thin;
    scrollbar-color: rgba(2, 132, 199, 0.35) rgba(14, 165, 233, 0.06);
  }
}
```

### 7.4 加载动画 — 数字滚动

在 StatCard 数值展示中，可加入数字增长动画：

```tsx
// 使用简单的 requestAnimationFrame 实现数字递增
function useCountUp(target: number, duration = 1000) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf: number;
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setCurrent(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return current;
}
```

---

## 8. 字体和间距优化建议

### 8.1 字体方案

```js
// tailwind.config.js — 字体配置
fontFamily: {
  sans: [
    '"Noto Sans SC"',       // 正文 — 思源黑体（中文优先）
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    'sans-serif',
  ],
  mono: [
    '"JetBrains Mono"',     // 代码/数字 — 等宽字体
    '"Fira Code"',
    'Consolas',
    'monospace',
  ],
  display: [
    '"Noto Sans SC"',       // 标题 — 加粗思源
    'system-ui',
    'sans-serif',
  ],
}
```

### 8.2 字号体系（推荐）

| 用途 | Tailwind 类 | 像素值 | 行高 | 字重 |
|------|------------|--------|------|------|
| 大标题（页面标题） | `text-2xl` | 24px | 1.3 | `font-bold` (700) |
| 模块标题（卡片区） | `text-base` | 16px | 1.5 | `font-bold` (700) |
| 正文 | `text-sm` | 14px | 1.6 | `font-normal` (400) |
| 辅助文字 | `text-xs` | 12px | 1.5 | `font-normal` (400) |
| 数据数值（大） | `text-2xl` | 24px | 1.2 | `font-bold` (700) + `tracking-tight` |
| 数据标签 | `text-sm` | 14px | 1.5 | `font-medium` (500) |
| 图表标签 | `text-[11px]` | 11px | 1.4 | `font-normal` (400) |
| 微标签/徽章 | `text-[10px]` | 10px | 1.4 | `font-medium` (500) + `tracking-wider` |

### 8.3 字重使用规范

- **700 (bold)**：页面标题、模块标题、数据数值
- **600 (semibold)**：按钮文字、活跃菜单项、强调标签
- **500 (medium)**：次级标题、数据标签、面包屑当前页
- **400 (normal)**：正文、辅助文字、图表标签

### 8.4 字间距

```css
/* 全局微调字间距 — 让中文字体更舒适 */
body {
  letter-spacing: 0.01em;
}

/* 大标题紧凑字距 */
h1, h2, .text-display {
  letter-spacing: -0.02em;
}

/* 英文标签/徽章加宽字距 */
.tracking-label {
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
```

### 8.5 间距系统（8px 基准网格）

统一使用 **8px 基准网格**，Tailwind 已内置（`p-2=8px`, `p-3=12px`, `p-4=16px`, `p-5=20px`, `p-6=24px`）。

| 场景 | 推荐间距 | Tailwind |
|------|----------|----------|
| 页面内边距（内容区） | 24px | `p-6` |
| 卡片内边距 | 20px | `p-5` |
| 卡片间距（grid gap） | 20px | `gap-5` |
| 组件内元素间距 | 12px-16px | `gap-3` / `gap-4` |
| 模块区块间距 | 24px | `space-y-6` |
| 按钮 padding | 8px 16px | `px-4 py-2` |
| 表单项间距 | 16px | `space-y-4` |
| 列表项间距 | 8px | `space-y-2` |
| 图标与文字间距 | 8px-12px | `mr-2` / `mr-3` |

### 8.6 圆角体系

```js
// tailwind.config.js
borderRadius: {
  'none': '0',
  'sm': '0.375rem',     // 6px — 小按钮、徽章
  'DEFAULT': '0.5rem',  // 8px — 输入框、小卡片
  'md': '0.625rem',     // 10px
  'lg': '0.75rem',     // 12px — 中型卡片
  'xl': '1rem',        // 16px — 大卡片、面板
  '2xl': '1.25rem',    // 20px — 横幅、特殊容器
  '3xl': '1.5rem',     // 24px
  'full': '9999px',    // 圆形 — 头像、药丸按钮
}
```

---

## 9. Tailwind 配置变更汇总

以下是 `tailwind.config.js` 的完整更新建议（合并到现有配置）：

```js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['selector', '[data-theme="dark"]'],  // Tailwind v4 data 属性模式
  theme: {
    extend: {
      colors: {
        ruyi: {
          50: '#f0f9ff',  100: '#e0f2fe',  200: '#bae6fd',
          300: '#7dd3fc', 400: '#38bdf8',  500: '#0ea5e9',
          600: '#0284c7', 700: '#0369a1',  800: '#075985',
          900: '#0c4a6e', 950: '#082f49',
        },
        ink: {
          50: '#f8fafc',  100: '#f1f5f9',  200: '#e2e8f0',
          300: '#cbd5e1', 400: '#94a3b8',  500: '#64748b',
          600: '#475569', 700: '#334155',  800: '#1e293b',
          900: '#0f172a', 950: '#020617',
        },
        gold: {
          100: '#fef9c3', 200: '#fef08a', 300: '#fde047',
          400: '#facc15', 500: '#eab308', 600: '#ca8a04',
        },
        // 语义色
        success: { 50: '#f0fdf4', 100: '#dcfce7', 500: '#22c55e', 600: '#16a34a' },
        warning: { 50: '#fffbeb', 100: '#fef3c7', 500: '#f59e0b', 600: '#d97706' },
        danger:  { 50: '#fff1f2', 100: '#ffe4e6', 500: '#f43f5e', 600: '#e11d48' },
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'ruyi': '0 4px 20px -4px rgba(2, 132, 199, 0.25)',
        'ruyi-lg': '0 12px 28px -8px rgba(2, 132, 199, 0.18)',
        'glow': '0 0 24px rgba(14, 165, 233, 0.35)',
        'glow-gold': '0 0 16px rgba(250, 204, 21, 0.4)',
        'card-hover': '0 20px 40px -12px rgba(2, 132, 199, 0.25)',
      },
      backgroundImage: {
        'ruyi-gradient': 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)',
        'sidebar-gradient': 'linear-gradient(180deg, #082f49 0%, #0c4a6e 60%, #075985 100%)',
        'card-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(240,249,255,0.6) 100%)',
        'mesh-ruyi': `radial-gradient(at 0% 0%, rgba(14, 165, 233, 0.4) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(250, 204, 21, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(7, 89, 133, 0.4) 0px, transparent 50%), radial-gradient(at 0% 100%, rgba(2, 132, 199, 0.3) 0px, transparent 50%), linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0ea5e9 100%)`,
      },
      animation: {
        'shimmer': 'shimmer 1.5s ease-in-out infinite',
        'gradient-flow': 'gradient-flow 8s ease infinite',
        'float-orb': 'float-orb 6s ease-in-out infinite',
        'bar-grow': 'bar-grow 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'pie-draw': 'pie-draw 1s ease-out both',
        'page-enter': 'page-enter 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'gradient-flow': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float-orb': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-20px, 20px) scale(1.1)' },
        },
        'bar-grow': {
          from: { transform: 'scaleY(0)', opacity: '0' },
          to: { transform: 'scaleY(1)', opacity: '1' },
        },
        'pie-draw': {
          from: { opacity: '0', transform: 'scale(0.6) rotate(-30deg)' },
          to: { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
        'page-enter': {
          from: { opacity: '0', transform: 'translateY(16px) scale(0.99)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
```

### `index.css` 完整更新建议

```css
@import "tailwindcss";
@config "../tailwind.config.js";

/* Tailwind v4: data-theme 驱动深色模式 */
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

@layer base {
  html, body, #root {
    @apply h-full w-full m-0 p-0 overflow-hidden;
  }

  body {
    @apply font-sans text-ink-800 bg-ink-50 antialiased;
    letter-spacing: 0.01em;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  html {
    scroll-behavior: smooth;
  }

  /* CSS 变量 — 主题色 */
  :root, [data-theme="light"] {
    --bg-base: #f8fafc;
    --bg-surface: #ffffff;
    --bg-elevated: #ffffff;
    --text-primary: #1e293b;
    --text-secondary: #64748b;
    --text-tertiary: #94a3b8;
    --border-default: #e2e8f0;
    --border-subtle: #f1f5f9;
    --glass-bg: rgba(255, 255, 255, 0.72);
    --glass-border: rgba(255, 255, 255, 0.6);
  }

  [data-theme="dark"] {
    --bg-base: #0f172a;
    --bg-surface: #1e293b;
    --bg-elevated: #334155;
    --text-primary: #f1f5f9;
    --text-secondary: #94a3b8;
    --text-tertiary: #64748b;
    --border-default: #334155;
    --border-subtle: #1e293b;
    --glass-bg: rgba(30, 41, 59, 0.72);
    --glass-border: rgba(148, 163, 184, 0.15);
  }

  [data-theme="dark"] body {
    @apply bg-ink-900 text-ink-100;
  }
}

@layer components {
  /* === 滚动条 === */
  .ruyi-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
  .ruyi-scrollbar::-webkit-scrollbar-track { background: rgba(14, 165, 233, 0.06); border-radius: 3px; }
  .ruyi-scrollbar::-webkit-scrollbar-thumb { background: rgba(2, 132, 199, 0.35); border-radius: 3px; }
  .ruyi-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(2, 132, 199, 0.55); }
  .ruyi-scrollbar { scrollbar-width: thin; scrollbar-color: rgba(2, 132, 199, 0.35) rgba(14, 165, 233, 0.06); }

  /* === 玻璃效果 === */
  .glass-light {
    background: rgba(255, 255, 255, 0.72);
    backdrop-filter: blur(16px) saturate(180%);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.6);
    box-shadow: 0 1px 0 0 rgba(255, 255, 255, 0.5) inset, 0 4px 24px -8px rgba(0, 0, 0, 0.12);
  }

  .glass-dark {
    background: rgba(12, 74, 110, 0.42);
    backdrop-filter: blur(20px) saturate(160%);
    -webkit-backdrop-filter: blur(20px) saturate(160%);
    border: 1px solid rgba(125, 211, 252, 0.15);
    box-shadow: 0 1px 0 0 rgba(186, 230, 253, 0.1) inset, 0 4px 20px -6px rgba(0, 0, 0, 0.4);
  }

  .glass-card {
    background: rgba(255, 255, 255, 0.65);
    backdrop-filter: blur(12px) saturate(160%);
    -webkit-backdrop-filter: blur(12px) saturate(160%);
    border: 1px solid rgba(255, 255, 255, 0.5);
    box-shadow: 0 1px 0 0 rgba(255, 255, 255, 0.6) inset, 0 2px 12px -4px rgba(2, 132, 199, 0.1);
    transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .glass-card:hover {
    background: rgba(255, 255, 255, 0.78);
    box-shadow: 0 1px 0 0 rgba(255, 255, 255, 0.7) inset, 0 8px 32px -8px rgba(2, 132, 199, 0.2);
    transform: translateY(-2px);
  }

  .glass-pill {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(8px) saturate(140%);
    -webkit-backdrop-filter: blur(8px) saturate(140%);
    border: 1px solid rgba(255, 255, 255, 0.25);
  }

  [data-theme="dark"] .glass-light {
    background: rgba(30, 41, 59, 0.72);
    border: 1px solid rgba(148, 163, 184, 0.15);
    box-shadow: 0 1px 0 0 rgba(148, 163, 184, 0.08) inset, 0 4px 24px -8px rgba(0, 0, 0, 0.4);
  }
  [data-theme="dark"] .glass-card {
    background: rgba(30, 41, 59, 0.60);
    border: 1px solid rgba(148, 163, 184, 0.12);
    box-shadow: 0 1px 0 0 rgba(148, 163, 184, 0.06) inset, 0 2px 12px -4px rgba(0, 0, 0, 0.3);
  }
  [data-theme="dark"] .glass-card:hover {
    background: rgba(51, 65, 85, 0.70);
    box-shadow: 0 1px 0 0 rgba(148, 163, 184, 0.1) inset, 0 8px 32px -8px rgba(14, 165, 233, 0.15);
  }

  /* === 3D 效果 === */
  .perspective-1000 { perspective: 1000px; }
  .card-3d {
    transform-style: preserve-3d;
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease;
  }
  .card-3d:hover {
    transform: translateY(-6px) scale(1.015);
    box-shadow: 0 20px 40px -12px rgba(2, 132, 199, 0.25), 0 1px 0 0 rgba(255, 255, 255, 0.6) inset;
  }

  /* === 交互态 === */
  .card-interactive {
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.2s ease;
  }
  .card-interactive:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px -8px rgba(2, 132, 199, 0.18);
    border-color: rgba(14, 165, 233, 0.25);
  }
  .card-interactive:active {
    transform: translateY(-2px) scale(0.99);
  }

  /* === 渐变背景 === */
  .welcome-banner {
    background: linear-gradient(135deg, #082f49, #0c4a6e, #0369a1, #0ea5e9);
    background-size: 300% 300%;
    animation: gradient-flow 8s ease infinite;
    position: relative;
    overflow: hidden;
  }
  .welcome-banner::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(14, 165, 233, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    animation: float-orb 6s ease-in-out infinite;
    pointer-events: none;
  }
  .welcome-banner::after {
    content: '';
    position: absolute;
    bottom: -30%;
    left: 20%;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(250, 204, 21, 0.12) 0%, transparent 70%);
    border-radius: 50%;
    animation: float-orb 8s ease-in-out infinite reverse;
    pointer-events: none;
  }

  .sidebar-gradient {
    background:
      radial-gradient(ellipse at 70% 0%, rgba(14, 165, 233, 0.15) 0%, transparent 50%),
      radial-gradient(ellipse at 30% 100%, rgba(7, 89, 133, 0.3) 0%, transparent 50%),
      linear-gradient(180deg, #082f49 0%, #0c4a6e 60%, #075985 100%);
  }

  .header-glass {
    background: rgba(255, 255, 255, 0.72);
    backdrop-filter: blur(16px) saturate(180%);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
    border-bottom: 1px solid rgba(226, 232, 240, 0.8);
    box-shadow: 0 1px 0 0 rgba(255, 255, 255, 0.6) inset, 0 1px 3px 0 rgba(0, 0, 0, 0.04);
    position: relative;
  }
  .header-glass::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent 0%, rgba(14, 165, 233, 0.3) 30%, rgba(250, 204, 21, 0.2) 70%, transparent 100%);
  }

  /* === 骨架屏 === */
  .shimmer-bg {
    background: linear-gradient(90deg, rgba(241, 245, 249, 0.4) 25%, rgba(226, 232, 240, 0.6) 50%, rgba(241, 245, 249, 0.4) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s ease-in-out infinite;
  }
  [data-theme="dark"] .shimmer-bg {
    background: linear-gradient(90deg, rgba(30, 41, 59, 0.4) 25%, rgba(51, 65, 85, 0.6) 50%, rgba(30, 41, 59, 0.4) 75%);
    background-size: 200% 100%;
  }

  /* === 页面切换 === */
  .page-enter {
    animation: page-enter 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  /* === 网格背景纹理 === */
  .grid-bg {
    background-color: #f8fafc;
    background-image:
      linear-gradient(rgba(14, 165, 233, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(14, 165, 233, 0.03) 1px, transparent 1px);
    background-size: 32px 32px;
  }
  [data-theme="dark"] .grid-bg {
    background-color: #0f172a;
    background-image:
      linear-gradient(rgba(14, 165, 233, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(14, 165, 233, 0.04) 1px, transparent 1px);
  }
}

/* === 无障碍降级 === */
@media (prefers-reduced-motion: reduce) {
  .glass-light, .glass-dark, .glass-card, .glass-pill {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
  .glass-light { background: rgba(255, 255, 255, 0.95); }
  .glass-dark { background: rgba(12, 74, 110, 0.95); }
  .glass-card { background: rgba(255, 255, 255, 0.95); }
  .welcome-banner { animation: none; }
  .welcome-banner::before, .welcome-banner::after { animation: none; }
}
```

---

## 10. 组件级落地清单

以下是各组件需要做的具体改动，按优先级排序：

### P0 — 立即实施（视觉提升最大）

| 组件 | 改动 | 涉及文件 |
|------|------|----------|
| **侧边栏** | 添加 `sidebar-gradient` 渐变背景 + 菜单项 `nav-item` 悬停动效 | `Sidebar/index.tsx` |
| **头部** | 替换为 `header-glass` 玻璃效果 | `Header/index.tsx` |
| **欢迎横幅** | 替换为 `welcome-banner` 动态渐变 + 浮动光斑 | `Dashboard/index.tsx` |
| **StatCard** | 添加 `perspective-1000` + `card-3d` + `glass-card` | `StatCard/index.tsx` |
| **内容区** | 添加 `grid-bg` 网格纹理底纹 + `page-enter` 页面切换动画 | `Layout/index.tsx` |

### P1 — 增强体验

| 组件 | 改动 | 涉及文件 |
|------|------|----------|
| **柱状图** | 柱子入场动画 `bar-grow` + stagger delay | `SimpleBarChart/index.tsx` |
| **饼图** | 入场动画 `pie-draw` + 扇区 hover 浮起 | `SimplePieChart/index.tsx` |
| **加载态** | spinner 替换为骨架屏 `shimmer-bg` | `Dashboard/index.tsx` |
| **快捷入口** | hover 上浮 + 图标缩放增强 | `Dashboard/index.tsx` |
| **通知列表** | hover 左边框高亮 + 横移 | `Dashboard/index.tsx` |

### P2 — 完善功能

| 组件 | 改动 | 涉及文件 |
|------|------|----------|
| **主题切换** | 创建 `useTheme` hook + 头部切换按钮功能化 | 新建 `hooks/useTheme.ts` + `Header/index.tsx` |
| **深色模式** | 全组件添加 `dark:` 前缀适配 | 所有组件 |
| **数字动画** | StatCard 数值 CountUp 动画 | `StatCard/index.tsx` |
| **搜索框** | 玻璃质感 + focus 扩展动画增强 | `Header/index.tsx` |
| **Placeholder** | 玻璃卡片 + 3D 图标 | `Placeholder/index.tsx` |

---

## 附录：CSS 3D Transform 速查

```css
/* 基础 3D 设置 */
.parent { perspective: 1000px; }
.child { transform-style: preserve-3d; }

/* X 轴翻转 — 卡片翻转效果 */
.transform-tilt-x { transform: rotateX(15deg); }

/* Y 轴翻转 — 侧边栏 3D 推入 */
.transform-tilt-y { transform: rotateY(15deg); }

/* Z 轴缩放 — 弹性回弹 */
.transform-bounce {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.transform-bounce:hover { transform: scale(1.05); }

/* 层次浮起 — 用于卡片内不同元素的视差 */
.float-near { transform: translateZ(30px); }
.float-mid  { transform: translateZ(20px); }
.float-far  { transform: translateZ(10px); }
```

---

> **设计哲学**：克制使用玻璃拟态（仅在 Header / 侧边栏 Logo / 欢迎横幅 / 卡片 hover），保证内容区可读性优先；3D 交互以「轻触即响应」为核心，hover 位移不超过 6px，避免过度炫技影响效率。渐变背景用于深色区域营造空间感，浅色内容区保持纯净。所有动画尊重 `prefers-reduced-motion` 无障碍偏好。

---

*文档结束 — 可直接按照第 9 节配置变更和第 10 节组件清单进入代码实现阶段。*
