import { useEffect, useRef, useState } from 'react'
import Plot from './graveyard/Plot'

// Subscription Graveyard: case study for the subscription app (Figma design + working demo app).
// Styled in the app's own brand: Bagel Fat One / DM Sans / Space Mono on Bone, Ink and Grave Plum.
// Motion lives in index.css (gy-* classes) and switches off with prefers-reduced-motion.

const C = {
  ink: '#1E1B2E', plum: '#3B2F5C', bone: '#F6F1E7', paper: '#FFFFFF', stone: '#C9C4D6',
  dirt: '#6B4A3A', moss: '#7FD67A', pumpkin: '#FF8A3D', blush: '#FF9EC4', candle: '#FFD166',
}
const DISPLAY = "'Bagel Fat One', 'Arial Rounded MT Bold', system-ui, sans-serif"
const BODY = "'DM Sans', system-ui, -apple-system, sans-serif"
const MONO = "'Space Mono', ui-monospace, Menlo, monospace"
const BONE_TXT = 'rgba(246,241,231,0.82)'
const INK_TXT = 'rgba(30,27,46,0.78)'

// Fades a block up the first time it scrolls into view
function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold: 0.12 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return <Tag ref={ref} className={`gy-reveal ${inView ? 'gy-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</Tag>
}

const Kicker = ({ children, night }) => (
  <p className="text-[13px] font-bold uppercase tracking-[0.08em] mb-3" style={{ fontFamily: MONO, color: night ? C.candle : C.dirt }}>{children}</p>
)
const H2 = ({ children, night }) => (
  <h2 className="text-[32px] md:text-[48px] leading-[1.05] mb-6" style={{ fontFamily: DISPLAY, color: night ? C.bone : C.ink, textWrap: 'balance' }}>{children}</h2>
)
const Body = ({ children, night, className = '' }) => (
  <p className={`text-base md:text-lg leading-relaxed ${className}`} style={{ fontFamily: BODY, color: night ? BONE_TXT : INK_TXT }}>{children}</p>
)

const Phone = ({ src, alt, night, className = '', style }) => (
  <img src={src} alt={alt} draggable="false" className={`block h-auto rounded-[28px] select-none ${className}`}
    style={{ boxShadow: night ? '0 0 0 2px rgba(201,196,214,0.4), 0 18px 40px -14px rgba(0,0,0,0.55)' : '0 16px 40px -16px rgba(30,27,46,0.45)', ...style }} />
)

// The ground Plot lives in: a dirt mound with grass, used along the bottom of the hero
function Ground() {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-[56px] md:h-[90px] z-20 pointer-events-none" aria-hidden="true">
      <path d="M0 40 C 240 10, 480 10, 720 28 S 1200 50, 1440 18 L 1440 90 L 0 90 Z" fill={C.dirt} stroke={C.ink} strokeWidth="4" />
      {[[120, 26], [410, 18], [690, 26], [980, 34], [1290, 24]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y + 6} l4 -16 l4 12 l5 -18 l3 20`} stroke={C.moss} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ))}
      {[[260, 60], [560, 70], [860, 62], [1120, 72], [1360, 64]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#8C6550" />)}
    </svg>
  )
}

const GAP = [
  ['Content', 'Money apps are spreadsheets.', 'Rocket Money, Monarch and Copilot find subscriptions, but they’re one tab in a big finance tool.'],
  ['Sleepy', 'Cancelling has no payoff.', 'Once something is cancelled it disappears. Nobody shows the money you kept.'],
  ['Resurrected', 'Nobody tracks the comeback.', 'People cancel and sign back up on repeat, and no app shows it.'],
]

const STEPS = [
  ['/graveyard/screen-ghost-the-trials.png', 'Find them', 'Link a bank and Plot finds everything you pay for. Ghost the free trials you don’t want.'],
  ['/graveyard/screen-check-in-swipe.png', 'Check in once a month', 'On the 1st, swipe through each subscription and say how much you used it.'],
  ['/graveyard/screen-verdict.png', 'Get the verdict', 'Plot sorts them into worth it, on thin ice and barely used.'],
  ['/graveyard/screen-shall-we-sheet.png', 'Bury what you don’t use', 'Plot opens the cancel page, then asks if it worked before it digs a grave.'],
  ['/graveyard/screen-notifications.png', 'Pay less for the rest', 'Plot finds cheaper ways to pay, like student discounts, yearly plans and bundles.'],
  ['/graveyard/screen-graveyard.png', 'Watch the savings', 'Every cancelled subscription gets a tombstone and adds to what you’ve saved.'],
]

