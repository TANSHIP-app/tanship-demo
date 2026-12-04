export const heroShowcase = {
  hero: {
    problemTitleLineOne: "don't rebuild the plumbing",
    problemTitleLineTwo: "every single time",
    problemDescriptionLineOne:
      "Every SaaS needs auth, payments, a database, and email delivery.",
    problemDescriptionLineTwo:
      "Weeks of boilerplate before you can ship a single feature.",
    utilityTitlePrefix: "instead of wiring up",
    utilityTitleAccent: "auth",
    utilityTitleSuffix: "from scratch",
    utilityDescriptionLineOne: "The full product ships with auth, payments, database, and email",
    utilityDescriptionLineTwo: "wired and ready — this demo previews the screens.",
  },
  stage: {
    previewLabel: "Template capability preview",
    responsiveLayout: "Responsive layout",
    breakpoints: ["sm", "md", "lg", "xl", "2xl"],
    themeTokens: "Theme tokens",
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
    codeComment: "// A ready-made, localized CTA",
    resultComment: "// Result:",
    codeSnippet:
      '<Button asChild size="lg">\n  <AppLink href="/sign-up">Get started</AppLink>\n</Button>',
    codeButton: "Get started",
  },
} as const
