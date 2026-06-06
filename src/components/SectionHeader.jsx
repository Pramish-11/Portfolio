export default function SectionHeader({ num, title, light = false }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'baseline', gap: 20, marginBottom: 60,
    }}>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 13,
        color: 'var(--accent)', fontWeight: 500,
      }}>{num}</span>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(34px, 4vw, 52px)',
        color: light ? 'var(--cream)' : 'var(--navy)', lineHeight: 1.1,
      }}>{title}</h2>
      <div style={{
        flex: 1, height: 1,
        background: light ? 'rgba(255,255,255,0.1)' : 'var(--line)',
        marginLeft: 20, marginBottom: 6,
      }} />
    </div>
  )
}
