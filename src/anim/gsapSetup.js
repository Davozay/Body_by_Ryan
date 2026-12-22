// Shared GSAP setup: registers ScrollTrigger and exposes a scoped-effect hook.
// The hook no-ops under prefers-reduced-motion, and every entrance animation
// uses gsap.from (never CSS-hidden initial states), so content is always
// visible when animation is off or unavailable.
import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

// Run GSAP setup scoped to `ref`, with automatic cleanup on unmount.
// `create` receives no scoping magic — query inside `ref.current` explicitly.
export function useGsapScope(ref, create, deps = []) {
  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined
    const ctx = gsap.context(create, ref)
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

// Quiet entrance reveals: fade [data-reveal] nodes up once, on scroll.
// Optional per-node delay via data-delay (seconds).
export function useQuietReveals(ref, deps = []) {
  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      ref.current.querySelectorAll('[data-reveal]').forEach((node) => {
        gsap.from(node, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: parseFloat(node.dataset.delay || 0),
          scrollTrigger: { trigger: node, start: 'top 90%', once: true },
        })
      })
    }, ref)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export { gsap, ScrollTrigger }
