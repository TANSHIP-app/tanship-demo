export const dashboard = {
  seo: { title: 'Application Dashboard', description: 'Manage your work and monitor business performance in TANSHIP Demo.' },
  navigation: { dashboard: 'Dashboard' },
  sidebar: { subtitle: 'Admin Dashboard', title: 'Sidebar', description: 'Displays the mobile sidebar.', toggle: 'Toggle Sidebar', notification: { close: 'Close notification', welcome: 'Welcome to', description: 'A frontend template for exploring dashboard workflows, public pages, and reusable UI patterns.' } },
  overview: {
    title: 'Business Dashboard',
    description: 'Monitor your business performance and key metrics in real-time',
    actions: { newSale: 'New Sale', actions: 'Actions', generateReport: 'Generate Report', exportData: 'Export Data', export: 'Export', viewAll: 'View All' },
    header: { description: 'Comprehensive overview of your business performance and key metrics', liveData: 'Live Data', refresh: 'Refresh', dateRange: 'Date Range:', filters: 'Filters', lastUpdated: 'Last updated: {{date}}', ranges: { days7: 'Last 7 days', days30: 'Last 30 days', days90: 'Last 90 days', year1: 'Last year' } },
    metrics: {
      revenue: { title: 'Total Revenue', footer: 'Trending up this month', subfooter: 'Revenue for the last 6 months' },
      customers: { title: 'Active Customers', footer: 'Strong user retention', subfooter: 'Engagement exceeds targets' },
      orders: { title: 'Total Orders', footer: 'Down 2% this period', subfooter: 'Order volume needs attention' },
      conversion: { title: 'Conversion Rate', footer: 'Steady performance increase', subfooter: 'Meets conversion projections' },
    },
    sales: { title: 'Sales Performance', description: 'Monthly sales vs targets', labels: { sales: 'Sales', target: 'Target' }, ranges: { months3: 'Last 3 months', months6: 'Last 6 months', months12: 'Last 12 months' } },
    revenue: { title: 'Revenue Breakdown', description: 'Revenue distribution by source', selectAria: 'Select a category', selectPlaceholder: 'Select category', labels: { revenue: 'Revenue', amount: 'Amount', subscriptions: 'Subscriptions', sales: 'One-time Sales', services: 'Services', partnerships: 'Partnerships' } },
    transactions: { title: 'Recent Transactions', description: 'Latest customer transactions', statuses: { completed: 'Completed', pending: 'Pending', failed: 'Failed' }, menu: { trigger: 'Open actions for {{id}}', details: 'View Details', receipt: 'Download Receipt', contact: 'Contact Customer' } },
    products: { title: 'Top Products', description: 'Best performing products this month', sales: '{{count}} sales', stock: 'Stock: {{count}}' },
    customers: {
      title: 'Customer Insights', description: 'Growth trends and demographics', tabs: { growth: 'Growth', demographics: 'Demographics', regions: 'Regions' },
      growthTitle: 'Customer Growth Trends', keyMetrics: 'Key Metrics', chart: { new: 'New Customers', returning: 'Returning', churn: 'Churned' },
      metrics: { total: 'Total Customers', totalChange: '+12.5% from last month', retention: 'Retention Rate', retentionChange: '+2.1% improvement', ltv: 'Avg. LTV', ltvChange: '+8.3% growth' },
      columns: { ageGroup: 'Age Group', customers: 'Customers', percentage: 'Percentage', growth: 'Growth', region: 'Region', revenue: 'Revenue' },
      selectedRows: '{{selected}} of {{total}} row(s) selected.', previous: 'Previous', next: 'Next',
    },
  },
} as const
