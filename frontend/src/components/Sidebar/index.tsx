import { NavLink, useLocation } from 'react-router-dom';
import { Icon } from '../Icon';
import { menuConfig, menuGroups, findMenuItem } from '../../config/menu';

export function Sidebar() {
  const location = useLocation();
  const activeItem = findMenuItem(location.pathname);

  return (
    <aside className="w-60 flex-shrink-0 bg-ruyi-950 text-white flex flex-col border-r border-ruyi-800/50 shadow-ruyi">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-ruyi-800/50 bg-ruyi-gradient">
        <div className="w-9 h-9 rounded-lg bg-white/10 backdrop-blur flex items-center justify-center mr-3 border border-white/20">
          <Icon name="cloud" className="text-gold-300 text-xl" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-wider text-white">云梦管理系统</h1>
          <p className="text-[10px] text-ruyi-200 tracking-widest">YUNMENG ADMIN</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto ruyi-scrollbar py-4">
        {menuGroups.map((group) => (
          <div key={group} className="mb-5">
            <div className="px-5 mb-2 text-xs text-ruyi-300 font-medium tracking-wider">
              {group}
            </div>
            <ul>
              {menuConfig
                .filter((item) => item.group === group)
                .map((item) => (
                  <li key={item.id}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={`
                        w-full flex items-center px-5 py-3 text-sm transition-all duration-200
                        ${activeItem?.id === item.id
                          ? 'bg-ruyi-800/60 text-gold-300 border-r-2 border-gold-400 font-medium'
                          : 'text-ruyi-100 hover:bg-ruyi-900/70 hover:text-white'
                        }
                      `}
                    >
                      <Icon name={item.icon} className="mr-3 text-lg opacity-90" />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-ruyi-800/50">
        <div className="rounded-lg bg-ruyi-900/50 p-3 border border-ruyi-800/50">
          <div className="flex items-center text-xs text-ruyi-200 mb-2">
            <Icon name="info" className="mr-1.5 text-sm" />
            <span>版本信息</span>
          </div>
          <div className="text-[10px] text-ruyi-300">Yunmeng Admin v1.0.0</div>
        </div>
      </div>
    </aside>
  );
}
