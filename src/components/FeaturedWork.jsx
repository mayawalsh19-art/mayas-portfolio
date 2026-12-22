import { useState, useRef, useEffect, useCallback } from 'react'
import CredifyModal from './CredifyModal'
import CoraModal from './CoraModal'
import DutchBrosModal from './DutchBrosModal'
import SelfPortraitModal from './SelfPortraitModal'
import WildFireModal from './WildFireModal'
import HellgrimModal from './HellgrimModal'
import FanFormationModal from './FanFormationModal'
import TheCatchModal from './TheCatchModal'
import WeirdMirrorModal from './WeirdMirrorModal'
import RefDropModal from './RefDropModal'
import SubscriptionGraveyardModal from './SubscriptionGraveyardModal'
import Plot from './graveyard/Plot'

// Every project has its own shareable link (bymayawalsh.design/<slug>).
// vercel.json rewrites each path to index.html. The Catch also uses /the-catch/play.
const PROJECTS = {
  'credify': CredifyModal,
  'cora': CoraModal,
  'dutch-bros': DutchBrosModal,
  'self-portrait': SelfPortraitModal,
  'wild-fire': WildFireModal,
  'hellgrim': HellgrimModal,
  'fan-formation': FanFormationModal,
  'the-catch': TheCatchModal,
  'weird-mirror': WeirdMirrorModal,
  'ref-drop': RefDropModal,
  'subscription-graveyard': SubscriptionGraveyardModal,
}
const slugFromPath = () => window.location.pathname.split('/')[1] || ''


function Card({ title, desc, link = true, bg = 'bg-white', full = false, onClick, children }) {
  return (
    <div
      onClick={onClick}
      data-reveal
      className={[
      'group bg-white rounded-2xl overflow-hidden flex flex-col',
      'shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)]',
      'md:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]',
      'transition-transform duration-200',
      onClick ? 'cursor-pointer hover:scale-[1.02] hover:shadow-[0_22px_45px_-12px_rgba(51,78,111,0.35)]' : '',
      full ? 'md:col-span-2' : '',
    ].join(' ')}>
      {/* Preview */}
      <div className={`${bg} flex items-center justify-center h-48 md:h-64 flex-shrink-0`}>
        {children}
      </div>
      {/* Text */}
      <div className="p-5 md:p-6 flex flex-col gap-2">
        <h3 className="font-lexend font-bold text-[#334e6f] text-xl md:text-2xl leading-tight">{title}</h3>
        <p className="font-lexend text-sm md:text-base leading-relaxed text-[rgba(51,78,111,0.7)]">{desc}</p>
        {link && (
          <a href="#" className="font-lexend font-medium text-sm md:text-base text-[#334e6f] mt-1 hover:opacity-70 transition-opacity">
            View Project →
          </a>
        )}
      </div>
    </div>
  )
}

