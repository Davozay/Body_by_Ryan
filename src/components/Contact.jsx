import React, { useRef } from 'react'
import { useQuietReveals } from '../anim/gsapSetup.js'
import { CONTACT, PHOTOS, SOCIALS } from '../data.js'

export default function Contact() {
  const root = useRef(null)
  useQuietReveals(root)

  return (
    <section className="section" id="contact" aria-labelledby="contact-title" ref={root}>
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="kicker">Say hi</span>
          <h2 id="contact-title">
            {CONTACT.title}
          </h2>
        </div>
        <div className="contact__grid">
          <div data-reveal>
            <p className="contact__body">{CONTACT.body}</p>
            <ul className="socials">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href}>
                    {s.label}
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal data-delay="0.1">
            <figure className="contact__photo">
              <img
                src={PHOTOS.contact}
                alt="Ryan smiling in sunglasses"
                loading="lazy"
              />
              <figcaption>i actually answer, promise</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
