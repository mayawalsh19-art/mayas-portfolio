// A slow, eased scroll to a section (the default browser jump felt too abrupt).
// Leaves room for the sticky 68px nav. Instant when the visitor prefers reduced motion.
const NAV = 68
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export function scrollToSection(id) {
  const el = id === 'home' ? document.body : document.getElementById(id)
  if (!el) return
  const target = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - NAV
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { window.scrollTo(0, target); return }
  const start = window.scrollY
  const dist = target - start
  const duration = Math.min(1500, Math.max(800, Math.abs(dist) * 0.7))
  let t0
  const step = now => {
    t0 ??= now
    const p = Math.min(1, (now - t0) / duration)
    window.scrollTo(0, start + dist * ease(p))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// onClick handler for <a href="#id"> links
export const smoothLink = id => e => { e.preventDefault(); scrollToSection(id) }
