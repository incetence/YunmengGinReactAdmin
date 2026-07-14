export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  group: string;
}

export const menuConfig: MenuItem[] = [
  { id: 'dashboard', label: '工作台', icon: 'dashboard', path: '/', group: '概览' },
  { id: 'analytics', label: '数据分析', icon: 'analytics', path: '/analytics', group: '概览' },
  { id: 'users', label: '用户管理', icon: 'people', path: '/users', group: '管理' },
  { id: 'roles', label: '角色权限', icon: 'admin_panel_settings', path: '/roles', group: '管理' },
  { id: 'content', label: '内容管理', icon: 'article', path: '/content', group: '管理' },
  { id: 'logs', label: '系统日志', icon: 'history', path: '/logs', group: '系统' },
  { id: 'settings', label: '系统设置', icon: 'settings', path: '/settings', group: '系统' },
];

export const menuGroups = ['概览', '管理', '系统'];

export function findMenuItem(path: string): MenuItem | undefined {
  return menuConfig.find((item) => item.path === path);
}
