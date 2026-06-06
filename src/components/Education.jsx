import { useReveal } from './useReveal'
import SectionHeader from './SectionHeader'
import { education } from '../data/portfolio'

export default function Education() {
  const [headerRef, headerVisible] = useReveal()
  const [bodyRef, bodyVisible] = useReveal()

  return (
    <section id="education" style={{ padding: '100px 80px', background: 'var(--cream)' }}>
      <div ref={headerRef} style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'none' : 'translateY(24px)', transition: 'all 0.7s ease' }}>
        <SectionHeader num="03" title="Education" />
      </div>

      <div ref={bodyRef} style={{ opacity: bodyVisible ? 1 : 0, transform: bodyVisible ? 'none' : 'translateY(24px)', transition: 'all 0.7s ease 0.1s' }}>
        {education.map((e, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '200px 1fr',
            gap: 48, alignItems: 'start',
            padding: '48px 0', borderTop: '1px solid var(--line)',
          }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 13,
              color: 'var(--accent)', letterSpacing: '0.1em', paddingTop: 4,
            }}>{e.period}</div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--navy)', marginBottom: 10 }}>
                {e.degree}
              </div>
              <div style={{ fontSize: 15, color: 'var(--muted)', fontWeight: 300, marginBottom: 6, fontStyle: 'italic' }}>
                {e.school}
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 300 }}>
                {e.detail}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #education { padding: 70px 24px !important; }
          #education div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
    </section>
  )
}