const PROCESS = [
  ['Research', 'I compared six subscription and money apps, plus Duolingo for its mascot and small monthly habit.'],
  ['System flow', 'I mapped every path through the app before drawing a screen.'],
  ['Wireframes', 'Ten grayscale screens to test the flow before adding color.'],
  ['Figma, then Claude', 'I designed every screen in Figma from shared components, then built it with Claude Code into a real web app you can add to your phone. It uses a pretend bank.'],
]

// What changed after the first build, in order
const ROUNDS = [
  ['Round 2', '/graveyard/screen-ghost-the-trials.png', 'I used it every day', 'That showed what was missing: ghosts for free trials, search, add-ons, cheaper plans and burial animations.'],
  ['Round 3', '/graveyard/screen-dashboard.png', 'I calmed it down', 'Feedback said Home was too busy. Every color got one job, deals moved behind a bell and the copy got shorter.'],
  ['Round 4', '/graveyard/screen-settings.png', 'I made it easier on the eyes', 'One thin outline everywhere, colors that pass WCAG AA, a shorter Settings page, the nav bar on every screen and plainer words. Comebacks now ask if they worked and go to the top of your list.'],
]

// User test 01 (Nov 18, 2026). Full board is in Figma.
const T_IMG = n => `/graveyard/testing/test-${n}.jpg`
const TEST_STATS = [['5/5', 'tasks finished'], ['17', 'problems found'], ['17', 'fixed the next day']]
const TEST_TOP = [
  ['reminder-too-late', 'The reminder came too late', 'A trial charged in 2 days, but the only option was “remind me in 3 days.”', 'Plot now reminds you the day before a trial ends.'],
  ['savings-numbers-disagree', 'The savings numbers disagreed', 'The same savings showed three different totals on three screens.', 'One savings number everywhere, with a breakdown.'],
  ['saved-on-day-one', '“You’ve saved $125.75” on day one', 'That counted things cancelled before the app was ever opened.', 'Savings start at $0 and grow with each burial.'],
]

const MOODS = [
  ['Content', 'Default', 'Dashboard, empty states, onboarding.', '#E5F6E4'],
  ['Sleepy', 'Sleepy', 'A subscription you haven’t touched in a while.', '#E7E3EF'],
  ['Alarmed', 'Alarmed', 'A free trial about to charge you.', '#FFE6D5'],
  ['Resurrected', 'Resurrected', 'Something you brought back.', '#FFF5DC'],
]

const SWATCHES = [
  ['Midnight Ink', '#1E1B2E'], ['Grave Plum', '#3B2F5C'], ['Bone', '#F6F1E7'], ['Tombstone', '#C9C4D6'], ['Fresh Dirt', '#6B4A3A'],
  ['Money Moss', '#7FD67A'], ['Pumpkin Alarm', '#FF8A3D'], ['Ghost Blush', '#FF9EC4'], ['Candlelight', '#FFD166'], ['Paper', '#FFFFFF'],
]

const APP_URL = '/graveyard-app/'

const DETAILS = [
  ['Type', 'Mobile app'],
  ['Year', '2026'],
  ['Tools', 'Figma, Claude Code, HTML, CSS, JavaScript, Plaid (test mode)'],
  ['Screens', '40'],
]

const TAGS = [['Mobile App', C.moss], ['Branding', C.blush], ['UX / UI', C.candle]]

const Arrow = ({ dir, onClick, disabled }) => (
  <button onClick={onClick} disabled={disabled} aria-label={dir < 0 ? 'Previous step' : 'Next step'}
    className="gy-btn w-12 h-12 rounded-full grid place-items-center text-xl disabled:opacity-30 disabled:pointer-events-none"
    style={{ background: C.bone, color: C.ink, border: `2px solid ${C.ink}`, fontFamily: BODY }}>
    {dir < 0 ? '‹' : '›'}
  </button>
)

