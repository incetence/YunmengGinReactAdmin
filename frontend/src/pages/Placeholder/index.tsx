import { Icon } from '../../components/Icon';
import { useLocation } from 'react-router-dom';
import { findMenuItem } from '../../config/menu';

export function PlaceholderPage() {
  const location = useLocation();
  const item = findMenuItem(location.pathname);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center py-20">
      <div className="w-16 h-16 rounded-2xl bg-ruyi-50 flex items-center justify-center mb-5 border border-ruyi-100">
        <Icon name={item?.icon ?? 'build'} className="text-3xl text-ruyi-500" />
      </div>
      <h2 className="text-lg font-bold text-ink-800 mb-2">{item?.label ?? '页面'}</h2>
      <p className="text-sm text-ink-500 max-w-md">
        该模块正在开发中，敬请期待。您可以先从左侧菜单返回工作台查看系统概览。
      </p>
      <div className="mt-6 flex items-center gap-2 text-xs text-ink-400">
        <Icon name="info" className="text-sm" />
        <span>Yunmeng Admin · 持续迭代中</span>
      </div>
    </div>
  );
}
