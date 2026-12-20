// The Glassy theme's background: a faint goban grid and
// three slowly drifting color orbs. Fixed behind the
// page and hidden outside the glass site theme, so it costs
// nothing elsewhere.

const GRID = 56

export function GlassBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="glass:block pointer-events-none fixed inset-x-0 top-0 -z-10 hidden h-lvh overflow-hidden"
      style={{ backgroundColor: "var(--glass-bg)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--glass-grid) 1px,transparent 1px),linear-gradient(90deg,var(--glass-grid) 1px,transparent 1px)",
          backgroundSize: `${GRID}px ${GRID}px`,
        }}
      />
      <div
        className="glass-motion absolute rounded-full"
        style={{
          width: 720,
          height: 720,
          left: -180,
          top: -160,
          background: "var(--glass-accent)",
          opacity: "var(--glass-orb-1)",
          filter: "blur(140px)",
          animation:
            "glass-drift-1 26s ease-in-out infinite alternate",
        }}
      />
      <div
        className="glass-motion absolute rounded-full"
        style={{
          width: 640,
          height: 640,
          right: -160,
          top: "40%",
          background: "#0ea5e9",
          opacity: "var(--glass-orb-2)",
          filter: "blur(140px)",
          animation:
            "glass-drift-2 32s ease-in-out infinite alternate",
        }}
      />
      <div
        className="glass-motion absolute rounded-full"
        style={{
          width: 560,
          height: 560,
          left: "30%",
          top: "75%",
          background: "#a855f7",
          opacity: "var(--glass-orb-2)",
          filter: "blur(150px)",
          animation:
            "glass-drift-3 38s ease-in-out infinite alternate",
        }}
      />
    </div>
  )
}
