export default function Footer() {
  return (
    <footer style={{
      padding: '24px 80px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      borderTop: '1px solid rgba(255,255,255,0.08)',
      background: 'var(--navy)', flexWrap: 'wrap', gap: 8,
    }}>
      <p style={{
        fontFamily: 'var(--font-mono)', fontSize: 11,
        color: 'rgba(245,240,232,0.25)', letterSpacing: '0.1em',
      }}>
        © {new Date().getFullYear()} Pramish Neupane — All rights reserved
      </p>
      <p style={{
        fontFamily: 'var(--font-mono)', fontSize: 11,
        color: 'rgba(245,240,232,0.25)', letterSpacing: '0.1em',
      }}>
        QA Engineer Portfolio
      </p>

      <style>{`
        @media (max-width: 900px) {
          footer { padding: 20px 24px !important; justify-content: center !important; text-align: center; }
        }
      `}</style>
    </footer>
  )
}
