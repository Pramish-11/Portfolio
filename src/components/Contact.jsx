import { useReveal } from './useReveal'
import SectionHeader from './SectionHeader'
import { personal } from '../data/portfolio'

export default function Contact() {
  const [headerRef, headerVisible] = useReveal()
  const [bodyRef, bodyVisible] = useReveal()

  const contacts = [
    { label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
    { label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { label: 'Location', value: personal.location, href: null },
  ]

  return (
    <section id="contact" style={{
      padding: '120px 80px', background: 'var(--navy)', textAlign: 'center',
    }}>
      <div ref={headerRef} style={{
        opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'none' : 'translateY(24px)',
        transition: 'all 0.7s ease',
        display: 'flex', justifyContent: 'center',
      }}>
        <SectionHeader num="05" title="Get in Touch" light />
      </div>

      <div ref={bodyRef} style={{
        opacity: bodyVisible ? 1 : 0, transform: bodyVisible ? 'none' : 'translateY(24px)',
        transition: 'all 0.7s ease 0.1s',
      }}>
        <p style={{
          fontSize: 18, color: 'rgba(245,240,232,0.5)', fontWeight: 300,
          maxWidth: 480, margin: '0 auto 56px', lineHeight: 1.7,
        }}>
          Open to entry-level QA Engineer opportunities and internships. Let's connect!
        </p>

        <div style={{ display: 'flex', gap: 0, justifyContent: 'center', flexWrap: 'wrap' }}>
          {contacts.map((c, i) => <ContactLink key={i} {...c} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact { padding: 70px 24px !important; }
        }
      `}</style>
    </section>
  )
}

function ContactLink({ label, value, href }) {
  const [hovered, setHovered] = useState(false)
  const Tag = href ? 'a' : 'div'

  return (
    <Tag
      href={href || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        padding: '32px 48px',
        border: `1px solid ${hovered ? 'var(--accent)' : 'rgba(255,255,255,0.1)'}`,
        textDecoration: 'none', cursor: href ? 'pointer' : 'default',
        background: hovered ? 'rgba(255,255,255,0.05)' : 'transparent',
        transition: 'all 0.2s',
      }}
    >
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em',
        textTransform: 'uppercase', color: 'var(--accent)',
      }}>{label}</span>
      <span style={{ fontSize: 15, color: 'var(--cream)', fontWeight: 300 }}>{value}</span>
    </Tag>
  )
}

import { useState } from 'react'
