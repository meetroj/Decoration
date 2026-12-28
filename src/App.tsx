import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import Curtain from './Curtain'

const services = ['Weddings & Receptions', 'Haldi & Mehndi', 'Birthdays & Anniversaries', 'Baby Showers', 'Corporate & Annual Events']
const photos = [
  { src: '/images/garden-mandap.webp', title: 'A garden celebration', caption: 'Soft florals, warm light, and a little magic.' },
  { src: '/images/rose-arch.webp', title: 'Romance in full bloom', caption: 'An entrance made for your forever moment.' },
  { src: '/images/floral-pavilion.webp', title: 'An evening of elegance', caption: 'Cascading flowers beneath a golden chandelier.' },
]
const offerPhotos = ['/images/floral-pavilion.webp', '/images/garden-mandap.webp', '/images/rose-arch.webp', '/images/burgundy-aisle.webp']
const offerIcons = [
  'M8.5 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm7 0a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM6 5l2.5-3L11 5 8.5 9Z',
  'M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15M13 13.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  'M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16c1.3 0 1.3 1.5 2.7 1.5S8 16 9.3 16 10.7 17.5 12 17.5s1.3-1.5 2.7-1.5 1.3 1.5 2.6 1.5S18.7 16 20 16M2 21h20M7 8v3m5-3v3m5-3v3M7 4v.5m5-.5v.5m5-.5v.5',
  'M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5S14.6 8 13.5 8c-.8 0-1.5-.4-1.5-1',
  'M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm4 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 13h20M12 12v2',
]

// Placeholders only: replace name and quote with real client feedback before publishing.
const voices = services.slice(0, 3).map((occasion) => ({
  occasion,
  name: 'Client name',
  quote: `Sample review. Your client’s own words about their ${occasion.toLowerCase()} decor will appear here.`,
}))
const workPhotos = photos.map((photo) => photo.src)
// The photo arch: one list per column, each item is [photo number, crop position].
const arch = [
  [[0, 'left'], [1, 'top']], [[2, 'top'], [0, 'center'], [1, 'right']], [[1, 'center']], [[2, 'center']],
  [[0, 'center']], [[1, 'left']], [[2, 'left'], [1, 'bottom'], [0, 'right']], [[2, 'right'], [0, 'bottom']],
] as const

// Each letter is its own span so it can drop in one after another on hover.
function Roll({ text }: { text: string }) { return <span className="roll" aria-hidden="true">{[...text].map((letter, i) => <span key={i} style={{ animationDelay: `${i * 40}ms` }}>{letter === ' ' ? '\u00a0' : letter}</span>)}</span> }
function Arrow() { return <span aria-hidden="true">↗</span> }
function Phone() { return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m6.5 2 3.1 5.3-2.2 2.3c1.5 3 3.9 5.4 7 7l2.3-2.2 5.3 3.1c.3.2.5.6.4 1-1 4-4 4.6-7.6 2.9A27 27 0 0 1 2.6 9.2C.9 5.6 1.5 2.6 5.5 1.6c.4-.1.8.1 1 .4Z"/></svg> }
const icons = {
  phone: 'm6.5 3 3 5-2 2c1.5 3 3.5 5 6.5 6.5l2-2 5 3c-1 4-4 4-7 2.5A25 25 0 0 1 3.5 9.5C2 6.500 2.500 3.500 6.500 3Z',
  mail: 'M3 6h18v12H3zm0 0 9 7 9-7',
  pin: 'M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
  user: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-9 16-9 16 0',
  date: 'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',
  event: 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
  budget: 'M6 4h12M6 9h12M9 4c7 0 7 10 0 10H6l8 7',
  guests: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a2.500 2.500 0 1 0 0-5M3 19c0-7 12-7 12 0m2-5c3 0 4 2 4 5',
  chat: 'M4 5h16v12H9l-5 4zM8 11h.1m3.900 0h.1m3.900 0h.1',
}
function Icon({ name }: { name: keyof typeof icons }) { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[name]} /></svg> }

