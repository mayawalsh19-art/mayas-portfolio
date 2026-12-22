import { useEffect } from 'react'

// Keepsake — case study for the IXD 415 group project (with Leandra Ho and Victoria Neeser).
// Styled in Keepsake's own brand: paper, blush, mint, maroon, handwritten titles (Kalam stands in for Figma Hand).

const MAROON = '#510C0D'
const BERRY = '#D06B6B'
const PINK = '#FF9797'
const MUTED = '#7D6463'
const PAPER = '#FFFDFB'
const PAPER2 = '#FBF5F1'
const BLUSH = '#FBE9E7'
const MINT = '#E2EDE7'
const BUTTER = '#FBF0CC'
const LIVE = 'https://keepsake-proto.netlify.app'
const HAND = "'Kalam', cursive"
const UI = "'Avenir Next', Avenir, 'Nunito', system-ui, sans-serif"
const SHADOW = '0 2px 6px rgba(81,12,13,.06), 0 26px 60px rgba(81,12,13,.14)'
const IMG = '/keepsake/'

const Label = ({ children, color = BERRY }) => (
  <p className="ks-label" style={{ color }}>{children}</p>
)
const H2 = ({ children, color = MAROON }) => (
  <h2 style={{ fontFamily: HAND, fontWeight: 400, color, fontSize: 'clamp(38px, 6vw, 68px)', lineHeight: 1.02, margin: '6px 0 0' }}>{children}</h2>
)
const Lead = ({ children, color = MUTED }) => (
  <p className="cs-solo" style={{ fontFamily: UI, fontWeight: 500, color, fontSize: 'clamp(16px, 1.6vw, 19px)', lineHeight: 1.6, marginTop: 18 }}>{children}</p>
)

function Section({ bg = PAPER, children, className = '' }) {
  return (
    <section style={{ background: bg }}>
      <div className={`cs-container py-14 md:py-20 ${className}`}>{children}</div>
    </section>
  )
}

const TAPES = ['#F7A5A0', '#C9DA9F', '#F4DC8E']
function Polaroid({ src, alt, cap, rot = 0, tape = 0, fit = 'cover', ratio = '4 / 3', pos = 'center' }) {
  return (
    <figure className="ks-pol" style={{ '--rot': `${rot}deg` }}>
      <span className="ks-tape" style={{ background: TAPES[tape % 3] }} />
      <img src={src} alt={alt} loading="lazy" style={{ aspectRatio: ratio, objectFit: fit, objectPosition: pos, background: '#fff' }} />
      {cap && <figcaption style={{ fontFamily: HAND, color: MAROON }}>{cap}</figcaption>}
    </figure>
  )
}

