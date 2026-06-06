import { useReveal } from './useReveal'
import SectionHeader from './SectionHeader'
import { skills, tools } from '../data/portfolio'

export default function Skills() {
  const [headerRef, headerVisible] = useReveal()
  const [gridRef, gridVisible] = useReveal()
  const [toolsRef, toolsVisible] = useReveal()

  return (
    <section id="skills" style={{ padding: '100px 80px', background: 'var(--navy)' }}>
      <div ref={headerRef} style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'none' : 'translateY(24px)', transition: 'all 0.7s ease' }}>
        <SectionHeader num="01" title="Skills" light />
      </div>

      <div ref={gridRef} style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2,
        opacity: gridVisible ? 1 : 0, transform: gridVisible ? 'none' : 'translateY(24px)',
        transition: 'all 0.7s ease 0.1s',
      }}>
        {skills.map((s, i) => (
          <SkillBlock key={i} {...s} />
        ))}
      </div>

      <div ref={toolsRef} style={{
        display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 40,
        opacity: toolsVisible ? 1 : 0, transform: toolsVisible ? 'none' : 'translateY(24px)',
        transition: 'all 0.7s ease 0.2s',
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'rgba(245,240,232,0.35)',
          display: 'flex', alignItems: 'center', marginRight: 8,
        }}>Tools:</span>
        {tools.map((t, i) => (
          <ToolTag key={i} label={t} />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #skills { padding: 70px 24px !important; }
          #skills > div:nth-child(2) { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          #skills > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function SkillBlock({ icon, name, desc }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        padding: '32px 28px', transition: 'background 0.2s',
      }}
    >
      <span style={{ fontSize: 28, marginBottom: 16, display: 'block' }}>{icon}</span>
      <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--cream)', marginBottom: 8 }}>{name}</div>
      <div style={{ fontSize: 13, color: 'rgba(245,240,232,0.45)', fontWeight: 300, lineHeight: 1.6 }}>{desc}</div>
    </div>
  )
}

function ToolTag({ label }) {
  const [hovered, setHovered] = useState(false)
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: hovered ? 'var(--accent)' : 'var(--cream)',
        border: `1px solid ${hovered ? 'var(--accent)' : 'rgba(255,255,255,0.2)'}`,
        padding: '8px 20px', transition: 'all 0.2s', cursor: 'default',
      }}
    >{label}</span>
  )
}

// Need useState in scope
import { useState } from 'react'