function Social() {
  return (
    <div className="contact-social">
    {/* Instagram and Facebook have no page address yet: turn these spans into links once known. */}
    <span role="img" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.500" /><path d="M16.500 7.500v.100" /></svg></span>
    <span role="img" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.500 21v-8h3l.5-3h-3.500V8c0-1 .5-2 2-2h1.500V3.500h-2.500c-2.500 0-4 1.500-4 4V10H8v3h2.500v8" /></svg></span>
    <a href="https://wa.me/919406879532" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.200-4A8.500 8.500 0 1 1 8 18.800L4 20Z" /><path d="M9 8c-1 3 4 8 7 7l.5-1.500-2.500-1-1 1c-1.500-.5-2.500-1.500-3-3l1-1-1-2.500L9 8Z" /></svg></a>
    </div>
  )
}
// Each letter gets its own number so CSS can bring them in one after another.
// Words stay wrapped together; screen readers get the plain sentence instead of single letters.
function Letters({ lines }: { lines: string[] }) {
  let count = 0
  return <>
    <span className="sr-only">{lines.join(' ')}</span>
    <span aria-hidden="true">{lines.map((line) => <span className="line" key={line}>{line.split(' ').map((word) => <Fragment key={count}><span className="word">{[...word].map((letter) => <span key={count} style={{ '--i': count++ } as CSSProperties}>{letter}</span>)}</span> </Fragment>)}</span>)}</span>
  </>
}

// All photos stay stacked; the active one fades in over the previous, so there is never a blank frame.
function Fade({ srcs, active, alt = '', className = '' }: { srcs: string[]; active: number; alt?: string; className?: string }) {
  return <span className={`fade ${className}`}>{srcs.map((src, index) => <img key={src} className={index === active ? 'is-on' : undefined} src={src} alt={index === active ? alt : ''} loading="lazy" />)}</span>
}

