import React, { useRef } from 'react'
import { gsap, useGsapScope, useQuietReveals } from '../anim/gsapSetup.js'
import { HERO, MARQUEE, PHOTOS } from '../data.js'

export default function Hero() {
  const root = useRef(null)
  useQuietReveals(root)

  useGsapScope(root, () => {
    const el = root.current
    gsap.to(el.querySelector('[data-para-photo]'), {
      y: 60,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to(el.querySelector('[data-para-badge]'), {
      y: -50,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow" data-reveal>
            {HERO.eyebrow}
          </p>
          <h1 data-reveal data-delay="0.05">
            {HERO.titleA} <span className="marker">{HERO.titleAccent}</span>
          </h1>
          <p className="hero__sub" data-reveal data-delay="0.1">
            {HERO.sub}
          </p>
          <div className="hero__ctas" data-reveal data-delay="0.15">
            <a className="btn btn--ink" href="#contact">
              {HERO.primaryCta}
            </a>
            <a className="btn btn--paper" href="#results">
              {HERO.secondaryCta}
            </a>
          </div>
          <ul className="hero__points" data-reveal data-delay="0.2">
            {HERO.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="hero__art" data-reveal data-delay="0.1">
          <div data-para-photo>
            <figure className="hero__main">
              <img
                src={PHOTOS.heroMain}
                alt="Ryan smiling in sunglasses on a sunny street"
                loading="eager"
              />
            </figure>
          </div>
          <figure className="hero__small" aria-hidden="true">
            <img src={PHOTOS.heroSmall} alt="" loading="eager" />
          </figure>
          <div className="hero__badge" data-para-badge aria-hidden="true">
            <small>certified</small>
            no&nbsp;BS
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
