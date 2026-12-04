import { useEffect, useRef, useState } from 'react'
import { MapPin, Copy, Check, Download, ExternalLink, LayoutGrid, Square, ArrowUpRight } from 'lucide-react'
import ZynkoQR, { downloadSvgAsPng } from './ZynkoQR.jsx'
import { InstagramIcon, WhatsAppIcon } from './icons.jsx'

// ───────── Edit your links here ─────────
const LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@zynko.chennai',
    blurb: 'Court drops, sneak peeks & launch news',
    url: 'https://instagram.com/zynko.chennai',
    Icon: InstagramIcon,
    qrColor: '#335DA8',
    qrAccent: '#233D2C',
    card: 'bg-gradient-to-br from-royal to-royal-deep text-white',
    chip: 'bg-white/15 text-white',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Community',
    short: 'WhatsApp',
    handle: 'Zynko Players',
    blurb: 'Find partners, open-play & early-bird slots',
    url: 'https://chat.whatsapp.com/Khu1QgsVD2oE1RexXkR7gq',
    Icon: WhatsAppIcon,
    qrColor: '#233D2C',
    qrAccent: '#335DA8',
    card: 'bg-gradient-to-br from-sage to-forest text-white',
    chip: 'bg-white/15 text-white',
  },
  {
    id: 'maps',
    label: 'Google Maps',
    short: 'Maps',
    handle: 'Find the courts',
    blurb: 'Directions to our indoor venue',
    url: 'https://maps.app.goo.gl/dfHaLZVzz2aM4PZs7',
    Icon: MapPin,
    qrColor: '#142447',
    qrAccent: '#335DA8',
    card: 'bg-white text-navy ring-1 ring-navy/10',
    chip: 'bg-navy/5 text-navy',
  },
]

const isPlaceholder = (u) => u.startsWith('[')

