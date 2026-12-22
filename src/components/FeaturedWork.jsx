import { useState, useRef, useEffect, useCallback, Fragment } from 'react'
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
import KeepsakeModal from './KeepsakeModal'
import NextProject from './NextProject'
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
  'keepsake': KeepsakeModal,
}
// Same order as the home page; "Next project" at the end of each case study follows it and wraps around
const ORDER = [
  ['keepsake', 'Keepsake', 'A scrapbook your friend group makes together, live.'],
  ['subscription-graveyard', 'Subscription Graveyard', 'An app that finds your subscriptions and helps you cancel the ones you don’t use.'],
  ['ref-drop', 'Ref Drop', 'A Chrome extension that saves any image with its source.'],
  ['fan-formation', 'Fan Formation', 'A wearable system that syncs crowd energy across a stadium.'],
  ['the-catch', 'The Catch', 'A dating card game with a phone scorekeeper.'],
  ['weird-mirror', 'Weird Mirror', 'A mirror made of sequins that turns you into the Jayhawk.'],
  ['credify', 'Credify', 'A credit app for young professionals.'],
  ['cora', 'Cora', 'A health app that helps new and pregnant moms connect.'],
  ['dutch-bros', 'Dutch Bros App Redesign', 'A heuristic evaluation and redesign of the Dutch Bros app.'],
  ['hellgrim', 'Hellgrim', 'A modular, rule-based typeface.'],
  ['wild-fire', 'Wild Fire', 'Editorial design for a long-form NYT Magazine article.'],
  ['self-portrait', 'Self Portrait', 'A vector self portrait icon.'],
]
// Home page groups. "All" shows FEATURED big and MORE small; the tabs show one kind each.
const FEATURED = ['keepsake', 'subscription-graveyard', 'ref-drop', 'fan-formation']
const MORE = ['the-catch', 'weird-mirror', 'credify', 'cora', 'dutch-bros', 'hellgrim', 'wild-fire', 'self-portrait']
const UIUX = ['keepsake', 'subscription-graveyard', 'ref-drop', 'fan-formation', 'the-catch', 'weird-mirror', 'credify', 'cora', 'dutch-bros']
const GRAPHIC = ['hellgrim', 'wild-fire', 'self-portrait']
const TABS = [['all', 'All'], ['uiux', 'UI/UX Design'], ['graphic', 'Graphic Design']]
const slugFromPath = () => window.location.pathname.split('/')[1] || ''


function Card({ title, desc, tags, bg = 'bg-white', size = 'lg', onClick, children }) {
  const lg = size === 'lg'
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
    ].join(' ')}>
      {/* Preview */}
      <div className={`${bg} flex items-center justify-center flex-shrink-0 ${lg ? 'h-56 md:h-80' : 'h-44 md:h-52'}`}>
        {children}
      </div>
      {/* Text */}
      <CardText title={title} desc={desc} tags={tags} lg={lg} />
    </div>
  )
}

