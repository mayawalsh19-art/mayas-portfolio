import { useEffect, useRef, useState } from 'react'
import { smoothLink } from '../smoothScroll'

// The hero art rebuilt from its own pieces (public/hero/s00–s13.png + blob.png) so visitors can
// pick up the shapes and move them around. Coordinates are in the original 1544 × 719 artboard.
const ART_W = 1544
const ART_H = 719
const PIECES = [
  // [src, x, y, width, height]
  ['/hero/s07.png', 0, 0, 181, 261],
  ['/hero/s13.png', 158, 0, 234, 27],
  ['/hero/s08.png', 533, 0, 371, 116],
  ['/hero/s10.png', 970, 0, 236, 108],
  ['/hero/s03.png', 1279, 0, 265, 228],
  ['/hero/s05.png', 270, 90, 253, 218],
  ['/hero/s12.png', 1145, 223, 96, 111],
  ['/hero/s06.png', 0, 297, 309, 243],
  ['/hero/s01.png', 1288, 283, 256, 436],
  ['/hero/s02.png', 230, 404, 511, 315],
  ['/hero/s04.png', 788, 422, 485, 216],
  ['/hero/s09.png', 54, 540, 218, 179],
  ['/hero/s11.png', 1044, 672, 247, 47],
  ['/hero/s00.png', 481, 219, 617, 212], // the MW logo, on top
]
const pct = (v, of) => `${(v / of) * 100}%`

// Read each piece's alpha once, so only the coloured part of a shape can be grabbed
function useAlphaMaps() {
  const maps = useRef([])
  useEffect(() => {
    PIECES.forEach(([src, , , w, h], i) => {
      const img = new Image()
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = w; c.height = h
        const ctx = c.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0, w, h)
        maps.current[i] = ctx.getImageData(0, 0, w, h).data
      }
      img.src = src
    })
  }, [])
  return maps
}

