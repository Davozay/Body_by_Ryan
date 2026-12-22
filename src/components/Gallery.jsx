import React, { useRef } from 'react'
import { useQuietReveals } from '../anim/gsapSetup.js'
import { GALLERY } from '../data.js'

export default function Gallery() {
  const root = useRef(null)
  useQuietReveals(root)

  return (
    <section
      className="section band--ink"
      aria-labelledby="gallery-title"
      ref={root}
    >
      <div className="wrap">
        <div className="gallery__head" data-reveal>
          <h2 id="gallery-title">
            Ryan, <em>off duty.</em>
          </h2>
          <p>
            Same guy, same energy — on the street or in your corner. More
            training shots dropping soon.
          </p>
        </div>
        <div className="gallery__strip" data-reveal data-delay="0.1">
          {GALLERY.map((g, i) => (
            <figure className="gallery__card" key={g.caption}>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <figcaption>
                {g.caption} <i>{`0${i + 1}`}</i>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
