import type { HeroShowcaseMessages } from "@/features/landing/hero-showcase/messages"

export const heroShowcase = {
  hero: {
    problemTitleLineOne: "不必重复搭建基础管线",
    problemTitleLineTwo: "每次都从零开始",
    problemDescriptionLineOne:
      "每个 SaaS 都需要认证、支付、数据库和邮件发送。",
    problemDescriptionLineTwo:
      "功能还没上线，样板代码先写几周。",
    utilityTitlePrefix: "不必从零搭建",
    utilityTitleAccent: "认证",
    utilityTitleSuffix: "",
    utilityDescriptionLineOne:
      "完整版内置认证、支付、数据库和邮件功能，",
    utilityDescriptionLineTwo:
      "已配置就绪——本演示仅预览界面。",
  },
  stage: {
    previewLabel: "模板能力预览",
    responsiveLayout: "响应式布局",
    breakpoints: ["sm", "md", "lg", "xl", "2xl"],
    themeTokens: "主题令牌",
    tokens: [
      "primary",
      "secondary",
      "accent",
      "muted",
      "destructive",
      "chart-1",
      "chart-2",
      "chart-3",
    ],
    codeComment: "// 开箱即用的本地化 CTA",
    resultComment: "// 结果：",
    codeSnippet:
      '<Button asChild size="lg">\n  <AppLink href="/zh/sign-up">免费开始</AppLink>\n</Button>',
    codeButton: "免费开始",
  },
} satisfies HeroShowcaseMessages
