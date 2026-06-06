import { useState, useEffect } from 'react'

const links = ['Skills', 'Projects', 'Education', 'Certifications', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '18px 64px',
      background: scrolled ? 'rgba(253,251,247,0.95)' : 'rgba(253,251,247,0.7)',
      backdropFilter: 'blur(16px)',
      borderBottom: `1px solid ${scrolled ? 'rgba(10,22,40,0.12)' : 'transparent'}`,
      transition: 'all 0.3s ease',
    }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.15em', color: 'var(--blue)', fontWeight: 500 }}>
        PN / QA Engineer
      </div>

      {/* Desktop links */}
      <ul style={{ display: 'flex', gap: 36, listStyle: 'none', margin: 0 }} className="nav-desktop">
        {links.map(l => (
          <li key={l}>
            <a
              href={`#${l.toLowerCase()}`}
              onClick={e => handleNav(e, l)}
              style={{
                fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.1em',
                fontWeight: 500, color: 'var(--muted)', textTransform: 'uppercase',
                transition: 'color 0.2s', textDecoration: 'none',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--navy)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >
              {l}
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(o => !o)}
        style={{
          display: 'none', background: 'none', border: 'none',
          cursor: 'pointer', flexDirection: 'column', gap: 5, padding: 4,
        }}
        className="nav-hamburger"
        aria-label="Menu"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: 24, height: 2,
            background: 'var(--navy)',
            transition: 'transform 0.2s, opacity 0.2s',
            transform: menuOpen
              ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
              : i === 2 ? 'rotate(-45deg) translate(5px,-5px)'
              : 'scaleX(0)'
              : 'none',
            opacity: menuOpen && i === 1 ? 0 : 1,
          }} />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 60, left: 0, right: 0,
          background: 'var(--light)', borderBottom: '1px solid var(--line)',
          padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 20,
        }}>
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={e => handleNav(e, l)}
              style={{
                fontFamily: 'var(--font-mono)', fontSize: 14, letterSpacing: '0.1em',
                color: 'var(--navy)', textTransform: 'uppercase', fontWeight: 500,
              }}
            >
              {l}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
