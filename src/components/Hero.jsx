import { useEffect, useRef } from 'react'
import { personal } from '../data/portfolio'

export default function Hero() {
  const leftRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    setTimeout(() => {
      if (leftRef.current) { leftRef.current.style.opacity = 1; leftRef.current.style.transform = 'translateY(0)' }
    }, 100)
    setTimeout(() => {
      if (cardRef.current) { cardRef.current.style.opacity = 1; cardRef.current.style.transform = 'translateY(0)' }
    }, 350)
  }, [])

  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section style={{
      minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr',
      paddingTop: 80, position: 'relative', overflow: 'hidden',
    }}>
      {/* Right bg */}
      <div style={{
        position: 'absolute', top: 0, right: 0, width: '50%', height: '100%',
        background: 'var(--cream)', zIndex: 0,
      }}>
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(10,22,40,0.1) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }} />
      </div>

      {/* Left */}
      <div ref={leftRef} style={{
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '80px 64px 80px 80px', position: 'relative', zIndex: 2,
        opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em',
          color: 'var(--accent)', fontWeight: 500, textTransform: 'uppercase',
          marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <span style={{ display: 'block', width: 32, height: 1, background: 'var(--accent)' }} />
          Available for opportunities
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 6vw, 80px)',
          lineHeight: 1.0, color: 'var(--navy)', marginBottom: 28,
        }}>
          Pramish<br /><em style={{ fontStyle: 'italic', color: 'var(--blue)' }}>Neupane</em>
        </h1>

        <p style={{
          fontSize: 17, lineHeight: 1.8, color: 'var(--muted)',
          maxWidth: 420, fontWeight: 300, marginBottom: 48,
        }}>
          {personal.objective}
        </p>

        <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => scroll('projects')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '14px 32px', background: 'var(--navy)', color: 'white',
              fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.12em',
              textTransform: 'uppercase', border: 'none', cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(10,22,40,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
          >
            View Projects →
          </button>
          <button
            onClick={() => scroll('contact')}
            style={{
              fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.12em',
              textTransform: 'uppercase', color: 'var(--navy)', background: 'none',
              border: 'none', borderBottom: '1px solid var(--navy)', padding: '0 0 2px',
              cursor: 'pointer', transition: 'color 0.2s',
            }}
          >
            Get in touch
          </button>
        </div>
      </div>

      {/* Card */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '80px 80px 80px 40px', position: 'relative', zIndex: 1,
      }}>
        <div ref={cardRef} style={{
          background: 'var(--light)', border: '1px solid var(--line)',
          padding: 48, position: 'relative', width: '100%', maxWidth: 380,
          opacity: 0, transform: 'translateY(24px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
          animation: 'floatCard 6s ease-in-out infinite 1s',
        }}>
          <div style={{
            position: 'absolute', top: 12, left: 12, right: -12, bottom: -12,
            background: 'var(--accent)', opacity: 0.12, zIndex: -1,
          }} />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--navy)', marginBottom: 6 }}>
            Pramish Neupane
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em',
            color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 32,
          }}>
            QA Engineer in Training
          </div>
          {[
            { num: '2', label: 'Projects Completed' },
            { num: '3+', label: 'Certifications (incl. ISTQB)' },
            { num: '10+', label: 'QA Skills & Tools' },
          ].map(s => (
            <div key={s.num} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
              padding: '20px 0', borderTop: '1px solid var(--line)',
            }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--blue)', lineHeight: 1 }}>{s.num}</span>
              <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 300, textAlign: 'right', maxWidth: 140 }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes floatCard {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @media (max-width: 900px) {
          section { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
