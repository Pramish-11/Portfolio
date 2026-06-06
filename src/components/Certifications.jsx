import { useState } from 'react'
import { useReveal } from './useReveal'
import SectionHeader from './SectionHeader'
import { certifications } from '../data/portfolio'

export default function Certifications() {
  const [headerRef, headerVisible] = useReveal()
  const [listRef, listVisible] = useReveal()

  return (
    <section id="certifications" style={{ padding: '100px 80px', background: 'var(--light)' }}>
      <div ref={headerRef} style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'none' : 'translateY(24px)', transition: 'all 0.7s ease' }}>
        <SectionHeader num="04" title="Certifications" />
      </div>

      <div ref={listRef} style={{ opacity: listVisible ? 1 : 0, transform: listVisible ? 'none' : 'translateY(24px)', transition: 'all 0.7s ease 0.1s' }}>
        {certifications.map((c, i) => <CertItem key={i} {...c} />)}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #certifications { padding: 70px 24px !important; }
        }
      `}</style>
    </section>
  )
}

function CertItem({ name, status }) {
  const [hovered, setHovered] = useState(false)
  const isProgress = status === 'In Progress'

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: `28px ${hovered ? '12px' : '0px'}`, borderBottom: '1px solid var(--line)',
        transition: 'padding 0.2s ease',
      }}
    >
      <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--navy)' }}>{name}</span>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: isProgress ? 'var(--navy)' : 'white',
        background: isProgress ? 'var(--accent)' : 'var(--blue)',
        padding: '5px 14px', whiteSpace: 'nowrap',
      }}>{status}</span>
    </div>
  )
}
