import { NavLink, useLocation } from 'react-router-dom';
import { Icon } from '../Icon';
import { menuConfig, menuGroups, findMenuItem } from '../../config/menu';

export function Sidebar() {
  const location = useLocation();
  const activeItem = findMenuItem(location.pathname);

  return (
    <aside className="w-60 flex-shrink-0 sidebar-gradient text-white flex flex-col shadow-ruyi-lg relative overflow-hidden">
      {/* Top glow orb */}
      <div className="aurora-blob w-40 h-40 bg-ruyi-400 animate-aurora-1" style={{ top: '-60px', right: '-40px' }} />

      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-white/10 glass-dark relative z-10">
        <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center mr-3 border border-white/20 glow-border">
          <Icon name="cloud" className="text-gold-300 text-xl" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-wider text-white">云梦管理系统</h1>
          <p className="text-[10px] text-ruyi-200 tracking-widest">YUNMENG ADMIN</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto ruyi-scrollbar py-4 relative z-10">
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
                        w-full flex items-center px-5 py-3 text-sm transition-all duration-300 relative
                        ${activeItem?.id === item.id
                          ? 'bg-ruyi-800/50 text-gold-300 font-medium backdrop-blur-sm'
                          : 'text-ruyi-100 hover:bg-white/5 hover:text-white'
                        }
                      `}
                    >
                      {activeItem?.id === item.id && (
                        <span
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-7 rounded-r-full bg-gradient-to-b from-gold-300 to-gold-500 shadow-glow-gold"
                        />
                      )}
                      <Icon name={item.icon} className={`mr-3 text-lg ${activeItem?.id === item.id ? 'opacity-100' : 'opacity-80'}`} />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/10 relative z-10">
        <div className="rounded-lg glass-dark p-3">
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
