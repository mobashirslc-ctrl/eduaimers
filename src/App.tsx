import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  countries, subjects, intakes, levels, universities,
  services, docs, offices, statuses, score, grade4, englishNeed,
  type Uni as BaseUni, type Answers, type Booking
} from './data'
export type Uni = BaseUni & { logo?: string }
export type SuccessStoryItem = {
  id: string
  name: string
  outcome: string
  detail: string
  photo?: string
}
export type YouTubeChannelVideo = {
  id: string
  title: string
  youtubeId: string
  duration?: string
}
export type CareerRoleItem = {
  id: string
  title: string
  type: string
  summary: string
}
const paths: Record<string, string> = {
  pause: 'M9 5v14m6-14v14',
  arrow: 'M4 12h15m-6-6 6 6-6 6', left: 'M20 12H5m6-6-6 6 6 6', chevron: 'm9 6 6 6-6 6', down: 'm6 9 6 6 6-6',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0 0c3 0 5-4 5-10S15 2 12 2 7 6 7 12s2 10 5 10ZM2 12h20',
  cap: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v5c3 3 9 3 12 0v-5m4-2v7',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-8 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-6-7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8',
  search: 'm21 21-4.5-4.5m2.5-5.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  sparkle: 'M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z',
  book: 'M3 4h6a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H3V4Zm18 0h-6a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h6V4Z',
  calendar: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16', check: 'm4 12 5 5L20 6', menu: 'M3 6h18M3 12h18M3 18h18', close: 'm6 6 12 12M6 18 18 6',
  calc: 'M5 3h14v18H5zM8 7h8m-8 5h1m6 0h1m-8 4h1m6 0h1', plane: 'm22 2-7 20-4-9-9-4 20-7ZM22 2 11 13',
  shield: 'M12 22S4 18 4 11V5l8-3 8 3v6c0 7-8 11-8 11Zm-3-10 2 2 4-5',
  award: 'M18 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-9 5-2 8 5-3 5 3-2-8', file: 'M5 3h9l5 5v13H5zM9 12h6m-6 4h6m-1-13v5h5',
  case: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18', play: 'm9 5 12 7-12 7V5Z',
  chat: 'M21 11.5a9 9 0 0 1-13.3 8L3 21l1.5-4.7A9 9 0 1 1 21 11.5ZM8 9c1 4 3 6 7 7l2-2-3-2-1 1-2-2 1-1-2-3-2 2Z',
  phone: 'M5 3h4l2 5-2 2a13 13 0 0 0 5 5l2-2 5 2v4c-1 5-9 1-13-3S1 4 5 3Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7', heart: 'M12 21 4 13C-1 8 6 2 12 8c6-6 13 0 8 5l-8 8Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  building: 'M3 21h18M5 21V8m5 13V8m4 13V8m5 13V8M2 8l10-5 10 5H2Z',
  plus: 'M12 5v14M5 12h14', star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z'
}
function Icon({ name, size = 20, className = '' }: { name: string; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" className={`shrink-0 ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name] || paths.sparkle} />
    </svg>
  )
}
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const card = 'rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,44,89,0.05)]'
const control = 'min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-ink placeholder:text-copy/80 focus:border-brand focus:outline-none'
const link = (page: string) => `#/${page === 'home' ? '' : page}`
const go = (page: string) => { window.location.hash = link(page) }
const money = (n: number) => `$${n.toLocaleString()}`
const firstName = (name: string) => name.trim().split(/\s/)[0]
const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const niceDate = (day: string) => new Date(`${day}T12:00`).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
function Button({
  children, to, onClick, look = 'primary', icon, type = 'button', disabled = false
}: {
  children: ReactNode; to?: string; onClick?: () => void; look?: 'primary' | 'outline' | 'text' | 'blue'; icon?: string; type?: 'button' | 'submit'; disabled?: boolean
}) {
  const style = {
    primary: 'bg-brand text-white shadow-[0_8px_20px_rgba(27,111,194,0.22)] hover:bg-[#145ca3]',
    outline: 'border border-slate-200 bg-white text-brand hover:bg-slate-50',
    text: 'text-brand hover:bg-slate-100',
    blue: 'bg-[#0f2c59] text-white hover:bg-[#173f7d]'
  }
  const cls = `group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-center text-sm font-semibold leading-snug transition active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${style[look]}`
  const content = <>{children}{icon && <Icon name={icon} size={17} className="transition-transform group-hover:translate-x-0.5" />}</>
  return to
    ? <a className={cls} href={link(to)} onClick={onClick}>{content}</a>
    : <button className={cls} type={type} onClick={onClick} disabled={disabled}>{content}</button>
}
function IconButton({ icon, label, onClick }: { icon: string; label: string; onClick: () => void }) {
  return (
    <button aria-label={label} onClick={onClick} type="button" className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-brand transition hover:bg-slate-50">
      <Icon name={icon} size={19} />
    </button>
  )
}
function Photo({ id, alt, className = '', eager = false }: { id: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt} className={`grid place-items-center rounded-2xl bg-gradient-to-br from-blue-100 to-slate-100 text-brand ${className}`}><Icon name="cap" size={54} /></div>
    : <img src={`/media/${id}.webp`} alt={alt} onError={() => setFailed(true)} loading={eager ? 'eager' : 'lazy'} className={`block rounded-2xl object-cover ${className}`} />
}
const LOGO_URL = 'https://res.cloudinary.com/ddziennkh/image/upload/v1794215144/Artboard_1_gwsk5n.png'
function Logo() {
  const [failed, setFailed] = useState(false)
  return (
    <a href={link('home')} aria-label="Eduaimers home" className="flex h-12 shrink-0 items-center overflow-hidden">
      <img
        src={failed ? '/media/eduaimers.webp' : LOGO_URL}
        alt="Eduaimers — Pathway to right goals…"
        onError={() => setFailed(true)}
        className="h-11 w-auto max-w-[165px] scale-125 object-contain object-center"
      />
    </a>
  )
}
function Badge({ children, tone = 'blue' }: { children: ReactNode; tone?: 'blue' | 'orange' | 'green' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
      tone === 'green' ? 'bg-emerald-50 text-emerald-800'
        : tone === 'orange' ? 'bg-blue-50 text-brand'
          : 'bg-[#eaf4ff] text-[#18588f]'
    }`}>{children}</span>
  )
}
function Glyph({ icon, tone = 'blue' }: { icon: string; tone?: 'blue' | 'orange' }) {
  return (
    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${
      tone === 'blue' ? 'bg-[#eaf4ff] text-brand' : 'bg-slate-100 text-[#0f2c59]'
    }`}><Icon name={icon} size={23} /></span>
  )
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-2 text-sm font-semibold text-ink">{label}{children}</label>
}
function Select({ value, onChange, options, placeholder, label }: { value: string; onChange: (v: string) => void; options: string[]; placeholder?: string; label?: string }) {
  return (
    <select className={control} aria-label={label} value={value} onChange={e => onChange(e.target.value)}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(v => <option key={v}>{v}</option>)}
    </select>
  )
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[.16em] text-brand uppercase"><span className="size-1.5 rounded-full bg-brand" />{children}</div>
}
function Section({ tag, title, description, children, tinted = false, id }: { tag: string; title: string; description?: string; children: ReactNode; tinted?: boolean; id?: string }) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${tinted ? 'bg-slate-50/80' : 'bg-white'}`}>
      <div className={wrap}>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <Eyebrow>{tag}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-[40px]">{title}</h2>
          {description && <p className="mt-3 text-sm leading-relaxed text-copy sm:text-base">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
function Intro({ tag, title, children }: { tag: string; title: string; children?: ReactNode }) {
  return (
    <div className="border-b border-slate-200 bg-slate-50 py-11 sm:py-14">
      <div className={wrap}>
        <Eyebrow>{tag}</Eyebrow>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold text-ink sm:text-5xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl leading-relaxed text-copy">{children}</div>}
      </div>
    </div>
  )
}
const nav = [
  ['Home', 'home'],
  ['Universities', 'universities'],
  ['Destinations', 'destinations'],
  ['Services', 'services'],
  ['Events', 'events'],
  ['Careers', 'careers'],
  ['About', 'about'],
  ['Contact', 'contact'],
]
function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false), [tools, setTools] = useState(false)
  const toolMenu = useRef<HTMLDivElement>(null)
  useEffect(() => { setOpen(false); setTools(false) }, [page])
  useEffect(() => {
    const close = (e: PointerEvent) => { if (!toolMenu.current?.contains(e.target as Node)) setTools(false) }
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') { setTools(false); setOpen(false) } }
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', escape) }
  }, [])
  const item = ([title, target]: string[]) => (
    <a key={target} href={link(target)} aria-current={page === target ? 'page' : undefined} onClick={() => setOpen(false)} className={`flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold hover:text-brand ${page === target ? 'text-brand' : 'text-copy'}`}>
      {title}
    </a>
  )
  const toolLinks = (
    <>
      <a className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-slate-50" href={link('calculator')} onClick={() => { setTools(false); setOpen(false) }}><Icon name="calc" size={17} /> CGPA Calculator</a>
      <a className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-slate-50" href={link('assessment')} onClick={() => { setTools(false); setOpen(false) }}><Icon name="search" size={17} /> University Matcher</a>
    </>
  )
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 xl:px-12">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-1 min-[1100px]:flex xl:gap-3">
          {nav.slice(0, 3).map(item)}
          <div className="relative" ref={toolMenu}>
            <button aria-expanded={tools} aria-controls="desktop-tools" onClick={() => setTools(!tools)} className="flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-semibold hover:text-brand">Tools <Icon name="down" size={13} /></button>
            {tools && <div id="desktop-tools" className={`${card} absolute left-0 top-full w-52 p-2 text-sm font-semibold text-brand`}>{toolLinks}</div>}
          </div>
          {nav.slice(3).map(item)}
        </nav>
        <div className="hidden items-center gap-3 min-[1100px]:flex">
          <div className="flex items-center rounded-full border border-slate-200 text-brand">
            <a href={link('universities')} aria-label="Search universities" className="grid size-11 place-items-center rounded-full hover:bg-slate-50"><Icon name="search" size={18} /></a>
            <span className="h-5 w-px bg-slate-200" />
            <a href={link('login')} aria-label="Student login" className="grid size-11 place-items-center rounded-full hover:bg-slate-50"><Icon name="user" size={18} /></a>
          </div>
          <Button to="assessment" icon="arrow">Find My University</Button>
        </div>
        <div className="flex gap-2 min-[1100px]:hidden">
          <a href={link('login')} aria-label="Student login" className="grid size-11 place-items-center rounded-full border border-slate-200 text-brand"><Icon name="user" size={18} /></a>
          <button className="grid size-11 place-items-center rounded-full border border-slate-200 text-brand" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="grid max-h-[calc(100dvh-72px)] gap-1 overflow-y-auto border-t border-slate-200 bg-white p-5 min-[1100px]:hidden">
          {nav.map(item)}
          <details className="text-sm font-semibold"><summary className="min-h-11 p-2">Tools</summary>{toolLinks}</details>
          <Button to="assessment" icon="arrow">Find My University</Button>
        </nav>
      )}
    </header>
  )
}
function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#f2f6fb]">
      <div className={`${wrap} grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}>
        <div>
          <Logo />
          <p className="mt-3 text-sm leading-relaxed text-copy">Pathway to right goals…<br />Academic & visa documentation guidance from Bangladesh.</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {[['Facebook', 'f', 'https://facebook.com'], ['YouTube', '▶', 'https://youtube.com'], ['Instagram', '◎', 'https://instagram.com'], ['LinkedIn', 'in', 'https://linkedin.com'], ['TikTok', '♪', 'https://tiktok.com'], ['WhatsApp', '⌕', 'https://wa.me/']].map(([label, symbol, url]) => (
              <a key={label} className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-sm font-bold text-brand hover:bg-blue-50" href={url} target="_blank" rel="noreferrer" aria-label={label}>{symbol}</a>
            ))}
          </div>
        </div>
        {[['Explore', ...nav.slice(1, 6).map(x => x.join('|'))], ['Student resources', 'CGPA Calculator|calculator', 'University Matcher|assessment', 'Student Portal|login', 'Privacy Policy|privacy']].map(([title, ...items]) => (
          <div key={title}>
            <h3 className="mb-2 text-base font-bold text-ink">{title}</h3>
            {items.map(s => { const [a, b] = s.split('|'); return <a key={s} href={link(b)} className="flex min-h-10 items-center text-sm text-copy hover:text-brand">{a}</a> })}
          </div>
        ))}
        <div>
          <h3 className="mb-3 text-base font-bold text-ink">Our offices</h3>
          {offices.map(o => <p className="mb-3 flex gap-2 text-sm text-copy" key={o.name}><Icon name="pin" size={17} className="text-brand" />{o.address}</p>)}
          <a className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-brand" href={link('contact')}>Contact our team <Icon name="arrow" size={16} /></a>
        </div>
      </div>
      <div className={`${wrap} border-t border-slate-200 py-5 text-sm text-copy`}>© {new Date().getFullYear()} Eduaimers. All rights reserved.</div>
    </footer>
  )
}
function QuickMatch({ onMatch }: { onMatch: (a: Answers) => void }) {
  const [a, setA] = useState<Answers>({})
  return (
    <div className={`${wrap} relative z-10 -mt-9`}>
      <form onSubmit={e => { e.preventDefault(); onMatch(a) }} className={`${card} grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-end lg:px-5`}>
        {([['country', 'Country', 'Any country', countries, 'globe'], ['level', 'Study Level', 'Select level', levels, 'cap'], ['subject', 'Subject', 'Any subject', subjects, 'book'], ['intake', 'Intake', 'Select intake', intakes, 'calendar']] as const).map(([key, label, placeholder, options, icon]) => (
          <Field key={key} label={label}>
            <div className="relative">
              <Icon name={icon} size={17} className="pointer-events-none absolute left-3 top-4 text-brand" />
              <select aria-label={label} value={a[key] || ''} onChange={e => setA({ ...a, [key]: e.target.value })} className={`${control} pl-9`}>
                <option value="">{placeholder}</option>
                {options.map(x => <option key={x}>{x}</option>)}
              </select>
            </div>
          </Field>
        ))}
        <div className="sm:col-span-2 lg:col-span-1 lg:pb-0.5"><Button type="submit" icon="search">Find Matches</Button></div>
      </form>
    </div>
  )
}
const ACCREDITED_LOGOS = [
  { id: 'bc-1', name: 'British Council', src: '/logos/british-council.svg', mark: 'BC', tone: 'text-[#0f62fe]' },
  { id: 'nz-1', name: 'New Zealand Education', src: '/logos/nz-education.svg', mark: 'NZ', tone: 'text-slate-900' },
  { id: 'ccea-1', name: 'CCEA', src: '/logos/ccea.png', mark: 'CCEA', tone: 'text-[#0f2c59]' },
  { id: 'bc-2', name: 'British Council', src: '/logos/british-council.svg', mark: 'BC', tone: 'text-[#0f62fe]' },
  { id: 'ccea-2', name: 'CCEA', src: '/logos/ccea.png', mark: 'CCEA', tone: 'text-[#0f2c59]' },
  { id: 'uni-1', name: 'Uni Agents', src: '/logos/uni-agents.png', mark: 'U', tone: 'text-[#0f2c59]' },
] as const
const AFFILIATED_LOGOS = [
  { id: 'wittenborg', name: 'Wittenborg University of Applied Sciences', src: '/logos/wittenborg.png', mark: 'W' },
  { id: 'ufv', name: 'University of the Fraser Valley', src: '/logos/ufv.png', mark: 'UFV' },
  { id: 'iau', name: 'International American University', src: '/logos/iau.png', mark: 'IAU' },
  { id: 'mahsa', name: 'MAHSA University', src: '/logos/mahsa.png', mark: 'MAHSA' },
] as const
function SmartLogo({
  src,
  alt,
  fallbackText,
  fallbackClass = 'text-brand',
  imgClass = 'max-h-11 w-auto object-contain',
}: {
  src?: string
  alt: string
  fallbackText: string
  fallbackClass?: string
  imgClass?: string
}) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <span className={`font-heading text-base font-black tracking-tight ${fallbackClass}`}>{fallbackText}</span>
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={imgClass} />
}
function AccreditationsStrip() {
  return (
    <section className="border-b border-slate-200/70 bg-white py-11">
      <div className={wrap}>
        <h2 className="text-center text-2xl font-medium tracking-tight text-slate-800 sm:text-[28px]">
          Participant and Accredited Representative of
        </h2>
        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {ACCREDITED_LOGOS.map(item => (
            <div key={item.id} className="flex h-24 items-center justify-center rounded-xl border border-slate-200/90 bg-white px-4 shadow-[0_2px_10px_rgba(15,44,89,0.03)]">
              <SmartLogo key={item.src} src={item.src} alt={item.name} fallbackText={item.mark} fallbackClass={item.tone} imgClass="max-h-12 max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
function Crest({ u }: { u: Uni }) {
  if (u.logo) {
    return (
      <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5">
        <img src={u.logo} alt={`${u.name} logo`} className="h-full w-full object-contain" />
      </span>
    )
  }
  return <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#edf5ff] text-brand"><Icon name={u.crest} size={23} /></span>
}
function Marquee({ items }: { items: Uni[] }) {
  const [paused, setPaused] = useState(false)
  const adminLogoCards = items.filter(u => Boolean(u.logo)).map(u => ({
    id: `admin-${u.id}`,
    name: u.name,
    src: u.logo,
    mark: u.name.slice(0, 3).toUpperCase(),
  }))
  const marqueeCards = [
    ...adminLogoCards,
    ...AFFILIATED_LOGOS,
    ...items.slice(0, 4).map(u => ({
      id: `uni-${u.id}`,
      name: u.name,
      src: u.logo,
      mark: u.name.slice(0, 3).toUpperCase(),
    })),
  ]
  return (
    <div className="grid gap-4">
      <div className="flex justify-end">
        <button type="button" className="min-h-10 px-3 text-sm font-semibold text-brand" onClick={() => setPaused(!paused)}>
          {paused ? 'Resume logos' : 'Pause logos'}
        </button>
      </div>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div className={`flex w-max animate-marquee ${paused ? '[animation-play-state:paused]' : ''} hover:[animation-play-state:paused]`}>
          {[...marqueeCards, ...marqueeCards].map((u, j) => (
            <div aria-hidden={j >= marqueeCards.length} key={`${u.id}-${j}`} className="mx-2 flex h-24 w-64 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white px-5 shadow-[0_2px_10px_rgba(15,44,89,0.03)]">
              <SmartLogo key={u.src || u.id} src={u.src} alt={`${u.name} logo`} fallbackText={u.mark} fallbackClass="line-clamp-2 text-center text-xs font-bold text-slate-700" imgClass="max-h-14 max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 text-center"><Button to="universities" look="outline" icon="arrow">View All Universities</Button></div>
    </div>
  )
}
function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null)
  const slide = (d: number) => {
    const el = track.current
    if (el) el.scrollBy({ left: d * Math.min(370, el.clientWidth * 0.85), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <div>
      <div ref={track} aria-label={label} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 sm:gap-5">{children}</div>
      <div className="mt-2 flex justify-center gap-2">
        <IconButton icon="left" label={`Previous ${label}`} onClick={() => slide(-1)} />
        <IconButton icon="arrow" label={`Next ${label}`} onClick={() => slide(1)} />
      </div>
    </div>
  )
}
const DESTINATION_SLIDES = [
  { name: 'Sweden', file: 'images (5).jfif', alt: 'Stockholm waterfront and historic buildings in Sweden' },
  { name: 'Denmark', file: 'images (6).jfif', alt: 'Copenhagen harbourfront and buildings in Denmark' },
  { name: 'Norway', file: 'images (7).jfif', alt: 'Colourful harbour houses in Bergen, Norway' },
  { name: 'Hungary', file: 'images (8).jfif', alt: 'Parliament building along the Danube in Budapest, Hungary' },
  { name: 'Netherlands', file: 'images (9).jfif', alt: 'Canal houses reflected in water in the Netherlands' },
  { name: 'Ireland', file: 'images (10).jfif', alt: 'Coastal cliffs at sunset in Ireland' },
  { name: 'Malta', file: 'images (11).jfif', alt: 'Historic skyline and sea view in Malta' },
  { name: 'Cyprus', file: 'images (12).jfif', alt: 'Sunset over waterfront and city lights in Cyprus' },
  { name: 'Serbia', file: 'images (13).jfif', alt: 'Riverfront buildings and bridge in Serbia' },
  { name: 'Malaysia', file: 'images (14).jfif', alt: 'Petronas Towers and Kuala Lumpur skyline at dusk' },
  { name: 'Canada', file: 'images (15).jfif', alt: 'Student holding a Canadian flag on campus' },
  { name: 'UK', file: 'images (16).jfif', alt: 'Big Ben and UK flag in London' },
  { name: 'USA', file: 'images (17).jfif', alt: 'Statue of Liberty and New York skyline' },
  { name: 'Australia', file: 'images (18).jfif', alt: 'Students with Australian flag on campus' },
  { name: 'New Zealand', file: 'images (19).jfif', alt: 'Harbour and skyline at dusk in New Zealand' },
] as const
function Destinations({ choose }: { choose: (country: string) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const stepSlide = (dir: 1 | -1 = 1) => {
    const el = track.current
    if (!el) return
    const cardStep = Math.max(220, Math.round(el.clientWidth / 6))
    const maxScroll = el.scrollWidth - el.clientWidth
    if (dir === 1 && el.scrollLeft >= maxScroll - 8) el.scrollTo({ left: 0, behavior: 'smooth' })
    else if (dir === -1 && el.scrollLeft <= 8) el.scrollTo({ left: maxScroll, behavior: 'smooth' })
    else el.scrollBy({ left: dir * cardStep, behavior: 'smooth' })
  }
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => stepSlide(1), 2800)
    return () => window.clearInterval(timer)
  }, [paused])
  return (
    <div className="grid gap-3" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex items-center justify-end gap-2">
        <button type="button" className="min-h-10 px-3 text-sm font-semibold text-brand" onClick={() => setPaused(p => !p)}>
          {paused ? 'Resume slides' : 'Pause slides'}
        </button>
        <IconButton icon="left" label="Previous destinations" onClick={() => stepSlide(-1)} />
        <IconButton icon="arrow" label="Next destinations" onClick={() => stepSlide(1)} />
      </div>
      <div ref={track} aria-label="Study destinations" className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DESTINATION_SLIDES.map(d => (
          <button key={d.name} type="button" onClick={() => choose(d.name)} className="group w-[46%] shrink-0 snap-start text-center sm:w-[31%] lg:w-[calc((100%-5rem)/6)]">
            <div className="overflow-hidden rounded-md border border-slate-200/80 bg-slate-100">
              <img src={`/journey/${encodeURIComponent(d.file)}`} alt={d.alt} loading="lazy" className="aspect-[16/10] w-full rounded-none object-cover transition duration-300 group-hover:scale-105" />
            </div>
            <p className="mt-2.5 text-sm font-medium text-slate-800 transition group-hover:text-brand">{d.name}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
function Services() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {services.map(([name, icon, description], i) => (
        <article key={name} className={`${card} p-5 transition hover:-translate-y-1`}>
          <Glyph icon={icon} tone={i % 3 === 0 ? 'orange' : 'blue'} />
          <h3 className="mt-4 text-lg font-bold text-ink">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-copy">{description}</p>
        </article>
      ))}
    </div>
  )
}
const steps = ['Take a free assessment', 'Get matched with universities', 'Choose a university and apply', 'Visit our office or book counselling']
function HowItWorks() {
  return (
    <div className="grid items-center gap-7 md:grid-cols-2 lg:gap-12">
      <Photo id="journey/university" alt="Students gathering on the steps outside a university building" className="aspect-[4/3] w-full" />
      <ol className="grid gap-3">
        {steps.map((s, i) => (
          <li key={s} className={`${card} flex items-center gap-4 p-4`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eaf4ff] font-bold text-brand">0{i + 1}</span>
            <h3 className="font-semibold text-ink">{s}</h3>
          </li>
        ))}
      </ol>
    </div>
  )
}
const DEFAULT_SUCCESS_STORIES: SuccessStoryItem[] = [
  { id: 'story-1', name: 'Raghib Hasan', outcome: 'Offer & Visa Approved', detail: 'Structured SOP, university shortlisting, and complete documentation support.', photo: '/journey/images (15).jfif' },
  { id: 'story-2', name: 'Minhaj Muktadir Islam Mridul', outcome: 'Admission Confirmed', detail: 'End-to-end file review, financial checklist guidance, and timeline tracking.', photo: '/journey/images (16).jfif' },
  { id: 'story-3', name: 'Alamin Hossain', outcome: 'Study Permit Granted', detail: 'Targeted counseling and embassy-ready submission preparation.', photo: '/journey/images (18).jfif' },
]
function SuccessStoriesSection({ items }: { items?: SuccessStoryItem[] }) {
  const stories = items && items.length > 0 ? items : DEFAULT_SUCCESS_STORIES
  return (
    <Section tinted id="success-stories" tag="Success stories" title="Students guided by Eduaimers" description="Selected admission and visa milestones achieved through our counseling and documentation team.">
      <div className="grid gap-5 md:grid-cols-3">
        {stories.map((item, idx) => {
          const fallbackPhoto = DEFAULT_SUCCESS_STORIES[idx % DEFAULT_SUCCESS_STORIES.length].photo
          const src = item.photo && item.photo.trim().length > 0 ? item.photo : fallbackPhoto
          return (
            <article key={item.id} className={`${card} overflow-hidden p-0`}>
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img src={src} alt={`${item.name} — ${item.outcome}`} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <Badge tone="green">{item.outcome}</Badge>
                <h3 className="mt-3 text-xl font-bold text-ink">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-copy">{item.detail}</p>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
const DEFAULT_YT_VIDEOS: YouTubeChannelVideo[] = [
  { id: 'yt-1', title: 'Eduaimers Office Tour & Counseling Process (Shyamoli, Dhaka)', youtubeId: 'dQw4w9WgXcQ', duration: '04:15' },
  { id: 'yt-2', title: 'SOP & Visa Checklist Guide for International Students', youtubeId: 'ysz5S6PUM-U', duration: '07:40' },
  { id: 'yt-3', title: 'Student Q&A: Admissions, Tuition & Intake Planning', youtubeId: 'jNQXAC9IVRw', duration: '05:20' },
]
function YouTubeDesktopShowcase({ channelUrl = 'https://www.youtube.com/@eduaimers', videos }: { channelUrl?: string; videos?: YouTubeChannelVideo[] }) {
  const list = videos && videos.length > 0 ? videos : DEFAULT_YT_VIDEOS
  const [activeId, setActiveId] = useState(list[0].id)
  const [playing, setPlaying] = useState(false)
  const current = list.find(v => v.id === activeId) ?? list[0]
  return (
    <Section id="youtube-channel" tag="YouTube channel" title="Watch counseling guides on desktop" description="Select a video below to play directly inside our desktop monitor showcase.">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-2xl border-[10px] border-slate-900 bg-slate-950 shadow-[0_24px_60px_rgba(15,44,89,0.18)]">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2 text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-slate-600" />
              <span className="size-2.5 rounded-full bg-slate-600" />
              <span className="size-2.5 rounded-full bg-slate-600" />
            </div>
            <span className="truncate font-medium text-slate-200">{current.title}</span>
            <span className="text-slate-400">{current.duration ?? 'HD'}</span>
          </div>
          <div className="relative aspect-video w-full bg-black">
            {playing ? (
              <iframe
                key={current.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?autoplay=1&rel=0`}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="group relative flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f2c59] via-brand to-slate-900 p-6 text-center text-white">
                <img src={`https://i.ytimg.com/vi/${current.youtubeId}/hqdefault.jpg`} alt={current.title} className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-300 group-hover:scale-105" />
                <span className="relative z-10 grid size-16 place-items-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white/30 transition group-hover:scale-105">
                  <Icon name="play" size={26} />
                </span>
                <span className="relative z-10 max-w-xl text-base font-semibold sm:text-lg">{current.title}</span>
              </button>
            )}
          </div>
        </div>
        <div className="mx-auto h-5 w-32 rounded-b-lg bg-slate-800" />
        <div className="mx-auto h-2 w-56 rounded-full bg-slate-300" />
      </div>
      <div className="mx-auto mt-6 grid max-w-5xl gap-3 sm:grid-cols-3">
        {list.map(video => {
          const active = video.id === current.id
          return (
            <button key={video.id} type="button" onClick={() => { setActiveId(video.id); setPlaying(true) }} className={`rounded-xl border p-3.5 text-left transition ${active ? 'border-brand bg-[#eaf4ff]/70 shadow-sm' : 'border-slate-200 bg-white hover:border-brand/50'}`}>
              <p className="text-xs font-semibold text-brand">{video.duration ?? 'Video'}</p>
              <p className="mt-1 line-clamp-2 text-sm font-semibold text-ink">{video.title}</p>
            </button>
          )
        })}
      </div>
      <div className="mt-6 text-center">
        <a href={channelUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand hover:bg-slate-50">
          Visit Eduaimers YouTube Channel
        </a>
      </div>
    </Section>
  )
}
const DEFAULT_CAREER_ROLES: CareerRoleItem[] = [
  { id: 'role-1', title: 'Student Admission Counselor', type: 'Full-time · Shyamoli, Dhaka', summary: 'Guide applicants across UK, Canada, Europe, and Asia profiles, university matching, and application tracking.' },
  { id: 'role-2', title: 'SOP & Visa Documentation Specialist', type: 'Full-time · Shyamoli, Dhaka', summary: 'Draft tailored Statements of Purpose and review financial, academic, and embassy checklists with counselors.' },
  { id: 'role-3', title: 'Digital Marketing & Counselor Ops Executive', type: 'Hybrid · Dhaka', summary: 'Coordinate campaign leads, office visit bookings, and counselor onboarding workflows.' },
]
function CareerSection({ roles = DEFAULT_CAREER_ROLES, onApply }: { roles?: CareerRoleItem[]; onApply?: (role: string) => void }) {
  return (
    <Section tinted id="careers" tag="Careers" title="Build your career at Eduaimers" description="Join our team at House-12, 2nd Floor, Ring Road, Shyamoli, Dhaka-1207 (beside DPRC Hospital).">
      <div className="grid gap-5 md:grid-cols-3">
        {roles.map(role => (
          <article key={role.id} className={`${card} flex flex-col justify-between p-5`}>
            <div>
              <p className="text-xs font-semibold text-brand">{role.type}</p>
              <h3 className="mt-1.5 text-xl font-bold text-ink">{role.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-copy">{role.summary}</p>
            </div>
            <div className="mt-5">
              {onApply ? (
                <Button look="outline" onClick={() => onApply(role.title)} icon="arrow">Apply Now</Button>
              ) : (
                <a href={`mailto:recruitement.eduaimers@gmail.com?subject=${encodeURIComponent(`Application: ${role.title}`)}`} className="inline-flex text-sm font-semibold text-brand hover:underline">
                  Apply via email →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-7 text-center">
        <a href="mailto:recruitement.eduaimers@gmail.com?subject=General%20Application%20-%20Eduaimers" className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#145ca3]">
          Send CV to recruitement.eduaimers@gmail.com
        </a>
      </div>
    </Section>
  )
}
const HERO_VIDEOS = [
  {
    id: 'video-1',
    label: 'Flight takeoff',
    sources: [
      'https://res.cloudinary.com/ddziennkh/video/upload/q_auto,f_auto/v1797858404/video_1.mp4_o0xrof.mp4',
      'https://res.cloudinary.com/ddziennkh/video/upload/v1797858404/video_1.mp4_o0xrof.mp4',
    ],
    poster: LOGO_URL,
  },
  {
    id: 'video-2',
    label: 'Graduation celebration',
    sources: [
      'https://res.cloudinary.com/ddziennkh/video/upload/q_auto,f_auto/v1797858395/video_2.mp4_iufpez.mp4',
      'https://res.cloudinary.com/ddziennkh/video/upload/v1797858395/video_2.mp4_iufpez.mp4',
    ],
    poster: LOGO_URL,
  },
  {
    id: 'video-3',
    label: 'Campus students',
    sources: [
      'https://res.cloudinary.com/ddziennkh/video/upload/q_auto,f_auto/v1797858402/video_3.mp4_ms6xnq.mp4',
      'https://res.cloudinary.com/ddziennkh/video/upload/v1797858402/video_3.mp4_ms6xnq.mp4',
    ],
    poster: LOGO_URL,
  },
  {
    id: 'video-4',
    label: 'Campus showcase',
    sources: [
      'https://res.cloudinary.com/ddziennkh/video/upload/q_auto,f_auto,w_1280/v1797858397/16575286_2160_3840_24fps_e45xx4.mp4',
      'https://res.cloudinary.com/ddziennkh/video/upload/v1797858397/16575286_2160_3840_24fps_e45xx4.mp4',
    ],
    poster: LOGO_URL,
  },
] as const

function FullHeroVideo() {
  const [active, setActive] = useState(0)
  const [sourceIdx, setSourceIdx] = useState(0)
  const [allFailed, setAllFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const current = HERO_VIDEOS[active]
  const src = current.sources[sourceIdx]
  const goNext = () => {
    setSourceIdx(0)
    setAllFailed(false)
    setReady(false)
    setActive(prev => (prev + 1) % HERO_VIDEOS.length)
  }
  useEffect(() => {
    setSourceIdx(0)
    setAllFailed(false)
    setReady(false)
  }, [active])
  useEffect(() => {
    const el = videoRef.current
    if (!el || allFailed) return
    el.muted = true
    el.defaultMuted = true
    el.playsInline = true
    el.load()
    const p = el.play()
    if (p && typeof p.catch === 'function') p.catch(() => {})
  }, [active, sourceIdx, allFailed])
  const handleVideoError = () => {
    if (sourceIdx + 1 < current.sources.length) setSourceIdx(prev => prev + 1)
    else setAllFailed(true)
  }
  return (
    <section aria-label="Hero video slideshow" className="relative w-full overflow-hidden bg-[#091a30]">
      <div className="relative h-[430px] w-full sm:h-[540px] lg:h-[640px]">
        {!allFailed && (
          <video
            key={`${current.id}-${sourceIdx}`}
            ref={videoRef}
            src={src}
            aria-label={current.label}
            muted
            playsInline
            autoPlay
            preload="auto"
            onCanPlay={() => setReady(true)}
            onPlaying={() => setReady(true)}
            onWaiting={() => setReady(false)}
            onEnded={goNext}
            onError={handleVideoError}
            className={`h-full w-full object-cover transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
        {!ready && !allFailed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#091a30] text-white/85">
            <span className="size-9 animate-spin rounded-full border-2 border-white/25 border-t-white" />
            <span className="text-xs font-medium tracking-wide">Loading video…</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091a30]/35 via-transparent to-[#091a30]/45" />
        {allFailed && (
          <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-sm text-white/80">
            Video files not found in <code className="mx-1 rounded bg-white/10 px-2 py-0.5">public/media/</code>.
          </div>
        )}
      </div>
    </section>
  )
}
const events = [['Study in Canada: Application Clinic', 'Dhaka office', 9], ['Scholarships & Funding Webinar', 'Online webinar', 16], ['Meet Your University Counsellor', 'Chattogram office', 25]] as const
function eventDate(days: number) { const d = new Date(); d.setDate(d.getDate() + days); return d }
function Events({ register }: { register: (title: string) => void }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {events.map(([name, loc, days]) => {
        const d = eventDate(days)
        return (
          <article key={name} className={`${card} p-5`}>
            <div className="inline-grid min-w-14 place-items-center rounded-xl bg-[#eaf4ff] p-2 font-bold text-brand">
              <span className="text-xl">{d.getDate()}</span>
              <span className="text-xs uppercase">{d.toLocaleDateString(undefined, { month: 'short' })}</span>
            </div>
            <h3 className="mt-4 text-xl font-bold text-ink">{name}</h3>
            <p className="my-4 flex items-center gap-2 text-sm text-copy"><Icon name="pin" size={16} />{loc}</p>
            <Button onClick={() => register(name)} look="outline" icon="arrow">Register</Button>
          </article>
        )
      })}
    </div>
  )
}
function Reviews() {
  return (
    <Carousel label="reviews">
      {[['NH', 'Nadia H.', 'The team helped me make sense of my options and put together a shortlist I could afford.'], ['TR', 'Tahmid R.', 'I knew exactly what documents to prepare after my first counselling session.'], ['SR', 'Sabrina R.', 'The counsellor took the time to explain scholarships and intake dates without rushing me.'], ['AH', 'Arif H.', 'The assessment and CGPA calculator were a great place to start.']].map(([initials, name, quote]) => (
        <article className={`${card} w-[84%] shrink-0 snap-start p-5 sm:w-[calc((100%-2.5rem)/3)]`} key={name}>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-blue-100 text-sm font-bold text-brand">{initials}</span>
            <div><h3 className="font-bold text-ink">{name}</h3><span className="text-xs text-copy">Verified student</span></div>
          </div>
          <div aria-label="5 out of 5 stars" className="my-3 flex gap-1 text-amber-500">{Array.from({ length: 5 }, (_, i) => <Icon name="star" size={15} key={i} className="fill-amber-400" />)}</div>
          <p className="text-sm leading-relaxed text-copy">“{quote}”</p>
        </article>
      ))}
    </Carousel>
  )
}
function Home({
  unis, stories, ytVideos, onMatch, choose, register, partner
}: {
  unis: Uni[]
  stories: SuccessStoryItem[]
  ytVideos: YouTubeChannelVideo[]
  onMatch: (a: Answers) => void
  choose: (v: string) => void
  register: (v: string) => void
  partner: () => void
}) {
  return (
    <>
      <FullHeroVideo />
      <QuickMatch onMatch={onMatch} />
      <AccreditationsStrip />
      <Section tag="Affiliated Institutions" title="Trusted by Universities Worldwide" description="Showing official university logos from our global partner network.">
        <Marquee items={unis} />
      </Section>
      <Section tinted tag="Student toolkit" title="Smarter tools for your next step" description="Get a clearer picture of your academic profile and where it can take you.">
        <div className="grid gap-5 md:grid-cols-2">
          {[['CGPA Calculator', 'Convert your grades and see your academic score across popular grading scales.', 'calc', 'calculator'], ['Find Your Best University', 'Get a shortlist based on your grades, budget and study preferences.', 'sparkle', 'assessment']].map(([title, copy, icon, url], i) => (
            <article key={title} className={`${card} relative overflow-hidden p-6 sm:p-8`}>
              <div className="pointer-events-none absolute -right-5 -bottom-8 text-blue-100/60"><Icon name={icon} size={155} /></div>
              <div className="relative">
                <Glyph icon={icon} tone={i ? 'orange' : 'blue'} />
                <h3 className="mt-4 text-2xl font-bold text-ink">{title}</h3>
                <p className="mt-2 mb-5 max-w-sm text-copy">{copy}</p>
                <Button to={url} look="outline" icon="arrow">Try Now</Button>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section tag="Explore the world" title="Where would you like to study?" description="Get to know popular destinations and find the right fit for you.">
        <Destinations choose={choose} />
      </Section>
      <Section tinted tag="What we do" title="Support at every step" description="Practical guidance, from choosing a course to getting ready to fly.">
        <Services />
      </Section>
      <Section tag="The Eduaimers process" title="Your study abroad journey in four steps">
        <HowItWorks />
      </Section>
      <SuccessStoriesSection items={stories} />
      <YouTubeDesktopShowcase videos={ytVideos} />
      <CareerSection onApply={role => register(`Career Application: ${role}`)} />
      <Section tag="Meet the team" title="Events and webinars">
        <Events register={register} />
      </Section>
      <Section tinted tag="Student feedback" title="What students say about Eduaimers">
        <Reviews />
      </Section>
      <Section tag="Let’s get started" title="Take the next step with Eduaimers">
        <div className="grid gap-5 md:grid-cols-2">
          {[['Students', 'Get a personalised shortlist and start planning your next step.', 'journey/campus'], ['Partners', 'Connect with our team to explore working together.', 'journey/university']].map(([title, copy, img], i) => (
            <article className={`${card} overflow-hidden p-3`} key={title}>
              <Photo id={img} alt={i ? 'University campus entrance' : 'Students talking outside a university building'} className="aspect-[2.5/1] w-full" />
              <div className="p-4">
                <h3 className="text-2xl font-bold text-ink">{title}</h3>
                <p className="mt-2 mb-4 text-copy">{copy}</p>
                {i ? <Button look="outline" onClick={partner} icon="arrow">Become a Partner</Button> : <Button to="assessment" icon="arrow">Start Free Assessment</Button>}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
const questions = ['Where would you like to study?', 'What level are you applying for?', 'What would you like to study?', 'What is your latest CGPA or percentage?', 'Have you taken an English test?', 'What is your yearly tuition budget?', 'When would you like to start?', 'How can we reach you?']
const questionLabels = ['Country', 'Study level', 'Subject', 'Academic result', 'English test', 'Budget', 'Intake', 'Contact details']
const budgets = ['$10,000', '$15,000', '$20,000', '$25,000', '$30,000', 'Flexible']
const scales = ['4.0', '5.0', '10', 'Percentage']
const scaleMax = (scale: string) => scale === 'Percentage' ? 100 : Number(scale)
const questionKeys = ['country', 'level', 'subject', 'grade', 'test', 'budget', 'intake'] as const
function Progress({ value, label }: { value: number; label: string }) {
  return <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="h-2.5 overflow-hidden rounded-full bg-[#e6f0fb]"><div className="h-full rounded-full bg-brand transition-[width] duration-700" style={{ width: `${value}%` }} /></div>
}
function Assessment({ a, setA, start, onFinish }: { a: Answers; setA: (a: Answers) => void; start: number | null; onFinish: () => void }) {
  const [step, setStep] = useState(start ?? 0)
  const put = (key: keyof Answers, val: string) => setA({ ...a, [key]: val, ...(key === 'test' ? { english: '' } : {}) })
  const options = step === 0 ? [...countries, 'No preference'] : step === 1 ? levels : step === 2 ? subjects : step === 5 ? budgets : step === 6 ? intakes : []
  const key = questionKeys[step]
  const choices = (items: string[], value: string, change: (s: string) => void) => (
    <div className="grid gap-2 sm:grid-cols-2">
      {items.map(o => (
        <button type="button" key={o} aria-pressed={o === value} onClick={() => change(o)} className={`flex min-h-12 items-center justify-between gap-2 rounded-xl border px-4 text-left text-sm font-semibold ${o === value ? 'border-brand bg-blue-50 text-brand' : 'border-slate-200 text-ink hover:bg-slate-50'}`}>
          {o}{o === value && <Icon name="check" size={17} />}
        </button>
      ))}
    </div>
  )
  const next = (e: FormEvent) => { e.preventDefault(); if (step === 7 || start !== null) onFinish(); else setStep(step + 1) }
  return (
    <div className="min-h-[65vh] bg-slate-50 py-11 sm:py-16">
      <div className={`${wrap} grid max-w-[1050px] items-start gap-5 md:grid-cols-[220px_minmax(0,1fr)]`}>
        <aside className={`${card} hidden p-5 md:block`}>
          <Eyebrow>Free assessment</Eyebrow>
          <ol className="mt-3 grid">
            {questionLabels.map((label, i) => (
              <li key={label}>
                <button disabled={i > step} onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined} className={`flex min-h-11 w-full items-center gap-2 rounded-xl px-1 text-left text-sm font-semibold ${i === step ? 'text-brand' : i < step ? 'text-ink' : 'text-copy'}`}>
                  <span className={`grid size-6 place-items-center rounded-full text-xs ${i <= step ? 'bg-blue-100' : 'bg-slate-100'}`}>{i < step ? <Icon name="check" size={13} /> : i + 1}</span>{label}
                </button>
              </li>
            ))}
          </ol>
        </aside>
        <form onSubmit={next} className={`${card} p-5 sm:p-8`}>
          <div className="mb-2 flex justify-between text-sm font-semibold text-brand"><span>Step {step + 1} of 8</span><span>{questionLabels[step]}</span></div>
          <Progress value={Math.round((step + 1) / 8 * 100)} label="Assessment progress" />
          <div key={step} className="mt-6">
            <h1 className="text-3xl font-bold text-ink sm:text-4xl">{questions[step]}</h1>
            <p className="mt-2 mb-5 text-sm text-copy">We’ll use this to personalise your university shortlist.</p>
            {options.length > 0 && choices(options, (key && a[key]) || '', v => put(key, v))}
            {step === 3 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Grading scale"><Select value={a.scale || '4.0'} onChange={v => setA({ ...a, scale: v, grade: '' })} options={scales} /></Field>
                <Field label="Latest result"><input required className={control} type="number" step="0.01" min="0" max={scaleMax(a.scale || '4.0')} value={a.grade || ''} onChange={e => setA({ ...a, grade: e.target.value, scale: a.scale || '4.0' })} placeholder="Enter your result" /></Field>
              </div>
            )}
            {step === 4 && (
              <div className="grid gap-4">
                {choices(['IELTS', 'PTE', 'Duolingo', 'None'], a.test || '', v => put('test', v))}
                {a.test && a.test !== 'None' && <Field label={`${a.test} score`}><input className={control} required type="number" min="0" max={a.test === 'IELTS' ? 9 : a.test === 'PTE' ? 90 : 160} step={a.test === 'IELTS' ? '.5' : '1'} value={a.english || ''} onChange={e => put('english', e.target.value)} /></Field>}
              </div>
            )}
            {step === 7 && (
              <div className="grid gap-4">
                {([['name', 'Full name', 'text'], ['phone', 'Phone number', 'tel'], ['email', 'Email address', 'email']] as const).map(([id, label, type]) => (
                  <Field key={id} label={label}><input className={control} type={type} required value={a[id] || ''} onChange={e => put(id, e.target.value)} autoComplete={id === 'phone' ? 'tel' : id} /></Field>
                ))}
              </div>
            )}
          </div>
          <div className="mt-8 flex flex-wrap justify-between gap-2">
            <Button look="outline" onClick={() => start !== null ? go('suggested') : step ? setStep(step - 1) : go('home')}>Back</Button>
            <Button type="submit" disabled={(options.length > 0 && !a[key]) || (step === 4 && !a.test)} icon="arrow">{start !== null ? 'Update Matches' : step === 7 ? 'Show My Matches' : 'Next'}</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
const courseName = (subject: string, level?: string) => `${level?.includes('PG') ? 'Master’s' : 'Bachelor’s'} in ${subject}`
function UniversityCard({ u, a, suggested = false, saved = false, onSave }: { u: Uni; a: Answers; suggested?: boolean; saved?: boolean; onSave?: (id: string) => void }) {
  const relevant = a.subject && u.subjects.includes(a.subject) ? a.subject : u.subjects[0]
  const level = a.level && u.levels.includes(a.level) ? a.level : u.levels[0]
  return (
    <article className={`${card} flex flex-col p-5 transition hover:-translate-y-1`}>
      <div className="flex flex-wrap items-start gap-3">
        <Crest u={u} />
        <div className="min-w-[120px] flex-1">
          <h3 className="text-lg font-bold leading-snug text-ink">{u.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-copy"><Icon name="pin" size={15} />{u.city}, {u.country}</p>
        </div>
        {suggested && <Badge tone="green">{score(u, a)}% match</Badge>}
      </div>
      <div className="my-4 grid gap-2 border-t border-slate-100 pt-4">
        <p className="text-sm font-semibold text-ink">{courseName(relevant, level)}</p>
        <div className="flex flex-wrap gap-1.5">{u.intakes.map(i => <Badge key={i}>{i}</Badge>)}</div>
        <div className="flex flex-wrap items-center gap-2 text-sm"><strong className="text-ink">{money(u.fee)}</strong> USD / year {u.scholarship && <Badge tone="orange">Scholarships available</Badge>}</div>
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        <Button to={`university/${u.id}`} look="outline" icon="arrow">View Details</Button>
        {suggested && <Button onClick={() => onSave?.(u.id)} look="text" icon={saved ? 'check' : 'heart'}>{saved ? 'Saved' : 'Save'}</Button>}
      </div>
    </article>
  )
}
function Directory({ unis, suggested = false, a, saved, onSave, edit, initialCountry }: { unis: Uni[]; suggested?: boolean; a: Answers; saved: string[]; onSave: (id: string) => void; edit: (step: number) => void; initialCountry: string }) {
  const [query, setQuery] = useState(''), [sort, setSort] = useState(suggested ? 'Best match' : 'Name A–Z'), [country, setCountry] = useState(initialCountry), [level, setLevel] = useState(''), [subject, setSubject] = useState(''), [intake, setIntake] = useState(''), [cap, setCap] = useState(30000), [scholar, setScholar] = useState(false), [page, setPage] = useState(1)
  const update = (setter: (v: string) => void) => (v: string) => { setter(v); setPage(1) }
  const list = unis.filter(u => (!country || u.country === country) && (!level || u.levels.includes(level)) && (!subject || u.subjects.includes(subject)) && (!intake || u.intakes.includes(intake)) && u.fee <= cap && (!scholar || u.scholarship) && `${u.name} ${u.city} ${u.country} ${u.subjects.join(' ')}`.toLowerCase().includes(query.toLowerCase())).sort((x, y) => sort === 'Tuition: low to high' ? x.fee - y.fee : sort === 'Best match' ? score(y, a) - score(x, a) : x.name.localeCompare(y.name))
  const pages = Math.max(1, Math.ceil(list.length / 6))
  const answerValues = [a.country, a.level, a.subject, a.grade ? `${a.grade} / ${scaleMax(a.scale || '4.0')}` : '', a.test && `${a.test}${a.english ? ` ${a.english}` : ''}`, a.budget, a.intake, a.name]
  const reset = () => { setQuery(''); setCountry(''); setLevel(''); setSubject(''); setIntake(''); setCap(30000); setScholar(false); setPage(1) }
  return (
    <>
      <Intro tag={suggested ? 'Your personalised shortlist' : 'Explore universities'} title={suggested ? 'Suggested Universities' : 'Find your university'}>
        {suggested ? 'Compare universities ranked against your study preferences.' : 'Search and compare partner institutions, courses, intakes, and tuition.'}
      </Intro>
      <div className={`${wrap} py-8`}>
        {suggested && (
          <div className={`${card} mb-5 flex flex-wrap items-center gap-2 p-4`}>
            <strong className="mr-2 text-sm text-ink">Your preferences</strong>
            {answerValues.map((val, i) => <button onClick={() => edit(i)} key={i} className="min-h-11 rounded-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-brand">{val || `Add ${questionLabels[i].toLowerCase()}`}</button>)}
          </div>
        )}
        <div className="grid items-start gap-5 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[245px_minmax(0,1fr)]">
          <aside className={`${card} grid gap-4 p-4`}>
            <div className="flex items-center justify-between"><h2 className="text-lg font-bold text-ink">Filters</h2><button className="min-h-11 px-2 text-sm font-bold text-brand" onClick={reset}>Reset</button></div>
            <Field label="Country"><Select placeholder="All countries" options={countries} value={country} onChange={update(setCountry)} /></Field>
            {!suggested && <><Field label="Study level"><Select placeholder="All levels" options={levels} value={level} onChange={update(setLevel)} /></Field><Field label="Subject"><Select placeholder="All subjects" options={subjects} value={subject} onChange={update(setSubject)} /></Field></>}
            <Field label="Intake"><Select placeholder="All intakes" options={intakes} value={intake} onChange={update(setIntake)} /></Field>
            <Field label={`Max tuition: ${money(cap)} / year`}><input type="range" min="9000" max="30000" step="500" value={cap} onChange={e => { setCap(Number(e.target.value)); setPage(1) }} className="min-h-11 w-full accent-brand" /></Field>
            {!suggested && <label className="flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="checkbox" className="size-5 accent-brand" checked={scholar} onChange={e => { setScholar(e.target.checked); setPage(1) }} /> With scholarships</label>}
          </aside>
          <div>
            <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_195px]">
              <div className="relative"><Icon name="search" className="absolute top-3.5 left-3 text-brand" /><input aria-label="Search universities" className={`${control} pl-10`} placeholder="Search by name, city, or subject" value={query} onChange={e => update(setQuery)(e.target.value)} /></div>
              <Select label="Sort universities" options={suggested ? ['Best match', 'Tuition: low to high', 'Name A–Z'] : ['Name A–Z', 'Tuition: low to high']} value={sort} onChange={update(setSort)} />
            </div>
            <p className="mb-3 text-sm font-semibold" aria-live="polite">{list.length} {list.length === 1 ? 'university' : 'universities'} found</p>
            <div className="grid gap-4 lg:grid-cols-2">{list.slice((page - 1) * 6, page * 6).map(u => <UniversityCard key={u.id} u={u} a={a} suggested={suggested} saved={saved.includes(u.id)} onSave={onSave} />)}</div>
            {!list.length && <div className={`${card} p-7`}><h3 className="font-bold text-ink">No universities match these filters.</h3><p className="mt-2 mb-4">Try another search or increase your tuition limit.</p><Button look="outline" onClick={reset}>Reset filters</Button></div>}
            {pages > 1 && (
              <nav aria-label="Results pages" className="mt-5 flex justify-center gap-2">
                <IconButton icon="left" label="Previous page" onClick={() => setPage(Math.max(1, page - 1))} />
                {Array.from({ length: pages }, (_, i) => <button aria-current={page === i + 1 ? 'page' : undefined} key={i} onClick={() => setPage(i + 1)} className={`size-11 rounded-full border border-slate-200 text-sm font-bold ${page === i + 1 ? 'bg-brand text-white' : 'bg-white text-brand'}`}>{i + 1}</button>)}
                <IconButton icon="arrow" label="Next page" onClick={() => setPage(Math.min(pages, page + 1))} />
              </nav>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
function Checklist() { return <ul className="grid gap-2.5">{docs.map(d => <li key={d} className="flex items-start gap-2 text-sm"><Icon name="check" size={17} className="text-brand" />{d}</li>)}</ul> }
function Tabs({ items, value, onChange, label }: { items: string[]; value: string; onChange: (s: string) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((x, i) => <button type="button" id={`tab-${i}`} aria-controls="tab-panel" role="tab" aria-selected={value === x} onClick={() => onChange(x)} className={`min-h-11 rounded-full border px-4 text-sm font-bold ${value === x ? 'border-brand bg-brand text-white' : 'border-slate-200 bg-white text-brand'}`} key={x}>{x}</button>)}
    </div>
  )
}
function Detail({ u, a, apply }: { u: Uni; a: Answers; apply: (u: Uni, course: string) => void }) {
  const items = ['Overview', 'Requirements', 'Courses', 'Intakes', 'Tuition and Scholarships']
  const [tab, setTab] = useState(items[0])
  const courses = u.levels.flatMap(l => u.subjects.map(s => courseName(s, l)))
  const defaultCourse = courseName(a.subject && u.subjects.includes(a.subject) ? a.subject : u.subjects[0], a.level && u.levels.includes(a.level) ? a.level : u.levels[0])
  const [course, setCourse] = useState(defaultCourse)
  const g = grade4(a), english = !!(a.test && a.test !== 'None' && a.english), ok = g !== null && g >= u.gpa && english && Number(a.english) >= englishNeed(u, a.test)
  return (
    <>
      <Intro tag="University profile" title={u.name}>
        <div className="flex flex-wrap items-center gap-3">
          <Crest u={u} />
          <span className="flex items-center gap-1.5"><Icon name="pin" size={17} />{u.city}, {u.country}</span>
          <Badge>{money(u.fee)} USD / year</Badge>
          {u.scholarship && <Badge tone="orange">Scholarships available</Badge>}
        </div>
      </Intro>
      <div className={`${wrap} grid min-h-[50vh] items-start gap-5 py-8 lg:grid-cols-[1fr_320px]`}>
        <div className={`${card} p-5 sm:p-7`}>
          <Tabs items={items} value={tab} onChange={setTab} label="University information" />
          <div id="tab-panel" role="tabpanel" className="mt-5 border-t border-slate-100 pt-5 leading-relaxed">
            {tab === 'Overview' && <><h2 className="mb-2 text-2xl font-bold text-ink">About the university</h2><p>{u.name} in {u.city} offers programmes in {u.subjects.join(', ')}.</p><div className="mt-4 flex flex-wrap gap-2">{u.levels.map(l => <Badge key={l}>{l}</Badge>)}</div></>}
            {tab === 'Requirements' && <div className="grid gap-4"><h2 className="text-2xl font-bold text-ink">Entry requirements</h2><ul className="grid gap-2 text-sm"><li><strong>Academics:</strong> {u.gpa.toFixed(2)} / 4.0</li><li><strong>English:</strong> IELTS {u.ielts}, PTE {englishNeed(u, 'PTE')}, or Duolingo {englishNeed(u, 'Duolingo')}</li></ul><div className="rounded-2xl bg-slate-50 p-4"><h3 className="mb-3 font-bold">Documents checklist</h3><Checklist /></div><div className={`${ok ? 'bg-emerald-50' : 'bg-blue-50'} rounded-2xl p-4`}><Badge tone={ok ? 'green' : 'blue'}>{g === null ? 'Assessment needed' : ok ? 'Eligible' : 'Review needed'}</Badge></div></div>}
            {tab === 'Courses' && <div className="grid gap-2">{courses.map(c => <button key={c} onClick={() => setCourse(c)} className={`min-h-11 rounded-xl border p-3 text-left text-sm font-semibold ${course === c ? 'border-brand bg-slate-50 text-brand' : 'border-slate-200'}`}>{c}</button>)}</div>}
            {tab === 'Intakes' && <div className="flex flex-wrap gap-2">{u.intakes.map(i => <Badge key={i}>{i}</Badge>)}</div>}
            {tab === 'Tuition and Scholarships' && <p>Estimated yearly tuition: <strong>{money(u.fee)} USD</strong>.</p>}
          </div>
        </div>
        <aside className={`${card} sticky bottom-3 z-20 p-4 lg:top-24 lg:bottom-auto lg:p-5`}>
          <Field label="Selected course"><Select value={course} options={courses} onChange={setCourse} /></Field>
          <div className="mt-3"><Button onClick={() => apply(u, course)} icon="arrow">Apply Now</Button></div>
        </aside>
      </div>
    </>
  )
}
const times = ['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM']
function Office({ u, course, a, old, confirm }: { u: Uni; course: string; a: Answers; old: Booking | null; confirm: (b: Booking) => void }) {
  const [office, setOffice] = useState(old?.office || offices[0].name), [date, setDate] = useState(old?.date || ''), [time, setTime] = useState(old?.time || ''), [phone, setPhone] = useState(old?.phone || a.phone || '')
  const loc = offices.find(o => o.name === office) || offices[0]
  const closed = date && [5, 6].includes(new Date(`${date}T12:00`).getDay())
  return (
    <>
      <Intro tag="Application next step" title="Visit Our Office to Complete Your Application">Book a counselling slot or visit our Shyamoli office.</Intro>
      <div className={`${wrap} grid gap-5 py-8 lg:grid-cols-2`}>
        <form className={`${card} grid gap-4 p-5 sm:p-7`} onSubmit={e => { e.preventDefault(); if (date && time && !closed) confirm({ uni: u.id, course, office, date, time, phone }) }}>
          <h2 className="text-2xl font-bold text-ink">{u.name} · {course}</h2>
          <Field label="Office"><Select value={office} options={offices.map(o => o.name)} onChange={v => { setOffice(v); setTime('') }} /></Field>
          <Field label="Date"><input className={control} type="date" min={today()} required value={date} onChange={e => { setDate(e.target.value); setTime('') }} /></Field>
          <div className="flex flex-wrap gap-2">{!closed && times.map(t => <button type="button" key={t} disabled={!date} onClick={() => setTime(t)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${time === t ? 'border-brand bg-blue-50 text-brand' : 'border-slate-200'}`}>{t}</button>)}</div>
          <Field label="Phone"><input className={control} type="tel" required value={phone} onChange={e => setPhone(e.target.value)} /></Field>
          <Button type="submit" disabled={!time || !!closed} icon="arrow">Confirm Booking</Button>
        </form>
        <article className={`${card} grid gap-4 p-5 sm:p-7`}>
          <h2 className="text-2xl font-bold text-ink">Office Details</h2>
          <p className="text-sm"><strong>{loc.address}</strong><br />{loc.hours}</p>
          <Checklist />
        </article>
      </div>
    </>
  )
}
function Confirmation({ b }: { b: Booking | null }) {
  if (!b) return <Empty title="No appointment in this session" to="assessment" action="Start an assessment" />
  const u = universities.find(u => u.id === b.uni) || universities[0]
  return (
    <div className="bg-slate-50 py-12">
      <div className={`${wrap} max-w-[800px]`}>
        <section className={`${card} p-8 text-center`}>
          <h1 className="text-3xl font-bold text-ink">Booking confirmed</h1>
          <p className="mt-2 text-copy">{u.name} · {b.course} · {niceDate(b.date)} · {b.time}</p>
          <div className="mt-6 flex justify-center gap-3"><Button to="dashboard" icon="arrow">Go to My Dashboard</Button></div>
        </section>
      </div>
    </div>
  )
}
function Empty({ title, to, action }: { title: string; to: string; action: string }) {
  return <div className={`${wrap} min-h-[45vh] py-10`}><div className={`${card} grid justify-items-start gap-4 p-6`}><h1 className="text-3xl font-bold text-ink">{title}</h1><Button to={to} icon="arrow">{action}</Button></div></div>
}
type GradeRow = { id: number; subject: string; credit: string; grade: string; semester: string }
function Calculator({ useResult }: { useResult: (g: string, s: string) => void }) {
  const [scale, setScale] = useState('4.0'), [rows, setRows] = useState<GradeRow[]>([{ id: 1, subject: '', credit: '3', grade: '', semester: '1' }]), [result, setResult] = useState<number | null>(null)
  const max = scaleMax(scale)
  const calc = (e: FormEvent) => { e.preventDefault(); const credits = rows.reduce((s, r) => s + Number(r.credit), 0); if (credits > 0) setResult(rows.reduce((s, r) => s + Number(r.credit) * Number(r.grade), 0) / credits) }
  return (
    <>
      <Intro tag="Student tools" title="CGPA Calculator">Calculate your credit-weighted GPA.</Intro>
      <div className={`${wrap} grid gap-5 py-8 lg:grid-cols-[1.6fr_1fr]`}>
        <form onSubmit={calc} className={`${card} grid gap-4 p-6`}>
          <Field label="Grading scale"><Select value={scale} options={scales} onChange={v => { setScale(v); setResult(null) }} /></Field>
          {rows.map(r => (
            <div key={r.id} className="grid grid-cols-3 gap-2">
              <input className={control} placeholder="Subject" value={r.subject} onChange={e => setRows(rows.map(x => x.id === r.id ? { ...x, subject: e.target.value } : x))} />
              <input className={control} type="number" step=".5" min=".5" value={r.credit} onChange={e => setRows(rows.map(x => x.id === r.id ? { ...x, credit: e.target.value } : x))} />
              <input className={control} type="number" step=".01" min="0" max={max} required value={r.grade} onChange={e => setRows(rows.map(x => x.id === r.id ? { ...x, grade: e.target.value } : x))} placeholder={`≤ ${max}`} />
            </div>
          ))}
          <div className="flex gap-2">
            <Button look="outline" icon="plus" onClick={() => setRows([...rows, { id: Date.now(), subject: '', credit: '3', grade: '', semester: '1' }])}>Add Row</Button>
            <Button type="submit" icon="calc">Calculate</Button>
          </div>
        </form>
        <div className={`${card} p-6 text-center`}>
          <div className="text-4xl font-extrabold text-ink">{result === null ? '—' : result.toFixed(2)}</div>
          <p className="mt-2 text-sm text-copy">out of {max}</p>
          <div className="mt-4"><Button disabled={result === null} onClick={() => result !== null && useResult(result.toFixed(2), scale)} icon="arrow">Match Universities</Button></div>
        </div>
      </div>
    </>
  )
}
type Profile = { name: string; email: string; phone: string }
function Dashboard({ a, b, saved, onSave, profile, selected, completed }: { a: Answers; b: Booking | null; saved: string[]; onSave: (id: string) => void; profile: Profile; selected: { uni: string; course: string } | null; completed: boolean }) {
  const u = universities.find(u => u.id === (b?.uni || selected?.uni))
  const status = b ? 2 : selected ? 1 : completed ? 0 : -1
  return (
    <>
      <Intro tag="Student portal" title={`Welcome${profile.name || a.name ? `, ${firstName(profile.name || a.name || '')}` : ''}`}>Track your shortlist, applications, and counselling slots.</Intro>
      <div className={`${wrap} grid gap-5 py-8`}>
        <div className={`${card} p-5`}>
          <h2 className="text-xl font-bold text-ink">Applications</h2>
          <p className="mt-2 text-sm text-copy">{status < 0 ? 'No active application yet.' : `${u?.name || 'Selected University'} — ${statuses[status]}`}</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {universities.filter(x => saved.includes(x.id)).map(x => <UniversityCard key={x.id} u={x} a={a} suggested saved onSave={onSave} />)}
        </div>
      </div>
    </>
  )
}
function Auth({ signUp = false, login }: { signUp?: boolean; login: (p: Profile) => void }) {
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [phone, setPhone] = useState(''), [password, setPassword] = useState('')
  return (
    <div className="bg-slate-50 py-12">
      <div className={`${wrap} max-w-lg`}>
        <form className={`${card} grid gap-4 p-7`} onSubmit={e => { e.preventDefault(); login({ name: name || email.split('@')[0], email, phone }) }}>
          <h1 className="text-3xl font-bold text-ink">{signUp ? 'Create Student Account' : 'Student Login'}</h1>
          {signUp && <Field label="Full name"><input required className={control} value={name} onChange={e => setName(e.target.value)} /></Field>}
          <Field label="Email"><input required className={control} type="email" value={email} onChange={e => setEmail(e.target.value)} /></Field>
          {signUp && <Field label="Phone"><input required className={control} type="tel" value={phone} onChange={e => setPhone(e.target.value)} /></Field>}
          <Field label="Password"><input required className={control} type="password" value={password} onChange={e => setPassword(e.target.value)} /></Field>
          <Button type="submit" icon="arrow">{signUp ? 'Sign Up' : 'Log In'}</Button>
        </form>
      </div>
    </div>
  )
}
function Contact({ partner = false, chat }: { partner?: boolean; chat: () => void }) {
  const [sent, setSent] = useState(false)
  return (
    <>
      <Intro tag="We’re here to help" title={partner ? 'Become an Eduaimers partner' : 'Contact Eduaimers'}>Visit our Shyamoli, Dhaka office or send an enquiry.</Intro>
      <div className={`${wrap} grid gap-5 py-8 lg:grid-cols-2`}>
        <div className="grid gap-4">{offices.map(o => <article key={o.name} className={`${card} p-5`}><h2 className="text-xl font-bold text-ink">{o.name}</h2><p className="mt-1 text-sm text-copy">{o.address} · {o.hours}</p></article>)}</div>
        <form onSubmit={e => { e.preventDefault(); setSent(true); e.currentTarget.reset() }} className={`${card} grid gap-4 p-6`}>
          <Field label="Name"><input required className={control} /></Field>
          <Field label="Email"><input type="email" required className={control} /></Field>
          <Field label="Message"><textarea className={`${control} min-h-24 py-3`} required /></Field>
          <div className="flex gap-2"><Button type="submit" icon="arrow">Send Enquiry</Button><Button onClick={chat} look="outline" icon="chat">WhatsApp</Button></div>
          {sent && <p className="text-sm font-semibold text-brand">Enquiry recorded.</p>}
        </form>
      </div>
    </>
  )
}
function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const el = ref.current; el?.showModal(); return () => el?.close() }, [])
  return (
    <dialog ref={ref} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className="fixed inset-0 m-auto max-w-[600px] rounded-3xl border border-slate-200 bg-white p-6 shadow-xl backdrop:bg-slate-900/40">
      <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-bold text-ink">{title}</h2><IconButton icon="close" label="Close modal" onClick={close} /></div>
      {children}
    </dialog>
  )
}
const readRoute = () => window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '') || 'home'
export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [unis, setUnis] = useState<Uni[]>(universities as Uni[])
  const [stories, setStories] = useState<SuccessStoryItem[]>(DEFAULT_SUCCESS_STORIES)
  const [ytVideos, setYtVideos] = useState<YouTubeChannelVideo[]>(DEFAULT_YT_VIDEOS)
  const [a, setA] = useState<Answers>({})
  const [step, setStep] = useState<number | null>(null)
  const [country, setCountry] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [selected, setSelected] = useState<{ uni: string; course: string } | null>(null)
  const [booking, setBooking] = useState<Booking | null>(null)
  const [completed, setCompleted] = useState(false)
  const [profile, setProfile] = useState<Profile>({ name: '', email: '', phone: '' })
  const [modal, setModal] = useState<{ kind: 'event' | 'chat'; title: string } | null>(null)
  const addUniversityWithLogo = (newUni: Uni) => setUnis(prev => [newUni, ...prev])
  const updateSuccessStoryPhoto = (id: string, photo: string) =>
    setStories(prev => prev.map(s => (s.id === id ? { ...s, photo } : s)))
  const setYouTubeChannelVideos = (videos: YouTubeChannelVideo[]) => setYtVideos(videos)
  void addUniversityWithLogo
  void updateSuccessStoryPhoto
  void setYouTubeChannelVideos
  useEffect(() => {
    const move = () => { setRoute(readRoute()); setModal(null); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', move)
    return () => window.removeEventListener('hashchange', move)
  }, [])
  const [page, id] = route.split('/')
  const activeUni = unis.find(u => u.id === (page === 'university' ? id : selected?.uni))
  const save = (uid: string) => setSaved(prev => prev.includes(uid) ? prev.filter(p => p !== uid) : [...prev, uid])
  let content: ReactNode
  switch (page) {
    case 'home':
      content = <Home unis={unis} stories={stories} ytVideos={ytVideos} onMatch={v => { setA({ ...a, ...v }); go('suggested') }} choose={v => { setCountry(v); go('universities') }} register={title => setModal({ kind: 'event', title })} partner={() => go('partner')} />
      break
    case 'assessment':
      content = <Assessment a={a} setA={setA} start={step} onFinish={() => { setCompleted(true); go('suggested') }} />
      break
    case 'suggested':
    case 'universities':
      content = <Directory key={page} unis={unis} suggested={page === 'suggested'} a={a} saved={saved} onSave={save} edit={s => { setStep(s); go('assessment') }} initialCountry={page === 'universities' ? country : ''} />
      break
    case 'university':
      content = activeUni ? <Detail key={id} u={activeUni} a={a} apply={(u, course) => { setSelected({ uni: u.id, course }); go('office') }} /> : <Empty title="University not found" to="universities" action="Browse universities" />
      break
    case 'office':
      content = activeUni && selected ? <Office u={activeUni} course={selected.course} a={{ ...a, phone: profile.phone || a.phone }} old={booking} confirm={b => { setBooking(b); go('confirmation') }} /> : <Empty title="Select a university first" to="universities" action="Browse universities" />
      break
    case 'confirmation':
      content = <Confirmation b={booking} />
      break
    case 'calculator':
      content = <Calculator useResult={(grade, scale) => { setA({ ...a, grade, scale }); go('assessment') }} />
      break
    case 'dashboard':
      content = <Dashboard a={a} b={booking} saved={saved} onSave={save} profile={profile} selected={selected} completed={completed} />
      break
    case 'login':
    case 'signup':
      content = <Auth key={page} signUp={page === 'signup'} login={p => { setProfile(p); go('dashboard') }} />
      break
    case 'contact':
    case 'partner':
      content = <Contact key={page} partner={page === 'partner'} chat={() => setModal({ kind: 'chat', title: 'Chat with Eduaimers' })} />
      break
    case 'destinations':
      content = <><Intro tag="International education" title="Study destinations">Explore popular destinations.</Intro><div className={`${wrap} py-9`}><Destinations choose={v => { setCountry(v); go('universities') }} /></div></>
      break
    case 'services':
      content = <><Intro tag="What we do" title="Study abroad services">Documentation and application support.</Intro><div className={`${wrap} py-9`}><Services /></div></>
      break
    case 'events':
      content = <><Intro tag="Meet Eduaimers" title="Events and webinars">Upcoming sessions.</Intro><div className={`${wrap} py-9`}><Events register={title => setModal({ kind: 'event', title })} /></div></>
      break
    case 'careers':
      content = <><Intro tag="Careers at Eduaimers" title="Join our team">House-12, 2nd Floor, Ring Road, Shyamoli, Dhaka-1207.</Intro><CareerSection onApply={role => setModal({ kind: 'event', title: `Career Application: ${role}` })} /></>
      break
    case 'about':
      content = <><Intro tag="Our story" title="About Eduaimers">Pathway to right goals…</Intro><div className={`${wrap} grid gap-6 py-9 md:grid-cols-2`}><div><h2 className="text-3xl font-bold text-ink">Local guidance. Global opportunities.</h2><p className="mt-3 text-copy">Eduaimers helps Bangladeshi students with university shortlisting and academic/visit visa documentation.</p></div><Photo id="place-5" alt="Student and counsellor reviewing options" className="aspect-[4/3] w-full" /></div></>
      break
    default:
      content = <Empty title="Page not found" to="home" action="Back to home" />
  }
  return (
    <>
      <Header page={page} />
      <main className="min-h-[65vh]">{content}</main>
      <Footer />
      {modal && (
        <Modal title={modal.title} close={() => setModal(null)}>
          <p className="text-sm text-copy">
            {modal.kind === 'chat' ? 'Connect with our Shyamoli, Dhaka office via WhatsApp or the contact form.' : 'Request recorded. For CV/application files, email recruitement.eduaimers@gmail.com.'}
          </p>
        </Modal>
      )}
    </>
  )
}