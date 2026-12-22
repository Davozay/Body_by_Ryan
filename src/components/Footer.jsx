import React from 'react'
import { BRAND, SOCIALS } from '../data.js'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#coaching', label: 'Coaching' },
  { href: '#results', label: 'Results' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__big">
          Ready when
          <br />
          you are. <a href="#contact">Let&rsquo;s go.</a>
        </p>
        <div className="footer__rows">
          <nav className="footer__links" aria-label="Sections">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <nav className="footer__links" aria-label="Socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
          </nav>
          <p className="footer__fine">
            © {new Date().getFullYear()} {BRAND}. Train hard, eat pizza.
          </p>
        </div>
      </div>
    </footer>
  )
}
