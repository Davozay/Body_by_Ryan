import React, { useRef } from 'react'
import { gsap, useGsapScope, useQuietReveals } from '../anim/gsapSetup.js'
import { BIO, OFFERINGS, PHOTOS } from '../data.js'

export default function About() {
  const root = useRef(null)
  useQuietReveals(root)

  useGsapScope(root, () => {
    const el = root.current
    gsap.fromTo(
      el.querySelector('[data-para-main]'),
      { y: 40 },
      {
        y: -40,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    )
    gsap.fromTo(
      el.querySelector('[data-para-small]'),
      { y: 70 },
      {
        y: -40,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    )
  })

  return (
    <section
      className="section"
      id="about"
      aria-labelledby="about-title"
      ref={root}
    >
      <div className="wrap about__grid">
        <div className="about__photos" data-reveal>
          <div data-para-main>
            <figure className="about__main">
              <img
                src={PHOTOS.aboutMain}
                alt="Ryan standing on a sunny city street"
                loading="lazy"
              />
            </figure>
          </div>
          <figure className="about__small" data-para-small>
            <img
              src={PHOTOS.aboutSmall}
              alt="Ryan smiling with his hand on his head"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="about__bio" data-reveal data-delay="0.1">
          <span className="kicker">Meet your coach</span>
          <h2 id="about-title">Hey, I&rsquo;m Ryan.</h2>
          {BIO.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <ul className="about__list" aria-label="What every plan includes">
            {OFFERINGS.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <span className="about__sign">— Coach Ryan</span>
        </div>
      </div>
    </section>
  )
}