// A styled dropdown built on <details> and radio buttons, so "required", keyboard use and FormData still work.
function EventSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const box = useRef<HTMLDetailsElement>(null)
  const close = () => { box.current!.open = false; box.current!.querySelector('summary')!.focus() }
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!box.current!.contains(e.target as Node)) box.current!.open = false }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [])
  return <details className="contact-select" ref={box} onKeyDown={(e) => { if (e.key === 'Escape' || (e.key === 'Enter' && e.target instanceof HTMLInputElement)) { e.preventDefault(); close() } }} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false }}>
    <summary><Icon name="event" /><span>{value || 'Event Type *'}</span></summary>
    <div role="radiogroup" aria-label="Event type">
      {/* e.detail is 0 for arrow keys, so the list stays open while moving through it */}
      {services.map((service) => <label key={service} onClick={(e) => { if (e.detail) close() }}><input type="radio" name="event" value={service} required checked={value === service} onChange={() => onChange(service)} onInvalid={() => { box.current!.open = true }} />{service}</label>)}
    </div>
  </details>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [offer, setOffer] = useState(0)
  const [shot, setShot] = useState(0)
  const stepShot = (step: number) => setShot((shot + step + offerPhotos.length) % offerPhotos.length)
  const [work, setWork] = useState(0)
  const stepWork = (step: number) => setWork((work + step + photos.length) % photos.length)
  const [[review, reviewStep], setReview] = useState([0, 1])
  const stepReview = (step: number) => setReview([(review + step + voices.length) % voices.length, step])
  useEffect(() => { const timer = setTimeout(() => setReview([(review + 1) % voices.length, 1]), 4000); return () => clearTimeout(timer) }, [review])
  const [event, setEvent] = useState('')
  // Auto-advance both galleries. Depending on the index restarts the wait after a manual click.
  useEffect(() => { const timer = setTimeout(() => setShot((shot + 1) % offerPhotos.length), 3500); return () => clearTimeout(timer) }, [shot])
  const [zooming, setZooming] = useState(false) // portfolio photo is growing or full screen: hold it still
  useEffect(() => { if (zooming) return; const timer = setTimeout(() => setWork((work + 1) % photos.length), 4000); return () => clearTimeout(timer) }, [work, zooming])
  // Header: see-through at the top, hidden while scrolling down, solid when scrolling back up.
  const [header, setHeader] = useState<'' | 'is-hidden' | 'is-stuck'>('')
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < 100) setHeader('')
      else if (Math.abs(y - last) < 8) return
      else setHeader(y > last ? 'is-hidden' : 'is-stuck')
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  // Collage cards and quotes follow the scroll: --p goes 0 to 1 as each moves up the screen.
  // It never goes back down, so each reveals only once.
  useEffect(() => {
    const parts = [...document.querySelectorAll<HTMLElement>('.details-photo, .details-note')]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = parts.map(() => 0)
    parts.forEach((part) => part.style.setProperty('--n', String(part.querySelectorAll('.word > span').length)))
    const reveal = () => parts.forEach((part, i) => {
      const p = still ? 1 : Math.min(1, (innerHeight * .9 - part.getBoundingClientRect().top) / (innerHeight * .6))
      if (p <= seen[i]) return
      seen[i] = p
      part.style.setProperty('--p', String(p))
    })
    reveal()
    window.addEventListener('scroll', reveal, { passive: true })
    window.addEventListener('resize', reveal)
    return () => { window.removeEventListener('scroll', reveal); window.removeEventListener('resize', reveal) }
  }, [])
  // Portfolio pins to the screen and scrolling grows the main photo to full screen.
  const pin = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = pin.current!
    const [stick, full] = [root.firstElementChild as HTMLElement, root.querySelector<HTMLElement>('.portfolio-full')!]
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let top = 0, frame = 0, inset = [0, 0, 0, 0]
    // Scrolling only changes clip-path and opacity (no re-layout); sizes are measured when they actually change.
    const draw = () => {
      frame = 0
      // 0 when the section sticks, 1 after one more screen of scrolling; the last half screen holds the full photo.
      const grow = motion.matches ? Math.min(1, (top - root.getBoundingClientRect().top) / window.innerHeight) : 0
      setZooming(grow > 0 && root.getBoundingClientRect().bottom > window.innerHeight) // false again once scrolled past
      full.style.visibility = grow > 0 ? 'visible' : 'hidden'
      if (grow <= 0) return
      full.style.opacity = `${Math.min(1, grow * 6)}`
      full.style.clipPath = `inset(${inset.map((edge) => `${edge * (1 - grow)}px`).join(' ')})`
    }
    const measure = () => {
      if (!motion.matches) { root.style.height = stick.style.top = ''; draw(); return }
      const screen = window.innerHeight
      top = Math.min(0, screen - stick.offsetHeight)
      stick.style.top = `${top}px`
      root.style.height = `${stick.offsetHeight + screen * 1.5}px`
      Object.assign(full.style, { top: `${-top}px`, left: '0', width: '100%', height: `${screen}px` })
      const box = stick.getBoundingClientRect()
      const card = stick.querySelector('.portfolio-card')!.getBoundingClientRect()
      inset = [card.top - box.top + top, box.right - card.right, screen - (card.bottom - box.top + top), card.left - box.left]
      draw()
    }
    const onScroll = () => { frame ||= requestAnimationFrame(draw) }
    const sizes = new ResizeObserver(measure)
    sizes.observe(stick)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => { sizes.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', measure) }
  }, [])
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
    <div className="site-shell">
      <div className="hero-scene">
      <div className="hero-background" aria-hidden="true"><picture><source media="(max-width: 540px)" srcSet="/images/mobile-hero.jpg" /><img src="/images/burgundy-aisle.webp" alt="" fetchPriority="high" /></picture></div>
      <header className={`site-header ${menuOpen ? 'is-stuck' : header}`}>
        <a className="brand" href="#top" aria-label="Choudhary Flower Decorator home">
          <img className="brand-monogram" src="/images/floral-monogram.webp" alt="" />
          <span className="brand-wordmark"><span className="brand-name">CHOUDHARY</span><span className="brand-subtitle">FLOWER DECORATOR</span></span>
        </a>
        <button className="mobile-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a className="active" href="#top" onClick={closeMenu} aria-label="Home"><Roll text="Home" /></a>
          <a href="#offer-heading" onClick={closeMenu} aria-label="Services"><Roll text="Services" /></a>
          <a href="#portfolio-heading" onClick={closeMenu} aria-label="Our Work"><Roll text="Our Work" /></a>
          <a href="#about-heading" onClick={closeMenu} aria-label="About"><Roll text="About" /></a>
          <a href="#contact" onClick={closeMenu} aria-label="Contact"><Roll text="Contact" /></a>
        </nav>
        <div className="header-actions">
          <a className="phone-link" href="tel:+919406879532"><Phone /> <span>+91 94068 79532</span></a>
          <a className="button primary header-plan" href="#contact">Plan Your Event <Arrow /></a>
        </div>
      </header>

      <main id="home" className="hero">
        <div className="hero-copy">
          <div className="eyebrow">Event decoration & floral styling</div>
          <h1>Choudhary<br /><em>Flower Decorator</em></h1>
          <div className="floral-divider" aria-hidden="true"><svg viewBox="0 0 60 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M28 12C12-5-1 10 10 17c8 5 15-1 18-5Zm4 0C48-5 61 10 50 17c-8 5-15-1-18-5Zm-2-1C19 6 25 0 30 1c5-1 11 5 0 10Zm0 2c-9 6-5 9 0 10 5-1 9-4 0-10Z"/></svg></div>
          <p className="hero-description">Turning your special occasions into<br /> beautiful, lasting memories.</p>
          <div className="hero-actions">
            <a className="button primary" href="#portfolio-heading">Explore Our Work <Arrow /></a>
          </div>
        </div>

      </main>
      </div>

      <section className="details-section" aria-labelledby="details-heading">
        <div className="details-heading">
          <h2 id="details-heading">Where every detail is<br />intentionally perfect</h2>
          <p>Thoughtful floral styling for celebrations & beyond</p>
        </div>
        <div className="details-collage">
          <p className="details-note details-note-intro"><Letters lines={['Deeply romantic', 'celebrations where', 'every detail is a true', 'embodiment of you.']} /></p>
          <figure className="details-photo details-photo-left">
            <img src="/images/garden-mandap.webp" alt="A garden wedding setting filled with flowers" loading="lazy" />
          </figure>
          <figure className="details-photo details-photo-center">
            <img src="/images/rose-arch.webp" alt="A romantic arch of roses for a wedding celebration" loading="lazy" />
          </figure>
          <figure className="details-photo details-photo-right">
            <img src="/images/floral-pavilion.webp" alt="An elegant floral pavilion with a golden chandelier" loading="lazy" />
          </figure>
          <p className="details-note details-note-outro"><Letters lines={['And each', 'moment unravels', 'with grace and', 'beauty.']} /></p>
        </div>
      </section>

      <div className="bloom">
        <Curtain />
        <section className="bloom-about" aria-labelledby="about-heading">
          <div className="bloom-card">
            <h2 id="about-heading">About us</h2>
            <p>Choudhary Flower Decorator brings celebrations to life with thoughtful floral styling, from intimate family gatherings to grand weddings.</p>
            <p>Tell us what you’re dreaming of. We take care of the flowers, draping and details, so you can simply enjoy your day.</p>
          </div>
          <ul className="bloom-points">
            <li><strong>Made around you</strong><span>Themes and colours chosen to suit your family and your venue.</span></li>
            <li><strong>Flowers & draping</strong><span>Mandaps, stages, entrances and aisles styled as one look.</span></li>
            <li><strong>Every occasion</strong><span>Weddings, haldi, birthdays, baby showers and corporate events.</span></li>
            <li><strong>Easy to plan</strong><span>Share your date and venue, then discuss the details on WhatsApp.</span></li>
          </ul>
        </section>
        <section className="bloom-offer" aria-labelledby="offer-heading">
          <header>
            <h2 id="offer-heading">Our <em>Offer</em></h2>
            <p>Bespoke decor for every occasion</p>
          </header>
          <div className="bloom-list">
            <ul>{services.map((service, index) => <li key={service}><button aria-pressed={offer === index} onClick={() => { setOffer(index); setShot(index % offerPhotos.length) }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={offerIcons[index]} /></svg><span>{service}</span><span aria-hidden="true">→</span></button></li>)}</ul>
            <div className="bloom-detail">
              <a className="button bloom-button" href="#contact" onClick={() => setEvent(services[offer])}>Enquire Now <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="bloom-gallery">
            <Fade className="bloom-shot" srcs={offerPhotos} active={shot} alt={`Floral decor, view ${shot + 1}`} />
            <div className="bloom-thumbs">
              <button className="bloom-step" aria-label="Previous photo" onClick={() => stepShot(-1)}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg></button>
              {offerPhotos.map((src, index) => <button key={src} className="bloom-thumb" aria-label={`Show photo ${index + 1}`} aria-pressed={shot === index} onClick={() => setShot(index)}><img src={src} alt="" loading="lazy" /></button>)}
              <button className="bloom-step" aria-label="Next photo" onClick={() => stepShot(1)}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button>
            </div>
          </div>
        </section>
      </div>

      <div className="portfolio-pin" ref={pin}>
      <div className="portfolio-stick">
      <section className="portfolio" aria-labelledby="portfolio-heading">
        <h2 id="portfolio-heading">Portfolio</h2>
        <div className="portfolio-text">
          <p>A look at the settings we love to create: flower-laden mandaps, romantic arches and candlelit aisles.</p>
          <p>Every celebration gets its own colours, blooms and draping, chosen to suit your family and your venue.</p>
        </div>
        <button className="portfolio-peek portfolio-peek-prev" aria-label="Previous portfolio photo" onClick={() => stepWork(-1)}><Fade srcs={workPhotos} active={work} /></button>
        {[1, 2].map((step) => { const index = (work + step) % photos.length; return <button key={step} className={`portfolio-thumb portfolio-thumb-${step}`} aria-label={`Show ${photos[index].title}`} onClick={() => setWork(index)}><Fade srcs={workPhotos} active={index} /></button> })}
        <figure className="portfolio-card">
          <Fade srcs={workPhotos} active={work} alt={photos[work].title} />
          <div className="portfolio-steps">
            <button aria-label="Previous portfolio photo" onClick={() => stepWork(-1)}>‹</button>
            <button aria-label="Next portfolio photo" onClick={() => stepWork(1)}>›</button>
          </div>
        </figure>
        <div className="portfolio-nav">
          <div className="portfolio-strip">{photos.map((photo, index) => <button key={photo.src} aria-label={`Show ${photo.title}`} aria-pressed={index === work} onClick={() => setWork(index)}><img src={photo.src} alt="" loading="lazy" /></button>)}</div>
          <div className="portfolio-count">
            <button aria-label="Previous portfolio photo" onClick={() => stepWork(-1)}>←</button>
            <span>{String(work + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>
            <button aria-label="Next portfolio photo" onClick={() => stepWork(1)}>→</button>
          </div>
        </div>
        <button className="portfolio-peek portfolio-peek-next" aria-label="Next portfolio photo" onClick={() => stepWork(1)}><Fade srcs={workPhotos} active={(work + 1) % photos.length} /></button>
      </section>
      <div className="portfolio-full" aria-hidden="true"><Fade srcs={workPhotos} active={work} /></div>
      </div>
      </div>

      <section className="voices" aria-labelledby="voices-heading">
        <div className="voices-arch" aria-hidden="true">
          {arch.map((column, i) => <div key={i}>{column.map(([photo, position], j) => <img key={j} src={photos[photo].src} alt="" loading="lazy" style={{ objectPosition: position }} />)}</div>)}
        </div>
        <header>
          <p>Testimonials</p>
          <h2 id="voices-heading">Words from our celebrations<span>weddings, haldi and more</span></h2>
        </header>
        <ul>
          {voices.map((voice, index) => { const offset = (index - review + voices.length + 1) % voices.length - 1; return <li key={voice.occasion} style={{ '--offset': offset, transition: offset === reviewStep ? 'none' : undefined } as CSSProperties}>
            <div className="voices-stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
            <p>“{voice.quote}”</p>
            <div className="voices-who"><img src={`/images/avatar-${index + 1}.svg`} alt="" /><strong>{voice.name}</strong><small>{voice.occasion}</small></div>
          </li> })}
        </ul>
        <div className="voices-steps">
          <button type="button" className="bloom-step" onClick={() => stepReview(-1)} aria-label="Previous review">‹</button>
          <button type="button" className="bloom-step" onClick={() => stepReview(1)} aria-label="Next review">›</button>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-heading">
        <header>
          <p className="contact-eyebrow">Get in touch</p>
          <h2 id="contact-heading">Contact <em>Us</em></h2>
          <p className="contact-tagline">Let’s create something special together</p>
        </header>
        <div className="contact-card">
          <div className="contact-about">
            <p className="contact-script" aria-hidden="true">Wedding<br />Planner</p>
            <h3>Choudhary<br />Flower Decorator</h3>
            <address>
              <Icon name="phone" />
              <p><a href="tel:+919406879532">+91 94068 79532</a></p>
              <Icon name="mail" />
              <p><a href="mailto:info@choudharyflowerdecorator.in">info@choudharyflowerdecorator.in</a></p>
              <Icon name="pin" />
              <p>Malharganj, Indore,<br />Madhya Pradesh</p>
            </address>
          </div>
          <div>
            <h3 id="enquiry-heading">Write to <em>Us</em></h3>
            <p>Share your event details and continue on WhatsApp to send them to our team.</p>
            <form aria-labelledby="enquiry-heading" onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); const message = [`Hello Choudhary Flower Decorator! I'm ${data.get('name')}.`, `Phone: ${data.get('phone')}`, `Event: ${data.get('event')}`, data.get('date') && `Date: ${data.get('date')}`, data.get('budget') && `Budget: ₹${data.get('budget')}`, data.get('message')].filter(Boolean).join('\n'); window.open(`https://wa.me/919406879532?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer') }}>
              <label><Icon name="user" /><input name="name" aria-label="Full name" placeholder="Full Name *" required autoComplete="name" /></label>
              <label><Icon name="phone" /><input name="phone" type="tel" onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^0-9+ -]/g, '') }} aria-label="Phone number" placeholder="Phone Number *" required autoComplete="tel" pattern="[0-9+ \-]{10,16}" title="Enter a valid phone number" /></label>
              <label><Icon name="date" /><input name="date" type="date" aria-label="Event date" /></label>
              <EventSelect value={event} onChange={setEvent} />
              <label><Icon name="budget" /><input name="budget" inputMode="numeric" onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '') }} aria-label="Approximate budget in rupees" placeholder="Budget ₹ (Approx.)" /></label>
              <label className="contact-wide"><Icon name="chat" /><textarea name="message" aria-label="Your message or requirements" placeholder="Your Message / Requirements *" rows={3} required /></label>
              <button className="button" type="submit">Send Enquiry <span aria-hidden="true">↗</span></button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-columns">
          <a className="footer-brand" href="#top" aria-label="Choudhary Flower Decorator home">
            <img src="/images/floral-monogram.webp" alt="" loading="lazy" />
            <span>CHOUDHARY</span><small>FLOWER DECORATOR</small>
          </a>
          <nav aria-label="Footer">
            <h3>Quick Links</h3>
            <a href="#top">Home</a>
            <a href="#offer-heading">Services</a>
            <a href="#portfolio-heading">Our Work</a>
            <a href="#about-heading">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div>
            <h3>Our Services</h3>
            {services.map((service) => <a key={service} href="#contact" onClick={() => setEvent(service)}>{service}</a>)}
          </div>
          <div>
            <h3>Get in Touch</h3>
            <a href="tel:+919406879532"><Phone /> +91 94068 79532</a>
            <p><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.800 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg><span>Malharganj, Indore,<br />Madhya Pradesh</span></p>
            <Social />
          </div>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Choudhary Flower Decorator. All Rights Reserved.</p>
      </footer>

    </div>
    </>
  )
}

export default App