function Browser({ src, alt, rot = 0 }) {
  return (
    <div className="ks-browser" style={{ transform: `rotate(${rot}deg)`, boxShadow: SHADOW }}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

function Card({ bg = '#fff', title, items, children }) {
  return (
    <div className="ks-card" style={{ background: bg }}>
      <h3 style={{ fontFamily: HAND, fontWeight: 400, color: MAROON, fontSize: 30, lineHeight: 1.1 }}>{title}</h3>
      {items && (
        <ul className="ks-dots">
          {items.map(t => <li key={t}>{t}</li>)}
        </ul>
      )}
      {children}
    </div>
  )
}

const ROLE = [
  'Storyboards and the Settle It prototype',
  'A multiplayer proof of concept (a shared drawing board)',
  'The Keepsake brand: handmade logo, brand board and sticker set',
  'The 9 multiplayer state designs',
  'Branding the prototype in code',
  'Mapping safety threats, and crit fixes',
  'User testing with 31 people',
  'The process and user testing part of our final presentation',
]

const STEPS = [
  ['make the list', 'Everyone adds “we should do this” plans to page 1, by season, and taps “I’m in.”', '#F7E3A0'],
  ['do the plan', 'When the group actually goes, someone checks it off.', '#BCD4C9'],
  ['make the page together', 'Everyone adds photos, notes and stickers to that plan’s spread at the same time.', BLUSH],
]

const LIVE_CHIPS = ['who’s here now', 'who’s on which page', 'see what someone is touching', 'smooth drag', 'someone is typing', 'pick who’s in this book', 'follow someone']

export default function KeepsakeModal({ onClose, next }) {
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
    <div className="keepsake-cs fixed inset-0 z-50 overflow-y-auto" style={{ background: PAPER, fontFamily: UI, color: MAROON }}>

      {/* Sticky nav (same as every case study) */}
      <nav className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm flex items-center justify-between px-6 md:px-16 h-[60px] shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
        <button onClick={onClose} className="font-lexend text-sm text-[#334e6f] flex items-center gap-2 hover:opacity-60 transition-opacity">
          ← Back to Work
        </button>
        <span className="font-lexend font-bold text-[#334e6f] text-sm">Maya Walsh</span>
      </nav>

      {/* Hero */}
      <section style={{ background: BLUSH }} className="relative overflow-hidden">
        <div className="cs-container pt-16 md:pt-24 pb-10 md:pb-14 flex flex-col items-center text-center">
          <Label>IXD 415 · group project · fall 2026</Label>
          <h1 className="sr-only">Keepsake</h1>
          <img src={`${IMG}logo.svg`} alt="keepsake" className="mt-5" style={{ width: 'min(78%, 460px)' }} />
          <p style={{ fontFamily: HAND, fontSize: 'clamp(24px, 3vw, 34px)', marginTop: 14 }}>every page, together.</p>
          <p style={{ fontFamily: UI, fontWeight: 500, color: MUTED, fontSize: 'clamp(16px, 1.6vw, 19px)', lineHeight: 1.6, maxWidth: 620, marginTop: 14 }}>
            A scrapbook your friend group makes together, live. Page 1 is your bucket list. Every plan you actually do becomes a page.
          </p>
          <div className="flex gap-2 flex-wrap justify-center mt-7">
            {['UX / UI', 'Multiplayer', 'Branding', 'User Testing'].map(t => (
              <span key={t} className="ks-chip">{t}</span>
            ))}
          </div>
          <a href={LIVE} target="_blank" rel="noopener noreferrer" className="ks-btn mt-8">Try it live ↗</a>
          <p style={{ fontFamily: UI, fontSize: 14, color: MUTED, marginTop: 10 }}>Type your name, click Join, and enter the code <b style={{ color: MAROON }}>IXD415</b></p>
        </div>
        <div className="cs-container pb-16 md:pb-24 relative">
          <Browser src={`${IMG}friends-book-six-live.webp`} alt="A Keepsake spread with travel photos and stickers, six friends in the book at once" rot={-1} />
          <img src={`${IMG}stickers/we-did-it.svg`} alt="" aria-hidden="true" className="ks-float absolute hidden md:block" style={{ width: 130, left: -10, bottom: 50, '--r': '-10deg' }} />
          <img src={`${IMG}stickers/heart.svg`} alt="" aria-hidden="true" className="ks-float absolute hidden md:block" style={{ width: 86, right: 0, top: -30, '--r': '12deg', animationDelay: '-1.5s' }} />
        </div>
      </section>

      {/* At a glance */}
      <Section bg={PAPER}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-10 md:gap-16">
          <div className="grid grid-cols-2 gap-6 content-start">
            {[
              ['Team', 'Maya Walsh, Leandra Ho, Victoria Neeser'],
              ['Timeline', '5 weeks, Nov – Dec 2026'],
              ['Tested with', '100+ people, 6 in one book at once'],
              ['Tools', 'Figma, Claude Code, Firebase, Netlify'],
            ].map(([k, v]) => (
              <div key={k}>
                <Label>{k}</Label>
                <p style={{ fontWeight: 600, fontSize: 16, lineHeight: 1.45, marginTop: 6 }}>{v}</p>
              </div>
            ))}
          </div>
          <div>
            <Label>my role</Label>
            <ul className="ks-dots mt-2">
              {ROLE.map(r => <li key={r}>{r}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {/* Problem */}
      <Section bg={MAROON}>
        <Label color={PINK}>01 · the problem</Label>
        <H2 color={PAPER2}>“we should do this”<br />…and then nobody does.</H2>
        <Lead color="#E1CFCD">We interviewed college students, grad students, young workers, a mom of two and a high school student. Nobody said they didn’t want to hang out. The problem was always getting it to happen.</Lead>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          <Card bg={PAPER2} title="schedules never line up"><p className="ks-body">Homework and work shifts cancel plans last minute.</p></Card>
          <Card bg={PAPER2} title="group chats go quiet"><p className="ks-body">People read the message and never answer.</p></Card>
          <Card bg={PAPER2} title="memories get buried"><p className="ks-body">Plans live in one place, photos in another. Nothing ties them together.</p></Card>
        </div>
      </Section>

      {/* Process: storyboards */}
      <Section bg={PAPER}>
        <Label>02 · process · nov 2 – 4</Label>
        <H2>9 interviews, 30 ideas</H2>
        <Lead>Each of us interviewed 3 people, then sketched 10 storyboards by hand from what they told us. All 30 came from real problems.</Lead>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mt-12 items-start">
          <Polaroid src={`${IMG}storyboards-maya.webp`} alt="Maya’s hand-drawn storyboards" cap="maya" rot={-3} tape={0} />
          <Polaroid src={`${IMG}storyboards-victoria.webp`} alt="Victoria’s storyboards" cap="victoria" rot={3} tape={1} pos="top" />
          <Polaroid src={`${IMG}storyboards-leandra.webp`} alt="Leandra’s storyboards" cap="leandra" rot={-1} tape={2} />
        </div>
      </Section>

      {/* Process: prototypes */}
      <Section bg={PAPER2}>
        <Label>nov 4 – 10</Label>
        <H2>3 quick prototypes</H2>
        <Lead>We each built one idea in a few days and put it in front of real people. At crit, we picked the bucket list.</Lead>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 mt-12 items-start">
          {[
            ['prototype-settle-it', 'maya: settle it', 'A quick game in the group chat decides the plan.', 'contain', '4 / 3'],
            ['prototype-study-table', 'leandra: study table', 'Friends focus together online and check in every hour.', 'cover', '4 / 3'],
            ['prototype-bucket-list', 'victoria: bucket list ★', 'A shared list that turns finished plans into scrapbook pages. The one we picked.', 'contain', '4 / 3'],
          ].map(([f, cap, d, fit, ratio], i) => (
            <div key={f}>
              <Polaroid src={`${IMG}${f}.webp`} alt={cap} cap={cap} rot={[-3, 2, -1][i]} tape={i} fit={fit} ratio={ratio} />
              <p className="ks-body mt-5">{i === 2 ? <>A shared list that turns finished plans into scrapbook pages. <b style={{ color: MAROON }}>The one we picked.</b></> : d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* The idea */}
      <Section bg={PAPER}>
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-12 items-center">
          <Polaroid src={`${IMG}bucket-list-page.webp`} alt="Page 1 of a Keepsake book: the group’s bucket list" cap="page 1: our bucket list" rot={-2} />
          <div>
            <Label>03 · the idea</Label>
            <H2>one book a year</H2>
            <div className="flex flex-col gap-7 mt-9">
              {STEPS.map(([t, d, c], i) => (
                <div key={t} className="ks-step flex gap-5 items-start">
                  <span className="ks-num" style={{ background: c }}>{i + 1}</span>
                  <div>
                    <h3 style={{ fontFamily: HAND, fontWeight: 400, fontSize: 28, lineHeight: 1.1 }}>{t}</h3>
                    <p className="ks-body mt-1">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Multiplayer */}
      <Section bg={MINT}>
        <Label>multiplayer</Label>
        <H2>made together, live</H2>
        <Lead>Everyone in the book sees each other’s changes as they happen: who’s here, who’s on which page, and what they’re touching.</Lead>
        <div className="flex flex-wrap gap-2.5 mt-7">
          {LIVE_CHIPS.map(c => <span key={c} className="ks-chip ks-chip-lift">{c}</span>)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.35fr] gap-10 md:gap-14 mt-14 items-center">
          <div>
            <Label>designed first</Label>
            <h3 style={{ fontFamily: HAND, fontWeight: 400, fontSize: 'clamp(30px, 4vw, 44px)', lineHeight: 1.05, marginTop: 6 }}>9 multiplayer states</h3>
            <p className="ks-body mt-3">I designed every moment when someone else is in the book with you before we built it: from “just you here” to an empty book that invites friends in.</p>
            <div className="ks-card mt-7 flex items-center gap-5" style={{ background: '#fff', padding: '18px 24px' }}>
              <span style={{ fontFamily: HAND, fontWeight: 700, fontSize: 58, color: BERRY, lineHeight: 1 }}>6</span>
              <p style={{ fontWeight: 500, fontSize: 16, lineHeight: 1.45 }}>people in one book at the same time, in our 12/3 online test</p>
            </div>
          </div>
          <img src={`${IMG}nine-multiplayer-states.webp`} alt="Nine designed multiplayer states for Keepsake" loading="lazy" className="w-full block" style={{ borderRadius: 22, boxShadow: SHADOW }} />
        </div>
      </Section>

      {/* Editing */}
      <Section bg={PAPER}>
        <Label>editing</Label>
        <H2>make it yours</H2>
        <Lead>Photos and videos from your camera roll, a photo editor with cut-out stickers, notes in different fonts, page papers, and a sticker set we drew ourselves.</Lead>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            ['edit-photo-heart-cutout', 'The photo editor cutting a photo into a heart sticker', 'cut a photo into a sticker'],
            ['sticker-tray', 'The sticker tray with hand-drawn stickers', 'a sticker set we drew'],
            ['page-papers', 'Choosing a paper for the page', 'page papers'],
          ].map(([f, alt, cap], i) => (
            <figure key={f} className="ks-shot" style={{ '--rot': `${[-1, 1, -0.5][i]}deg` }}>
              <img src={`${IMG}${f}.webp`} alt={alt} loading="lazy" />
              <figcaption style={{ fontFamily: HAND, fontSize: 22, marginTop: 10, textAlign: 'center' }}>{cap}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Mobile */}
      <Section bg={BLUSH}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-12 items-center">
          <div>
            <Label>mobile</Label>
            <H2>still a book on your phone</H2>
            <Lead>It opens as a two-page spread, like a real book. Tap Edit page, pick a page, and the book zooms in on it. Done zooms back out.</Lead>
          </div>
          <div className="ks-phones flex justify-center gap-[4%]">
            {[['phone-spread', 'The book as a two-page spread on a phone', -3], ['phone-pick-page', 'Picking a page to edit', 0], ['phone-editing-page', 'Editing one page, zoomed in', 3]].map(([f, alt, r]) => (
              <div key={f} className="ks-phone" style={{ '--rot': `${r}deg` }}>
                <img src={`${IMG}${f}.webp`} alt={alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Safety */}
      <Section bg={PAPER}>
        <Label>safety</Label>
        <H2>keeping it kind</H2>
        <Lead>A shared book can be used to bully or leave someone out. We mapped how that could happen first, then built guardrails for each one.</Lead>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          <Card bg={BLUSH} title="someone changes your stuff" items={['Only you (or the book’s maker) can edit or remove what you added', 'Only you can edit your photos']} />
          <Card bg={MINT} title="mean captions" items={['Every photo, note and sticker shows who added it', 'Report anything: hidden for you right away, for everyone after 2 reports']} />
          <Card bg={BUTTER} title="piling on" items={['Invite-only books, block, mute and remove a member', 'A limit of 10 additions per person per spread per minute']} />
        </div>
      </Section>

      {/* Brand */}
      <Section bg={PAPER2}>
        <Label>brand</Label>
        <H2>handmade, like a real scrapbook</H2>
        <Lead>I made the logo, brand board and sticker set by hand, so the whole app looks like a real scrapbook.</Lead>
        <img src={`${IMG}keepsake-handmade-brand-board.webp`} alt="The handmade Keepsake brand board" loading="lazy" className="w-full block mt-10" style={{ borderRadius: 22, boxShadow: SHADOW }} />
        <img src={`${IMG}handmade-sticker-set.webp`} alt="The hand-drawn Keepsake sticker set" loading="lazy" className="w-full block mt-6" style={{ borderRadius: 22, boxShadow: SHADOW }} />
      </Section>

      {/* Testing */}
      <Section bg={BLUSH}>
        <Label>user testing · nov 4 – dec 4</Label>
        <h2 style={{ fontFamily: HAND, fontWeight: 400, fontSize: 'clamp(38px, 6vw, 68px)', lineHeight: 1, margin: '6px 0 0' }}>
          <span style={{ color: BERRY, fontSize: '1.6em' }}>100+</span> people tried it
        </h2>
        <Lead>We tested every week, in person and online, with friends, family and strangers. Victoria tested with 39 people, I tested with 31 and Leandra with 30.</Lead>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-5 mt-12">
          <Polaroid src={`${IMG}test-victoria-1113.webp`} alt="An in-person test on 11/13" cap="11/13 · in person" rot={-3} tape={0} />
          <Polaroid src={`${IMG}test-maya-1115.webp`} alt="A test over the live link on 11/15" cap="11/15 · live link" rot={2} tape={1} />
          <Polaroid src={`${IMG}test-leandra-1126.webp`} alt="Testing on phones on 11/26" cap="11/26 · on phones" rot={-1} tape={2} />
          <Polaroid src={`${IMG}test-six-at-once-1203.webp`} alt="Six people in one book at once on 12/3" cap="12/3 · 6 at once" rot={3} tape={0} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
          <Card bg={MINT} title="what worked" items={['Making something together, not alone', 'Seeing who’s there, live', 'Knowing what to click right away', 'Adding friends was easy']} />
          <Card bg="#fff" title="where people got stuck" items={['Which book am I in? Joining added you to every book', 'Everyone looked the same color', 'Stickers couldn’t be deleted', 'Who’s on which page?']} />
          <Card bg={BUTTER} title="what we changed" items={['Separate books with invites', 'A color for each person', 'Remove stickers and photos', 'Faces show who’s on which page', 'Hide, mute and block']} />
        </div>
      </Section>

      {/* Learned + try it */}
      <Section bg={MAROON}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-12 items-center">
          <div>
            <div className="inline-block" style={{ background: PAPER2, padding: '22px 30px 16px', borderRadius: 16, transform: 'rotate(-2deg)', boxShadow: '0 18px 30px rgba(0,0,0,.25)' }}>
              <img src={`${IMG}logo.svg`} alt="keepsake" style={{ width: 240, display: 'block' }} />
            </div>
            <H2 color={PAPER2}><span className="block mt-8">try it with your friends</span></H2>
            <Lead color="#E1CFCD">Type your name, click Join and enter the code <b style={{ color: PINK }}>IXD415</b> to join our class book.</Lead>
            <a href={LIVE} target="_blank" rel="noopener noreferrer" className="ks-btn ks-btn-light mt-7">keepsake-proto.netlify.app ↗</a>
          </div>
          <div>
            <Label color={PINK}>what we learned</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
              {[
                ['safety has to be part of the design from day one.', 'victoria', '#F7E3A0', -3],
                ['test early and often. every test showed us something we missed.', 'maya', '#F7A5A0', 2],
                ['think of your user group throughout the entire process.', 'leandra', '#C9DA9F', -1],
              ].map(([t, who, c, r]) => (
                <div key={who} className={`ks-postit ${who === 'leandra' ? 'sm:col-span-2 sm:justify-self-center sm:w-[calc(50%-10px)]' : ''}`} style={{ background: c, '--rot': `${r}deg` }}>
                  <p style={{ fontFamily: HAND, fontSize: 24, lineHeight: 1.25 }}>{t}</p>
                  <span className="ks-label" style={{ color: BERRY, marginTop: 18, display: 'block' }}>{who}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <div className="text-center py-14" style={{ background: PAPER }}>
        <button onClick={onClose} className="font-lexend text-sm text-[#334e6f] hover:opacity-60 transition-opacity">← Back to Work</button>
      </div>
      {next}
    </div>
  )
}
