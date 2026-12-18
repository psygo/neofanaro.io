import { WithReactChildren } from "@types"

// Unlike layout.tsx, a template remounts on every navigation, which
// restarts the Glassy theme's slide-in (see .glass-page-slide in
// globals.css). Outside that theme the wrapper is `display:
// contents`, so it adds nothing to the layout.
export default function Template({
  children,
}: WithReactChildren) {
  return (
    <div className="glass-page-slide glass:block contents">
      {children}
    </div>
  )
}
