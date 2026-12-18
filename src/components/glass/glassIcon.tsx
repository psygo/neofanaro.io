import type { CSSProperties } from "react"

type GlassIconProps = {
  src: string
  size?: number
  className?: string
}

// Renders one of the site's single-color SVG icons (public/nav,
// public/footer) in the current text color, by using it as a
// mask — so it can take the glass theme's accent colors instead
// of the black it was drawn in.
export function GlassIcon({
  src,
  size = 16,
  className = "",
}: GlassIconProps) {
  const style: CSSProperties = {
    width: size,
    height: size,
    backgroundColor: "currentColor",
    maskImage: `url(${src})`,
    WebkitMaskImage: `url(${src})`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
      style={style}
    />
  )
}
