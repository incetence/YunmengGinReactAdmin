# 前端动效与 3D 交互实现方案

> 针对 React 19 + TypeScript + Tailwind CSS v4 + react-router-dom v7 技术栈
> 目标：美观、大气、现代化、科技感，保持性能，不过度复杂

---

## 目录

1. [技术选型决策](#1-技术选型决策)
2. [页面切换动画](#2-页面切换动画)
3. [卡片 3D 悬停效果](#3-卡片-3d-悬停效果)
4. [数据加载动画（骨架屏 vs Spinner）](#4-数据加载动画骨架屏-vs-spinner)
5. [列表项入场动画（Stagger）](#5-列表项入场动画stagger)
6. [数字递增动画（计数器）](#6-数字递增动画计数器)
7. [背景粒子/光效动画（纯 CSS）](#7-背景粒子光效动画纯-css)
8. [Tailwind v4 自定义动画 Keyframes 配置](#8-tailwind-v4-自定义动画-keyframes-配置)
9. [落地集成步骤](#9-落地集成步骤)

---

## 1. 技术选型决策

### framer-motion vs 纯 CSS 决策矩阵

| 场景 | 推荐方案 | 理由 |
|------|----------|------|
| 页面切换路由动画 | **framer-motion** | 需要在 Outlet 卸载/挂载间做 exit 动画，纯 CSS 难以处理卸载时机 |
| 卡片 3D 悬停 | **纯 CSS + React 事件** | 鼠标跟踪需要 JS 读坐标，但 transform 用 CSS 即可，无需库 |
| 骨架屏加载 | **纯 CSS** | shimmer 动画用 CSS keyframes 最轻量 |
| 列表 stagger 入场 | **framer-motion** 或 **CSS** | framer-motion 的 stagger 更精确；CSS 方案零依赖，二选一 |
| 数字递增 | **纯 React Hook** | requestAnimationFrame 自实现，无依赖 |
| 背景粒子/光效 | **纯 CSS** | 不依赖 canvas/particles.js，performance 友好 |

**结论**：安装 `framer-motion` 用于页面切换 + stagger（两个核心场景），其余全部纯 CSS/React Hook 实现。framer-motion 仅 ~30KB gzip，非重量级库。

### 安装命令

```bash
cd H:\Github\YunmengGinReactAdmin\frontend
npm install framer-motion
```

---

## 2. 页面切换动画

### 方案：framer-motion + AnimatePresence 包裹 Outlet

核心难点：react-router 的 `<Outlet />` 在路由切换时会直接替换内容，没有卸载动画周期。用 `useLocation()` 的 key + `<AnimatePresence mode="wait">` 解决。

#### 创建 `src/components/AnimatedOutlet/index.tsx`

```tsx
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 8,
    filter: 'blur(4px)',
  },
  enter: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1], // easeOutQuint
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    filter: 'blur(4px)',
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1], // easeInQuart
    },
  },
};

export function AnimatedOutlet() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="h-full"
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}
```

#### 修改 `src/components/Layout/index.tsx`

```tsx
import { Sidebar } from '../Sidebar';
import { Header } from '../Header';
import { AnimatedOutlet } from '../AnimatedOutlet';

export function Layout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-ink-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto ruyi-scrollbar p-6">
          <AnimatedOutlet />
        </main>
      </div>
    </div>
  );
}
```

#### 关键点

- `mode="wait"`：等退出动画完成再挂载新页面，避免重叠
- `key={location.pathname}`：路由变化时触发 AnimatePresence 感知
- `y: 8` 位移 + `blur(4px)` 模糊 = 科技感到的「聚焦」切换
- `ease: [0.22, 1, 0.36, 1]` (easeOutQuint) 是高端 UI 常用缓动，比默认 ease 更顺滑

#### 不想引入 framer-motion 的纯 CSS 替代方案

如果决定零依赖，可在 Layout 用 CSS animation 触发入场（劣势：无 exit 动画）：

```tsx
// AnimatedOutlet 纯 CSS 版
export function AnimatedOutlet() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="h-full animate-page-enter">
      <Outlet />
    </div>
  );
}
```

```css
/* index.css */
@keyframes page-enter {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-page-enter {
  animation: page-enter 0.3s ease-out;
}
```

**推荐用 framer-motion 版**——exit 动画对「科技感流畅切换」至关重要。

---

## 3. 卡片 3D 悬停效果

### 方案：React 跟踪鼠标坐标 + CSS transform 3D

不需要 framer-motion。用 React `onMouseMove` 计算鼠标在卡片内的相对位置，驱动 `rotateX/rotateY`，配合 `perspective` 营造立体感。叠加 glassmorphism 毛玻璃高光层。

#### 创建 `src/components/Tilt3DCard/index.tsx`

```tsx
import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  /** 最大倾斜角度（度） */
  maxTilt?: number;
  /** 透视距离（px），越小越夸张 */
  perspective?: number;
}

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 8,
  perspective = 800,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left; // 鼠标在卡片内的 X
    const y = e.clientY - rect.top; // 鼠标在卡片内的 Y

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // 归一化到 [-1, 1]
    const percentX = (x - centerX) / centerX;
    const percentY = (y - centerY) / centerY;

    // 鼠标在右 → 卡片向右倾（rotateY 正）；鼠标在下 → 向下倾（rotateX 负）
    const rotateY = percentX * maxTilt;
    const rotateX = -percentY * maxTilt;

    setTransform(
      `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`
    );
    setGlarePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseEnter = () => setIsHovering(true);

  const handleMouseLeave = () => {
    setIsHovering(false);
    setTransform(
      `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateZ(0)`
    );
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out [transform-style:preserve-3d] ${className}`}
      style={{ transform }}
    >
      {children}
      {/* 毛玻璃高光层 */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: isHovering ? 1 : 0,
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.25) 0%, transparent 50%)`,
        }}
      />
    </div>
  );
}
```

#### 用法：包裹现有 StatCard

```tsx
import { Tilt3DCard } from '../Tilt3DCard';
import { StatCard as StatCardInner } from './StatCardInner';

// 在 Dashboard 中
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
  {mockStatCards.map((card) => (
    <Tilt3DCard key={card.id} maxTilt={10} perspective={1000}>
      <StatCardInner data={card} />
    </Tilt3DCard>
  ))}
</div>
```

#### 关键 CSS 原理解析

```
perspective(800px)     → 眼睛到卡片虚拟距离 800px，产生透视收缩
rotateX(10deg)         → 绕 X 轴翻转（上下倾斜）
rotateY(-8deg)         → 绕 Y 轴翻转（左右倾斜）
translateZ(0)          → 强制开启 GPU 合成层，防闪烁
transform-style: preserve-3d → 子元素保持 3D 空间（本例高光层受益）
```

#### 性能注意

- `transition-transform` 只动 transform（GPU 合成），不动 layout/paint
- 每次鼠标移动 setState（16ms 节奏）——React 19 自动批处理，可接受
- **如果卡顿**，改用 `ref` 直接操作 style 绕过 React 渲染：

```tsx
// 高性能版：跳过 React 渲染，直接写 DOM
const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
  const el = ref.current;
  if (!el) return;
  // ...计算 rotateX/rotateY...
  el.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glare = el.querySelector('[data-glare]') as HTMLElement;
  if (glare) glare.style.background = `radial-gradient(...)`;
};
```

---

## 4. 数据加载动画（骨架屏 vs Spinner）

### 决策

| 指标 | Spinner | 骨架屏 |
|------|---------|--------|
| 实现成本 | 低 | 中 |
| 感知性能 | 差（空白等待） | 好（预判布局） |
| CLS（布局偏移） | 高 | 低 |
| 适用场景 | 全屏首加载、按钮内 | 卡片网格、列表、表格 |

**后台管理系统推荐骨架屏优先**——用户感知到「内容即将填充」而非「转圈等待」。项目当前 Dashboard 用的是 spinner（见 `Dashboard/index.tsx` line 27-34），建议升级为骨架屏。

#### 创建 `src/components/Skeleton/index.tsx`

```tsx
interface SkeletonProps {
  className?: string;
  /** 圆形骨架 */
  circle?: boolean;
  /** 无 shimmer，仅静态灰块 */
  flat?: boolean;
}

export function Skeleton({ className = '', circle = false, flat = false }: SkeletonProps) {
  return (
    <div
      className={`
        ${flat ? 'bg-ink-200' : 'animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-ink-200 via-ink-100 to-ink-200'}
        ${circle ? 'rounded-full' : 'rounded-md'}
        ${className}
      `}
    />
  );
}
```

#### StatCard 骨架屏组件 `src/components/StatCardSkeleton/index.tsx`

```tsx
import { Skeleton } from '../Skeleton';

export function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-5 border border-ink-200 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <Skeleton className="h-4 w-20 mb-2" />
          <Skeleton className="h-7 w-28" />
        </div>
        <Skeleton circle className="w-11 h-11" />
      </div>
      <div className="mt-3 flex items-end gap-1 h-8">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="flex-1" />
        ))}
      </div>
      <div className="mt-3">
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}
```

#### shimmer 动画 CSS（加到 index.css）

```css
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}
.animate-shimmer {
  animation: shimmer 1.5s ease-in-out infinite;
}
```

#### 修改 Dashboard 加载态

```tsx
// Dashboard/index.tsx
import { StatCardSkeleton } from '../../components/StatCardSkeleton';

// 替换原 loading 块
if (loading) {
  return (
    <div className="space-y-6">
      {/* Banner 骨架 */}
      <Skeleton className="h-28 rounded-2xl" />
      {/* Stats 骨架 */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
      {/* 图表区骨架 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Skeleton className="lg:col-span-2 h-80 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  );
}
```

#### 保留 Spinner 的场景

按钮内加载、表格行内刷新、全屏路由首次加载——用现有 spinner 即可。可增强一个更精致的 dual-ring spinner：

```css
@keyframes ruyi-spin {
  to { transform: rotate(360deg); }
}
.ruyi-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid rgba(2, 132, 199, 0.15);
  border-top-color: #0284c7;
  border-radius: 50%;
  animation: ruyi-spin 0.7s linear infinite;
}
```

---

## 5. 列表项入场动画（Stagger）

### 方案 A：framer-motion（推荐，精确控制）

```tsx
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06, // 每个子项延迟 60ms
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// 在 Dashboard 中包裹 stats 网格
function StatsGrid({ cards }: { cards: StatCardType[] }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
    >
      {cards.map((card) => (
        <motion.div key={card.id} variants={itemVariants}>
          <StatCard data={card} />
        </motion.div>
      ))}
    </motion.div>
  );
}
```

#### 通知列表 stagger（已有 `<ul>` 结构，直接套用）

```tsx
<motion.ul
  variants={containerVariants}
  initial="hidden"
  animate="show"
  className="space-y-2"
>
  {mockNotices.map((notice) => (
    <motion.li key={notice.id} variants={itemVariants}>
      {/* 原 li 内容 */}
    </motion.li>
  ))}
</motion.ul>
```

### 方案 B：纯 CSS（零依赖，用 nth-child 延迟）

```css
@keyframes stagger-in {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.stagger-item {
  opacity: 0;
  animation: stagger-in 0.4s ease-out forwards;
}
.stagger-item:nth-child(1) { animation-delay: 0.05s; }
.stagger-item:nth-child(2) { animation-delay: 0.11s; }
.stagger-item:nth-child(3) { animation-delay: 0.17s; }
.stagger-item:nth-child(4) { animation-delay: 0.23s; }
.stagger-item:nth-child(5) { animation-delay: 0.29s; }
.stagger-item:nth-child(6) { animation-delay: 0.35s; }
.stagger-item:nth-child(7) { animation-delay: 0.41s; }
.stagger-item:nth-child(8) { animation-delay: 0.47s; }
```

```tsx
// 组件内
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
  {mockStatCards.map((card) => (
    <div key={card.id} className="stagger-item">
      <StatCard data={card} />
    </div>
  ))}
</div>
```

**劣势**：nth-child 最多写到第 N 项；动态列表项数变化时延迟不自适应。

**推荐 framer-motion 方案**——stagger 是 framer-motion 的强项，代码更声明式。

---

## 6. 数字递增动画（计数器）

### 方案：纯 React Hook（requestAnimationFrame），零依赖

Dashboard 的 StatCard 当前直接显示 `data.value`（字符串如 `"128,430"`）。需要把数值从 0 递增到目标值。

#### 创建 `src/hooks/useCountUp.ts`

```ts
import { useEffect, useRef, useState } from 'react';

interface UseCountUpOptions {
  /** 目标数值 */
  end: number;
  /** 动画时长（ms） */
  duration?: number;
  /** 起始延迟（ms） */
  delay?: number;
  /** 缓动函数 */
  easing?: (t: number) => number;
  /** 是否在视口内才启动 */
  startOnView?: boolean;
}

// easeOutExpo：开始快、结束慢，数字递增最自然
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function useCountUp({
  end,
  duration = 1500,
  delay = 0,
  easing = easeOutExpo,
  startOnView = false,
}: UseCountUpOptions) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    let rafId: number;
    let startTime: number;
    const element = ref.current;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easing(progress);
      setCount(Math.round(eased * end));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setTimeout(() => {
        rafId = requestAnimationFrame(animate);
      }, delay);
    };

    if (startOnView && element) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            start();
            observer.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(element);
      return () => {
        observer.disconnect();
        cancelAnimationFrame(rafId);
      };
    }

    start();
    return () => cancelAnimationFrame(rafId);
  }, [end, duration, delay, easing, startOnView]);

  return { count, ref };
}

/** 格式化数字（千分位） */
export function formatNumber(num: number): string {
  return num.toLocaleString('en-US');
}
```

#### 用法：增强 StatCard 数字

由于现有 `StatCard.value` 是字符串（如 `"128,430"`），需要把值解析回数字再 count up。

```tsx
// StatCard/index.tsx 增强版
import { useCountUp, formatNumber } from '../../hooks/useCountUp';

export function StatCard({ data }: StatCardProps) {
  // 从 "128,430" 解析回 128430
  const numericValue = parseInt(data.value.replace(/[^\d]/g, ''), 10) || 0;
  const { count, ref } = useCountUp({
    end: numericValue,
    duration: 1500,
    startOnView: true,
  });

  const sparks = sparkData[data.icon] ?? sparkData.visibility;
  const max = Math.max(...sparks);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="bg-white rounded-xl p-5 border border-ink-200 shadow-sm hover:shadow-ruyi hover:border-ruyi-200 transition-all group"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-ink-500 mb-1">{data.title}</p>
          <p className="text-2xl font-bold text-ink-800 tracking-tight tabular-nums">
            {formatNumber(count)}
          </p>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBgMap[data.icon] || 'bg-ruyi-100 text-ruyi-600'}`}>
          <Icon name={data.icon} className="text-2xl" />
        </div>
      </div>
      {/* ... 其余不变 ... */}
    </div>
  );
}
```

#### 关键点

- `easeOutExpo` 指数衰减：数字开始飞快跳动，末尾逐渐减速，最符合「数据加载完成」的心理预期
- `tabular-nums`：等宽数字，防止递增过程中数字宽度抖动
- `startOnView` + IntersectionObserver：滚动到视口才启动，避免视口外的卡片提前消耗动画
- `parseInt(value.replace(/[^\d]/g, ''))`：兼容现有字符串数据，无需改 mock

---

## 7. 背景粒子/光效动画（纯 CSS）

### 方案：CSS radial-gradient 光晕 + 多层 transform 动画

不引入 particles.js / tsparticles（体积大、需 canvas）。纯 CSS 用伪元素 + 渐变 + keyframes 实现科技感光效。

#### 方案 7.1：Dashboard Banner 流动光效（推荐，轻量）

在现有 Welcome banner（`bg-ruyi-gradient` 那个 div）上叠加流动光球。

```tsx
// 在 Dashboard welcome banner 内
<div className="rounded-2xl bg-ruyi-gradient p-6 text-white shadow-ruyi relative overflow-hidden">
  {/* 流动光效层 */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="aurora-blob aurora-blob-1" />
    <div className="aurora-blob aurora-blob-2" />
    <div className="aurora-blob aurora-blob-3" />
  </div>
  {/* 原有内容（relative z-10） */}
  <div className="relative flex items-center justify-between z-10">
    {/* ... */}
  </div>
</div>
```

```css
/* index.css */
.aurora-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.4;
  mix-blend-mode: screen;
}
.aurora-blob-1 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #38bdf8 0%, transparent 70%);
  top: -100px;
  left: -80px;
  animation: aurora-float-1 8s ease-in-out infinite;
}
.aurora-blob-2 {
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, #facc15 0%, transparent 70%);
  bottom: -80px;
  right: 10%;
  animation: aurora-float-2 10s ease-in-out infinite;
}
.aurora-blob-3 {
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, #7dd3fc 0%, transparent 70%);
  top: 20%;
  right: 35%;
  animation: aurora-float-3 12s ease-in-out infinite;
}

@keyframes aurora-float-1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(60px, 40px) scale(1.1); }
  66% { transform: translate(-30px, 70px) scale(0.95); }
}
@keyframes aurora-float-2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(-80px, -50px) scale(1.15); }
}
@keyframes aurora-float-3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(-40px, 30px) scale(1.05); }
  75% { transform: translate(50px, -40px) scale(0.9); }
}
```

#### 方案 7.2：全局背景网格 + 浮动光点（科技感）

作为 `<main>` 或整个 app 背景层，营造「数据大屏」氛围。

```tsx
// Layout.tsx 的最外层 div
<div className="relative flex h-screen w-screen overflow-hidden bg-ink-50">
  {/* 全局科技背景 */}
  <div className="pointer-events-none fixed inset-0 -z-10">
    {/* 网格线 */}
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(2,132,199,1) 1px, transparent 1px), linear-gradient(90deg, rgba(2,132,199,1) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    />
    {/* 顶部光晕 */}
    <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-ruyi-200/20 blur-[100px]" />
  </div>
  <Sidebar />
  {/* ... */}
</div>
```

#### 方案 7.3：纯 CSS 粒子点阵（单元素多粒子）

用 `box-shadow` 实现 N 个粒子点，一个 DOM 元素即可渲染几十个光点，性能极佳。

```tsx
// 在任意容器内
<div className="pointer-events-none absolute inset-0 overflow-hidden">
  <div className="css-particles" />
</div>
```

```css
/* index.css — 纯 box-shadow 粒子 */
.css-particles {
  position: absolute;
  width: 2px;
  height: 2px;
  background: transparent;
  /* 30 个粒子，坐标随机，用 box-shadow 堆叠 */
  box-shadow:
    100px 200px 0 0 rgba(56, 189, 248, 0.6),
    300px 150px 0 0 rgba(125, 211, 252, 0.5),
    500px 400px 0 0 rgba(14, 165, 233, 0.4),
    700px 100px 0 0 rgba(56, 189, 248, 0.6),
    200px 500px 0 0 rgba(125, 211, 252, 0.5),
    450px 250px 0 0 rgba(14, 165, 233, 0.4),
    650px 350px 0 0 rgba(56, 189, 248, 0.6),
    150px 350px 0 0 rgba(125, 211, 252, 0.5),
    380px 80px 0 0 rgba(14, 165, 233, 0.4),
    550px 480px 0 0 rgba(56, 189, 248, 0.6);
  animation: particles-drift 20s linear infinite;
}

@keyframes particles-drift {
  0% { transform: translateY(0); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(-100px); opacity: 0; }
}
```

**注意**：box-shadow 粒子位置固定，仅整体 translate 漂移。适合远景静态星空效果。如需每个粒子独立轨迹，建议方案 7.1 的多 blob 或接受引入 tsparticles。

#### 性能要点

- 所有光效层加 `pointer-events-none`，不干扰交互
- `filter: blur()` + `mix-blend-mode: screen` 是光效标配，但 blur 大半径有 GPU 开销，**限制在 1-3 个 blob**
- `will-change: transform` 可加在 blob 上提示浏览器提前合成
- 网格背景用 `background-image` 而非 SVG DOM，零额外节点

---

## 8. Tailwind v4 自定义动画 Keyframes 配置

项目当前用 `@import "tailwindcss"` + `@config "../tailwind.config.js"`（v4 的兼容模式）。有两种方式扩展动画。

### 方式一：tailwind.config.js 扩展（推荐，统一管理）

```js
// tailwind.config.js
module.exports = {
  // ...现有配置
  theme: {
    extend: {
      // ...现有 colors/shadow 等
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { 'background-position': '-200% 0' },
          '100%': { 'background-position': '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'fade-in-up': 'fade-in-up 0.4s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        'shimmer': 'shimmer 1.5s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.5s ease-out infinite',
        'spin-slow': 'spin-slow 3s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'gradient-x': 'gradient-x 4s ease infinite',
      },
    },
  },
};
```

使用：`className="animate-fade-in-up"`、`className="animate-shimmer"` 等。

### 方式二：index.css 内 @theme（Tailwind v4 原生方式）

如果未来完全迁移到 v4 原生（去掉 `@config`），用 `@theme`：

```css
@import "tailwindcss";

@theme {
  --animate-shimmer: shimmer 1.5s ease-in-out infinite;
  --animate-fade-in-up: fade-in-up 0.4s ease-out;
  --animate-float: float 3s ease-in-out infinite;

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes fade-in-up {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }
}
```

**当前项目建议用方式一**（兼容 v3 config 已有结构）。

---

## 9. 落地集成步骤

### 步骤 1：安装依赖

```bash
npm install framer-motion
```

### 步骤 2：扩展 tailwind.config.js

按第 8 节添加 `keyframes` + `animation`。

### 步骤 3：扩展 index.css

追加 shimmer、aurora-blob、particles 等自定义 CSS class。

### 步骤 4：创建组件文件

```
src/
├── components/
│   ├── AnimatedOutlet/index.tsx    # 页面切换动画
│   ├── Tilt3DCard/index.tsx        # 3D 悬停卡片
│   ├── Skeleton/index.tsx          # 骨架屏基础组件
│   └── StatCardSkeleton/index.tsx  # StatCard 专用骨架
├── hooks/
│   └── useCountUp.ts               # 数字递增 hook
```

### 步骤 5：改造现有组件

| 文件 | 改动 |
|------|------|
| `Layout/index.tsx` | `<Outlet />` → `<AnimatedOutlet />` |
| `StatCard/index.tsx` | 接入 `useCountUp`，加 `tabular-nums` |
| `Dashboard/index.tsx` | loading 改骨架屏；stats 网格加 stagger；banner 加 aurora 光效 |

### 步骤 6：验证

```bash
npm run dev   # 本地预览
npm run build # 确认 tsc + 构建无报错
```

---

## 性能红线（务必遵守）

1. **只用 transform 和 opacity 做动画**——不动 width/height/top/left（触发 layout）
2. **`will-change` 用完即删**——常驻会浪费内存，仅在动画 class 上加
3. **blur 半径 ≤ 100px**——GPU 模糊开销大，aurora blob 用 40px 足够
4. **骨架屏 shimmer 1 个 keyframe 即可**——别给每个骨架单独动画
5. **framer-motion 用 `motion.div` 而非 `motion(Component)`**——前者更快
6. **3D 卡片鼠标事件节流**——必要时用 ref 直接操作 DOM 绕过 React 重渲染
7. **`prefers-reduced-motion` 无障碍兜底**：

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 效果预期总结

| 功能 | 视觉效果 | 性能开销 | 实现优先级 |
|------|----------|----------|------------|
| 页面切换动画 | blur + 位移淡入淡出 | 低 | P0 |
| 3D 卡片悬停 | 跟随鼠标 3D 倾斜 + 高光 | 低-中 | P1 |
| 骨架屏 | shimmer 流光填充 | 极低 | P0 |
| 列表 stagger | 子项依次淡入上浮 | 低 | P1 |
| 数字递增 | easeOutExpo 计数 | 极低 | P1 |
| Aurora 光效 | 多色光球缓慢漂移 | 中 | P2 |
| 网格背景 | 极淡网格 + 顶部光晕 | 极低 | P2 |
