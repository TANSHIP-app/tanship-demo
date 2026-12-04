export const dashboard = {
  seo: { title: '应用仪表盘', description: '在 TANSHIP Demo 中管理工作并监控业务表现。' },
  navigation: { dashboard: '仪表盘' },
  sidebar: { subtitle: '管理仪表盘', title: '侧边栏', description: '显示移动端侧边栏。', toggle: '切换侧边栏', notification: { close: '关闭通知', welcome: '欢迎使用', description: '用于探索仪表盘工作流、公共页面和可复用界面模式的前端模板。' } },
  overview: {
    title: '业务仪表盘', description: '实时监控业务表现和关键指标',
    actions: { newSale: '新建销售', actions: '操作', generateReport: '生成报告', exportData: '导出数据', export: '导出', viewAll: '查看全部' },
    header: { description: '全面了解您的业务表现和关键指标', liveData: '实时数据', refresh: '刷新', dateRange: '日期范围：', filters: '筛选', lastUpdated: '最后更新：{{date}}', ranges: { days7: '最近 7 天', days30: '最近 30 天', days90: '最近 90 天', year1: '最近一年' } },
    metrics: { revenue: { title: '总收入', footer: '本月呈上升趋势', subfooter: '最近 6 个月收入' }, customers: { title: '活跃客户', footer: '用户留存表现强劲', subfooter: '参与度超过目标' }, orders: { title: '订单总数', footer: '本期下降 2%', subfooter: '订单量需要关注' }, conversion: { title: '转化率', footer: '表现稳步提升', subfooter: '达到转化预期' } },
    sales: { title: '销售表现', description: '月度销售额与目标对比', labels: { sales: '销售额', target: '目标' }, ranges: { months3: '最近 3 个月', months6: '最近 6 个月', months12: '最近 12 个月' } },
    revenue: { title: '收入构成', description: '按来源查看收入分布', selectAria: '选择收入类别', selectPlaceholder: '选择类别', labels: { revenue: '收入', amount: '金额', subscriptions: '订阅', sales: '一次性销售', services: '服务', partnerships: '合作伙伴' } },
    transactions: { title: '最近交易', description: '最新客户交易', statuses: { completed: '已完成', pending: '待处理', failed: '失败' }, menu: { trigger: '打开 {{id}} 的操作菜单', details: '查看详情', receipt: '下载收据', contact: '联系客户' } },
    products: { title: '热门产品', description: '本月表现最佳的产品', sales: '{{count}} 笔销售', stock: '库存：{{count}}' },
    customers: { title: '客户洞察', description: '增长趋势与人口统计', tabs: { growth: '增长', demographics: '人口统计', regions: '地区' }, growthTitle: '客户增长趋势', keyMetrics: '关键指标', chart: { new: '新客户', returning: '回访客户', churn: '流失客户' }, metrics: { total: '客户总数', totalChange: '较上月 +12.5%', retention: '留存率', retentionChange: '提升 +2.1%', ltv: '平均生命周期价值', ltvChange: '增长 +8.3%' }, columns: { ageGroup: '年龄段', customers: '客户数', percentage: '占比', growth: '增长', region: '地区', revenue: '收入' }, selectedRows: '{{selected}} / {{total}} 行已选择。', previous: '上一页', next: '下一页' },
  },
} as const
