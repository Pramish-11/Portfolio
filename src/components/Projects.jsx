import { useState } from 'react'
import { useReveal } from './useReveal'
import SectionHeader from './SectionHeader'
import { projects } from '../data/portfolio'

export default function Projects() {
  const [headerRef, headerVisible] = useReveal()
  const [gridRef, gridVisible] = useReveal()

  return (
    <section id="projects" style={{ padding: '100px 80px', background: 'var(--light)' }}>
      <div ref={headerRef} style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'none' : 'translateY(24px)', transition: 'all 0.7s ease' }}>
        <SectionHeader num="02" title="Projects" />
      </div>

      <div ref={gridRef} style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32,
        opacity: gridVisible ? 1 : 0, transform: gridVisible ? 'none' : 'translateY(24px)',
        transition: 'all 0.7s ease 0.1s',
      }}>
        {projects.map((p, i) => <ProjectCard key={i} {...p} />)}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #projects { padding: 70px 24px !important; }
          #projects > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ProjectCard({ num, title, bullets }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: '1px solid var(--line)', padding: '48px 40px', position: 'relative',
        overflow: 'hidden', transition: 'box-shadow 0.3s',
        boxShadow: hovered ? '0 24px 64px rgba(10,22,40,0.08)' : 'none',
      }}
    >
      {/* top accent bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 4,
        background: 'var(--accent)',
        transform: hovered ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left', transition: 'transform 0.3s',
      }} />

      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 300,
        color: 'rgba(10,22,40,0.07)', lineHeight: 1, marginBottom: 20,
      }}>{num}</div>

      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 22,
        color: 'var(--navy)', marginBottom: 24,
      }}>{title}</div>

      <ul style={{ listStyle: 'none' }}>
        {bullets.map((b, i) => (
          <li key={i} style={{
            fontSize: 14, color: 'var(--muted)', fontWeight: 300, lineHeight: 1.7,
            padding: '8px 0', borderBottom: '1px solid var(--line)',
            display: 'flex', alignItems: 'flex-start', gap: 10,
          }}>
            <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}>→</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  )
}
