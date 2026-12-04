export const newsletter = {
  email: {
    confirmation: {
      subject: '确认订阅 TanShip 邮件通讯',
      intro: '请确认您的邮箱地址，以订阅 TanShip 邮件通讯。',
      action: '确认订阅',
      expiry: '此确认链接将在 24 小时后失效。',
      ignore: '如果您没有申请订阅，可以忽略这封邮件。',
    },
    welcome: {
      subject: '您已订阅 TanShip 邮件通讯',
      intro: '您的 TanShip 邮件通讯订阅现已生效。',
      unsubscribeIntro: '您可以随时通过此链接退订：',
      action: '退订邮件通讯',
    },
  },
  pages: {
    confirm: {
      seo: {
        title: '确认你的邮件通讯订阅',
        description: '确认订阅 TanShip 邮件通讯。',
      },
      confirming: {
        title: '正在确认订阅',
        description: '请稍候，我们正在确认您的邮箱地址。',
      },
      confirmed: {
        title: '订阅已确认',
        description: '您的订阅已确认。',
      },
      alreadyConfirmed: {
        title: '订阅已确认',
        description: '此订阅此前已经确认。',
      },
      invalid: {
        title: '确认链接无效',
        description: '此确认链接无效或已过期。',
      },
      unavailable: {
        title: '暂时无法确认',
        description: '邮件通讯确认服务暂时不可用，请稍后重试。',
      },
    },
    unsubscribe: {
      seo: {
        title: '退订邮件通讯更新',
        description: '管理您的 TanShip 邮件通讯订阅。',
      },
      checking: {
        title: '正在检查订阅',
        description: '请稍候，我们正在验证您的退订链接。',
      },
      active: {
        title: '退订邮件通讯',
        description: '请确认您不再希望通过此邮箱接收邮件通讯。',
        action: '确认退订',
      },
      unsubscribing: '正在退订…',
      unsubscribed: {
        title: '退订成功',
        description: '您已成功退订。',
      },
      alreadyUnsubscribed: {
        title: '已经退订',
        description: '您已经退订此邮件通讯。',
      },
      invalid: {
        title: '退订链接无效',
        description: '此退订链接无效。',
      },
      unavailable: {
        title: '暂时无法退订',
        description: '退订服务暂时不可用，请稍后重试。',
      },
      actionError: {
        title: '退订失败',
        description: '未能完成退订，请重试。',
        action: '重试',
      },
    },
    backHome: '返回首页',
  },
  footer: {
    submitting: '正在订阅…',
    accepted: '请检查邮箱并确认订阅。',
    rateLimited: '尝试次数过多，请稍后重试。',
    unavailable: '邮件订阅服务暂时不可用，请稍后重试。',
  },
} as const
