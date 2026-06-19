'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#project', label: 'Project' },
  { href: '#petnfc', label: 'PetNFC' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: scrolled ? '12px 48px' : '20px 48px',
      background: 'rgba(15,23,42,.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,.05)',
      transition: 'padding .3s',
    }}>
      <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', letterSpacing: '-.02em' }}>
        Daniel<span style={{ color: 'var(--blue)' }}>.</span>Cheng
      </div>
      <ul style={{ display: 'flex', gap: 36, listStyle: 'none' }}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} style={{
              color: 'rgba(255,255,255,.7)', textDecoration: 'none',
              fontSize: 13, fontWeight: 500, letterSpacing: '.05em', textTransform: 'uppercase',
            }}>{l.label}</a>
          </li>
        ))}
      </ul>
      <div style={{
        width: 38, height: 38, borderRadius: '50%', overflow: 'hidden',
        border: '2px solid rgba(255,255,255,.25)',
        boxShadow: '0 2px 12px rgba(0,0,0,.4)', flexShrink: 0,
      }}>
        <Image src="/photo.jpg" alt="Daniel Cheng" width={38} height={38}
          style={{ objectFit: 'cover', objectPosition: 'center top' }} />
      </div>
    </nav>
  )
}
