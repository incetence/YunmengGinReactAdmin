import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { StatCard } from '../../components/StatCard';
import { SimpleBarChart } from '../../components/SimpleBarChart';
import { SimplePieChart } from '../../components/SimplePieChart';
import { Skeleton } from '../../components/Skeleton';
import { Icon } from '../../components/Icon';
import {
  mockStatCards,
  mockNotices,
  mockQuickActions,
  mockChartData,
  mockPieData,
} from '../../mock/dashboard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    const clock = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => { clearTimeout(timer); clearInterval(clock); };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-28 rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-36 rounded-xl" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Skeleton className="lg:col-span-2 h-80 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome banner with aurora */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="show"
        className="welcome-banner rounded-2xl p-6 text-white shadow-ruyi-lg"
      >
        {/* Aurora blobs */}
        <div className="aurora-blob w-72 h-72 bg-ruyi-400 animate-aurora-1" style={{ top: '-100px', left: '-80px' }} />
        <div className="aurora-blob w-56 h-56 bg-gold-400 animate-aurora-2" style={{ bottom: '-80px', right: '10%' }} />
        <div className="aurora-blob w-48 h-48 bg-ruyi-300 animate-aurora-3" style={{ top: '20%', right: '35%' }} />

        <div className="relative flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl font-bold">欢迎回来，ince 👋</h2>
            <p className="text-sm text-ruyi-100 mt-1">今日系统运行正常，所有服务均在线</p>
          </div>
          <div className="text-right text-sm">
            <div className="font-medium">
              {currentTime.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="text-ruyi-200 text-lg font-bold tracking-wider mt-1 tabular-nums">
              {currentTime.toLocaleTimeString('zh-CN')}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats with stagger */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
      >
        {mockStatCards.map((card) => (
          <motion.div key={card.id} variants={itemVariants}>
            <StatCard data={card} />
          </motion.div>
        ))}
      </motion.div>

      {/* Charts + Notice */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-5"
      >
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 glass-card rounded-xl border border-ink-200/60 p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-ink-800 flex items-center">
              <Icon name="trending_up" className="mr-2 text-ruyi-500" />
              访问量趋势
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs px-3 py-1 rounded-full bg-ruyi-50 text-ruyi-600 font-medium">近 7 天</span>
              <button className="text-xs px-3 py-1 rounded-full text-ink-500 hover:bg-ink-50 transition-colors">近 30 天</button>
            </div>
          </div>
          <div className="h-64">
            <SimpleBarChart data={mockChartData} />
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glass-card rounded-xl border border-ink-200/60 p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-ink-800 flex items-center">
              <Icon name="campaign" className="mr-2 text-ruyi-500" />
              系统公告
            </h3>
            <button className="text-xs text-ruyi-600 hover:text-ruyi-700 flex items-center">
              更多 <Icon name="chevron_right" className="text-sm" />
            </button>
          </div>
          <ul className="space-y-2">
            {mockNotices.map((notice) => (
              <li
                key={notice.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-ruyi-50/50 transition-colors cursor-pointer"
              >
                <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                  notice.type === 'system' ? 'bg-ruyi-500' : notice.type === 'task' ? 'bg-gold-500' : 'bg-emerald-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-ink-700 leading-snug">{notice.title}</p>
                  <p className="text-xs text-ink-400 mt-1 flex items-center">
                    <Icon name="schedule" className="text-[11px] mr-1" />
                    {notice.time}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* Quick Actions + Pie */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-5"
      >
        <motion.div
          variants={itemVariants}
          className="glass-card rounded-xl border border-ink-200/60 p-5"
        >
          <h3 className="font-bold text-ink-800 mb-4 flex items-center">
            <Icon name="bolt" className="mr-2 text-gold-500" />
            快捷入口
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {mockQuickActions.map((action) => (
              <button
                key={action.id}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-ink-50 hover:bg-ruyi-50 hover:border-ruyi-200 border border-transparent transition-all group active:scale-95"
              >
                <Icon
                  name={action.icon}
                  className="text-2xl text-ruyi-600 mb-2 group-hover:scale-110 transition-transform"
                />
                <span className="text-xs text-ink-600">{action.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 glass-card rounded-xl border border-ink-200/60 p-5"
        >
          <h3 className="font-bold text-ink-800 mb-4 flex items-center">
            <Icon name="donut_large" className="mr-2 text-ruyi-500" />
            流量来源分布
          </h3>
          <div className="h-56">
            <SimplePieChart data={mockPieData} />
          </div>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <footer className="text-center text-xs text-ink-400 pb-2">
        © 2026 Yunmeng Admin. Designed for ince.
      </footer>
    </div>
  );
}

export default DashboardPage;
