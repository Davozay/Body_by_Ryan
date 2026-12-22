import React, { useRef } from 'react'
import { useQuietReveals } from '../anim/gsapSetup.js'
import { TESTIMONIALS } from '../data.js'

export default function Testimonials() {
  const root = useRef(null)
  useQuietReveals(root)

  return (
    <section
      className="section"
      id="results"
      aria-labelledby="results-title"
      ref={root}
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="kicker">Client stories</span>
          <h2 id="results-title">
            Real people. Real results.
          </h2>
          <p>
            Here&rsquo;s what happens when the plan fits the person — not the
            other way around.
          </p>
        </div>
        <div className="quotes">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="quotes__item"
              data-reveal
              data-delay={(i % 3) * 0.08}
            >
              <span className="quotes__stars" aria-hidden="true">
                ★★★★★
              </span>
              <blockquote>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption>
                <span className="quotes__avatar" aria-hidden="true">
                  {t.name[0]}
                </span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.detail}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
