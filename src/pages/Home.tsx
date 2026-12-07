import { useEffect, useRef } from 'react'
import { Link, useRouter } from '../lib/router'
import { gsap, ScrollTrigger, SplitText, reducedMotion, scrollTo, useGsap } from '../lib/motion'
import { useLocalTime, useTitle } from '../lib/hooks'
import { site } from '../content/site'
import { aerrand, brainbox, junkcycle } from '../content/screens'
import { Conveyor, type ConveyorItem } from '../components/Conveyor'
import { FitText } from '../components/FitText'
import { IPhone } from '../components/devices'
import { CountUp, RevealLines, ScrubWords, useDoorOpen } from '../components/text'
import { ArrowUpRight } from '../components/icons'

const line: ConveyorItem[] = [
  { src: aerrand.customer.home, alt: 'Aerrand customer app home screen', to: '/work/aerrand', product: 'Aerrand', screen: 'Customer app' },
  { src: brainbox.home, alt: 'Brain Box home screen with today’s study plan', to: '/work/brain-box', product: 'Brain Box', screen: 'Daily plan', finish: 'black' },
  { src: aerrand.aerrander.home, alt: 'Aerrander app home screen with busy areas on a map', to: '/work/aerrand', product: 'Aerrand', screen: 'Aerrander app' },
  { src: brainbox.question, alt: 'Brain Box mock test question', to: '/work/brain-box', product: 'Brain Box', screen: 'Mock test', finish: 'black' },
  { src: aerrand.customer.approve, alt: 'Aerrand Guard inspection waiting for approval', to: '/work/aerrand', product: 'Aerrand', screen: 'Guard inspection' },
  { src: brainbox.needs, alt: 'Brain Box onboarding: choose how you study best', to: '/work/brain-box', product: 'Brain Box', screen: 'Study needs', finish: 'black' },
  { src: aerrand.aerrander.inspect, alt: 'Aerrander app checklist for inspecting an item', to: '/work/aerrand', product: 'Aerrand', screen: 'Inspect the item' },
  { src: aerrand.customer.welcome, alt: 'Aerrand onboarding welcome screen', to: '/work/aerrand', product: 'Aerrand', screen: 'Onboarding' },
]

export type Track = 'all' | 'design' | 'product'


/** What each front door says. '/' is neutral, /design and /product each speak to one kind of hiring manager. */
const tracks = {
  all: {
    role: 'Product designer and product manager',
    intro: '',
    availability: 'Open to product designer and product manager roles',
    statement: 'I’ve spent four years designing and building software people actually use. It always comes down to the same thing: listen to the people doing the work, cut what doesn’t matter, and ship something that holds up in real life.',
    workIntro: 'Products I’ve taken from a blank page to people’s phones, and a brand that’s still in use.',
  },
  design: {
    role: 'Product designer',
    intro: 'I design web and mobile products people actually use. I’m the product designer at Aerrand, a delivery app live on the App Store and Google Play, and I created the JunkCycle brand, which the company still uses today.',
    availability: 'Open to product designer roles',
    statement: 'I’ve spent four years designing software people actually use: apps, dashboards, websites and the design systems behind them. I start with the people doing the work, cut what doesn’t matter, and hand developers designs they can build without guessing.',
    workIntro: 'A product and a brand I designed from a blank page, and the decisions behind them.',
  },
  product: {
    role: 'Product manager',
    intro: 'I’m the product manager at Aerrand, a delivery app live on iOS, Android and the web. I ran a 100+ delivery pilot, tested two booking flows with real users, and plan every release. On the side, I’ve supervised automotive production on the night shift.',
    availability: 'Open to product manager roles',
    statement: 'I design, build and run software people actually use, and I’ve led production lines of up to 79 people. Both jobs come down to the same thing: listen to the people doing the work, cut what doesn’t matter, and ship something that holds up in real life.',
    workIntro: 'Two products I’ve taken from a blank page to people’s phones, and what I learned deciding what to build first.',
  },
} satisfies Record<Track, { role: string; intro: string; availability: string; statement: string; workIntro: string }>

