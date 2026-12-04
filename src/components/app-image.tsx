import * as React from 'react'

type AppImageProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  priority?: boolean
}

export const AppImage = React.forwardRef<HTMLImageElement, AppImageProps>(
  ({ fill, priority, style, sizes, ...props }, ref) => {
    return (
      <img
        ref={ref}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        sizes={sizes}
        style={
          fill
            ? {
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: style?.objectFit ?? 'cover',
                ...style,
              }
            : style
        }
        {...props}
      />
    )
  },
)

AppImage.displayName = 'AppImage'
