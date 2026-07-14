import type { StatCard, Notice, QuickAction, ChartPoint } from '../types/dashboard';

export const mockStatCards: StatCard[] = [
  { id: '1', title: '总访问量', value: '128,430', trend: '+12.5%', trendUp: true, icon: 'visibility' },
  { id: '2', title: '活跃用户', value: '8,642', trend: '+5.3%', trendUp: true, icon: 'people' },
  { id: '3', title: '订单总数', value: '3,816', trend: '-2.1%', trendUp: false, icon: 'shopping_cart' },
  { id: '4', title: '系统告警', value: '12', trend: '+3', trendUp: false, icon: 'notifications' },
];

export const mockNotices: Notice[] = [
  { id: '1', title: '系统将于今晚 02:00 进行例行维护', time: '10 分钟前', type: 'system' },
  { id: '2', title: '新用户注册审核待处理：23 条', time: '1 小时前', type: 'task' },
  { id: '3', title: '收到来自产品经理的需求反馈', time: '3 小时前', type: 'message' },
  { id: '4', title: '服务器 CPU 负载超过 80%，请关注', time: '5 小时前', type: 'system' },
];

export const mockQuickActions: QuickAction[] = [
  { id: '1', label: '用户管理', icon: 'manage_accounts' },
  { id: '2', label: '角色权限', icon: 'admin_panel_settings' },
  { id: '3', label: '内容发布', icon: 'post_add' },
  { id: '4', label: '系统日志', icon: 'history' },
  { id: '5', label: '数据报表', icon: 'insert_chart' },
  { id: '6', label: '消息中心', icon: 'mail' },
];

export const mockChartData: ChartPoint[] = [
  { label: '周一', value: 820 },
  { label: '周二', value: 932 },
  { label: '周三', value: 901 },
  { label: '周四', value: 934 },
  { label: '周五', value: 1290 },
  { label: '周六', value: 1330 },
  { label: '周日', value: 1320 },
];

export const mockPieData = [
  { name: '直接访问', value: 335 },
  { name: '邮件营销', value: 310 },
  { name: '联盟广告', value: 234 },
  { name: '视频广告', value: 135 },
  { name: '搜索引擎', value: 548 },
];
