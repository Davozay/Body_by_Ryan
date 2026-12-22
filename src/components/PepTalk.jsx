import React, { useRef } from 'react'
import { gsap, useGsapScope, useQuietReveals } from '../anim/gsapSetup.js'
import { PEPTALK, PHOTOS } from '../data.js'

export default function PepTalk() {
  const root = useRef(null)
  useQuietReveals(root)

  useGsapScope(root, () => {
    const el = root.current
    gsap.fromTo(
      el.querySelector('[data-para-photo]'),
      { y: 60 },
      {
        y: -60,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    )
  })

  return (
    <section className="section band--ink" aria-labelledby="pep-title" ref={root}>
      <div className="wrap pep">
        <div className="pep__body" data-reveal>
          <span className="kicker kicker--volt">Real talk</span>
          <h2 className="pep__quote" id="pep-title">
            You can&rsquo;t <em>mess this up</em>
          </h2>
          {PEPTALK.body.map((b, i) => (
            <p key={i}>{b}</p>
          ))}
          <span className="pep__sign">{PEPTALK.sign}</span>
        </div>
        <div data-reveal data-delay="0.1">
          <div data-para-photo>
            <figure>
              <img
                src={PHOTOS.pep}
                alt="Ryan laughing outdoors"
                loading="lazy"
              />
              <figcaption>mood: unstoppable</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
