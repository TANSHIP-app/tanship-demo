import * as React from 'react'

const LazyDevelopmentTools = React.lazy(async () => {
  const [{ TanStackDevtools }, { TanStackRouterDevtoolsPanel }] = await Promise.all([
    import('@tanstack/react-devtools'),
    import('@tanstack/react-router-devtools'),
  ])

  return {
    default: function DevelopmentToolsContent() {
      return (
        <TanStackDevtools
          config={{ position: 'bottom-right' }}
          plugins={[
            {
              name: 'TanStack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
      )
    },
  }
})

export function DevelopmentTools() {
  if (!import.meta.env.DEV) return null
  return (
    <React.Suspense fallback={null}>
      <LazyDevelopmentTools />
    </React.Suspense>
  )
}