// How it works: one step at a time. Arrows, step tabs, swipe and arrow keys all work.
function StepsCarousel() {
  const [i, setI] = useState(0)
  const start = useRef(null)
  const go = n => setI(Math.max(0, Math.min(STEPS.length - 1, n)))
  return (
    <div
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="How it works"
      onKeyDown={e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1) }}
      onPointerDown={e => { start.current = e.clientX }}
      onPointerUp={e => { if (start.current === null) return; const dx = e.clientX - start.current; start.current = null; if (dx < -50) go(i + 1); if (dx > 50) go(i - 1) }}
      className="outline-none focus-visible:ring-2 focus-visible:ring-[#FFD166] rounded-[24px]"
    >
      {/* Step tabs */}
      <div className="flex flex-wrap gap-2 mb-8 md:mb-10" role="tablist">
        {['Find', 'Check in', 'Verdict', 'Bury', 'Pay less', 'Save'].map((t, n) => (
          <button key={t} role="tab" aria-selected={n === i} onClick={() => setI(n)}
            className="text-sm font-medium px-4 py-2 rounded-full transition-colors"
            style={{ fontFamily: BODY, background: n === i ? C.candle : 'transparent', color: n === i ? C.ink : C.bone, border: `2px solid ${n === i ? C.candle : 'rgba(201,196,214,0.5)'}` }}>
            <span style={{ fontFamily: MONO }}>{n + 1}</span>&nbsp; {t}
          </button>
        ))}
      </div>

      {/* Slides */}
      <div className="overflow-hidden">
        <div className="gy-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {STEPS.map(([src, t, d], n) => (
            <div key={t} className="w-full shrink-0 grid md:grid-cols-2 gap-8 md:gap-16 items-center" aria-hidden={n !== i}>
              <div className="flex justify-center">
                <Phone night src={src} alt={t} className="w-[58%] md:w-[52%]" style={{ transform: n === i ? 'none' : 'scale(.92)', transition: 'transform .55s cubic-bezier(.2,.8,.2,1)' }} />
              </div>
              <div className="text-center md:text-left">
                <span className="text-[64px] md:text-[96px] leading-none block mb-2" style={{ fontFamily: DISPLAY, color: C.pumpkin }}>{n + 1}</span>
                <h3 className="text-[28px] md:text-[40px] leading-tight mb-4" style={{ fontFamily: DISPLAY, color: C.bone }}>{t}</h3>
                <Body night className="max-w-md mx-auto md:mx-0">{d}</Body>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-10 md:mt-12">
        <Arrow dir={-1} onClick={() => go(i - 1)} disabled={i === 0} />
        <div className="flex gap-2" aria-hidden="true">
          {STEPS.map((_, n) => <span key={n} className="h-2 rounded-full transition-all duration-300" style={{ width: n === i ? 28 : 8, background: n === i ? C.candle : 'rgba(201,196,214,0.45)' }} />)}
        </div>
        {/* The counter hangs off the right edge so the buttons and dots stay exactly centered */}
        <div className="relative">
          <Arrow dir={1} onClick={() => go(i + 1)} disabled={i === STEPS.length - 1} />
          <span className="absolute left-full top-1/2 -translate-y-1/2 ml-4 text-sm whitespace-nowrap" style={{ fontFamily: MONO, color: C.stone }}>{i + 1} / {STEPS.length}</span>
        </div>
      </div>
    </div>
  )
}

// Color swatch that copies its hex code when clicked
function Swatch({ name, hex }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(hex).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1200) }).catch(() => {})
  }
  return (
    <button onClick={copy} className="gy-swatch text-left" aria-label={`Copy ${name} ${hex}`}>
      <div className="aspect-square rounded-[14px] grid place-items-center" style={{ background: hex, border: `2px solid ${C.ink}` }}>
        {copied && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ fontFamily: MONO, background: C.ink, color: C.bone }}>Copied</span>}
      </div>
      <p className="text-[11px] md:text-xs font-medium mt-1.5 leading-tight" style={{ fontFamily: BODY, color: C.ink }}>{name}</p>
      <p className="text-[10px] md:text-[11px]" style={{ fontFamily: MONO, color: C.plum }}>{hex}</p>
    </button>
  )
}

