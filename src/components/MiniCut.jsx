import React, { useRef } from 'react'
import { useQuietReveals } from '../anim/gsapSetup.js'
import { INSTAGRAM_URL, MINICUT } from '../data.js'

export default function MiniCut() {
  const root = useRef(null)
  useQuietReveals(root)

  return (
    <section className="section band--volt" aria-labelledby="minicut-title" ref={root}>
      <div className="wrap minicut">
        <div data-reveal>
          <span className="kicker">Free stuff</span>
          <h2 className="minicut__title" id="minicut-title">
            {MINICUT.title}
          </h2>
          <p className="minicut__body">{MINICUT.body}</p>
        </div>
        <div className="minicut__card" data-reveal data-delay="0.1">
          <ul className="minicut__perks">
            {MINICUT.perks.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <span className="minicut__price">for $0 — seriously</span>
          <a className="btn btn--ink btn--wide" href={INSTAGRAM_URL}>
            {MINICUT.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