function TheCatchCard({ onClick }) {
  const [hov, setHov] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.25 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const INK = '#131011'
  const SMOKE = '#1E1A1B'
  const NEON = '#FF4D6D'
  const WS = "'Work Sans', sans-serif"

  return (
    <div
      ref={ref}
      data-reveal
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="rounded-2xl overflow-hidden cursor-pointer flex flex-col"
      style={{
        background: '#fff',
        boxShadow: hov
          ? `0 0 0 1px rgba(255,77,109,0.45), 0 20px 60px rgba(255,77,109,0.18), 0 4px 12px rgba(0,0,0,0.5)`
          : '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        transition: 'box-shadow 0.5s ease, transform 0.2s ease',
        transform: hov ? 'scale(1.02)' : 'scale(1)',
      }}
    >
      {/* ── Preview area ── */}
      <div style={{ position: 'relative', height: '16rem', overflow: 'hidden', background: INK }}>

        {/* Dot-grid texture */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: `radial-gradient(circle, rgba(239,230,220,0.07) 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
        }} />

        {/* Scanline sweep */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', left: 0, right: 0, height: '28%',
            background: `linear-gradient(to bottom, transparent, rgba(255,77,109,0.05), transparent)`,
            animation: 'catch-scan 5s linear infinite',
          }} />
        </div>

        {/* Horizontal accent line — left edge, slides in */}
        <div style={{
          position: 'absolute', top: '50%', left: 0,
          height: '1px', width: hov ? '32px' : '0px',
          background: NEON,
          opacity: 0.5,
          transition: 'width 0.4s cubic-bezier(0.22,1,0.36,1)',
          marginTop: '-1px',
        }} />
        <div style={{
          position: 'absolute', top: '50%', right: 0,
          height: '1px', width: hov ? '32px' : '0px',
          background: NEON,
          opacity: 0.5,
          transition: 'width 0.4s cubic-bezier(0.22,1,0.36,1)',
          marginTop: '-1px',
        }} />

        {/* Center text — parent handles hover Y shift */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center',
          transform: hov ? 'translateY(-10px)' : 'translateY(0)',
          transition: 'transform 0.45s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'scale(1)' : 'scale(0.92)',
            transition: 'opacity 0.55s ease 0.05s, transform 0.6s cubic-bezier(0.22,1,0.36,1) 0.05s',
            width: '78%',
            maxWidth: 340,
            textAlign: 'center',
          }}>
            <img
              src="/thecatch/brand/logo-full.svg"
              alt="THE CATCH"
              style={{ width: '100%', display: 'block' }}
            />
          </div>
        </div>

        {/* Bottom neon bar */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '2px',
          background: NEON,
          animation: 'catch-bar-glow 3s ease-in-out infinite',
          transition: 'opacity 0.4s ease',
        }} />

        {/* KEEP SCORE chip — appears on hover, top-right (the site is the scorekeeper; you play with the cards) */}
        <div style={{
          position: 'absolute', top: 14, right: 14,
          padding: '4px 10px',
          background: `rgba(255,77,109,0.12)`,
          border: `1px solid rgba(255,77,109,0.35)`,
          borderRadius: 2,
          fontFamily: WS,
          fontWeight: 700,
          fontSize: 9,
          letterSpacing: '0.14em',
          color: NEON,
          opacity: hov ? 1 : 0,
          transform: hov ? 'translateY(0)' : 'translateY(-6px)',
          transition: 'opacity 0.3s ease 0.1s, transform 0.35s cubic-bezier(0.22,1,0.36,1) 0.1s',
        }}>KEEP SCORE</div>
      </div>

      {/* ── Label area — matches standard Card style ── */}
      <div className="bg-white p-5 md:p-6 flex flex-col gap-2">
        <h3 className="font-lexend font-bold text-[#334e6f] text-xl md:text-2xl leading-tight">The Catch</h3>
        <p className="font-lexend text-sm md:text-base leading-relaxed text-[rgba(51,78,111,0.7)]">A game design project with a bold, high-contrast visual identity.</p>
      </div>
    </div>
  )
}

export default function FeaturedWork() {
  const [slug, setSlug] = useState(slugFromPath)

  // Keep the open project in sync with browser back/forward
  useEffect(() => {
    const sync = () => setSlug(slugFromPath())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  const open = next => () => { window.history.pushState(null, '', `/${next}`); setSlug(next) }
  const close = useCallback(() => { window.history.pushState(null, '', '/'); setSlug('') }, [])
  const Project = PROJECTS[slug]

  return (
    <>
    {Project && <Project onClose={close} />}
    <section id="work" className="bg-[#f2e9da] w-full py-12 md:py-24 px-6 md:px-[74.5px]">
      <h2 data-reveal className="font-lexend font-black text-[#334e6f] text-[30px] md:text-[48px] leading-none mb-8 md:mb-12">
        Featured Work
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {/* Subscription Graveyard */}
        <Card title="Subscription Graveyard" bg="bg-[#F6F1E7]" link={false}
          onClick={open('subscription-graveyard')}
          desc="An app that finds your subscriptions, checks in once a month, and helps you cancel the ones you don’t use.">
          {/* Plot in all four moods, side by side on the plain card */}
          <div className="self-stretch w-full flex items-center justify-center gap-[2%] px-[4%]">
            {['Content', 'Sleepy', 'Alarmed', 'Resurrected'].map((mood, i) => (
              <Plot key={mood} mood={mood} size={150} style={{ width: '23%', height: 'auto', maxWidth: 150, '--d': `${i * 90}ms` }} className="plot-wiggle [&_svg]:w-full [&_svg]:h-auto" />
            ))}
          </div>
        </Card>

        {/* Fan Formation — full width on desktop */}
        <Card title="Fan Formation" bg="bg-white" link={false}
          onClick={open('fan-formation')}
          desc="Fan Formation is a wearable system that synchronizes crowd energy into a coordinated and inclusive stadium experience.">
          <div className="self-stretch w-full overflow-hidden">
            <img src="/fanformation/card-two-phones.webp" alt="Fan Formation: two phone mockups showing Accessibility Settings and Live Flow" className="card-art w-full h-full object-cover object-top" />
          </div>
        </Card>

        {/* The Catch */}
        <TheCatchCard onClick={open('the-catch')} />

        {/* Ref Drop */}
        <Card title="Ref Drop" bg="bg-[#EEF1F3]" link={false}
          onClick={open('ref-drop')}
          desc="A Chrome extension that saves any image with its source, then turns your collection into a moodboard and a credits list.">
          <img src="/refdrop/lockup.svg" alt="Ref Drop" className="card-art h-auto" style={{ width: 'min(62%, 340px)' }} />
        </Card>

        {/* Credify */}
        <Card title="Credify" bg="bg-[#ff6900]" link={false}
          onClick={open('credify')}
          desc="A credit app that helps young professionals build credit and reach their personal financial goals.">
          <img src="/credify/wordmark.svg" alt="Credify" className="card-art h-auto" style={{ width: 'min(62%, 340px)' }} />
        </Card>

        {/* Cora */}
        <Card title="Cora" bg="bg-[#fff6e8]" link={false}
          onClick={open('cora')}
          desc="A health app, revolving around a happy heart that helps new and pregnant moms connect with one another.">
          {/* Four Cora screens as phones in a gentle fan, rising out of the bottom of the card */}
          <div className="self-stretch w-full relative overflow-hidden flex justify-center items-start gap-[3%] pt-[6%]">
            {[
              ['/cora/screen-home.png', 'Home: Good Morning, Emma and the daily exercises', -6, 14],
              ['/cora/screen-mood-check-in.png', 'Mood check-in: How are you feeling today?', -2, 4],
              ['/cora/screen-community.png', 'Check On Your Community', 2, 4],
              ['/cora/screen-progress.png', 'Progress: Keep Up The Good Work calendar', 6, 14],
            ].map(([src, alt, rot, drop]) => (
              <div key={src} className="fan-phone w-[19%] max-w-[130px] flex-shrink-0 aspect-[393/852] rounded-[16px] border-[4px] border-[#2b1414] overflow-hidden shadow-[0_14px_30px_rgba(0,0,0,0.25)]"
                style={{ '--drop': `${drop}%`, '--rot': `${rot}deg` }}>
                <img src={src} alt={`Cora app: ${alt}`} className="w-full h-full object-cover object-top" />
              </div>
            ))}
          </div>
        </Card>

        {/* Dutch Bros */}
        <Card title="Dutch Bros App Redesign" bg="bg-[#e6eff8]" link={false}
          onClick={open('dutch-bros')}
          desc="Redesigned app to make it more user-friendly for loyal customers.">
          {/* All four app screens as phones in a gentle fan, rising out of the bottom of the card */}
          <div className="self-stretch w-full relative overflow-hidden flex justify-center items-start gap-[3%] pt-[6%]">
            {[
              ['/dutchbros/home.png', 'Home screen', -6, 14],
              ['/dutchbros/menu.png', 'Menu screen', -2, 4],
              ['/dutchbros/iced.png', 'Iced coffee screen', 2, 4],
              ['/dutchbros/redesign_hq.png', 'Redesigned drink screen', 6, 14],
            ].map(([src, alt, rot, drop]) => (
              <div key={src} className="fan-phone w-[19%] max-w-[130px] flex-shrink-0 aspect-[9/19] rounded-[16px] border-[4px] border-[#0b1f33] bg-white overflow-hidden shadow-[0_14px_30px_rgba(0,0,0,0.3)]"
                style={{ '--drop': `${drop}%`, '--rot': `${rot}deg` }}>
                <img src={src} alt={`Dutch Bros app: ${alt}`} className="w-full h-full object-cover object-top" />
              </div>
            ))}
          </div>
        </Card>

        {/* Self Portrait */}
        <Card title="Self Portrait" bg="bg-[#fad1e3]" link={false}
          onClick={open('self-portrait')}
          desc="A self portrait icon showing vectorized skills and personality.">
          <div className="self-stretch w-full overflow-hidden">
            <img src="/selfportrait/icon_single.png" alt="Self Portrait" className="card-art w-full h-full object-cover" />
          </div>
        </Card>

        {/* Wild Fire */}
        <Card title="Wild Fire" bg="bg-white" link={false}
          onClick={open('wild-fire')}
          desc="Wild Fire explores editorial and publication design through the translation of a long-form NYT Magazine article.">
          {/* The WILD FIRE headline, lifted from the opening spread */}
          <img src="/wildfire/wordmark.png" alt="Wild Fire" className="card-art h-auto select-none" draggable={false} style={{ width: 'min(52%, 300px)' }} />
        </Card>

        {/* Hellgrim */}
        <Card title="Hellgrim" bg="bg-black" link={false}
          onClick={open('hellgrim')}
          desc="Hellgrim explores modular typography through the design of a rule-based typeface.">
          {/* The hellgrim wordmark over the fire from the case study */}
          <div className="self-stretch w-full relative overflow-hidden flex items-center justify-center">
            <img src="/hellgrim/card-fire.jpg" alt="" aria-hidden="true" className="card-art absolute inset-0 w-full h-full object-cover object-[50%_70%]" />
            <img src="/hellgrim/wordmark.png" alt="hellgrim" className="relative h-auto select-none drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]" draggable={false} style={{ width: 'min(68%, 380px)' }} />
          </div>
        </Card>

        {/* Weird Mirror */}
        <Card title="Weird Mirror" bg="bg-black" link={false}
          onClick={open('weird-mirror')}
          desc="An interactive installation: a mirror made of sequins that turns you into the Jayhawk when you swipe your hand across it.">
          {/* Allen Fieldhouse fills the card; the whole Jayhawk always fits on top */}
          <div className="self-stretch w-full relative overflow-hidden">
            <img src="/weirdmirror/card-fieldhouse.png" alt="" aria-hidden="true" className="card-art absolute inset-0 w-full h-full object-cover" style={{ imageRendering: 'pixelated' }} />
            <img src="/weirdmirror/card-jayhawk.png" alt="Weird Mirror: a pixelated Jayhawk in Allen Fieldhouse" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-auto" style={{ height: '88%', imageRendering: 'pixelated' }} />
          </div>
        </Card>

      </div>
    </section>
    </>
  )
}
