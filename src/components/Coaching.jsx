import React, { useRef } from 'react'
import { gsap, useGsapScope, useQuietReveals } from '../anim/gsapSetup.js'
import { PILLARS } from '../data.js'

const TILTS = ['-1.5deg', '1.5deg', '-1deg', '1deg']

export default function Coaching() {
  const root = useRef(null)
  useQuietReveals(root)

  useGsapScope(root, () => {
    root.current.querySelectorAll('[data-para-pillar]').forEach((node) => {
      gsap.fromTo(
        node,
        { y: 36 },
        {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    })
  })

  return (
    <section
      className="section"
      id="coaching"
      aria-labelledby="coaching-title"
      ref={root}
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="kicker">Why train with me</span>
          <h2 id="coaching-title">Coaching that actually fits your life.</h2>
          <p>
            Tons of trainers out there — I get that choosing is hard.
            Here&rsquo;s what makes this different.
          </p>
        </div>

        {PILLARS.map((p, i) => (
          <article key={p.title} className="pillar" data-reveal>
            <span className="pillar__index" aria-hidden="true">
              {`0${i + 1}`}
            </span>
            <figure
              data-para-pillar
              style={{ '--tilt': TILTS[i % TILTS.length] }}
            >
              <img src={p.img} alt={p.alt} loading="lazy" />
            </figure>
            <div className="pillar__body">
              <span className="tag">{p.tag}</span>
              <h3>{p.title}</h3>
              {p.body.map((b, k) => (
                <p key={k}>{b}</p>
              ))}
              <a className="text-link" href="#contact">
                Start with this →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