export default function Hero() {
  const [offsets, setOffsets] = useState(() => PIECES.map(() => ({ x: 0, y: 0 })))
  const [order, setOrder] = useState(() => PIECES.map((_, i) => i)) // paint order, last = on top
  const [active, setActive] = useState(null) // { i, tilt }
  const [moved, setMoved] = useState(false)
  const imgs = useRef([])
  const drag = useRef(null)
  const alpha = useAlphaMaps()

  // Which piece (topmost first) has a solid pixel under the pointer?
  const pieceAt = (cx, cy) => {
    for (let k = order.length - 1; k >= 0; k--) {
      const i = order[k], el = imgs.current[i], map = alpha.current[i]
      if (!el || !map) continue
      const r = el.getBoundingClientRect()
      if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) continue
      const [, , , w, h] = PIECES[i]
      const u = Math.min(w - 1, Math.floor(((cx - r.left) / r.width) * w))
      const v = Math.min(h - 1, Math.floor(((cy - r.top) / r.height) * h))
      if (map[(v * w + u) * 4 + 3] > 40) return i
    }
    return null
  }

  const onDown = e => {
    if (e.button !== 0) return
    const i = pieceAt(e.clientX, e.clientY)
    if (i === null) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { i, sx: e.clientX, sy: e.clientY, ox: offsets[i].x, oy: offsets[i].y, lx: e.clientX }
    setOrder(o => [...o.filter(k => k !== i), i])
    setActive({ i, tilt: 0 })
  }
  const onMove = e => {
    const d = drag.current
    if (!d) {
      e.currentTarget.style.cursor = pieceAt(e.clientX, e.clientY) === null ? '' : 'grab'
      return
    }
    e.currentTarget.style.cursor = 'grabbing'
    const x = d.ox + e.clientX - d.sx, y = d.oy + e.clientY - d.sy
    const tilt = Math.max(-10, Math.min(10, (e.clientX - d.lx) * 0.6))
    d.lx = e.clientX
    setOffsets(o => o.map((p, k) => (k === d.i ? { x, y } : p)))
    setActive({ i: d.i, tilt })
    if (!moved && Math.hypot(x, y) > 6) setMoved(true)
  }
  const onUp = e => { drag.current = null; setActive(null); e.currentTarget.style.cursor = '' }
  const reset = () => { setOffsets(PIECES.map(() => ({ x: 0, y: 0 }))); setMoved(false) }

  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#f2e9da]">
      <div className="hero-stage relative overflow-hidden"
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <div className="hero-canvas" role="img" aria-label="The MW logo surrounded by playful blue shapes you can drag around">
          <img src="/hero/blob.png" alt="" draggable={false} className="absolute inset-0 w-full h-full hero-piece-in" style={{ '--i': 0, zIndex: 1 }} />
          {PIECES.map(([src, x, y, w, h], i) => {
            const isActive = active?.i === i
            const { x: dx, y: dy } = offsets[i]
            return (
              <div key={src} className="absolute" style={{ left: pct(x, ART_W), top: pct(y, ART_H), width: pct(w, ART_W), height: pct(h, ART_H), zIndex: 2 + order.indexOf(i) }}>
                <div className="hero-float w-full h-full" style={{ '--fd': `${-((i * 0.73) % 5)}s`, '--fs': `${5 + (i % 4)}s`, animationPlayState: isActive ? 'paused' : undefined }}>
                  <img
                    ref={el => { imgs.current[i] = el }}
                    src={src} alt="" draggable={false}
                    className={`hero-piece hero-piece-in w-full h-full block select-none ${isActive ? 'is-dragging' : ''}`}
                    style={{ '--i': i + 1, transform: `translate(${dx}px, ${dy}px) rotate(${isActive ? active.tilt : 0}deg) scale(${isActive ? 1.06 : 1})` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Hint, then a way to put everything back */}
        {!moved && (
          <span className="hero-hint absolute left-4 bottom-4 md:left-6 md:bottom-6 z-[40] pointer-events-none font-lexend text-xs md:text-sm font-medium text-[#334e6f] bg-white/90 px-4 py-2 rounded-full shadow-sm">
            ✦ Drag the shapes around
          </span>
        )}
        {moved && (
          <button onClick={reset} onPointerDown={e => e.stopPropagation()}
            className="hero-hint absolute right-4 bottom-4 md:right-6 md:bottom-6 z-[40] font-lexend text-xs md:text-sm font-medium text-[#334e6f] bg-white/90 hover:bg-white px-4 py-2 rounded-full shadow-sm">
            ↺ Put them back
          </button>
        )}
      </div>

      <div className="hero-band relative bg-[#334e6f] px-6 md:px-[74.5px] py-8 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="hero-band-in">
          <p className="font-lexend text-sm md:text-base font-medium text-[#b5cfe0]">Maya Walsh</p>
          <h1 className="font-lexend font-black text-white text-[32px] md:text-[48px] leading-none mt-1">UI/UX Designer</h1>
          <div className="font-lexend text-sm md:text-base text-white/75 leading-relaxed mt-3 max-w-xl">
            Senior at the University of Kansas, graduating May 2027. Recent UI/UX intern at Delta Dental of Missouri.
          </div>
        </div>
        <div className="hero-band-in flex flex-wrap gap-3 shrink-0" style={{ animationDelay: '.15s' }}>
          <a href="#work" onClick={smoothLink('work')} className="font-lexend text-sm md:text-base font-medium bg-white text-[#334e6f] px-6 py-3 rounded-full hover:bg-[#f2e9da] hover:-translate-y-0.5 transition-all">
            See my work ↓
          </a>
          <a href="/maya-walsh-resume.pdf" target="_blank" rel="noopener noreferrer"
            className="font-lexend text-sm md:text-base font-medium text-white border border-white/60 px-6 py-3 rounded-full hover:bg-white/10 hover:-translate-y-0.5 transition-all">
            Resume
          </a>
        </div>
      </div>
    </section>
  )
}