function useParallax() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (ref.current) ref.current.style.transform = `translate3d(0, ${window.scrollY * -0.15}px, 0) scale(1.1)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return ref
}

function Backdrop() {
  const ref = useParallax()
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <img ref={ref} src="/assets/court-relax.jpg" alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.16] blur-[6px] scale-110 will-change-transform" />
      <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-cream/85 to-cream" />
      {/* court lines */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.10]" preserveAspectRatio="none" viewBox="0 0 100 100">
        <g fill="none" stroke="#335DA8" strokeWidth="0.25" vectorEffect="non-scaling-stroke">
          <rect x="4" y="3" width="92" height="94" />
          <line x1="4" y1="50" x2="96" y2="50" strokeWidth="0.6" />
          <line x1="4" y1="36" x2="96" y2="36" />
          <line x1="4" y1="64" x2="96" y2="64" />
          <line x1="50" y1="3" x2="50" y2="36" />
          <line x1="50" y1="64" x2="50" y2="97" />
        </g>
      </svg>
    </div>
  )
}

function OpeningBadge() {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-forest px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] min-[360px]:px-4 min-[360px]:text-xs min-[360px]:tracking-[0.18em] text-cream shadow-lg shadow-forest/20">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-neon" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-neon" />
      </span>
      Opening Soon
    </span>
  )
}

function Mascot({ className = '' }) {
  const [boing, setBoing] = useState(0)
  return (
    <button type="button" onClick={() => setBoing((n) => n + 1)}
      aria-label="Say hi to Zynko's deer mascot"
      className={`group relative cursor-pointer rounded-3xl mix-blend-multiply focus:outline-none focus-visible:ring-4 focus-visible:ring-neon ${className}`}>
      <div className="animate-spring-in">
        <div className="animate-float">
          <img key={boing} src="/assets/mascot.jpg" alt="Zynko deer mascot in a blue Z headband and Zynko jersey"
            width="635" height="1069"
            className={`h-auto w-full brightness-[1.06] contrast-[1.05] select-none ${boing ? 'animate-boing' : ''}`} draggable="false" />
        </div>
      </div>
      <span className="pointer-events-none absolute -top-1 -right-2 rotate-6 whitespace-nowrap rounded-2xl rounded-bl-sm bg-white px-2.5 py-1 text-[11px] min-[360px]:px-3 min-[360px]:py-1.5 min-[360px]:text-xs font-bold text-royal shadow-md ring-1 ring-royal/10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
        Hey, rally pal! 👋
      </span>
    </button>
  )
}

function LinkCard({ link, active, onShowQR }) {
  const { Icon } = link
  const placeholder = isPlaceholder(link.url)
  return (
    <div className={`group relative flex items-center gap-3 rounded-2xl p-3 pr-2 shadow-md transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-xl ${link.card} ${active ? 'outline-2 outline-offset-2 outline-neon' : ''}`}>
      <a href={placeholder ? undefined : link.url} target="_blank" rel="noopener noreferrer"
        aria-disabled={placeholder}
        onClick={(e) => placeholder && e.preventDefault()}
        className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-neon">
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${link.chip}`}>
          <Icon className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-base leading-tight tracking-wide min-[360px]:text-lg"><span className="min-[360px]:hidden">{link.id === 'whatsapp' ? link.short : link.label}</span><span className="hidden min-[360px]:inline">{link.label}</span></span>
          <span className="block truncate text-[13px] font-medium opacity-80">{link.blurb}</span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </a>
      <button type="button" onClick={onShowQR}
        aria-label={`Show ${link.label} QR code`}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-colors ${link.chip} hover:bg-neon hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-neon`}>
        QR
      </button>
    </div>
  )
}

function QRActions({ link, svgRef }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(link.url) } catch { /* ignore */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className="grid grid-cols-2 gap-2">
      <button type="button" onClick={copy}
        className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-3 text-sm font-bold text-forest ring-1 ring-forest/15 transition hover:bg-neon/40 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-royal">
        {copied ? <Check className="h-4 w-4 text-sage" /> : <Copy className="h-4 w-4" />}
        <span aria-live="polite">{copied ? 'Copied!' : 'Copy Link'}</span>
      </button>
      <button type="button" onClick={() => svgRef.current && downloadSvgAsPng(svgRef.current, `zynko-${link.id}-qr.png`)}
        className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-royal px-3 text-sm font-bold text-white shadow-md shadow-royal/30 transition hover:bg-royal-deep active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-neon">
        <Download className="h-4 w-4" /> <span>Download<span className="hidden @[380px]:inline"> QR</span></span>
      </button>
    </div>
  )
}

function QRTile({ link, big = false }) {
  const svgRef = useRef(null)
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl bg-white p-3 shadow-inner ring-1 ring-forest/10 sm:p-4">
        <ZynkoQR ref={svgRef} value={link.url} color={link.qrColor} accent={link.qrAccent}
          label={`QR code for Zynko ${link.label}`} className="block h-auto w-full" />
      </div>
      {!big && (
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 font-display text-xl text-forest">
            <link.Icon className="h-5 w-5" /> {link.label}
          </div>
          <div className="text-sm font-medium text-sage">{link.handle}</div>
        </div>
      )}
      <QRActions link={link} svgRef={svgRef} />
    </div>
  )
}

function QRHub({ activeId, setActiveId, showAll, setShowAll }) {
  const active = LINKS.find((l) => l.id === activeId)
  return (
    <section id="qr" aria-labelledby="qr-title"
      className="@container court-frame rounded-[1.75rem] bg-white/70 p-4 shadow-2xl shadow-forest/10 ring-1 ring-white backdrop-blur-xl sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.2em] text-sage">Scan & connect</p>
          <h2 id="qr-title" className="font-display text-2xl text-forest">QR Court</h2>
        </div>
        <button type="button" onClick={() => setShowAll((v) => !v)} aria-pressed={showAll} aria-label={showAll ? "Show a single QR" : "Show all QRs"}
          className="hidden min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-forest px-4 text-sm font-bold text-cream transition hover:bg-royal sm:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-neon">
          {showAll ? <Square className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
          <span className="hidden @[380px]:inline">{showAll ? 'Single QR' : 'Show All QRs'}</span><span className="@[380px]:hidden">{showAll ? 'One' : 'All'}</span>
        </button>
      </div>

      {showAll ? (
        <div className="grid gap-6 sm:grid-cols-3 2xl:gap-10">
          {LINKS.map((l) => <QRTile key={l.id} link={l} />)}
        </div>
      ) : (
        <>
          <div role="tablist" aria-label="Choose QR code" className="mb-4 grid grid-cols-3 gap-1 rounded-2xl bg-forest/[0.06] p-1">
            {LINKS.map((l) => {
              const on = l.id === activeId
              return (
                <button key={l.id} role="tab" type="button" aria-selected={on} aria-controls="qr-panel"
                  onClick={() => setActiveId(l.id)}
                  className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] @[480px]:flex-row @[480px]:gap-1.5 @[480px]:text-[13px] font-bold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal ${on ? 'bg-white text-royal shadow-sm' : 'text-forest/70 hover:text-forest'}`}>
                  <l.Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate"><span className="@[480px]:hidden">{l.short || l.label}</span><span className="hidden @[480px]:inline">{l.label}</span></span>
                </button>
              )
            })}
          </div>
          <div id="qr-panel" role="tabpanel" key={active.id} className="animate-qr-in">
            <div className="mx-auto max-w-[340px]">
              <QRTile link={active} big />
            </div>
            <a href={isPlaceholder(active.url) ? undefined : active.url} target="_blank" rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-royal hover:underline">
              Open {active.label} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </>
      )}
    </section>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState('instagram')
  const [showAll, setShowAll] = useState(false)

  const showQR = (id) => {
    setShowAll(false)
    setActiveId(id)
    document.getElementById('qr')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="relative min-h-dvh">
      <Backdrop />

      <main className={`mx-auto px-5 pb-10 pt-8 sm:pt-12 ${showAll ? 'max-w-6xl 2xl:max-w-[1500px]' : 'max-w-md md:max-w-4xl lg:max-w-5xl'}`}>
        <div className={`grid grid-cols-1 gap-10 ${showAll ? '' : 'md:grid-cols-[1fr_minmax(0,380px)] md:items-start md:gap-8 lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-14'}`}>
          {/* Left: hero + links */}
          <div className={showAll ? 'mx-auto w-full max-w-3xl' : ''}>
            <header className="relative flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <OpeningBadge />
                <h1 className="mt-4">
                  <img src="/assets/logo.jpg" alt="Zynko" width="1141" height="559"
                    className="h-auto w-full max-w-[300px] mix-blend-multiply brightness-[1.06] contrast-[1.08]" />
                </h1>
                <p className="mt-2 font-display text-xl text-forest sm:text-2xl">Indoor Pickleball.</p>
                <p className="mt-1 max-w-xs text-[15px] leading-relaxed text-forest/75">
                  Fresh courts, good vibes and a deer who never misses a dink. Tap in below.
                </p>
                <a href="tel:+916385858144"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/80 px-4 text-sm font-bold text-forest ring-1 ring-forest/15 transition hover:bg-neon focus:outline-none focus-visible:ring-2 focus-visible:ring-royal">
                  <span aria-hidden="true">📞</span> +91 63858 58144
                </a>
              </div>
              <Mascot className="w-24 shrink-0 min-[360px]:w-28 sm:w-36 md:w-28 lg:w-40 -mb-2" />
            </header>

            {!showAll && (
              <nav aria-label="Zynko links" className="mt-8 flex flex-col gap-3">
                {LINKS.map((l) => (
                  <LinkCard key={l.id} link={l} active={l.id === activeId} onShowQR={() => showQR(l.id)} />
                ))}
              </nav>
            )}
          </div>

          {/* Right: QR hub */}
          <QRHub activeId={activeId} setActiveId={setActiveId} showAll={showAll} setShowAll={setShowAll} />
        </div>
      </main>

      <footer className="border-t border-royal/10 py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-5 sm:flex-row sm:justify-between">
          <p className="text-sm font-semibold text-forest/80">Zynko Pickleball <span className="text-neon-600 mx-1">•</span> Opening Soon</p>
          <div className="flex gap-2">
            {LINKS.map((l) => (
              <a key={l.id} href={isPlaceholder(l.url) ? undefined : l.url} target="_blank" rel="noopener noreferrer"
                aria-label={l.label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-forest ring-1 ring-forest/10 transition hover:-translate-y-0.5 hover:bg-neon focus:outline-none focus-visible:ring-2 focus-visible:ring-royal">
                <l.Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
