import { useLocation } from 'react-router-dom';
import { Icon } from '../Icon';
import { findMenuItem } from '../../config/menu';

export function Header() {
  const location = useLocation();
  const item = findMenuItem(location.pathname);

  return (
    <header className="h-16 flex-shrink-0 bg-white/90 backdrop-blur border-b border-ink-200 flex items-center justify-between px-6 shadow-sm z-10">
      <div className="flex items-center text-ink-500 text-sm">
        <Icon name="home" className="mr-1.5 text-base text-ruyi-500" />
        <span className="text-ruyi-600 font-medium">首页</span>
        <Icon name="chevron_right" className="mx-1 text-base text-ink-300" />
        <span>{item?.label ?? '工作台'}</span>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative group">
          <input
            type="text"
            placeholder="搜索菜单、功能..."
            className="w-56 h-9 pl-9 pr-4 rounded-full bg-ink-50 border border-ink-200 text-sm text-ink-700 placeholder:text-ink-400 focus:outline-none focus:border-ruyi-400 focus:ring-2 focus:ring-ruyi-100 focus:w-72 transition-all"
          />
          <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400 text-lg" />
        </div>

        <button className="relative p-2 rounded-full hover:bg-ink-50 text-ink-500 transition-colors">
          <Icon name="notifications" className="text-xl" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <button className="p-2 rounded-full hover:bg-ink-50 text-ink-500 transition-colors">
          <Icon name="dark_mode" className="text-xl" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-ink-200">
          <div className="w-9 h-9 rounded-full bg-ruyi-gradient flex items-center justify-center text-white font-medium shadow-glow">
            in
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-medium text-ink-800">ince</div>
            <div className="text-xs text-ink-500">超级管理员</div>
          </div>
        </div>
      </div>
    </header>
  );
}