export default function SubscriptionGraveyardModal({ onClose, next }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="graveyard-cs fixed inset-0 z-50 overflow-y-auto overflow-x-hidden" style={{ background: C.bone, color: C.ink }}>

      {/* Sticky nav (same as the other case studies) */}
      <nav className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm flex items-center justify-between px-6 md:px-16 h-[60px] shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
        <button onClick={onClose} className="font-lexend text-sm text-[#334e6f] flex items-center gap-2 hover:opacity-60 transition-opacity">
          ← Back to Work
        </button>
        <span className="font-lexend font-bold text-[#334e6f] text-sm">Maya Walsh</span>
      </nav>

      {/* Hero: the wordmark, and three screens planted in the dirt */}
      <header className="relative overflow-hidden" style={{ background: C.plum }}>
        <div className="cs-container relative z-10 grid md:grid-cols-[1fr_1.05fr] items-center gap-10 md:gap-6 pt-16 md:pt-24 pb-6 md:pb-10">
          <Reveal className="text-center md:text-left">
            <h1 className="leading-[0.92] mb-6" style={{ fontFamily: DISPLAY, fontWeight: 400 }}>
              <span className="block text-[44px] md:text-[64px]" style={{ color: C.blush }}>subscription</span>
              <span className="block text-[60px] md:text-[88px]" style={{ color: C.bone }}>graveyard</span>
            </h1>
            <Body night className="max-w-md mx-auto md:mx-0 mb-7">An app that finds your subscriptions, asks once a month if they were worth it, helps you cancel the ones that weren’t, and finds a cheaper way to pay for the rest.</Body>
            <div className="flex gap-2 flex-wrap justify-center md:justify-start">
              {TAGS.map(([tag, bg]) => (
                <span key={tag} className="gy-btn text-xs font-medium px-3 py-1 rounded-full cursor-default" style={{ fontFamily: BODY, background: bg, color: C.ink, border: `2px solid ${C.ink}` }}>{tag}</span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start mt-8">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="gy-btn text-sm font-medium px-5 py-2.5 rounded-full"
                style={{ fontFamily: BODY, background: C.candle, color: C.ink, border: `2px solid ${C.ink}` }}>Try the app ↗</a>
            </div>
            <p className="text-xs mt-3" style={{ fontFamily: MONO, color: C.stone }}>The app uses a pretend bank. No sign-up.</p>
          </Reveal>
          {/* Three phones, fanned, sinking into the ground. Hover fans them out. */}
          <Reveal delay={150} className="gy-fan relative h-[360px] md:h-[560px]">
            <Phone night src="/graveyard/screen-check-in-swipe.png" alt="Monthly check-in" className="gy-fan-l absolute w-[34%] md:w-[38%] left-[2%] top-[22%]" style={{ transform: 'rotate(-8deg)' }} />
            <Phone night src="/graveyard/screen-graveyard.png" alt="The Graveyard" className="gy-fan-r absolute w-[34%] md:w-[38%] right-[2%] top-[22%]" style={{ transform: 'rotate(8deg)' }} />
            <Phone night src="/graveyard/screen-dashboard.png" alt="Dashboard: this month’s total with the check-in, a trial alert bar and the subscription list" className="gy-fan-c absolute w-[38%] md:w-[42%] left-1/2 top-[6%] z-10" style={{ transform: 'translateX(-50%)' }} />
          </Reveal>
        </div>
        <Ground />
        {/* Plot, planted in the dirt */}
        <div className="hidden md:block absolute z-30 gy-bob" style={{ left: '7%', bottom: 36, width: 110 }}><Plot mood="Content" size={110} /></div>
      </header>

      {/* The problem, with Plot's own deadpan */}
      <section className="cs-container py-16 md:py-24 grid md:grid-cols-[1.25fr_1fr] gap-10 md:gap-14 items-center">
        <Reveal>
          <Kicker>Why I made it</Kicker>
          <H2>I kept paying for things I forgot about.</H2>
          <Body>I sign up for subscriptions, forget about them and end up spending more money than I need to. I wanted one place to keep track of everything I pay for.</Body>
          <Body className="mt-4">Now Plot does the remembering. Once a month it asks if each one was worth it, it warns me before a free trial charges, and it shows the money I kept by cancelling.</Body>
        </Reveal>
        <Reveal delay={120} as="figure" className="m-0">
          <div className="gy-card gy-lift rounded-[24px] p-6 md:p-7 relative" style={{ background: C.paper, border: `3px solid ${C.ink}` }}>
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] mb-2" style={{ fontFamily: BODY, color: C.dirt }}>Cost per use · Netflix</p>
            <p className="text-[26px] md:text-[30px] font-bold mb-3" style={{ fontFamily: MONO, color: C.ink }}>$8.00 / show</p>
            <p className="text-sm leading-relaxed" style={{ fontFamily: MONO, color: C.plum }}>“You paid $15.99 for Netflix and watched twice. That’s $8 a show.”</p>
            <div className="h-3 rounded-full mt-5 overflow-hidden" style={{ background: C.stone }}><div className="h-full w-[22%] rounded-full" style={{ background: C.pumpkin }} /></div>
            <div className="absolute -top-12 -right-4 gy-wiggle"><Plot mood="Sleepy" size={96} /></div>
          </div>
          <figcaption className="text-sm mt-3" style={{ fontFamily: MONO, color: C.plum }}>From the cost-per-use screen.</figcaption>
        </Reveal>
      </section>

      {/* Research */}
      <section className="cs-container pb-16 md:pb-24">
        <Reveal>
          <Kicker>Research</Kicker>
          <H2>What other apps miss.</H2>
          <Body className="cs-solo">I looked at Rocket Money, Bobby, Monarch, Copilot, Apple and Google Play subscriptions, and Privacy.com. Three gaps came up.</Body>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mt-10">
          {GAP.map(([mood, t, d], n) => (
            <Reveal key={t} delay={n * 110}>
              <div className="gy-card gy-lift h-full rounded-[24px] p-6 pt-5 flex flex-col" style={{ background: C.paper, border: `2px solid ${C.ink}` }}>
                <div className="gy-wiggle" style={{ width: 72 }}><Plot mood={mood} size={72} /></div>
                <h3 className="text-lg font-bold leading-snug mt-3" style={{ fontFamily: BODY, color: C.ink }}>{t}</h3>
                <p className="text-base leading-relaxed mt-2" style={{ fontFamily: BODY, color: INK_TXT }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="cs-container pb-16 md:pb-24">
        <Reveal>
          <Kicker>Process</Kicker>
          <H2>How it came together.</H2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {PROCESS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="h-full rounded-[24px] p-6" style={{ background: C.paper, border: `2px solid ${C.ink}` }}>
                <span className="text-[30px] leading-none" style={{ fontFamily: DISPLAY, color: C.pumpkin }}>{i + 1}</span>
                <h3 className="text-lg font-bold mt-3" style={{ fontFamily: BODY, color: C.ink }}>{t}</h3>
                <p className="text-base leading-relaxed mt-1" style={{ fontFamily: BODY, color: INK_TXT }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal as="figure" className="m-0 mt-12">
          <img src="/graveyard/system-flow.webp" alt="The system flow: nine lanes from first launch to cheaper plans and switching" className="w-full rounded-[24px] block" style={{ border: `2px solid ${C.ink}` }} />
          <figcaption className="text-sm mt-3" style={{ fontFamily: MONO, color: C.plum }}>The system flow. Each box is tagged with the screen it belongs to.</figcaption>
        </Reveal>

        <Reveal className="mt-12">
          <div className="rounded-[28px] px-6 py-10 md:py-12" style={{ background: C.paper, border: `2px solid ${C.ink}` }}>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-8 max-w-[640px] mx-auto">
              <figure className="m-0">
                <Phone src="/graveyard/lofi-dashboard.png" alt="The grayscale wireframe of the dashboard" className="w-full" />
                <figcaption className="text-sm mt-3 text-center" style={{ fontFamily: MONO, color: C.plum }}>Wireframe</figcaption>
              </figure>
              <span className="text-[28px] md:text-[40px]" style={{ fontFamily: DISPLAY, color: C.pumpkin }} aria-hidden="true">→</span>
              <figure className="m-0">
                <Phone src="/graveyard/screen-dashboard.png" alt="The final dashboard" className="w-full" />
                <figcaption className="text-sm mt-3 text-center" style={{ fontFamily: MONO, color: C.plum }}>Final</figcaption>
              </figure>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Brand, built live */}
      <section className="cs-container py-16 md:py-24">
        <Reveal>
          <Kicker>Brand</Kicker>
          <H2>Meet Plot.</H2>
          <Body className="cs-solo">Plot is a tombstone with a face, half-buried and a little dramatic. The tone is morbid and deadpan, but never shaming. Four moods cover every state in the app.</Body>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mt-10">
          {MOODS.map(([mood, name, use, tint], n) => (
            <Reveal key={mood} delay={n * 90}>
              <div className="gy-card gy-lift h-full rounded-[24px] overflow-hidden flex flex-col" style={{ background: C.paper, border: `2px solid ${C.ink}` }}>
                <div className="flex justify-center pt-5 pb-1" style={{ background: tint }}><div className="gy-wiggle"><Plot mood={mood} size={130} /></div></div>
                <div className="p-4 pt-3 flex-1" style={{ borderTop: `2px solid ${C.ink}` }}>
                  <p className="text-base font-bold" style={{ fontFamily: BODY, color: C.ink }}>{name}</p>
                  <p className="text-sm leading-snug mt-1" style={{ fontFamily: BODY, color: INK_TXT }}>{use}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid md:grid-cols-[1.4fr_1fr] gap-5 md:gap-6 mt-5 md:mt-6">
          <Reveal>
            <div className="h-full rounded-[24px] p-6" style={{ background: C.paper, border: `2px solid ${C.ink}` }}>
              <div className="flex items-baseline justify-between mb-4">
                <p className="text-[13px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: MONO, color: C.dirt }}>Color</p>
                <p className="text-xs" style={{ fontFamily: MONO, color: C.plum }}>Click a color to copy it</p>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {SWATCHES.map(([name, hex]) => <Swatch key={name} name={name} hex={hex} />)}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-[24px] p-6 flex flex-col gap-4" style={{ background: C.ink, border: `2px solid ${C.ink}` }}>
              <p className="text-[13px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: MONO, color: C.candle }}>Type</p>
              <div><p className="text-[40px] leading-none" style={{ fontFamily: DISPLAY, color: C.bone }}>Shall we?</p><p className="text-xs mt-1" style={{ fontFamily: MONO, color: C.stone }}>Bagel Fat One · headlines</p></div>
              <div><p className="text-lg font-medium" style={{ fontFamily: BODY, color: C.bone }}>Next charge in 6 days</p><p className="text-xs mt-1" style={{ fontFamily: MONO, color: C.stone }}>DM Sans · interface</p></div>
              <div><p className="text-base" style={{ fontFamily: MONO, color: C.moss }}>$8.00 / show</p><p className="text-xs mt-1" style={{ fontFamily: MONO, color: C.stone }}>Space Mono · Plot’s voice</p></div>
            </div>
          </Reveal>
        </div>

      </section>

      {/* How it works */}
      <section style={{ background: C.plum }}>
        <div className="cs-container py-16 md:py-24">
          <Reveal>
            <Kicker night>How it works</Kicker>
            <H2 night>Find, check in, bury, pay less.</H2>
          </Reveal>
          <Reveal delay={120}><StepsCarousel /></Reveal>
        </div>
      </section>

      {/* User testing */}
      <section className="cs-container py-16 md:py-24">
        <div className="grid md:grid-cols-[1.3fr_1fr] gap-8 md:gap-12 items-end">
          <Reveal>
            <Kicker>User testing</Kicker>
            <H2>Then I tested it.</H2>
            <Body className="cs-solo">I went through the live app as a first-time user with five tasks, writing down every spot where someone could get stuck. These were the three biggest.</Body>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid grid-cols-3 gap-3">
              {TEST_STATS.map(([v, k]) => (
                <div key={k} className="rounded-[20px] p-4" style={{ background: C.ink, border: `2px solid ${C.ink}` }}>
                  <p className="text-[28px] md:text-[34px] leading-none" style={{ fontFamily: DISPLAY, color: C.candle }}>{v}</p>
                  <p className="text-xs md:text-sm mt-2 leading-snug" style={{ fontFamily: MONO, color: C.stone }}>{k}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {TEST_TOP.map(([img, t, what, fix], n) => (
            <Reveal key={t} delay={n * 90}>
              <div className="gy-card gy-lift h-full rounded-[22px] overflow-hidden flex flex-col" style={{ background: C.paper, border: `2px solid ${C.ink}` }}>
                <div className="flex justify-center pt-5 px-5" style={{ background: C.plum }}>
                  <img src={T_IMG(img)} alt={`Test screenshot: ${t}`} loading="lazy" draggable="false" className="block w-full max-w-[200px] h-auto rounded-t-[20px] select-none" style={{ border: `2px solid ${C.ink}`, borderBottom: 0 }} />
                </div>
                <div className="p-5 flex-1 flex flex-col gap-2" style={{ borderTop: `2px solid ${C.ink}` }}>
                  <h3 className="text-lg font-bold leading-snug" style={{ fontFamily: BODY, color: C.ink }}>{t}</h3>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: BODY, color: INK_TXT }}>{what}</p>
                  <p className="text-sm leading-snug mt-auto pt-2" style={{ fontFamily: BODY, color: C.ink }}><b>Fix:</b> {fix}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it changed */}
      <section style={{ background: C.plum }}>
        <div className="cs-container py-16 md:py-24">
          <Reveal>
            <Kicker night>How it changed</Kicker>
            <H2 night>Three more rounds.</H2>
            <Body night className="cs-solo">Each round started in the app and then went back into Figma.</Body>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mt-10">
            {ROUNDS.map(([k, src, t, d], n) => (
              <Reveal key={t} delay={n * 90}>
                <div className="gy-card gy-lift h-full rounded-[24px] p-6 flex flex-col gap-5" style={{ background: C.ink, border: `2px solid ${C.ink}` }}>
                  <Phone night src={src} alt={t} className="w-[62%] mx-auto" />
                  <div>
                    <p className="text-[13px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: MONO, color: C.candle }}>{k}</p>
                    <h3 className="text-[24px] leading-tight mt-1 mb-2" style={{ fontFamily: DISPLAY, color: C.bone }}>{t}</h3>
                    <p className="text-base leading-relaxed" style={{ fontFamily: BODY, color: BONE_TXT }}>{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section style={{ background: C.ink }}>
        <div className="cs-container py-12 md:py-16 grid grid-cols-2 md:grid-cols-[repeat(5,auto)] md:justify-between gap-8">
          {DETAILS.map(([k, v]) => (
            <div key={k}>
              <p className="text-[12px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: MONO, color: C.candle }}>{k}</p>
              <p className="font-medium text-base mt-1 max-w-[220px]" style={{ fontFamily: BODY, color: C.bone }}>{v}</p>
            </div>
          ))}
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: MONO, color: C.candle }}>The app</p>
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-base mt-1 inline-block underline underline-offset-4 hover:opacity-75" style={{ fontFamily: BODY, color: C.bone }}>Try it ↗</a>
          </div>
        </div>
        <div className="cs-container pb-12">
          <div className="rounded-[24px] p-6 md:p-7 flex flex-col sm:flex-row items-center gap-6" style={{ background: C.plum, border: `2px solid ${C.plum}` }}>
            <img src="/graveyard/qr-try-the-app.png" alt="QR code that opens the Subscription Graveyard app" className="w-[132px] h-[132px] rounded-[14px] shrink-0" style={{ border: `6px solid ${C.paper}` }} />
            <div className="text-center sm:text-left">
              <p className="text-[13px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: MONO, color: C.candle }}>Try it on your phone</p>
              <p className="text-[24px] md:text-[28px] leading-tight mt-1" style={{ fontFamily: DISPLAY, color: C.bone }}>Scan, then add it to your home screen.</p>
              <p className="text-sm mt-2" style={{ fontFamily: BODY, color: BONE_TXT }}>It runs in the browser with a pretend bank. No sign-up and no real money.</p>
            </div>
          </div>
        </div>
        <div className="text-center pb-14">
          <button onClick={onClose} className="gy-btn text-sm font-medium px-6 py-3 rounded-full" style={{ fontFamily: BODY, background: C.bone, color: C.ink, border: `2px solid ${C.bone}` }}>← Back to Work</button>
        </div>
      </section>
      {next}
    </div>
  )
}
