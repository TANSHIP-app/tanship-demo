export const common = {
  language: { label: '语言', english: 'English', chinese: '中文' },
  actions: { close: '关闭', cancel: '取消' },
  demo: { actionUnavailable: '此操作在完整版中提供。' },
  navigation: {
    home: '首页', breadcrumb: '面包屑导航', breadcrumbMore: '更多', pagination: '分页', previous: '上一页', next: '下一页', previousPage: '前往上一页', nextPage: '前往下一页', morePages: '更多页面', menu: '菜单', closeMenu: '关闭菜单', pending: '正在加载页面',
  },
  theme: { cycleMode: '当前模式：{{current}}。切换到{{next}}模式' },
  userMenu: {
    open: '打开账户菜单', signOut: '退出登录', billingPortal: '管理账单',
    billingPortalError: '无法打开账单管理页面，请重试。',
    membership: { pro: '专业版', lifetime: '终身版' },
  },
  logoAlt: 'TANSHIP Demo 标志',
  media: { verifiedAccount: '已认证账号', tweetNotFound: '未找到推文', tweetLink: '推文链接', profilePicture: '{{name}} 的头像', photoBy: '{{name}} 的照片', lightModeImage: '{{alt}} - 浅色模式', darkModeImage: '{{alt}} - 深色模式', videoUnsupported: '您的浏览器不支持视频标签。' },
  system: { notFound: { title: '页面未找到', description: '你访问的页面不存在或已移动到其他位置。', imageAlt: '页面未找到占位图', home: '返回首页' } },
  seo: { title: '应用仪表盘', description: '使用 TanStack Start 和 shadcn/ui 构建的仪表盘。' },
  customizer: {
    light: '浅色', dark: '深色', system: '跟随系统',
  },
} as const
