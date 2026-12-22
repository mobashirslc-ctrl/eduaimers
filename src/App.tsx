import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  countries, subjects, intakes, levels, universities,
  docs, offices, statuses, score, grade4, englishNeed,
  type Uni as BaseUni, type Answers, type Booking
} from './data'
export type Uni = BaseUni & { logo?: string; moi?: boolean }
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
export type Lang = 'en' | 'bn'
const UI_COPY: Record<Lang, {
  findUni: string
  studentId: string
  tools: string
  liveChat: string
  chatGreeting: string
  chooseLang: string
  typePlaceholder: string
}> = {
  en: {
    findUni: 'Find My University',
    studentId: 'Student ID',
    tools: 'Tools',
    liveChat: 'Live Chat',
    chatGreeting: 'Welcome to Eduaimers (Shyamoli, Dhaka). Ask about MOI, bank statement, or mock interviews.',
    chooseLang: 'Select language / ভাষা নির্বাচন করুন',
    typePlaceholder: 'Type your question...',
  },
  bn: {
    findUni: 'ইউনিভার্সিটি খুঁজুন',
    studentId: 'স্টুডেন্ট আইডি',
    tools: 'টুলস',
    liveChat: 'লাইভ চ্যাট',
    chatGreeting: 'Eduaimers শ্যামলী অফিসে স্বাগতম। MOI, ব্যাংক স্টেটমেন্ট বা মক ইন্টারভিউ নিয়ে জানতে পারেন।',
    chooseLang: 'ভাষা নির্বাচন করুন / Select language',
    typePlaceholder: 'আপনার প্রশ্ন লিখুন...',
  },
}
const tx = (lang: Lang, en: string, bn: string) => (lang === 'bn' ? bn : en)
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
  plus: 'M12 5v14M5 12h14', star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z',
  lock: 'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2ZM7 11V7a5 5 0 0 1 10 0v4'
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
const money = (n: number) => `$${Math.round(n).toLocaleString()}`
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
  const cls = `group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-center text-sm font-semibold leading-snug transition active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${style[look]}`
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
const LOGO_URL = 'https://res.cloudinary.com/ddziennkh/image/upload/e_trim:10,f_auto,q_auto/v1794215144/Artboard_1_gwsk5n.png'
function Logo({ framed = false }: { framed?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <a href={link('home')} aria-label="Eduaimers home" className={`flex h-11 shrink-0 items-center ${framed ? 'rounded-lg bg-white px-3 py-1' : ''}`}>
      <img
        src={failed ? '/media/eduaimers.webp' : LOGO_URL}
        alt="Eduaimers — Pathway to right goals…"
        onError={() => setFailed(true)}
        className="h-8 w-auto object-contain sm:h-9"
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
  return (
    <div className="inline-flex items-center text-xs font-bold tracking-[.16em] text-brand uppercase">
      {children}
    </div>
  )
}
function Section({
  tag, title, description, children, tinted = false, id, lang = 'en', tagBn, titleBn, descriptionBn,
}: {
  tag: string; title: string; description?: string; children: ReactNode; tinted?: boolean; id?: string;
  lang?: Lang; tagBn?: string; titleBn?: string; descriptionBn?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${tinted ? 'bg-[#f4f8fd]' : 'bg-white'}`}>
      <div className={wrap}>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <Eyebrow>{tx(lang, tag, tagBn || tag)}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-[40px]">{tx(lang, title, titleBn || title)}</h2>
          {description && <p className="mt-3 text-sm leading-relaxed text-copy sm:text-base">{tx(lang, description, descriptionBn || description)}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
function BackBar({ onBack, label = 'Back' }: { onBack: () => void; label?: string }) {
  return (
    <div className="mb-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0f2c59]"
      >
        <Icon name="left" size={16} />
        {label}
      </button>
    </div>
  )
}
function Intro({
  tag, title, children, onBack, backLabel = 'Back', lang = 'en', tagBn, titleBn,
}: {
  tag: string; title: string; children?: ReactNode; onBack?: () => void; backLabel?: string;
  lang?: Lang; tagBn?: string; titleBn?: string;
}) {
  return (
    <div className="border-b border-slate-200 bg-[#f4f8fd] py-11 sm:py-14">
      <div className={wrap}>
        {onBack && <BackBar onBack={onBack} label={tx(lang, backLabel, 'পেছনে যান')} />}
        <Eyebrow>{tx(lang, tag, tagBn || tag)}</Eyebrow>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold text-ink sm:text-5xl">{tx(lang, title, titleBn || title)}</h1>
        {children && <div className="mt-4 max-w-2xl leading-relaxed text-copy">{children}</div>}
      </div>
    </div>
  )
}
const COUNTRY_FINANCE: Record<string, { livingMonthlyUsd: number; hourlyWageUsd: number; bufferMonths: number; moiNote: string; prNote: string }> = {
  Canada: { livingMonthlyUsd: 1150, hourlyWageUsd: 13.5, bufferMonths: 12, moiNote: 'Selected colleges/universities accept MOI with interview.', prNote: 'PGWP + Express Entry / PNP pathways' },
  UK: { livingMonthlyUsd: 1250, hourlyWageUsd: 15, bufferMonths: 9, moiNote: 'Select partner institutions waive IELTS via MOI.', prNote: 'Graduate Route → Skilled Worker sponsorship' },
  Germany: { livingMonthlyUsd: 980, hourlyWageUsd: 14, bufferMonths: 12, moiNote: 'English-taught & MOI-eligible tracks available.', prNote: '18-month Job Seeker → EU Blue Card / PR' },
  Australia: { livingMonthlyUsd: 1450, hourlyWageUsd: 18, bufferMonths: 12, moiNote: 'Strict GS checks; MOI rarely replaces test.', prNote: 'Temporary Graduate → Skilled Migration' },
  Malaysia: { livingMonthlyUsd: 480, hourlyWageUsd: 6, bufferMonths: 6, moiNote: 'Direct MOI waiver on most Bachelor/Master tracks.', prNote: 'Transfer / EU-Asia mobility & Plan B backup' },
  Finland: { livingMonthlyUsd: 900, hourlyWageUsd: 14.5, bufferMonths: 12, moiNote: 'MOI accepted for eligible English programmes.', prNote: 'Extended residence permit → Permanent Residency' },
}
const USP_ITEMS = [
  { title: 'Zero-Hidden-Charge', icon: 'shield', tag: 'Transparent Pricing', desc: 'Clear fee breakdown before filing—zero surprise consultancy or hidden service markups.' },
  { title: 'Custom SOP + Red-Flag Audit', icon: 'file', tag: 'Approval Ready', desc: 'Tailored Statement of Purpose plus financial, gap, and refusal-risk audit before submission.' },
  { title: 'Real-Time Tracker', icon: 'clock', tag: 'Live Visibility', desc: 'Track offer letters, CAS/LOA, financial checks, and visa milestones in one place.' },
  { title: 'Study-to-PR & Plan B Backup', icon: 'plane', tag: 'Risk Protected', desc: 'Post-study work mapping paired with pre-vetted backup intakes and countries.' },
  { title: 'Parents Briefing', icon: 'users', tag: 'Family Confidence', desc: 'Dedicated Shyamoli & online sessions covering fund safety, timelines, and compliance.' },
  { title: 'Post-Visa Support', icon: 'award', tag: 'Landing Support', desc: 'Pre-departure checklist, accommodation tips, airport guidance, and initial settlement.' },
] as const
const PART_TIME_JOBS = [
  { id: 'pt-1', role: 'Campus Library & Lab Assistant', city: 'Toronto / Mississauga', pay: '$17.50/hr', shift: '16–20 hrs/wk', tag: 'On-Campus' },
  { id: 'pt-2', role: 'Barista & Retail Associate', city: 'London / Stratford', pay: '£12.20/hr', shift: 'Weekends & Evenings', tag: 'Flexible' },
  { id: 'pt-3', role: 'Student Logistics & Event Crew', city: 'Berlin / Mitte', pay: '€13.80/hr', shift: 'Mini-Job / Werkstudent', tag: 'High Demand' },
  { id: 'pt-4', role: 'Hospitality & Front Desk', city: 'Kuala Lumpur / Bukit Bintang', pay: 'RM 14/hr', shift: 'Shift Based', tag: 'Starter Friendly' },
] as const
const AMBASSADORS = [
  { id: 'amb-1', name: 'Nafis Rahman', program: 'MSc Data Analytics · UK', tip: 'Shares flat-hunt checklists & Oyster/rail savings.' },
  { id: 'amb-2', name: 'Tasmia Chowdhury', program: 'PG Diploma Supply Chain · Canada', tip: 'Guides first-semester part-time resume & SIN prep.' },
  { id: 'amb-3', name: 'Farhan Sadiq', program: 'BSc CS · Germany', tip: 'Walks through blocked-account & semester-ticket perks.' },
] as const
const nav: [string, string, string][] = [
  ['Home', 'হোম', 'home'],
  ['Universities', 'ইউনিভার্সিটি', 'universities'],
  ['Destinations', 'গন্তব্য', 'destinations'],
  ['Services', 'সার্ভিস', 'services'],
  ['Events', 'ইভেন্ট', 'events'],
  ['Careers', 'ক্যারিয়ার', 'careers'],
  ['About', 'পরিচিতি', 'about'],
  ['Contact', 'যোগাযোগ', 'contact'],
]
function Header({
  page,
  studentId,
  lang,
  onChangeLang,
}: {
  page: string
  studentId: string | null
  lang: Lang
  onChangeLang: (l: Lang) => void
}) {
  const [open, setOpen] = useState(false), [tools, setTools] = useState(false)
  const toolMenu = useRef<HTMLDivElement>(null)
  const t = UI_COPY[lang]
  useEffect(() => { setOpen(false); setTools(false) }, [page])
  useEffect(() => {
    const close = (e: PointerEvent) => { if (!toolMenu.current?.contains(e.target as Node)) setTools(false) }
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') { setTools(false); setOpen(false) } }
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', escape) }
  }, [])
  const item = ([en, bn, target]: [string, string, string]) => (
    <a
      key={target}
      href={link(target)}
      aria-current={page === target ? 'page' : undefined}
      onClick={() => setOpen(false)}
      className={`flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold transition ${page === target ? 'bg-white/15 text-white' : 'text-blue-50 hover:bg-white/10 hover:text-white'}`}
    >
      {lang === 'bn' ? bn : en}
    </a>
  )
  const toolLinks = (
    <>
      <a className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-slate-50" href={link('calculator')} onClick={() => { setTools(false); setOpen(false) }}><Icon name="calc" size={17} /> {lang === 'bn' ? 'CGPA ক্যালকুলেটর' : 'CGPA Calculator'}</a>
      <a className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-slate-50" href={link('bank-calculator')} onClick={() => { setTools(false); setOpen(false) }}><Icon name="shield" size={17} /> {lang === 'bn' ? 'ব্যাংক স্টেটমেন্ট ক্যালক' : 'Bank Statement Calc'}</a>
      <a className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-slate-50" href={link('moi-finder')} onClick={() => { setTools(false); setOpen(false) }}><Icon name="globe" size={17} /> {lang === 'bn' ? 'MOI ফাইন্ডার' : 'MOI University Finder'}</a>
      <a className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-slate-50" href={link('living-cost')} onClick={() => { setTools(false); setOpen(false) }}><Icon name="award" size={17} /> {lang === 'bn' ? 'লিভিং বনাম আর্নিং' : 'Living Cost vs Earning'}</a>
      <a className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-slate-50" href={link('mock-interview')} onClick={() => { setTools(false); setOpen(false) }}><Icon name="calendar" size={17} /> {lang === 'bn' ? 'মক ইন্টারভিউ' : 'Expert Mock Interview'}</a>
      <a className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-slate-50" href={link('assessment')} onClick={() => { setTools(false); setOpen(false) }}><Icon name="search" size={17} /> {lang === 'bn' ? 'ইউনিভার্সিটি ম্যাচার' : 'University Matcher'}</a>
    </>
  )
  return (
    <header className="sticky top-0 z-40 border-b border-[#184480] bg-[#0f2c59] text-white shadow-sm">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 xl:px-12">
        <Logo framed />
        <nav aria-label="Main navigation" className="hidden items-center gap-1 min-[1100px]:flex xl:gap-2">
          {nav.slice(0, 3).map(item)}
          <div className="relative" ref={toolMenu}>
            <button aria-expanded={tools} aria-controls="desktop-tools" onClick={() => setTools(!tools)} className="flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-blue-50 hover:bg-white/10 hover:text-white">
              {t.tools} <Icon name="down" size={13} />
            </button>
            {tools && <div id="desktop-tools" className={`${card} absolute left-0 top-full mt-1 w-60 p-2 text-sm font-semibold text-brand`}>{toolLinks}</div>}
          </div>
          {nav.slice(3).map(item)}
        </nav>
        <div className="hidden items-center gap-2.5 min-[1100px]:flex">
          <a href={link('universities')} aria-label="Search universities" className="grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <Icon name="search" size={18} />
          </a>
          <div className="flex items-center rounded-full border border-white/25 bg-white/10 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-full px-2.5 py-1 transition ${lang === 'en' ? 'bg-white text-[#0f2c59]' : 'text-white/85'}`}
            >
              Eng
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('bn')}
              className={`rounded-full px-2.5 py-1 transition ${lang === 'bn' ? 'bg-white text-[#0f2c59]' : 'text-white/85'}`}
            >
              বাংলা
            </button>
          </div>
          <a
            href={link(studentId ? 'dashboard' : 'login')}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0f2c59] shadow-sm hover:bg-blue-50"
          >
            <Icon name="user" size={15} />
            {studentId ? `${t.studentId}: ${studentId}` : t.findUni}
          </a>
        </div>
        <div className="flex items-center gap-2 min-[1100px]:hidden">
          <button
            type="button"
            onClick={() => onChangeLang(lang === 'en' ? 'bn' : 'en')}
            className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-bold text-white"
          >
            {lang === 'en' ? 'বাংলা' : 'Eng'}
          </button>
          <a href={link(studentId ? 'dashboard' : 'login')} aria-label="Student login" className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white"><Icon name="user" size={18} /></a>
          <button className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="grid max-h-[calc(100dvh-72px)] gap-1 overflow-y-auto border-t border-white/15 bg-[#0b2144] p-5 text-white min-[1100px]:hidden">
          {nav.map(item)}
          <details className="text-sm font-semibold text-blue-50"><summary className="min-h-11 p-2">{t.tools}</summary><div className="rounded-xl bg-white p-2 text-brand">{toolLinks}</div></details>
          <div className="mt-2"><Button to="assessment" icon="arrow">{t.findUni}</Button></div>
        </nav>
      )}
    </header>
  )
}
function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="border-t border-slate-800 bg-[#141923] text-slate-200">
      <div className={`${wrap} grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}>
        <div>
          <Logo framed />
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {lang === 'bn'
              ? 'সঠিক লক্ষ্যের পথচলা… শ্যামলী, ঢাকা থেকে একাডেমিক ও ভিসা ডকুমেন্টেশন সাপোর্ট।'
              : 'Pathway to right goals…\nAcademic & visa documentation guidance from Bangladesh.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {[['Facebook', 'f', 'https://facebook.com'], ['YouTube', '▶', 'https://youtube.com'], ['Instagram', '◎', 'https://instagram.com'], ['LinkedIn', 'in', 'https://linkedin.com'], ['TikTok', '♪', 'https://tiktok.com'], ['WhatsApp', '⌕', 'https://wa.me/']].map(([label, symbol, url]) => (
              <a key={label} className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/10 text-sm font-bold text-white hover:bg-brand" href={url} target="_blank" rel="noreferrer" aria-label={label}>{symbol}</a>
            ))}
          </div>
        </div>
        {[
          [lang === 'bn' ? 'এক্সপ্লোর' : 'Explore', ...nav.slice(1, 6).map(x => `${lang === 'bn' ? x[1] : x[0]}|${x[2]}`)],
          [
            lang === 'bn' ? 'স্টুডেন্ট রিসোর্স' : 'Student resources',
            'CGPA Calculator|calculator',
            'Bank Statement Calc|bank-calculator',
            'MOI Finder|moi-finder',
            'Living vs Earning|living-cost',
            'Mock Interview|mock-interview',
            'Part-Time Directory|part-time',
            'Global Ambassadors|ambassadors',
            'Student Portal|login',
          ],
        ].map(([title, ...items]) => (
          <div key={title}>
            <h3 className="mb-2 text-base font-bold text-white">{title}</h3>
            {items.map(s => { const [a, b] = s.split('|'); return <a key={s} href={link(b)} className="flex min-h-10 items-center text-sm text-slate-300 hover:text-white">{a}</a> })}
          </div>
        ))}
        <div>
          <h3 className="mb-3 text-base font-bold text-white">{lang === 'bn' ? 'আমাদের অফিস' : 'Our offices'}</h3>
          {offices.map(o => <p className="mb-3 flex gap-2 text-sm text-slate-300" key={o.name}><Icon name="pin" size={17} className="text-sky-400" />{o.address}</p>)}
          <a className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-sky-300 hover:text-white" href={link('contact')}>{lang === 'bn' ? 'টিমের সাথে যোগাযোগ' : 'Contact our team'} <Icon name="arrow" size={16} /></a>
        </div>
      </div>
      <div className={`${wrap} border-t border-white/10 py-5 text-sm text-slate-400`}>© {new Date().getFullYear()} Eduaimers. All rights reserved.</div>
    </footer>
  )
}
function BilingualLiveChat({ lang, onChangeLang }: { lang: Lang; onChangeLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState('')
  const [log, setLog] = useState<string[]>([])
  const t = UI_COPY[lang]
  const send = (e: FormEvent) => {
    e.preventDefault()
    if (!msg.trim()) return
    setLog(prev => [...prev, msg.trim()])
    setMsg('')
  }
  return (
    <div className="fixed right-4 bottom-4 z-50">
      {open && (
        <div className="mb-3 w-[330px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-[360px]">
          <div className="flex items-center justify-between bg-[#0f2c59] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">Eduaimers Limited</p>
              <p className="text-[11px] text-blue-200">Shyamoli, Dhaka · Online</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-lg p-1 hover:bg-white/10">
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="grid max-h-72 gap-2.5 overflow-y-auto bg-[#f4f8fd] p-3.5 text-xs">
            <div className="rounded-xl bg-white p-3 text-slate-700 shadow-sm">{t.chatGreeting}</div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="mb-2 font-semibold text-slate-800">{t.chooseLang}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => onChangeLang('en')} className={`rounded-lg px-3 py-1.5 font-bold ${lang === 'en' ? 'bg-[#0f2c59] text-white' : 'border border-[#0f2c59] text-[#0f2c59]'}`}>English</button>
                <button type="button" onClick={() => onChangeLang('bn')} className={`rounded-lg px-3 py-1.5 font-bold ${lang === 'bn' ? 'bg-[#0f2c59] text-white' : 'border border-[#0f2c59] text-[#0f2c59]'}`}>বাংলা</button>
              </div>
            </div>
            {log.map((item, i) => (
              <div key={i} className="ml-auto max-w-[85%] rounded-xl bg-[#1b6fc2] px-3 py-2 text-white">{item}</div>
            ))}
          </div>
          <form onSubmit={send} className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5">
            <input
              value={msg}
              onChange={e => setMsg(e.target.value)}
              placeholder={t.typePlaceholder}
              className="h-10 flex-1 rounded-xl border border-slate-200 px-3 text-xs text-ink focus:border-[#1b6fc2] focus:outline-none"
            />
            <button type="submit" aria-label="Send message" className="grid size-10 place-items-center rounded-xl bg-[#0f2c59] text-white">
              <Icon name="arrow" size={16} />
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="ml-auto flex items-center gap-2 rounded-full bg-[#0f2c59] px-5 py-3 text-sm font-bold text-white shadow-xl ring-2 ring-white/80 hover:bg-[#173f7d]"
      >
        <Icon name="chat" size={18} />
        {t.liveChat}
      </button>
    </div>
  )
}
function QuickMatch({ onMatch, lang = 'en' }: { onMatch: (a: Answers) => void; lang?: Lang }) {
  const [a, setA] = useState<Answers>({})
  const fields = [
    ['country', tx(lang, 'Country', 'দেশ'), tx(lang, 'Any country', 'যেকোনো দেশ'), countries, 'globe'],
    ['level', tx(lang, 'Study Level', 'লেভেল'), tx(lang, 'Select level', 'লেভেল বাছুন'), levels, 'cap'],
    ['subject', tx(lang, 'Subject', 'বিষয়'), tx(lang, 'Any subject', 'যেকোনো বিষয়'), subjects, 'book'],
    ['intake', tx(lang, 'Intake', 'ইনটেক'), tx(lang, 'Select intake', 'ইনটেক বাছুন'), intakes, 'calendar'],
  ] as const
  return (
    <div className={`${wrap} relative z-20 mt-4 sm:-mt-5`}>
      <form
        onSubmit={e => { e.preventDefault(); onMatch(a) }}
        className={`${card} grid gap-3 border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-end lg:px-5`}
      >
        {fields.map(([key, label, placeholder, options, icon]) => (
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
        <div className="sm:col-span-2 lg:col-span-1 lg:pb-0.5">
          <Button type="submit" icon="search">{tx(lang, 'Find Matches', 'ম্যাচ খুঁজুন')}</Button>
        </div>
      </form>
    </div>
  )
}
function ToolIllustration({ kind }: { kind: 'roi' | 'bank' | 'moi' | 'ambassador' }) {
  if (kind === 'roi') {
    return (
      <svg viewBox="0 0 140 96" className="h-24 w-36" fill="none" aria-hidden="true">
        <rect x="26" y="10" width="56" height="76" rx="10" fill="#eaf4ff" stroke="#0f2c59" strokeWidth="2.5" />
        <rect x="34" y="22" width="40" height="24" rx="4" fill="#1b6fc2" />
        <path d="M40 39l8-7 7 5 11-9" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="34" y="54" width="24" height="5" rx="2.5" fill="#93c5fd" />
        <rect x="34" y="64" width="34" height="5" rx="2.5" fill="#cbd5e1" />
        <circle cx="96" cy="56" r="22" fill="#dbeafe" stroke="#0f2c59" strokeWidth="2.5" />
        <path d="M96 44v24M90 50h12M90 62h12" stroke="#0f2c59" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }
  if (kind === 'bank') {
    return (
      <svg viewBox="0 0 140 96" className="h-24 w-36" fill="none" aria-hidden="true">
        <rect x="22" y="14" width="60" height="68" rx="9" fill="#f8fbff" stroke="#0f2c59" strokeWidth="2.5" />
        <path d="M32 30h40M32 42h30M32 54h36" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <path d="M98 28l20 8v18c0 14-8.5 24-20 29-11.5-5-20-15-20-29V36l20-8Z" fill="#1b6fc2" stroke="#0f2c59" strokeWidth="2.2" />
        <path d="M90 55l6 6 12-13" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (kind === 'moi') {
    return (
      <svg viewBox="0 0 140 96" className="h-24 w-36" fill="none" aria-hidden="true">
        <rect x="24" y="12" width="54" height="72" rx="9" fill="#eaf4ff" stroke="#0f2c59" strokeWidth="2.5" />
        <circle cx="51" cy="36" r="11" fill="#1b6fc2" />
        <path d="M36 62h30M36 71h20" stroke="#0f2c59" strokeWidth="3" strokeLinecap="round" />
        <circle cx="98" cy="54" r="23" fill="#0f2c59" />
        <ellipse cx="98" cy="54" rx="10" ry="22" stroke="#93c5fd" strokeWidth="2" />
        <path d="M76 54h44M81 42h34M81 66h34" stroke="#bae6fd" strokeWidth="2" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 140 96" className="h-24 w-36" fill="none" aria-hidden="true">
      <rect x="22" y="16" width="58" height="66" rx="10" fill="#f0f7ff" stroke="#0f2c59" strokeWidth="2.5" />
      <circle cx="51" cy="37" r="9" fill="#1b6fc2" />
      <path d="M35 64c2-9 9-13 16-13s14 4 16 13" stroke="#0f2c59" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="98" cy="36" r="14" fill="#dbeafe" stroke="#0f2c59" strokeWidth="2.2" />
      <circle cx="104" cy="66" r="13" fill="#1b6fc2" />
      <path d="M76 48l18 10" stroke="#0f2c59" strokeWidth="2.5" strokeDasharray="4 3" />
    </svg>
  )
}
function ServiceStripIcon({ kind }: { kind: string }) {
  const palette: Record<string, { bg: string; fg: string; path: string }> = {
    jobs: { bg: 'bg-[#e6f2ff]', fg: 'text-[#0f2c59]', path: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18' },
    ambassadors: { bg: 'bg-[#e0f2fe]', fg: 'text-[#0369a1]', path: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-6-7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' },
    bank: { bg: 'bg-[#dbeafe]', fg: 'text-[#1d4ed8]', path: 'M12 22S4 18 4 11V5l8-3 8 3v6c0 7-8 11-8 11Zm-3-10 2 2 4-5' },
    moi: { bg: 'bg-[#e0e7ff]', fg: 'text-[#1e40af]', path: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-10-10h20M12 2a15 15 0 0 1 0 20' },
    roi: { bg: 'bg-[#cffafe]', fg: 'text-[#0e7490]', path: 'M3 3v18h18M7 14l4-4 4 3 5-6' },
    interview: { bg: 'bg-[#ede9fe]', fg: 'text-[#3730a3]', path: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16' },
    cgpa: { bg: 'bg-[#f1f5f9]', fg: 'text-[#0f2c59]', path: 'M5 3h14v18H5zM8 7h8m-8 5h1m6 0h1m-8 4h1m6 0h1' },
  }
  const item = palette[kind] || palette.bank
  return (
    <span className={`grid size-14 place-items-center rounded-2xl ${item.bg} ${item.fg} ring-1 ring-slate-200/80 transition group-hover:scale-105`}>
      <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={item.path} />
      </svg>
    </span>
  )
}
function FeaturedToolsSpotlight({
  studentId,
  onUnlock,
  lang,
}: {
  studentId: string | null
  onUnlock: (target: string) => void
  lang: Lang
}) {
  const railRef = useRef<HTMLDivElement>(null)
  const slideRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 260, behavior: 'smooth' })
  }
  const topCards: {
    kind: 'roi' | 'bank' | 'moi' | 'ambassador'
    title: string
    desc: string
    cta: string
    onClick: () => void
  }[] = [
    {
      kind: 'roi',
      title: lang === 'bn' ? 'লিভিং বনাম আর্নিং' : 'Living vs Earning',
      desc: lang === 'bn' ? 'মাসিক ভাড়া ও খরচের সাথে পার্ট-টাইম আয় মিলিয়ে দেখুন' : 'Compare monthly rent & living costs against part-time pay',
      cta: lang === 'bn' ? 'বিস্তারিত দেখুন' : 'Calculate ROI',
      onClick: () => go('living-cost'),
    },
    {
      kind: 'bank',
      title: lang === 'bn' ? 'ব্যাংক ফান্ড ক্যালক' : 'Bank Fund Calc',
      desc: lang === 'bn' ? 'টিউশন ও লিভিং বাফার মিলিয়ে স্টেটমেন্ট হিসাব করুন' : 'Estimate tuition, living buffer & sponsor readiness',
      cta: lang === 'bn' ? 'বিস্তারিত দেখুন' : 'Check Funds',
      onClick: () => go('bank-calculator'),
    },
    {
      kind: 'moi',
      title: lang === 'bn' ? 'MOI ফাইন্ডার' : 'MOI Finder',
      desc: lang === 'bn' ? 'IELTS ছাড়া MOI গ্রহণকারী ইউনিভার্সিটি খুঁজুন' : 'Find universities that consider MOI certificates',
      cta: lang === 'bn' ? 'বিস্তারিত দেখুন' : 'Explore MOI',
      onClick: () => go('moi-finder'),
    },
    {
      kind: 'ambassador',
      title: lang === 'bn' ? 'গ্লোবাল অ্যাম্বাসেডর' : 'Ambassadors',
      desc: lang === 'bn' ? 'বিদেশে থাকা ভেরিফায়েড শিক্ষার্থীদের সাথে যুক্ত হন' : 'Connect with Bangladeshi students abroad via Student ID',
      cta: studentId ? (lang === 'bn' ? 'খোলা আছে' : 'Open Network') : (lang === 'bn' ? 'আইডি দিয়ে খুলুন' : 'Unlock ID'),
      onClick: () => onUnlock('ambassadors'),
    },
  ]
  const serviceStrip = [
    { kind: 'jobs', label: lang === 'bn' ? 'পার্ট-টাইম জব' : 'Part-Time Jobs', action: () => onUnlock('part-time') },
    { kind: 'ambassadors', label: lang === 'bn' ? 'অ্যাম্বাসেডরস' : 'Ambassadors', action: () => onUnlock('ambassadors') },
    { kind: 'bank', label: lang === 'bn' ? 'ব্যাংক ক্যালক' : 'Bank Calc', action: () => go('bank-calculator') },
    { kind: 'moi', label: lang === 'bn' ? 'MOI ফাইন্ডার' : 'MOI Finder', action: () => go('moi-finder') },
    { kind: 'roi', label: lang === 'bn' ? 'লিভিং ROI' : 'Living ROI', action: () => go('living-cost') },
    { kind: 'interview', label: lang === 'bn' ? 'মক ইন্টারভিউ' : 'Mock Interview', action: () => go('mock-interview') },
    { kind: 'cgpa', label: lang === 'bn' ? 'CGPA ক্যালক' : 'CGPA Calc', action: () => go('calculator') },
  ]
  return (
    <section className="bg-[#f3f7fc] py-12 sm:py-14">
      <div className={wrap}>
        <SlideIn from="up">
          <h2 className="text-center text-2xl font-bold tracking-tight text-[#0f2c59] sm:text-3xl">
            {lang === 'bn' ? 'সব সল্যুশন এক প্ল্যাটফর্মে' : 'All Study Solutions in One Place'}
          </h2>
        </SlideIn>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topCards.map((item, idx) => (
            <SlideIn key={item.title} delay={idx * 80} from="up">
              <button
                type="button"
                onClick={item.onClick}
                className="group flex h-full w-full flex-col items-center rounded-xl border border-slate-200/80 bg-white px-5 py-7 text-center shadow-[0_6px_22px_rgba(15,44,89,0.05)] transition hover:-translate-y-1 hover:border-[#1b6fc2]"
              >
                <ToolIllustration kind={item.kind} />
                <h3 className="mt-4 text-lg font-bold text-[#0f2c59]">{item.title}</h3>
                <p className="mt-2 min-h-[54px] text-xs leading-relaxed text-copy sm:text-sm">{item.desc}</p>
                <span className="mt-4 text-xs font-bold text-[#1b6fc2] group-hover:underline">{item.cta}</span>
              </button>
            </SlideIn>
          ))}
        </div>
        <SlideIn delay={120} from="up">
          <div className="mt-12 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <h3 className="shrink-0 text-lg font-bold text-[#0f2c59] sm:text-xl">
              {lang === 'bn' ? 'Eduaimers-এর সার্ভিস সম্পর্কে আরও জানুন' : 'Explore More Eduaimers Services'}
            </h3>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
        </SlideIn>
        <SlideIn delay={180} from="up">
          <div className="relative mt-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideRail(-1)}
              aria-label="Previous services"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-[#0f2c59] shadow-sm hover:bg-slate-50"
            >
              <Icon name="left" size={16} />
            </button>
            <div
              ref={railRef}
              className="flex flex-1 gap-4 overflow-x-auto scroll-smooth px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {serviceStrip.map(s => (
                <button
                  key={s.label}
                  type="button"
                  onClick={s.action}
                  className="group flex min-w-[126px] shrink-0 flex-col items-center gap-2.5 rounded-xl px-3 py-2 text-center transition hover:bg-white"
                >
                  <ServiceStripIcon kind={s.kind} />
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-[#0f2c59] sm:text-sm">
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => slideRail(1)}
              aria-label="Next services"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-[#0f2c59] shadow-sm hover:bg-slate-50"
            >
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </SlideIn>
      </div>
    </section>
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
  src, alt, fallbackText, fallbackClass = 'text-brand', imgClass = 'max-h-11 w-auto object-contain',
}: { src?: string; alt: string; fallbackText: string; fallbackClass?: string; imgClass?: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <span className={`font-heading text-base font-black tracking-tight ${fallbackClass}`}>{fallbackText}</span>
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
  const adminLogoCards = items.filter(u => Boolean(u.logo)).map(u => ({ id: `admin-${u.id}`, name: u.name, src: u.logo, mark: u.name.slice(0, 3).toUpperCase() }))
  const marqueeCards = [...adminLogoCards, ...AFFILIATED_LOGOS, ...items.slice(0, 4).map(u => ({ id: `uni-${u.id}`, name: u.name, src: u.logo, mark: u.name.slice(0, 3).toUpperCase() }))]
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
        <button type="button" className="min-h-10 px-3 text-sm font-semibold text-brand" onClick={() => setPaused(p => !p)}>{paused ? 'Resume slides' : 'Pause slides'}</button>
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
function SlideIn({
  children,
  className = '',
  delay = 0,
  from = 'up',
}: {
  children: ReactNode
  className?: string
  delay?: number
  from?: 'up' | 'left' | 'right'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const hiddenShift =
    from === 'left' ? '-translate-x-7' : from === 'right' ? 'translate-x-7' : 'translate-y-7'
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-all duration-700 ease-out ${
        shown ? 'translate-x-0 translate-y-0 opacity-100' : `${hiddenShift} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  )
}
function ServicesWithStudentArt() {
  const serviceCards = [
    {
      title: 'SOP & File Audit',
      desc: 'Tailored Statement of Purpose plus refusal-risk and document checks.',
      icon: 'file',
    },
    {
      title: 'University Matching',
      desc: 'Shortlists aligned with budget, intake, MOI eligibility, and career goals.',
      icon: 'cap',
    },
    {
      title: 'Academic & Visit Visa Prep',
      desc: 'Structured documentation guidance from Shyamoli, Dhaka.',
      icon: 'plane',
    },
  ]
  return (
    <div className="grid items-end gap-6 lg:grid-cols-[1.35fr_0.65fr]">
      <div className="grid gap-4 sm:grid-cols-3">
        {serviceCards.map((s, i) => (
          <SlideIn key={s.title} delay={i * 90} from="up">
            <article className={`${card} flex h-full flex-col items-center p-6 text-center transition hover:-translate-y-1 hover:border-[#1b6fc2]`}>
              <div className="grid size-16 place-items-center rounded-2xl bg-[#eaf4ff] text-[#0f2c59] ring-1 ring-[#1b6fc2]/20">
                <Icon name={s.icon} size={30} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0f2c59]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-copy">{s.desc}</p>
            </article>
          </SlideIn>
        ))}
      </div>
      <SlideIn from="right" delay={140} className="relative flex flex-col items-center">
        <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-[#eaf4ff] to-white p-4 shadow-[0_12px_32px_rgba(15,44,89,0.08)]">
          <svg viewBox="0 0 220 190" className="mx-auto h-44 w-full" fill="none" aria-hidden="true">
            <rect x="26" y="34" width="168" height="128" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="110" cy="76" r="28" fill="#1b6fc2" />
            <circle cx="110" cy="70" r="11" fill="#ffffff" />
            <path d="M87 98c4-11 14-17 23-17s19 6 23 17" fill="#ffffff" />
            <rect x="56" y="118" width="108" height="10" rx="5" fill="#0f2c59" />
            <rect x="78" y="135" width="64" height="8" rx="4" fill="#93c5fd" />
            <path d="M44 22l66-14 66 14-66 16-66-16Z" fill="#0f2c59" />
          </svg>
          <p className="text-center text-xs font-bold tracking-wide text-[#0f2c59] uppercase">
            Shyamoli Counseling Desk
          </p>
        </div>
      </SlideIn>
    </div>
  )
}
function EventsAnnouncements({ register }: { register: (title: string) => void }) {
  const announcements = [
    {
      id: 'ann-1',
      title: 'Canada & Europe Intake Clinic',
      date: 'Upcoming · Shyamoli Office',
      summary: 'One-on-one profile review, MOI options, and bank statement checklist walkthrough.',
      art: 'award',
    },
    {
      id: 'ann-2',
      title: 'Eduaimers Counselor Hub Briefing',
      date: 'Weekly · Online & Campus',
      summary: 'Updated SOP standards, PAL/CAS timelines, and scholarship eligibility notes.',
      art: 'seminar',
    },
    {
      id: 'ann-3',
      title: 'Partner & IELTS Network Drive',
      date: 'Open · Dhaka',
      summary: 'Collaboration sessions for coaching centers, educators, and student communities.',
      art: 'mou',
    },
  ]
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {announcements.map((item, idx) => (
        <SlideIn key={item.id} delay={idx * 90} from="up">
          <article className={`${card} flex h-full flex-col overflow-hidden p-0 transition hover:-translate-y-1`}>
            <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#0f2c59] via-[#154380] to-[#1b6fc2] p-6 text-white">
              {item.art === 'award' && (
                <svg viewBox="0 0 120 96" className="h-24 w-28" fill="none" aria-hidden="true">
                  <polygon points="36,78 84,78 74,22 46,22" fill="#e0f2fe" fillOpacity="0.92" />
                  <path d="M52 54l16-18M56 64l12-12" stroke="#0f2c59" strokeWidth="4" strokeLinecap="round" />
                  <rect x="28" y="76" width="64" height="12" rx="3" fill="#091a30" />
                </svg>
              )}
              {item.art === 'seminar' && (
                <svg viewBox="0 0 120 96" className="h-24 w-28" fill="none" aria-hidden="true">
                  <rect x="16" y="16" width="88" height="44" rx="6" fill="#ffffff" fillOpacity="0.95" />
                  <circle cx="38" cy="74" r="8" fill="#bae6fd" />
                  <circle cx="60" cy="74" r="8" fill="#ffffff" />
                  <circle cx="82" cy="74" r="8" fill="#bae6fd" />
                  <path d="M32 36h56M32 46h36" stroke="#0f2c59" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              )}
              {item.art === 'mou' && (
                <svg viewBox="0 0 120 96" className="h-24 w-28" fill="none" aria-hidden="true">
                  <rect x="22" y="20" width="76" height="56" rx="8" fill="#ffffff" fillOpacity="0.95" />
                  <path d="M36 48l14 12 34-26" stroke="#1b6fc2" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="text-xs font-bold text-[#1b6fc2]">{item.date}</span>
              <h3 className="mt-2 text-xl font-bold text-[#0f2c59]">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-copy">{item.summary}</p>
              <div className="mt-4">
                <Button onClick={() => register(item.title)} look="outline" icon="arrow">
                  Register
                </Button>
              </div>
            </div>
          </article>
        </SlideIn>
      ))}
    </div>
  )
}
function StudentPartnerTouchpoints({
  studentId,
  onUnlock,
  onPartner,
}: {
  studentId: string | null
  onUnlock: (target: string) => void
  onPartner: () => void
}) {
  const cards = [
    {
      title: 'Student Login & ID',
      desc: studentId ? `Active ID: ${studentId} · View tracker` : 'Unlock saved shortlist, tracker & perks',
      cta: studentId ? 'Open Dashboard' : 'Student Login',
      action: () => onUnlock(studentId ? 'dashboard' : 'login'),
      sketch: 'portal',
    },
    {
      title: 'Partner Portal',
      desc: 'Institutional & IELTS network onboarding desk',
      cta: 'Become a Partner',
      action: onPartner,
      sketch: 'partner',
    },
    {
      title: 'Shyamoli Office Desk',
      desc: 'House-12, 2nd Floor, Ring Road, Dhaka-1207',
      cta: 'Book Visit',
      action: () => go('contact'),
      sketch: 'office',
    },
    {
      title: 'Document Readiness',
      desc: 'SOP, transcripts, MOI & bank file review',
      cta: 'Start Assessment',
      action: () => go('assessment'),
      sketch: 'docs',
    },
  ]
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {cards.map((item, idx) => (
        <SlideIn key={item.title} delay={idx * 80} from={idx % 2 === 0 ? 'left' : 'right'}>
          <article className={`${card} flex h-full flex-col justify-between p-6 transition hover:-translate-y-1 hover:border-[#1b6fc2]`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-[#0f2c59]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-copy">{item.desc}</p>
              </div>
              <svg viewBox="0 0 88 64" className="h-14 w-20 shrink-0" fill="none" aria-hidden="true">
                {item.sketch === 'portal' && (
                  <>
                    <rect x="10" y="8" width="68" height="48" rx="8" fill="#eaf4ff" stroke="#0f2c59" strokeWidth="2.2" />
                    <circle cx="32" cy="30" r="8" fill="#1b6fc2" />
                    <path d="M48 26h20M48 36h14" stroke="#0f2c59" strokeWidth="2.4" strokeLinecap="round" />
                  </>
                )}
                {item.sketch === 'partner' && (
                  <>
                    <path d="M14 48V24l30-14 30 14v24" fill="#eaf4ff" stroke="#0f2c59" strokeWidth="2.2" />
                    <rect x="36" y="32" width="16" height="16" rx="2" fill="#1b6fc2" />
                  </>
                )}
                {item.sketch === 'office' && (
                  <>
                    <rect x="18" y="14" width="52" height="40" rx="6" fill="#eaf4ff" stroke="#0f2c59" strokeWidth="2.2" />
                    <path d="M44 22c-6 0-11 5-11 11 0 8 11 17 11 17s11-9 11-17c0-6-5-11-11-11Z" fill="#1b6fc2" />
                  </>
                )}
                {item.sketch === 'docs' && (
                  <>
                    <rect x="20" y="10" width="48" height="46" rx="6" fill="#eaf4ff" stroke="#0f2c59" strokeWidth="2.2" />
                    <path d="M32 33l8 7 16-16" stroke="#1b6fc2" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                  </>
                )}
              </svg>
            </div>
            <div className="mt-5">
              <Button look="outline" onClick={item.action} icon="arrow">
                {item.cta}
              </Button>
            </div>
          </article>
        </SlideIn>
      ))}
    </div>
  )
}
const USP_BN: Record<string, { tag: string; title: string; desc: string }> = {
  'Zero-Hidden-Charge': {
    tag: 'স্বচ্ছ ফি',
    title: 'কোনো লুকানো চার্জ নেই',
    desc: 'ফাইলিংয়ের আগেই পরিষ্কার ফি—অপ্রত্যাশিত কনসালটেন্সি বা গোপন খরচ নেই।',
  },
  'Custom SOP + Red-Flag Audit': {
    tag: 'ভিসা-রেডি',
    title: 'কাস্টম SOP ও রেড-ফ্ল্যাগ অডিট',
    desc: 'জমা দেওয়ার আগে SOP-এর পাশাপাশি ফান্ড, গ্যাপ ও রিফিউজাল ঝুঁকি যাচাই।',
  },
  'Real-Time Tracker': {
    tag: 'লাইভ আপডেট',
    title: 'রিয়েল-টাইম ট্র্যাকার',
    desc: 'অফার লেটার, CAS/LOA, ফান্ড যাচাই ও ভিসা ধাপ এক জায়গায় দেখুন।',
  },
  'Study-to-PR & Plan B Backup': {
    tag: 'ঝুঁকিমুক্ত',
    title: 'স্টাডি-টু-PR ও প্ল্যান B ব্যাকআপ',
    desc: 'পড়াশোনার পর কাজের পথের সাথে আগে থেকেই যাচাই করা বিকল্প ইনটেক/দেশ।',
  },
  'Parents Briefing': {
    tag: 'পরিবারের আস্থা',
    title: 'অভিভাবক ব্রিফিং',
    desc: 'ফান্ডের নিরাপত্তা, সময়সূচি ও নিয়মকানুন নিয়ে শ্যামলী ও অনলাইন সেশন।',
  },
  'Post-Visa Support': {
    tag: 'ল্যান্ডিং সাপোর্ট',
    title: 'ভিসা-পরবর্তী সহায়তা',
    desc: 'ফ্লাইটের আগের চেকলিস্ট, আবাসন টিপস, এয়ারপোর্ট গাইড ও শুরুর সেটেলমেন্ট।',
  },
}

function UspTrustSection({ lang = 'en' }: { lang?: Lang }) {
  return (
    <Section
      tinted
      id="usp-trust"
      lang={lang}
      tag="USP & Trust"
      tagBn="কেন Eduaimers"
      title="Why students & parents choose Eduaimers"
      titleBn="কেন শিক্ষার্থী ও অভিভাবকরা Eduaimers বেছে নেন"
      description="Zero-hidden-charge guidance with refusal-risk audits, real-time tracking, and post-visa support."
      descriptionBn="রিফিউজাল-রিস্ক অডিট, লাইভ ট্র্যাকিং ও ভিসা-পরবর্তী সাপোর্টসহ জিরো-হিডেন-চার্জ গাইডেন্স।"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {USP_ITEMS.map((item, i) => {
          const bn = USP_BN[item.title]
          return (
            <article key={item.title} className={`${card} p-6 transition hover:-translate-y-1`}>
              <div className="flex items-center justify-between gap-2">
                <Glyph icon={item.icon} tone={i % 2 === 0 ? 'blue' : 'orange'} />
                <Badge tone={i === 0 ? 'green' : 'blue'}>{tx(lang, item.tag, bn?.tag || item.tag)}</Badge>
              </div>
              <h3 className="mt-4 text-xl font-bold text-ink">{tx(lang, item.title, bn?.title || item.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-copy">{tx(lang, item.desc, bn?.desc || item.desc)}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
function GatedStudentPerks({
  studentId,
  onUnlock,
  lang = 'en',
}: {
  studentId: string | null
  onUnlock: (target: string) => void
  lang?: Lang
}) {
  return (
    <Section
      id="gated-perks"
      lang={lang}
      tag="Student ID Exclusive"
      tagBn="স্টুডেন্ট আইডি এক্সক্লুসিভ"
      title="Directories & Global Ambassadors"
      titleBn="ডিরেক্টরি ও গ্লোবাল অ্যাম্বাসেডর"
      description="Unlock verified nearby part-time roles and connect with Eduaimers Global Ambassadors using your Student ID."
      descriptionBn="আপনার Student ID দিয়ে কাছাকাছি পার্ট-টাইম জব ডিরেক্টরি ও বিদেশে থাকা Eduaimers অ্যাম্বাসেডরদের সাথে যুক্ত হোন।"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <article className={`${card} p-6 sm:p-7`}>
          <div className="flex items-center justify-between">
            <Badge tone={studentId ? 'green' : 'orange'}>
              {studentId
                ? tx(lang, `Unlocked · ${studentId}`, `খোলা আছে · ${studentId}`)
                : tx(lang, 'Locked · Student ID', 'লক করা · Student ID')}
            </Badge>
            <Icon name={studentId ? 'check' : 'lock'} size={18} className="text-brand" />
          </div>
          <h3 className="mt-4 text-2xl font-bold text-ink">
            {tx(lang, 'Nearby Part-Time Directory', 'কাছাকাছি পার্ট-টাইম ডিরেক্টরি')}
          </h3>
          <p className="mt-2 text-sm text-copy">
            {tx(lang, 'Campus and city shifts across UK, Canada, Germany, and Malaysia.', 'UK, Canada, Germany ও Malaysia-এর ক্যাম্পাস ও শহরের শিফট।')}
          </p>
          <div className={`mt-4 grid gap-2 ${studentId ? '' : 'select-none blur-[2px]'}`}>
            {PART_TIME_JOBS.slice(0, 2).map(j => (
              <div key={j.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm">
                <span className="font-semibold text-ink">{j.role}</span>
                <span className="font-bold text-brand">{j.pay}</span>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <Button onClick={() => onUnlock('part-time')} icon={studentId ? 'arrow' : 'user'}>
              {studentId
                ? tx(lang, 'Open Part-Time Directory', 'পার্ট-টাইম ডিরেক্টরি খুলুন')
                : tx(lang, 'Unlock with Student ID', 'Student ID দিয়ে খুলুন')}
            </Button>
          </div>
        </article>
        <article className={`${card} p-6 sm:p-7`}>
          <div className="flex items-center justify-between">
            <Badge tone={studentId ? 'green' : 'orange'}>
              {studentId
                ? tx(lang, `Unlocked · ${studentId}`, `খোলা আছে · ${studentId}`)
                : tx(lang, 'Locked · Student ID', 'লক করা · Student ID')}
            </Badge>
            <Icon name={studentId ? 'check' : 'lock'} size={18} className="text-brand" />
          </div>
          <h3 className="mt-4 text-2xl font-bold text-ink">
            {tx(lang, 'Eduaimers Global Ambassadors', 'Eduaimers গ্লোবাল অ্যাম্বাসেডর')}
          </h3>
          <p className="mt-2 text-sm text-copy">
            {tx(lang, 'Speak with current Bangladeshi students abroad about housing, transit, and onboarding.', 'থাকা, যাতায়াত ও শুরুতে মানিয়ে নেওয়া নিয়ে বিদেশে থাকা বাংলাদেশি শিক্ষার্থীদের সাথে কথা বলুন।')}
          </p>
          <div className={`mt-4 grid gap-2 ${studentId ? '' : 'select-none blur-[2px]'}`}>
            {AMBASSADORS.slice(0, 2).map(m => (
              <div key={m.id} className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm">
                <p className="font-semibold text-ink">{m.name} · <span className="text-brand">{m.program}</span></p>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <Button look="blue" onClick={() => onUnlock('ambassadors')} icon={studentId ? 'arrow' : 'user'}>
              {studentId
                ? tx(lang, 'Meet Ambassadors', 'অ্যাম্বাসেডরদের সাথে যুক্ত হন')
                : tx(lang, 'Unlock with Student ID', 'Student ID দিয়ে খুলুন')}
            </Button>
          </div>
        </article>
      </div>
    </Section>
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
              <iframe key={current.youtubeId} src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?autoplay=1&rel=0`} title={current.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="h-full w-full border-0" />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="group relative flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f2c59] via-brand to-slate-900 p-6 text-center text-white">
                <img src={`https://i.ytimg.com/vi/${current.youtubeId}/hqdefault.jpg`} alt={current.title} className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-300 group-hover:scale-105" />
                <span className="relative z-10 grid size-16 place-items-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white/30 transition group-hover:scale-105"><Icon name="play" size={26} /></span>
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
        <a href={channelUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand hover:bg-slate-50">Visit Eduaimers YouTube Channel</a>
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
                <a href={`mailto:recruitement.eduaimers@gmail.com?subject=${encodeURIComponent(`Application: ${role.title}`)}`} className="inline-flex text-sm font-semibold text-brand hover:underline">Apply via email →</a>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-7 text-center">
        <a href="mailto:recruitement.eduaimers@gmail.com?subject=General%20Application%20-%20Eduaimers" className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#145ca3]">Send CV to recruitement.eduaimers@gmail.com</a>
      </div>
    </Section>
  )
}
const HERO_VIDEOS = [
  { id: 'video-1', label: 'Flight takeoff', sources: ['https://res.cloudinary.com/ddziennkh/video/upload/q_auto,f_auto/v1797858404/video_1.mp4_o0xrof.mp4', 'https://res.cloudinary.com/ddziennkh/video/upload/v1797858404/video_1.mp4_o0xrof.mp4'], poster: LOGO_URL },
  { id: 'video-2', label: 'Graduation celebration', sources: ['https://res.cloudinary.com/ddziennkh/video/upload/q_auto,f_auto/v1797858395/video_2.mp4_iufpez.mp4', 'https://res.cloudinary.com/ddziennkh/video/upload/v1797858395/video_2.mp4_iufpez.mp4'], poster: LOGO_URL },
  { id: 'video-3', label: 'Campus students', sources: ['https://res.cloudinary.com/ddziennkh/video/upload/q_auto,f_auto/v1797858402/video_3.mp4_ms6xnq.mp4', 'https://res.cloudinary.com/ddziennkh/video/upload/v1797858402/video_3.mp4_ms6xnq.mp4'], poster: LOGO_URL },
  { id: 'video-4', label: 'Campus showcase', sources: ['https://res.cloudinary.com/ddziennkh/video/upload/q_auto,f_auto,w_1280/v1797858397/16575286_2160_3840_24fps_e45xx4.mp4', 'https://res.cloudinary.com/ddziennkh/video/upload/v1797858397/16575286_2160_3840_24fps_e45xx4.mp4'], poster: LOGO_URL },
] as const
function FullHeroVideo() {
  const [active, setActive] = useState(0)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  useEffect(() => {
    videoRefs.current.forEach((el, idx) => {
      if (!el) return
      if (idx === active) {
        el.currentTime = 0; el.muted = true; el.defaultMuted = true; el.playsInline = true
        const p = el.play()
        if (p && typeof p.catch === 'function') p.catch(() => {})
      } else el.pause()
    })
  }, [active])
  const goNext = () => setActive(prev => (prev + 1) % HERO_VIDEOS.length)
  return (
    <section aria-label="Hero video slideshow" className="relative w-full overflow-hidden bg-[#091a30]">
      <div className="relative h-[430px] w-full sm:h-[540px] lg:h-[640px]">
        {HERO_VIDEOS.map((vid, idx) => {
          const isActive = idx === active
          return (
            <video key={vid.id} ref={el => { videoRefs.current[idx] = el }} src={vid.sources[0]} aria-label={vid.label} muted playsInline autoPlay={isActive} preload="auto" onEnded={isActive ? goNext : undefined} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'}`} />
          )
        })}
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-[#091a30]/30 via-transparent to-[#091a30]/40" />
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
function BankStatementCalculator({ lang = 'en', onBack }: { lang?: Lang; onBack?: () => void }) {
  const [country, setCountry] = useState('Canada')
  const [tuition, setTuition] = useState(14500)
  const [dependents, setDependents] = useState(0)
  const [leadPhone, setLeadPhone] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const cfg = COUNTRY_FINANCE[country] || COUNTRY_FINANCE.Canada
  const livingTotal = cfg.livingMonthlyUsd * cfg.bufferMonths * (1 + dependents * 0.35)
  const totalRequired = tuition + livingTotal
  return (
    <>
      <Intro tag="Inbound Tool" title="Bank Statement Calculator" lang={lang} onBack={onBack}>Estimate yearly tuition, living buffer, and sponsor readiness before embassy filing.</Intro>
      <div className={`${wrap} grid gap-6 py-10 lg:grid-cols-[1.2fr_1fr]`}>
        <form onSubmit={e => { e.preventDefault(); setUnlocked(true) }} className={`${card} grid gap-4 p-6 sm:p-8`}>
          <Field label="Target Country"><Select value={country} onChange={setCountry} options={Object.keys(COUNTRY_FINANCE)} /></Field>
          <Field label={`Annual Tuition (USD): ${money(tuition)}`}>
            <input type="range" min={5000} max={32000} step={500} value={tuition} onChange={e => setTuition(Number(e.target.value))} className="min-h-11 w-full accent-brand" />
          </Field>
          <Field label="Dependents Accompanying"><Select value={String(dependents)} onChange={v => setDependents(Number(v))} options={['0', '1', '2']} /></Field>
          <Field label="WhatsApp / Phone (for Checklist)"><input className={control} type="tel" required value={leadPhone} onChange={e => setLeadPhone(e.target.value)} placeholder="+880 1XXX-XXXXXX" /></Field>
          <Button type="submit" icon="arrow">Generate Statement Breakdown</Button>
        </form>
        <div className={`${card} grid content-between gap-5 bg-[#0f2c59] p-6 text-white sm:p-8`}>
          <div>
            <span className="text-xs font-bold tracking-widest text-blue-200 uppercase">Estimated Liquid Requirement</span>
            <p className="mt-2 text-4xl font-extrabold">{money(totalRequired)}</p>
            <p className="mt-2 text-sm text-blue-100">Tuition: {money(tuition)} · {cfg.bufferMonths}-month living & buffer: {money(livingTotal)}</p>
            <p className="mt-4 rounded-xl bg-white/10 p-3.5 text-xs leading-relaxed text-blue-50">PR / Backup Path: {cfg.prNote}</p>
          </div>
          {unlocked && <p className="rounded-xl bg-emerald-500/20 p-3 text-xs font-semibold text-emerald-100">Checklist queued for {leadPhone}. Red-Flag Audit included on office visit.</p>}
          <Button to="mock-interview" look="outline" icon="arrow">Book Free Fund Audit</Button>
        </div>
      </div>
    </>
  )
}
function MoiUniversityFinder({ lang = 'en', onBack }: { lang?: Lang; onBack?: () => void }) {
  const [country, setCountry] = useState('')
  const [query, setQuery] = useState('')
  const list = (universities as Uni[]).filter(u => (u.moi ?? u.ielts <= 6.5) && (!country || u.country === country) && `${u.name} ${u.city} ${u.country}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <Intro tag="Inbound Tool" title="MOI University Finder" lang={lang} onBack={onBack}>Discover institutions that consider Medium of Instruction (MOI) certificates.</Intro>
      <div className={`${wrap} py-10`}>
        <div className={`${card} mb-6 grid gap-3 p-4 sm:grid-cols-2`}>
          <Select placeholder="All countries" value={country} onChange={setCountry} options={countries} />
          <input className={control} placeholder="Search university or city" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map(u => (
            <article key={u.id} className={`${card} flex flex-col p-5`}>
              <Badge tone="green">MOI Eligible</Badge>
              <h2 className="mt-3 text-lg font-bold text-ink">{u.name}</h2>
              <p className="mt-1 text-sm text-copy">{u.city}, {u.country} · {money(u.fee)}/yr</p>
              <p className="mt-2 text-xs text-copy">{(COUNTRY_FINANCE[u.country]?.moiNote) || 'Subject to transcript & interview review.'}</p>
              <div className="mt-4"><Button to={`university/${u.id}`} look="outline" icon="arrow">View Profile</Button></div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
function LivingCostVsEarning({ lang = 'en', onBack }: { lang?: Lang; onBack?: () => void }) {
  const [country, setCountry] = useState('Canada')
  const [hours, setHours] = useState(20)
  const cfg = COUNTRY_FINANCE[country] || COUNTRY_FINANCE.Canada
  const monthlyEarning = cfg.hourlyWageUsd * hours * 4.2
  const netGap = monthlyEarning - cfg.livingMonthlyUsd
  return (
    <>
      <Intro tag="Inbound Tool" title="Living Cost vs Job Earning" lang={lang} onBack={onBack}>Compare realistic monthly expenses against part-time student wages.</Intro>
      <div className={`${wrap} grid gap-6 py-10 lg:grid-cols-2`}>
        <div className={`${card} grid gap-4 p-6`}>
          <Field label="Destination"><Select value={country} onChange={setCountry} options={Object.keys(COUNTRY_FINANCE)} /></Field>
          <Field label={`Weekly Work Hours: ${hours} hrs/wk`}>
            <input type="range" min={10} max={25} value={hours} onChange={e => setHours(Number(e.target.value))} className="min-h-11 w-full accent-brand" />
          </Field>
          <p className="text-sm text-copy">Estimated wage rate: <strong>${cfg.hourlyWageUsd}/hr</strong> · Avg living cost: <strong>{money(cfg.livingMonthlyUsd)}/mo</strong>.</p>
        </div>
        <div className={`${card} grid gap-3 p-6`}>
          <Badge tone={netGap >= 0 ? 'green' : 'orange'}>{netGap >= 0 ? 'Covers Living Cost' : 'Partial Offset'}</Badge>
          <p className="text-3xl font-extrabold text-ink">{money(monthlyEarning)} <span className="text-sm font-medium text-copy">/ mo earning</span></p>
          <p className="text-sm text-copy">Monthly balance after living cost: <strong className={netGap >= 0 ? 'text-emerald-700' : 'text-brand'}>{netGap >= 0 ? `+${money(netGap)}` : money(netGap)}</strong></p>
          <div className="mt-2"><Button to="part-time" icon="arrow">Check Part-Time Roles</Button></div>
        </div>
      </div>
    </>
  )
}
function MockInterviewBooking({ onConfirm, lang = 'en', onBack }: { onConfirm: (msg: string) => void; lang?: Lang; onBack?: () => void }) {
  const [name, setName] = useState(''), [country, setCountry] = useState('UK'), [date, setDate] = useState(''), [slot, setSlot] = useState('2:30 PM')
  return (
    <>
      <Intro tag="Inbound Tool" title="Expert Mock Interview" lang={lang} onBack={onBack}>Practice credibility & visa interviews with senior Eduaimers counselors.</Intro>
      <div className={`${wrap} max-w-2xl py-10`}>
        <form onSubmit={e => { e.preventDefault(); onConfirm(`Mock interview booked for ${name} (${country}) on ${niceDate(date)} at ${slot}.`) }} className={`${card} grid gap-4 p-6 sm:p-8`}>
          <Field label="Student Name"><input className={control} required value={name} onChange={e => setName(e.target.value)} /></Field>
          <Field label="Target Country"><Select value={country} onChange={setCountry} options={Object.keys(COUNTRY_FINANCE)} /></Field>
          <Field label="Preferred Date"><input className={control} type="date" min={today()} required value={date} onChange={e => setDate(e.target.value)} /></Field>
          <div className="flex flex-wrap gap-2">
            {['11:00 AM', '2:30 PM', '4:30 PM'].map(t => (
              <button key={t} type="button" onClick={() => setSlot(t)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${slot === t ? 'border-brand bg-blue-50 text-brand' : 'border-slate-200'}`}>{t}</button>
            ))}
          </div>
          <Button type="submit" icon="arrow">Confirm Mock Interview</Button>
        </form>
      </div>
    </>
  )
}
function GatedGateNotice({ title, onLogin }: { title: string; onLogin: () => void }) {
  return (
    <div className={`${wrap} py-12`}>
      <div className={`${card} mx-auto max-w-xl p-8 text-center`}>
        <Badge tone="orange">Student ID Required</Badge>
        <h2 className="mt-3 text-2xl font-bold text-ink">Unlock {title}</h2>
        <p className="mt-2 text-sm text-copy">Sign in or activate your Student ID to apply for verified part-time roles and chat with Eduaimers Global Ambassadors.</p>
        <div className="mt-6 flex justify-center gap-3"><Button onClick={onLogin} icon="arrow">Activate Student ID</Button></div>
      </div>
    </div>
  )
}
function PartTimeDirectoryPage({ studentId, onLogin, onApply, onBack }: { studentId: string | null; onLogin: () => void; onApply: (role: string) => void; onBack?: () => void }) {
  return (
    <>
      <Intro tag="Student ID Directory" title="Nearby Part-Time Directory" onBack={onBack}>Verified student-friendly roles near partner campuses.</Intro>
      {!studentId ? <GatedGateNotice title="Nearby Part-Time Directory" onLogin={onLogin} /> : (
        <div className={`${wrap} grid gap-4 py-10 md:grid-cols-2`}>
          {PART_TIME_JOBS.map(job => (
            <article key={job.id} className={`${card} flex flex-col justify-between p-5`}>
              <div>
                <Badge tone="green">{job.tag}</Badge>
                <h2 className="mt-3 text-xl font-bold text-ink">{job.role}</h2>
                <p className="mt-1 text-sm text-copy">{job.city} · {job.shift}</p>
                <p className="mt-2 text-base font-bold text-brand">{job.pay}</p>
              </div>
              <div className="mt-5"><Button onClick={() => onApply(`${job.role} (${studentId})`)} icon="arrow">Apply with Student ID</Button></div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
function AmbassadorsPage({ studentId, onLogin, onConnect, onBack }: { studentId: string | null; onLogin: () => void; onConnect: (name: string) => void; onBack?: () => void }) {
  return (
    <>
      <Intro tag="Student ID Network" title="Eduaimers Global Ambassadors" onBack={onBack}>Peer insights on housing, budgeting, and settling in.</Intro>
      {!studentId ? <GatedGateNotice title="Eduaimers Global Ambassadors" onLogin={onLogin} /> : (
        <div className={`${wrap} grid gap-5 py-10 md:grid-cols-3`}>
          {AMBASSADORS.map(m => (
            <article key={m.id} className={`${card} flex flex-col justify-between p-5`}>
              <div>
                <Badge>Verified Ambassador</Badge>
                <h2 className="mt-3 text-xl font-bold text-ink">{m.name}</h2>
                <p className="text-sm font-semibold text-brand">{m.program}</p>
                <p className="mt-2 text-sm text-copy">{m.tip}</p>
              </div>
              <div className="mt-5"><Button look="outline" onClick={() => onConnect(m.name)} icon="chat">Request Intro</Button></div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
function Home({
  unis, stories, ytVideos, onMatch, choose, register, partner, studentId, onUnlock, lang
}: {
  unis: Uni[]
  stories: SuccessStoryItem[]
  ytVideos: YouTubeChannelVideo[]
  onMatch: (a: Answers) => void
  choose: (v: string) => void
  register: (v: string) => void
  partner: () => void
  studentId: string | null
  onUnlock: (target: string) => void
  lang: Lang
}) {
  return (
    <>
      <FullHeroVideo />
      <QuickMatch onMatch={onMatch} lang={lang} />
      <FeaturedToolsSpotlight studentId={studentId} onUnlock={onUnlock} lang={lang} />
      <SlideIn from="up"><AccreditationsStrip /></SlideIn>
      <Section
        lang={lang}
        tag="Affiliated Institutions"
        tagBn="অধিভুক্ত প্রতিষ্ঠান"
        title="Trusted by Universities Worldwide"
        titleBn="বিশ্বজুড়ে ইউনিভার্সিটির আস্থা"
        description="Showing official university logos from our global partner network."
        descriptionBn="আমাদের গ্লোবাল পার্টনার নেটওয়ার্কের ইউনিভার্সিটি লোগো।"
      >
        <SlideIn from="up"><Marquee items={unis} /></SlideIn>
      </Section>
      <Section
        tinted
        lang={lang}
        tag="Student toolkit"
        tagBn="স্টুডেন্ট টুলকিট"
        title="Smarter tools for your next step"
        titleBn="পরবর্তী ধাপের জন্য স্মার্ট টুলস"
        description="Calculate bank statements, check MOI eligibility, compare living vs earning, or run a free assessment."
        descriptionBn="ব্যাংক স্টেটমেন্ট হিসাব করুন, MOI যাচাই করুন, লিভিং বনাম আয় দেখুন বা ফ্রি অ্যাসেসমেন্ট দিন।"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            ['CGPA Calculator', 'CGPA ক্যালকুলেটর', 'Convert your grades and see your academic score across popular grading scales.', 'গ্রেড কনভার্ট করে স্কেল অনুযায়ী একাডেমিক স্কোর দেখুন।', 'calc', 'calculator'],
            ['Bank Statement Calculator', 'ব্যাংক স্টেটমেন্ট ক্যালকুলেটর', 'Estimate tuition, living buffer, and sponsor readiness before embassy filing.', 'ফাইলিংয়ের আগে টিউশন, লিভিং বাফার ও স্পন্সর প্রস্তুতি হিসাব করুন।', 'shield', 'bank-calculator'],
            ['MOI University Finder', 'MOI ইউনিভার্সিটি ফাইন্ডার', 'Find institutions that consider Medium of Instruction certificates.', 'MOI সার্টিফিকেট গ্রহণকারী ইউনিভার্সিটি খুঁজুন।', 'globe', 'moi-finder'],
            ['Living Cost vs Job Earning', 'লিভিং বনাম জব আর্নিং', 'Compare monthly expenses against legal part-time student wages.', 'মাসিক খরচের সাথে বৈধ পার্ট-টাইম আয়ের তুলনা করুন।', 'award', 'living-cost'],
            ['Expert Mock Interview', 'এক্সপার্ট মক ইন্টারভিউ', 'Practice credibility & visa interviews with senior counselors.', 'সিনিয়র কাউন্সেলরদের সাথে ভিসা ও ক্রেডিবিলিটি প্র্যাকটিস করুন।', 'calendar', 'mock-interview'],
            ['Find Your Best University', 'সেরা ইউনিভার্সিটি খুঁজুন', 'Get a shortlist based on your grades, budget and study preferences.', 'রেজাল্ট, বাজেট ও পছন্দের ভিত্তিতে শর্টলিস্ট পান।', 'sparkle', 'assessment'],
          ].map(([title, titleBn, copy, copyBn, icon, url], i) => (
            <SlideIn key={title} delay={(i % 3) * 70} from="up">
              <article className={`${card} relative h-full overflow-hidden p-6`}>
                <div className="relative">
                  <Glyph icon={icon} tone={i % 2 ? 'orange' : 'blue'} />
                  <h3 className="mt-4 text-xl font-bold text-ink">{tx(lang, title, titleBn)}</h3>
                  <p className="mt-2 mb-5 text-sm text-copy">{tx(lang, copy, copyBn)}</p>
                  <Button to={url} look="outline" icon="arrow">{tx(lang, 'Try Now', 'এখনই দেখুন')}</Button>
                </div>
              </article>
            </SlideIn>
          ))}
        </div>
      </Section>
      <UspTrustSection lang={lang} />
      <GatedStudentPerks studentId={studentId} onUnlock={onUnlock} lang={lang} />
      <Section tinted tag="Explore the world" title="Where would you like to study?" description="Get to know popular destinations and find the right fit for you.">
        <SlideIn from="up"><Destinations choose={choose} /></SlideIn>
      </Section>
      <Section tag="What we do" title="Support at every step" description="Practical guidance, from choosing a course to getting ready to fly.">
        <ServicesWithStudentArt />
      </Section>
      <Section tinted tag="The Eduaimers process" title="Your study abroad journey in four steps">
        <SlideIn from="up"><HowItWorks /></SlideIn>
      </Section>
      <SuccessStoriesSection items={stories} />
      <YouTubeDesktopShowcase videos={ytVideos} />
      <CareerSection onApply={role => register(`Career Application: ${role}`)} />
      <Section tag="Announcements & Events" title="Events and webinars">
        <EventsAnnouncements register={register} />
      </Section>
      <Section tinted tag="Student feedback" title="What students say about Eduaimers">
        <Reviews />
      </Section>
      <Section tag="Student & Partner Desk" title="Take the next step with Eduaimers">
        <StudentPartnerTouchpoints studentId={studentId} onUnlock={onUnlock} onPartner={partner} />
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
function Directory({ unis, suggested = false, a, saved, onSave, edit, initialCountry, onBack }: { unis: Uni[]; suggested?: boolean; a: Answers; saved: string[]; onSave: (id: string) => void; edit: (step: number) => void; initialCountry: string; onBack?: () => void }) {
  const [query, setQuery] = useState(''), [sort, setSort] = useState(suggested ? 'Best match' : 'Name A–Z'), [country, setCountry] = useState(initialCountry), [level, setLevel] = useState(''), [subject, setSubject] = useState(''), [intake, setIntake] = useState(''), [cap, setCap] = useState(30000), [scholar, setScholar] = useState(false), [page, setPage] = useState(1)
  const update = (setter: (v: string) => void) => (v: string) => { setter(v); setPage(1) }
  const list = unis.filter(u => (!country || u.country === country) && (!level || u.levels.includes(level)) && (!subject || u.subjects.includes(subject)) && (!intake || u.intakes.includes(intake)) && u.fee <= cap && (!scholar || u.scholarship) && `${u.name} ${u.city} ${u.country} ${u.subjects.join(' ')}`.toLowerCase().includes(query.toLowerCase())).sort((x, y) => sort === 'Tuition: low to high' ? x.fee - y.fee : sort === 'Best match' ? score(y, a) - score(x, a) : x.name.localeCompare(y.name))
  const pages = Math.max(1, Math.ceil(list.length / 6))
  const answerValues = [a.country, a.level, a.subject, a.grade ? `${a.grade} / ${scaleMax(a.scale || '4.0')}` : '', a.test && `${a.test}${a.english ? ` ${a.english}` : ''}`, a.budget, a.intake, a.name]
  const reset = () => { setQuery(''); setCountry(''); setLevel(''); setSubject(''); setIntake(''); setCap(30000); setScholar(false); setPage(1) }
  return (
    <>
      <Intro tag={suggested ? 'Your personalised shortlist' : 'Explore universities'} title={suggested ? 'Suggested Universities' : 'Find your university'} onBack={onBack}>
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
function Detail({ u, a, apply, onBack }: { u: Uni; a: Answers; apply: (u: Uni, course: string) => void; onBack?: () => void }) {
  const items = ['Overview', 'Requirements', 'Courses', 'Intakes', 'Tuition and Scholarships']
  const [tab, setTab] = useState(items[0])
  const courses = u.levels.flatMap(l => u.subjects.map(s => courseName(s, l)))
  const defaultCourse = courseName(a.subject && u.subjects.includes(a.subject) ? a.subject : u.subjects[0], a.level && u.levels.includes(a.level) ? a.level : u.levels[0])
  const [course, setCourse] = useState(defaultCourse)
  const g = grade4(a), english = !!(a.test && a.test !== 'None' && a.english), ok = g !== null && g >= u.gpa && english && Number(a.english) >= englishNeed(u, a.test)
  return (
    <>
      <Intro tag="University profile" title={u.name} onBack={onBack}>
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
function Office({ u, course, a, old, confirm, onBack }: { u: Uni; course: string; a: Answers; old: Booking | null; confirm: (b: Booking) => void; onBack?: () => void }) {
  const [office, setOffice] = useState(old?.office || offices[0].name), [date, setDate] = useState(old?.date || ''), [time, setTime] = useState(old?.time || ''), [phone, setPhone] = useState(old?.phone || a.phone || '')
  const loc = offices.find(o => o.name === office) || offices[0]
  const closed = date && [5, 6].includes(new Date(`${date}T12:00`).getDay())
  return (
    <>
      <Intro tag="Application next step" title="Visit Our Office to Complete Your Application" onBack={onBack}>Book a counselling slot or visit our Shyamoli office.</Intro>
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
function Calculator({ useResult, onBack }: { useResult: (g: string, s: string) => void; onBack?: () => void }) {
  const [scale, setScale] = useState('4.0'), [rows, setRows] = useState<GradeRow[]>([{ id: 1, subject: '', credit: '3', grade: '', semester: '1' }]), [result, setResult] = useState<number | null>(null)
  const max = scaleMax(scale)
  const calc = (e: FormEvent) => { e.preventDefault(); const credits = rows.reduce((s, r) => s + Number(r.credit), 0); if (credits > 0) setResult(rows.reduce((s, r) => s + Number(r.credit) * Number(r.grade), 0) / credits) }
  return (
    <>
      <Intro tag="Student tools" title="CGPA Calculator" onBack={onBack}>Calculate your credit-weighted GPA.</Intro>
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
function Dashboard({ a, b, saved, onSave, profile, selected, completed, studentId, onBack }: { a: Answers; b: Booking | null; saved: string[]; onSave: (id: string) => void; profile: Profile; selected: { uni: string; course: string } | null; completed: boolean; studentId: string | null; onBack?: () => void }) {
  const u = universities.find(u => u.id === (b?.uni || selected?.uni))
  const status = b ? 2 : selected ? 1 : completed ? 0 : -1
  return (
    <>
      <Intro tag="Student portal" title={`Welcome${profile.name || a.name ? `, ${firstName(profile.name || a.name || '')}` : ''}`} onBack={onBack}>
        {studentId ? `Student ID: ${studentId} · ` : ''}Track your shortlist, applications, and counselling slots.
      </Intro>
      <div className={`${wrap} grid gap-5 py-8`}>
        <div className={`${card} p-5`}>
          <h2 className="text-xl font-bold text-ink">Applications</h2>
          <p className="mt-2 text-sm text-copy">{status < 0 ? 'No active application yet.' : `${u?.name || 'Selected University'} — ${statuses[status]}`}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button to="part-time" look="outline" icon="arrow">Part-Time Directory</Button>
            <Button to="ambassadors" look="outline" icon="arrow">Global Ambassadors</Button>
          </div>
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
function Contact({ partner = false, chat, onBack }: { partner?: boolean; chat: () => void; onBack?: () => void }) {
  const [sent, setSent] = useState(false)
  return (
    <>
      <Intro tag="We’re here to help" title={partner ? 'Become an Eduaimers partner' : 'Contact Eduaimers'} onBack={onBack}>Visit our Shyamoli, Dhaka office or send an enquiry.</Intro>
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
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('eduaimers_lang')
    return saved === 'bn' ? 'bn' : 'en'
  })
const triggerGoogleTranslate = useCallback((targetLang: Lang) => {
    const value = targetLang === 'bn' ? '/en/bn' : '/en/en'
    const host = window.location.hostname

    document.cookie = `googtrans=${value}; path=/`
    document.cookie = `googtrans=${value}; domain=${host}; path=/`
    if (host.includes('.')) {
      const rootDomain = host.split('.').slice(-2).join('.')
      document.cookie = `googtrans=${value}; domain=.${rootDomain}; path=/`
    }

    const select = document.querySelector('.goog-te-combo') as HTMLSelectElement | null
    if (select) {
      select.value = targetLang
      select.dispatchEvent(new Event('change', { bubbles: true }))
    }

    window.setTimeout(() => {
      const isTranslated =
        document.documentElement.classList.contains('translated-ltr') ||
        document.documentElement.classList.contains('translated-rtl')
      if ((targetLang === 'bn' && !isTranslated) || (targetLang === 'en' && isTranslated)) {
        window.location.reload()
      }
    }, 600)
  }, [])

  const changeLanguage = useCallback((nextLang: Lang) => {
    setLang(nextLang)
    localStorage.setItem('eduaimers_lang', nextLang)
    document.body.dataset.lang = nextLang
    triggerGoogleTranslate(nextLang)
  }, [triggerGoogleTranslate])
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
  const [studentId, setStudentId] = useState<string | null>(null)
  const [pendingGateRoute, setPendingGateRoute] = useState<string | null>(null)
  const [modal, setModal] = useState<{ kind: 'event' | 'chat'; title: string; body?: string } | null>(null)
  const addUniversityWithLogo = (newUni: Uni) => setUnis(prev => [newUni, ...prev])
  const updateSuccessStoryPhoto = (id: string, photo: string) => setStories(prev => prev.map(s => (s.id === id ? { ...s, photo } : s)))
  const setYouTubeChannelVideos = (videos: YouTubeChannelVideo[]) => setYtVideos(videos)
  void addUniversityWithLogo; void updateSuccessStoryPhoto; void setYouTubeChannelVideos
  const [routeHistory, setRouteHistory] = useState<string[]>(['home'])
  const goBack = () => {
    const currentStack = routeHistory.length > 1 ? routeHistory.slice(0, -1) : ['home']
    const targetRoute = currentStack[currentStack.length - 1] || 'home'
    setRouteHistory(currentStack)
    window.location.hash = link(targetRoute)
  }
  useEffect(() => {
    const move = () => {
      const current = readRoute()
      setRoute(current)
      setRouteHistory(prev => (prev[prev.length - 1] === current ? prev : [...prev.slice(-19), current]))
      setModal(null)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', move)
    return () => window.removeEventListener('hashchange', move)
  }, [])
  const [page, id] = route.split('/')
  const activeUni = unis.find(u => u.id === (page === 'university' ? id : selected?.uni))
  const save = (uid: string) => setSaved(prev => prev.includes(uid) ? prev.filter(p => p !== uid) : [...prev, uid])
  const handleLogin = (p: Profile) => {
    const code = `EDU-${String(Math.abs(p.email.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)) % 9000 + 1000)}`
    setProfile(p)
    setStudentId(code)
    const next = pendingGateRoute || 'dashboard'
    setPendingGateRoute(null)
    go(next)
  }
  const handleUnlock = (target: string) => {
    if (studentId) go(target)
    else { setPendingGateRoute(target); go('login') }
  }
  let content: ReactNode
  switch (page) {
    case 'home':
      content = <Home unis={unis} stories={stories} ytVideos={ytVideos} onMatch={v => { setA({ ...a, ...v }); go('suggested') }} choose={v => { setCountry(v); go('universities') }} register={title => setModal({ kind: 'event', title })} partner={() => go('partner')} studentId={studentId} onUnlock={handleUnlock} lang={lang} />
      break
    case 'bank-calculator': content = <BankStatementCalculator lang={lang} onBack={goBack} />; break
    case 'moi-finder': content = <MoiUniversityFinder lang={lang} onBack={goBack} />; break
    case 'living-cost': content = <LivingCostVsEarning lang={lang} onBack={goBack} />; break
    case 'mock-interview': content = <MockInterviewBooking lang={lang} onBack={goBack} onConfirm={msg => setModal({ kind: 'event', title: 'Mock Interview Confirmed', body: msg })} />; break
    case 'part-time':
      content = <PartTimeDirectoryPage onBack={goBack} studentId={studentId} onLogin={() => handleUnlock('part-time')} onApply={role => setModal({ kind: 'event', title: 'Part-Time Application', body: `Submitted application for ${role}.` })} />; break
    case 'ambassadors':
      content = <AmbassadorsPage onBack={goBack} studentId={studentId} onLogin={() => handleUnlock('ambassadors')} onConnect={name => setModal({ kind: 'chat', title: `Ambassador Intro: ${name}`, body: 'Our counselor team will connect you on WhatsApp with verification notes.' })} />; break
    case 'suggested':
    case 'universities':
      content = <Directory key={page} onBack={goBack} unis={unis} suggested={page === 'suggested'} a={a} saved={saved} onSave={save} edit={s => { setStep(s); go('assessment') }} initialCountry={page === 'universities' ? country : ''} />; break
    case 'university':
      content = activeUni ? <Detail key={id} onBack={goBack} u={activeUni} a={a} apply={(u, course) => { setSelected({ uni: u.id, course }); go('office') }} /> : <Empty title="University not found" to="universities" action="Browse universities" />; break
    case 'office':
      content = activeUni && selected ? <Office onBack={goBack} u={activeUni} course={selected.course} a={{ ...a, phone: profile.phone || a.phone }} old={booking} confirm={b => { setBooking(b); go('confirmation') }} /> : <Empty title="Select a university first" to="universities" action="Browse universities" />; break
    case 'confirmation':
      content = <Confirmation b={booking} />; break
    case 'assessment':
      content = <Assessment a={a} setA={setA} start={step} onFinish={() => { setCompleted(true); setStep(null); go('suggested') }} />; break
    case 'calculator':
      content = <Calculator onBack={goBack} useResult={(grade, scale) => { setA({ ...a, grade, scale }); go('assessment') }} />; break
    case 'dashboard':
      content = <Dashboard onBack={goBack} a={a} b={booking} saved={saved} onSave={save} profile={profile} selected={selected} completed={completed} studentId={studentId} />; break
    case 'login':
      content = <Auth login={handleLogin} />; break
    case 'signup':
      content = <Auth signUp login={handleLogin} />; break
    case 'contact':
    case 'partner':
      content = <Contact key={page} onBack={goBack} partner={page === 'partner'} chat={() => setModal({ kind: 'chat', title: 'Chat with Eduaimers' })} />; break
    case 'destinations':
      content = <><Intro tag="International education" title="Study destinations" onBack={goBack}>Explore popular destinations.</Intro><div className={`${wrap} py-9`}><Destinations choose={v => { setCountry(v); go('universities') }} /></div></>; break
    case 'services':
      content = <><Intro tag="What we do" title="Study abroad services" onBack={goBack}>Documentation and application support.</Intro><div className={`${wrap} py-9`}><ServicesWithStudentArt /></div></>; break
    case 'events':
      content = <><Intro tag="Meet Eduaimers" title="Events and webinars" onBack={goBack}>Upcoming sessions.</Intro><div className={`${wrap} py-9`}><Events register={title => setModal({ kind: 'event', title })} /></div></>; break
    case 'careers':
      content = <><Intro tag="Careers at Eduaimers" title="Join our team" onBack={goBack}>House-12, 2nd Floor, Ring Road, Shyamoli, Dhaka-1207.</Intro><CareerSection onApply={role => setModal({ kind: 'event', title: `Career Application: ${role}` })} /></>; break
    case 'about':
      content = <><Intro tag="Our story" title="About Eduaimers" onBack={goBack}>Pathway to right goals…</Intro><div className={`${wrap} py-9`}><UspTrustSection /></div></>; break
    default:
      content = <Home unis={unis} stories={stories} ytVideos={ytVideos} onMatch={v => { setA({ ...a, ...v }); go('suggested') }} choose={v => { setCountry(v); go('universities') }} register={title => setModal({ kind: 'event', title })} partner={() => go('partner')} studentId={studentId} onUnlock={handleUnlock} lang={lang} />
  }
  return (
    <>
      <Header page={page} studentId={studentId} lang={lang} onChangeLang={changeLanguage} />
      <main className="min-h-[65vh]">{content}</main>
      <Footer lang={lang} />
      <BilingualLiveChat lang={lang} onChangeLang={changeLanguage} />
      {modal && (
        <Modal title={modal.title} close={() => setModal(null)}>
          <p className="text-sm text-copy">
            {modal.body ? modal.body : modal.kind === 'chat' ? 'Connect with our Shyamoli, Dhaka office via WhatsApp or the contact form.' : 'Request recorded. For CV/application files, email recruitement.eduaimers@gmail.com.'}
          </p>
        </Modal>
      )}
    </>
  )
}