/* ─── Two front doors (home page only) ──────────────────────────────── */
function Doors() {
  return (
    <div className="doors" data-hero-fade>
      <p className="t-label doors__k">What are you hiring for?</p>
      <div className="doors__row">
        <Link to="/design" className="door-card">
          <span className="door-card__k">Hiring a</span>
          <span className="door-card__t t-display">Product designer</span>
          <span className="door-card__d">Apps, dashboards, a brand identity, and how I design.</span>
          <span className="btn__icon door-card__icon"><ArrowUpRight /></span>
        </Link>
        <Link to="/product" className="door-card">
          <span className="door-card__k">Hiring a</span>
          <span className="door-card__t t-display">Product manager</span>
          <span className="door-card__d">Discovery, roadmaps, a 100+ delivery pilot, and managing people.</span>
          <span className="btn__icon door-card__icon"><ArrowUpRight /></span>
        </Link>
      </div>
    </div>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────── */
function Hero({ track }: { track: Track }) {
  const ref = useRef<HTMLElement>(null)
  const time = useLocalTime()
  const intro = useRef<gsap.core.Timeline | null>(null)

  useGsap(() => {
    const root = ref.current!
    if (reducedMotion()) return
    const first = root.querySelector('.hero__first')!, last = root.querySelector('.hero__last')!
    const split = SplitText.create([first, last], { type: 'chars', mask: 'chars' })
    const tl = gsap.timeline({ paused: true })
    tl.from(split.chars, { yPercent: 115, duration: 1.25, ease: 'expo.out', stagger: 0.035 })
      .from(root.querySelectorAll('[data-hero-fade]'), { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.35)
      .from(root.querySelector('.conveyor'), { yPercent: 18, opacity: 0, duration: 1.4, ease: 'expo.out' }, 0.25)
    intro.current = tl

    // Leaving the hero: the two names drift apart.
    gsap.to(first, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to(last, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } })
    return () => split.revert()
  }, [], ref)

  useDoorOpen(() => intro.current?.play())

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-name">
      <div className="wrap hero__top">
        <h1 id="hero-name" className="hero__name t-display" aria-label={site.name}>
          <FitText className="hero__fit" max={340}>
            <span className="hero__line" aria-hidden="true">
              <span className="hero__first">{site.firstName}</span>{' '}
              <span className="hero__last">{site.lastName}</span>
            </span>
          </FitText>
        </h1>
        <div className="hero__intro">
          <div className="hero__lead">
            <p className="hero__role t-display" data-hero-fade>{tracks[track].role}</p>
            {track === 'all'
              ? <Doors />
              : <p className="t-lead hero__text" data-hero-fade>{tracks[track].intro}</p>}
          </div>
          <dl className="hero__meta" data-hero-fade>
            <div><dt>Based in</dt><dd>{site.location}</dd></div>
            <div><dt>Local time</dt><dd>{time}</dd></div>
            <div><dt>Status</dt><dd><span className="status-dot" aria-hidden="true" />{tracks[track].availability}</dd></div>
          </dl>
        </div>
      </div>
      <Conveyor items={line} label="Screens from Aerrand and Brain Box moving along an overhead conveyor" />
    </section>
  )
}

/* ─── Statement ──────────────────────────────────────────────────────── */
function Statement({ track }: { track: Track }) {
  return (
    <section className="statement" aria-label="What I do">
      <div className="wrap statement__inner">
        <ScrubWords className="statement__text">
          {tracks[track].statement}
        </ScrubWords>
      </div>
    </section>
  )
}

/* ─── Work: stacked project panels ──────────────────────────────────── */
type Panel = {
  id: string
  to: string
  name: string
  note?: string
  icon?: string
  summary: string
  facts: { k: string; v: string }[]
  cta: string
  phones: { src: string; alt: string; finish?: 'natural' | 'black' | 'white' }[]
  theme: 'lilac' | 'wine'
}

const panels: Panel[] = [
  {
    id: 'aerrand', to: '/work/aerrand', name: 'Aerrand', icon: aerrand.icon, theme: 'lilac',
    summary: 'Same-day delivery for Windsor, Ontario, built around trust. Five connected surfaces for customers, Aerranders (drivers), businesses and operations.',
    facts: [
      { k: 'Status', v: 'Live on the App Store and Google Play in beta since August 2026. 2.0 redesign now live.' },
      { k: 'My role', v: 'Product manager and product designer. I run the product, design it and build it.' },
      { k: 'Since', v: '2025' },
    ],
    cta: 'Read the Aerrand case study',
    phones: [
      { src: aerrand.customer.home, alt: 'Aerrand 2.0 customer home screen' },
      { src: aerrand.aerrander.home, alt: 'Aerrander 2.0 home screen, online' },
    ],
  },
  {
    id: 'brain-box', to: '/work/brain-box', name: 'Brain Box', note: 'Working name', theme: 'wine',
    summary: 'One app for the Ontario G1, the G2 road test and CELPIP. Practise in the real format, get feedback, then fix the weak spot.',
    facts: [
      { k: 'Status', v: 'All three modules built. Pre-launch.' },
      { k: 'My role', v: 'Product designer.' },
      { k: 'Since', v: '2026' },
    ],
    cta: 'Read the Brain Box case study',
    phones: [
      { src: brainbox.home, alt: 'Brain Box home screen with the daily plan', finish: 'black' },
      { src: brainbox.question, alt: 'Brain Box mock test question with a timer', finish: 'black' },
    ],
  },
]

const aerrandRole: Record<Track, string> = {
  all: 'Product manager and product designer. I run the product, design it and build it.',
  design: 'Product and UI/UX designer. I design the apps, the dashboards and the design system, and write front-end code.',
  product: 'Product manager. I run the product from discovery and the roadmap through the pilot and beta, and I design it too.',
}

const brainboxRole: Record<Track, string> = {
  all: 'Product manager. I own the product and direct the build.',
  design: 'Product designer.',
  product: 'Product manager. I own the product and direct the build.',
}

function panelsFor(track: Track): Panel[] {
  const roles: Record<string, Record<Track, string>> = { aerrand: aerrandRole, 'brain-box': brainboxRole }
  return panels.map(p => !roles[p.id] ? p : {
    ...p, facts: p.facts.map(f => (f.k === 'My role' ? { ...f, v: roles[p.id][track] } : f)),
  })
}

function ProjectPanel({ p, index, total }: { p: Panel; index: number; total: number }) {
  return (
    <article className={`panel panel--${p.theme}`} data-panel={index} aria-labelledby={`panel-${p.id}`}>
      <div className="panel__inner">
        <div className="wrap panel__grid">
          <div className="panel__copy">
            <div className="panel__head">
              {p.icon && <img src={p.icon} alt="" width={64} height={64} className="panel__icon" />}
              <p className="t-label panel__count">Project {index + 1} of {total}</p>
            </div>
            <h3 id={`panel-${p.id}`} className="panel__name t-display">{p.name}</h3>
            {p.note && <p className="t-label panel__note">{p.note}</p>}
            <p className="t-lead panel__summary">{p.summary}</p>
            <dl className="panel__facts">
              {p.facts.map(f => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
            </dl>
            <Link to={p.to} className={`btn ${p.theme === 'wine' ? 'btn--gold' : 'btn--ink'}`}>
              {p.cta} <span className="btn__icon"><ArrowUpRight /></span>
            </Link>
          </div>
          <Link to={p.to} className="panel__stage" data-cursor="View case study" aria-label={p.cta} tabIndex={-1}>
            <div className="panel__phones">
              {p.phones.map((ph, i) => (
                <IPhone key={i} src={ph.src} alt={ph.alt} finish={ph.finish} depth width="var(--panel-phone)" className={`panel__phone panel__phone--${i}`} />
              ))}
            </div>
          </Link>
        </div>
      </div>
    </article>
  )
}

function Work({ focus, track }: { focus: boolean; track: Track }) {
  const list = panelsFor(track)
  const ref = useRef<HTMLElement>(null)

  useGsap(() => {
    const root = ref.current!
    if (reducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (min-height: 640px)', () => {
      const els = gsap.utils.toArray<HTMLElement>('.panel', root)
      els.forEach((panel, i) => {
        const phones = panel.querySelectorAll('.panel__phone')
        gsap.fromTo(phones, { y: 160, rotateX: 24, rotateY: i % 2 ? 18 : -18, rotateZ: i % 2 ? -5 : 5 }, {
          y: -20, rotateX: 6, rotateY: i % 2 ? 9 : -9, rotateZ: 0, ease: 'none', stagger: 0.05,
          scrollTrigger: { trigger: panel, start: 'top bottom', end: 'top top', scrub: 0.8 },
        })
        const next = els[i + 1]
        if (next) {
          // The panel underneath eases back and its content fades, keeping its colour.
          const st = { trigger: next, start: 'top bottom', end: 'top top', scrub: true }
          gsap.to(panel.querySelector('.panel__inner'), { scale: 0.93, borderRadius: 32, ease: 'none', scrollTrigger: st })
          gsap.to(panel.querySelector('.panel__grid'), { opacity: 0.25, yPercent: -4, ease: 'none', scrollTrigger: { ...st } })
        }
      })
    })
    mm.add('(max-width: 899px), (max-height: 639px)', () => {
      gsap.utils.toArray<HTMLElement>('.panel__phone', root).forEach(ph => {
        gsap.from(ph, { y: 80, rotate: 4, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: ph, start: 'top 92%', once: true } })
      })
    })
    return () => mm.revert()
  }, [], ref)

  // /work lands here.
  useDoorOpen(() => {
    if (focus && ref.current) scrollTo(ref.current, { immediate: true, offset: 0 })
  })

  return (
    <section ref={ref} id="work" className="work" aria-labelledby="work-title">
      <div className="wrap work__head">
        <RevealLines as="h2" id="work-title" className="t-display work__title">Selected work</RevealLines>
        <p className="t-lead work__intro">{tracks[track].workIntro}</p>
      </div>
      <div className="panels">
        {list.map((p, i) => <ProjectPanel key={p.id} p={p} index={i} total={list.length} />)}
      </div>
      <div className="wrap rc">
        {track !== 'product' && <Link to="/work/junkcycle" className="rc__card rc__card--jc" data-cursor="View case study" aria-labelledby="jc-title">
          <div className="rc__copy">
            <p className="t-label rc__k">Contract work</p>
            <h3 id="jc-title" className="t-display rc__title">JunkCycle</h3>
            <p className="rc__role">Brand and web designer <span>2025</span></p>
            <p className="rc__text">The brand identity for a reuse-first junk removal company: logo, logotype, typography and brand guidelines. The company still uses it today. I also designed and built the first website.</p>
            <ul className="rc__tags" aria-label="What the work involved">
              <li>Brand identity</li><li>Brand guidelines</li><li>Website UX and UI</li>
            </ul>
            <span className="btn btn--ink">Read the JunkCycle case study<span className="btn__icon"><ArrowUpRight /></span></span>
          </div>
          <div className="rc__art" aria-hidden="true">
            <img className="rc__shot shot" src={junkcycle.desktop.hero} alt="" width={1440} height={860} loading="lazy" />
          </div>
        </Link>}
        <article className="rc__card" aria-labelledby="rc-title">
          <div className="rc__copy">
            <p className="t-label rc__k">Company experience</p>
            <h3 id="rc-title" className="t-display rc__title">Right Click IT Solutions</h3>
            <p className="rc__role">Junior design engineer, then design engineer <span>2021 to 2024</span></p>
            <p className="rc__text">An IT contractor to government and oil and gas organizations in Nigeria. I started part-time, leading a small junior team that built Right Click’s own ERP. As a design engineer, I was part of the team behind NNPC Ltd’s new logo, brand guidelines and identity. I also redesigned ERP software for NNPC and NUPRC, the upstream regulator, covering offshore work like rig management, and built it from Figma prototypes through front end, backend and APIs.</p>
            <ul className="rc__tags" aria-label="What the work involved">
              <li>Brand identity</li><li>ERP software</li><li>Oil and gas</li><li>Design and build</li>
            </ul>
            <p className="rc__nda">The screens belong to the clients, so they aren’t shown here. <Link to="/contact" className="link-u">Ask me about the process</Link></p>
          </div>
          <div className="rc__art" aria-hidden="true">
            <div className="rc__win">
              <div className="rc__bar"><i /><i /><i /></div>
              <div className="rc__body">
                <div className="rc__side">{[0, 1, 2, 3, 4].map(i => <span key={i} />)}</div>
                <div className="rc__main">
                  <div className="rc__tiles">{[0, 1, 2].map(i => <span key={i} />)}</div>
                  <div className="rc__rows">{[0, 1, 2, 3, 4].map(i => <span key={i}><b /><b /><b /></span>)}</div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

/* ─── The floor (operations leadership) ─────────────────────────────── */
function Floor() {
  return (
    <section className="floor floor--band on-night" aria-labelledby="floor-title">
      <div className="wrap floor__band">
        <div>
          <p className="t-label floor__k">Alongside the design work</p>
          <h2 id="floor-title" className="t-display floor__title floor__title--band">Leading a production line</h2>
          <p className="floor__note">Since 2025 I’ve also supervised automotive production on the night shift. It made me faster at prioritizing and better at designing for real conditions.</p>
          <Link to="/about" className="link-u floor__more">What the floor taught me</Link>
        </div>
        <div className="floor__stats floor__stats--band">
          <div className="stat"><CountUp value={79} className="t-stencil stat__n" /><p>people led on a single line</p></div>
          <div className="stat"><CountUp value={17} className="t-stencil stat__n" /><p>team leads coordinated</p></div>
        </div>
      </div>
    </section>
  )
}

/* ─── Process: a line with five stations ────────────────────────────── */
const stations = [
  { n: 1, title: 'Discover', body: 'Talk to the people closest to the problem before deciding what to build. On the floor that meant operators and team leads. In product it means users, support and the data.' },
  { n: 2, title: 'Prioritize', body: 'Turn a long wish list into a sequence: what ships first, what waits, and what we are deliberately not doing yet.' },
  { n: 3, title: 'Specify', body: 'User stories, flows, edge cases and acceptance criteria that engineers can build from without guessing.' },
  { n: 4, title: 'Design', body: 'Information architecture, wireframes, high-fidelity UI and design systems, so the spec and the screens tell the same story.' },
  { n: 5, title: 'Ship', body: 'I write frontend code in React and TypeScript, so I know what’s costly, what’s quick, and how to unblock a team mid-sprint.' },
]

const designStations = [
  { n: 1, title: 'Listen', body: 'Talk to the people who’ll use it before drawing anything: customers, drivers, business owners, and the team that supports them.' },
  { n: 2, title: 'Map', body: 'User flows, information architecture and edge cases, so every screen has a reason to exist.' },
  { n: 3, title: 'Design', body: 'Wireframes to high-fidelity UI, built on a design system so a new screen looks like it was always there.' },
  { n: 4, title: 'Pilot', body: 'Put it in front of real people. The Aerrand pilot of 100+ deliveries reshaped the 2.0 Home screen and how businesses book.' },
  { n: 5, title: 'Hand off', body: 'Organized files, clear specs and front-end code in React and TypeScript, so what ships matches the design.' },
]

function Process({ track }: { track: Track }) {
  const steps = track === 'design' ? designStations : stations
  const ref = useRef<HTMLElement>(null)
  useGsap(() => {
    const root = ref.current!
    if (reducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (min-height: 640px)', () => {
      const track = root.querySelector<HTMLElement>('.process__track')!
      const carrier = root.querySelector<HTMLElement>('.process__carrier')!
      const fill = root.querySelector<HTMLElement>('.process__fill')!
      const items = gsap.utils.toArray<HTMLElement>('.station', root)
      const n = items.length
      const setActive = (i: number) => items.forEach((it, j) => { it.classList.toggle('is-active', j === i); it.classList.toggle('is-done', j < i) })
      setActive(0)
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root, start: 'top top', end: () => `+=${window.innerHeight * 2.2}`, pin: true, scrub: 0.6,
          onUpdate: self => setActive(Math.min(n - 1, Math.floor(self.progress * n * 0.999))),
        },
      })
      tl.fromTo(carrier, { left: '0%' }, { left: '100%', duration: 1 }, 0)
        .fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
      void track
    })
    mm.add('(max-width: 899px), (max-height: 639px)', () => {
      gsap.utils.toArray<HTMLElement>('.station', root).forEach(s => {
        s.classList.add('is-active')
        gsap.from(s, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 90%', once: true } })
      })
    })
    return () => mm.revert()
  }, [], ref)

  return (
    <section ref={ref} className="process" aria-labelledby="process-title">
      <div className="wrap process__inner">
        <div className="process__head">
          <RevealLines as="h2" id="process-title" className="t-display process__title">How a product moves down my line</RevealLines>
          <p className="t-lead process__intro">Five stations, in order. Each one has to pass inspection before the work moves on.</p>
        </div>
        <div className="process__track" aria-hidden="true">
          <span className="process__fill" />
          <span className="process__carrier" />
        </div>
        <ol className="stations">
          {steps.map(s => (
            <li key={s.n} className="station">
              <span className="t-stencil station__n">{s.n}</span>
              <h3 className="t-display station__title">{s.title}</h3>
              <p className="station__body">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const titles: Record<Track, [string | undefined, string | undefined]> = {
  all: [undefined, undefined],
  design: ['Product designer', 'Arnold Ihechere is a product designer in Windsor, Ontario, and the product designer at Aerrand, a same-day delivery app on the App Store and Google Play.'],
  product: ['Product manager', 'Arnold Ihechere is a product manager in Windsor, Ontario, and the product manager at Aerrand, a same-day delivery app on the App Store and Google Play.'],
}

export default function Home({ focusWork = false, track = 'all' }: { focusWork?: boolean; track?: Track }) {
  useTitle(...titles[track])
  const { pathname } = useRouter()

  // Clicking "Work" while already on the home page scrolls to the list.
  useEffect(() => {
    const onSame = (e: Event) => {
      const to = (e as CustomEvent<string>).detail
      if (to === '/work') { const w = document.getElementById('work'); if (w) scrollTo(w) }
      else scrollTo(0)
    }
    window.addEventListener('route:same', onSame)
    return () => window.removeEventListener('route:same', onSame)
  }, [pathname])

  useEffect(() => { ScrollTrigger.refresh() }, [])

  return (
    <>
      <Hero track={track} />
      <Statement track={track} />
      <Work focus={focusWork} track={track} />
      {track === 'product' && <Floor />}
      <Process track={track} />
    </>
  )
}
