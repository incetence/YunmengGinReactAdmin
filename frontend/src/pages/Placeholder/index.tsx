import { Icon } from '../../components/Icon';
import { useLocation } from 'react-router-dom';
import { findMenuItem } from '../../config/menu';
import { motion } from 'framer-motion';

export function PlaceholderPage() {
  const location = useLocation();
  const item = findMenuItem(location.pathname);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center mb-5 border border-ruyi-200"
      >
        <Icon name={item?.icon ?? 'build'} className="text-4xl text-ruyi-500 animate-float" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="text-lg font-bold text-ink-800 mb-2"
      >
        {item?.label ?? '页面'}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="text-sm text-ink-500 max-w-md"
      >
        该模块正在开发中，敬请期待。您可以先从左侧菜单返回工作台查看系统概览。
      </motion.p>
      <div className="mt-6 flex items-center gap-2 text-xs text-ink-400">
        <Icon name="info" className="text-sm" />
        <span>Yunmeng Admin · 持续迭代中</span>
      </div>
    </div>
  );
}
