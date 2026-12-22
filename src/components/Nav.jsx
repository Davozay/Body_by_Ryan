import React from 'react'
import { BRAND } from '../data.js'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#coaching', label: 'Coaching' },
  { href: '#results', label: 'Results' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label={`${BRAND} — home`}>
        Body <span className="by">by</span> Ryan
      </a>
      <nav className="nav__links" aria-label="Sections">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="btn btn--small btn--ink" href="#contact">
        Work with me
      </a>
    </header>
  )
}