// Title, one line about the project, small tags, and an arrow that slides over on hover
function CardText({ title, desc, tags, lg = true }) {
  return (
    <div className={`${lg ? 'p-5 md:p-7' : 'p-5'} flex flex-col gap-2 flex-1`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className={`font-lexend font-bold text-[#334e6f] leading-tight ${lg ? 'text-xl md:text-[26px]' : 'text-lg md:text-xl'}`}>{title}</h3>
        <span aria-hidden="true" className="card-arrow font-lexend text-[#334e6f] text-xl">→</span>
      </div>
      <p className={`font-lexend leading-relaxed text-[rgba(51,78,111,0.7)] ${lg ? 'text-sm md:text-base' : 'text-sm'}`}>{desc}</p>
      {tags && (
        <p className="font-lexend text-xs font-medium tracking-wide text-[rgba(51,78,111,0.55)] mt-auto pt-2">{tags}</p>
      )}
    </div>
  )
}

function TheCatchCard({ onClick, size = 'lg', tags }) {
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
      className="group rounded-2xl overflow-hidden cursor-pointer flex flex-col"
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
      <div className={size === 'lg' ? 'h-56 md:h-80' : 'h-44 md:h-52'} style={{ position: 'relative', overflow: 'hidden', background: INK }}>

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
      <CardText title="The Catch" lg={size === 'lg'} tags={tags}
        desc="A dating card game you play with a printed deck, plus a phone scorekeeper, in a bold, high-contrast identity." />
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
  const [tab, setTab] = useState('all')

  // Each project page gets its own browser tab title
  useEffect(() => {
    const entry = ORDER.find(([k]) => k === slug)
    document.title = entry ? `${entry[1]} · Maya Walsh` : 'Maya Walsh · UI/UX Designer'
  }, [slug])
  const at = ORDER.findIndex(([k]) => k === slug)
  const [nextSlug, nextTitle, nextDesc] = ORDER[(at + 1) % ORDER.length]

  // Every project card, by slug. size is 'lg' (Featured / filtered tabs) or 'sm' (More Work).
  const cards = {
  // Keepsake: the handmade logo over the live friends book
  'keepsake': size => (
      <Card size={size} tags="Group project · Multiplayer · UX/UI · Branding" title="Keepsake" bg="bg-[#FBE9E7]"
        onClick={open('keepsake')}
        desc="A scrapbook your friend group makes together, live. Your bucket list is page 1, and every plan you actually do becomes a page.">
        <div className="self-stretch w-full relative overflow-hidden">
          <img src="/keepsake/logo.svg" alt="Keepsake" className="absolute left-1/2 -translate-x-1/2 top-[9%] h-auto z-[1]" style={{ width: 'min(46%, 260px)' }} />
          <div className="card-art absolute left-[9%] right-[9%] top-[42%] rounded-t-xl overflow-hidden shadow-[0_18px_40px_rgba(81,12,13,0.22)] bg-[#EAD9D6] pt-[2.4%]" style={{ rotate: '-1.5deg' }}>
            <img src="/keepsake/friends-book-six-live.webp" alt="A Keepsake spread with photos and stickers" className="w-full block" />
          </div>
          <img src="/keepsake/stickers/heart.svg" alt="" aria-hidden="true" className="plot-wiggle absolute right-[7%] top-[12%] w-[9%] max-w-[54px] z-[2]" />
          <img src="/keepsake/stickers/we-did-it.svg" alt="" aria-hidden="true" className="plot-wiggle absolute left-[5%] top-[18%] w-[15%] max-w-[90px] z-[2]" style={{ '--d': '120ms' }} />
        </div>
      </Card>
  ),
  // Subscription Graveyard
  'subscription-graveyard': size => (
      <Card size={size} tags="UX/UI · Mascot · Working app" title="Subscription Graveyard" bg="bg-[#F6F1E7]"
        onClick={open('subscription-graveyard')}
        desc="An app that finds your subscriptions, checks in once a month, and helps you cancel the ones you don’t use.">
        {/* Plot in all four moods, side by side on the plain card */}
        <div className="self-stretch w-full flex items-center justify-center gap-[2%] px-[4%]">
          {['Content', 'Sleepy', 'Alarmed', 'Resurrected'].map((mood, i) => (
            <Plot key={mood} mood={mood} size={150} style={{ width: '23%', height: 'auto', maxWidth: 150, '--d': `${i * 90}ms` }} className="plot-wiggle [&_svg]:w-full [&_svg]:h-auto" />
          ))}
        </div>
      </Card>
  ),
  // Ref Drop
  'ref-drop': size => (
      <Card size={size} tags="Chrome extension · UX/UI" title="Ref Drop" bg="bg-[#EEF1F3]"
        onClick={open('ref-drop')}
        desc="A Chrome extension that saves any image with its source, then turns your collection into a moodboard and a credits list.">
        <img src="/refdrop/lockup.svg" alt="Ref Drop" className="card-art h-auto" style={{ width: 'min(62%, 340px)' }} />
      </Card>
  ),
  // Fan Formation
  'fan-formation': size => (
      <Card size={size} tags="Wearables · Service design" title="Fan Formation" bg="bg-white"
        onClick={open('fan-formation')}
        desc="Fan Formation is a wearable system that synchronizes crowd energy into a coordinated and inclusive stadium experience.">
        <div className="self-stretch w-full overflow-hidden">
          <img src="/fanformation/card-two-phones.webp" alt="Fan Formation: two phone mockups showing Accessibility Settings and Live Flow" className="card-art w-full h-full object-cover object-top" />
        </div>
      </Card>
  ),
  // The Catch
  'the-catch': size => (
      <TheCatchCard onClick={open('the-catch')} size={size} tags="Game design · Print + phone" />
  ),
  // Weird Mirror
  'weird-mirror': size => (
      <Card size={size} tags="Installation · TouchDesigner" title="Weird Mirror" bg="bg-black"
        onClick={open('weird-mirror')}
        desc="An interactive installation: a mirror made of sequins that turns you into the Jayhawk when you swipe your hand across it.">
        {/* Allen Fieldhouse fills the card; the whole Jayhawk always fits on top */}
        <div className="self-stretch w-full relative overflow-hidden">
          <img src="/weirdmirror/card-fieldhouse.png" alt="" aria-hidden="true" className="card-art absolute inset-0 w-full h-full object-cover" style={{ imageRendering: 'pixelated' }} />
          <img src="/weirdmirror/card-jayhawk.png" alt="Weird Mirror: a pixelated Jayhawk in Allen Fieldhouse" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-auto" style={{ height: '88%', imageRendering: 'pixelated' }} />
        </div>
      </Card>
  ),
  // Credify
  'credify': size => (
      <Card size={size} tags="Fintech · Mobile app" title="Credify" bg="bg-[#ff6900]"
        onClick={open('credify')}
        desc="A credit app that helps young professionals build credit and reach their personal financial goals.">
        <img src="/credify/wordmark.svg" alt="Credify" className="card-art h-auto" style={{ width: 'min(62%, 340px)' }} />
      </Card>
  ),
  // Cora
  'cora': size => (
      <Card size={size} tags="Health · Mobile app" title="Cora" bg="bg-[#fff6e8]"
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
  ),
  // Dutch Bros
  'dutch-bros': size => (
      <Card size={size} tags="Heuristic evaluation · Redesign" title="Dutch Bros App Redesign" bg="bg-[#e6eff8]"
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
  ),
  // Hellgrim
  'hellgrim': size => (
      <Card size={size} tags="Type design" title="Hellgrim" bg="bg-black"
        onClick={open('hellgrim')}
        desc="Hellgrim explores modular typography through the design of a rule-based typeface.">
        {/* The hellgrim wordmark over the fire from the case study */}
        <div className="self-stretch w-full relative overflow-hidden flex items-center justify-center">
          <img src="/hellgrim/card-fire.jpg" alt="" aria-hidden="true" className="card-art absolute inset-0 w-full h-full object-cover object-[50%_70%]" />
          <img src="/hellgrim/wordmark.png" alt="hellgrim" className="relative h-auto select-none drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]" draggable={false} style={{ width: 'min(68%, 380px)' }} />
        </div>
      </Card>
  ),
  // Wild Fire
  'wild-fire': size => (
      <Card size={size} tags="Editorial design" title="Wild Fire" bg="bg-white"
        onClick={open('wild-fire')}
        desc="Wild Fire explores editorial and publication design through the translation of a long-form NYT Magazine article.">
        {/* The WILD FIRE headline, lifted from the opening spread */}
        <img src="/wildfire/wordmark.png" alt="Wild Fire" className="card-art h-auto select-none" draggable={false} style={{ width: 'min(52%, 300px)' }} />
      </Card>
  ),
  // Self Portrait
  'self-portrait': size => (
      <Card size={size} tags="Illustration" title="Self Portrait" bg="bg-[#fad1e3]"
        onClick={open('self-portrait')}
        desc="A self portrait icon showing vectorized skills and personality.">
        <div className="self-stretch w-full overflow-hidden">
          <img src="/selfportrait/icon_single.png" alt="Self Portrait" className="card-art w-full h-full object-cover" />
        </div>
      </Card>
  ),
  }

  return (
    <>
    {Project && <Project key={slug} onClose={close}
      next={<NextProject title={nextTitle} desc={nextDesc} onOpen={open(nextSlug)} onClose={close} />} />}
    <section id="work" className="bg-[#f2e9da] w-full py-12 md:py-24 px-6 md:px-[74.5px]">
      <h2 data-reveal className="font-lexend font-black text-[#334e6f] text-[30px] md:text-[48px] leading-none mb-6 md:mb-8">
        {tab === 'all' ? 'Featured Work' : tab === 'uiux' ? 'UI/UX Design' : 'Graphic Design'}
      </h2>

      {/* Tabs: everything, or just UI/UX or just graphic design */}
      <div role="tablist" aria-label="Filter work" data-reveal className="work-tabs flex flex-wrap gap-2 mb-8 md:mb-12">
        {TABS.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
            className={`work-tab font-lexend text-sm md:text-base font-medium px-5 py-2.5 rounded-full border transition-colors ${tab === id ? 'bg-[#334e6f] text-white border-[#334e6f]' : 'bg-transparent text-[#334e6f] border-[rgba(51,78,111,0.35)] hover:bg-[rgba(51,78,111,0.08)]'}`}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'all' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {FEATURED.map(k => <Fragment key={k}>{cards[k]('lg')}</Fragment>)}
          </div>
          <h2 data-reveal className="font-lexend font-black text-[#334e6f] text-[24px] md:text-[32px] leading-none mt-16 md:mt-24 mb-6 md:mb-8">
            More Work
          </h2>
          <div className="more-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MORE.map(k => <Fragment key={k}>{cards[k]('sm')}</Fragment>)}
          </div>
        </>
      ) : (
        // Odd counts (9 UI/UX, 3 graphic) go three across on wide screens so no row is left half empty
        <div key={tab} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {(tab === 'uiux' ? UIUX : GRAPHIC).map(k => <Fragment key={k}>{cards[k]('lg')}</Fragment>)}
        </div>
      )}
    </section>
    </>
  )
}
