import { useState } from 'react'
import { ExternalLink, Menu, X } from 'lucide-react'
import logo from '../assets/logo.svg'
import { LIVE_URL, SECTIONS } from '../lib/links'
export function LiveButton({ className = '' }: { className?: string }) {
  return <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${className}`}>View live project <ExternalLink size={18} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>
}
export default function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 border-b border-brown/15 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5">
        <a href="#overview" className="flex items-center gap-2.5" aria-label="HaathKatha case study, back to top"><img src={logo} alt="" className="h-9 w-9 object-contain" /><span className="hidden font-serif text-lg font-semibold sm:inline">HaathKatha <span className="font-sans text-sm font-normal text-brown/70">Case study</span></span></a>
        <div className="flex items-center gap-2">
          <LiveButton className="!min-h-[44px] !px-4 text-sm sm:!px-6 sm:text-base" />
          <button className="grid h-11 w-11 place-items-center rounded-full border border-brown/25 xl:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close section menu' : 'Open section menu'} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && <nav id="mobile-nav" aria-label="Sections" className="border-t border-brown/15 bg-ivory px-5 py-3 xl:hidden"><ol className="grid grid-cols-1 gap-1 sm:grid-cols-2">{SECTIONS.map(s => <li key={s.id}><a href={`#${s.id}`} onClick={() => setOpen(false)} aria-current={active === s.id ? 'true' : undefined} className={`flex min-h-[44px] items-center gap-3 rounded-lg px-2 ${active === s.id ? 'bg-sand/60 font-semibold' : ''}`}><span className="font-serif text-terracotta-700">{s.n}</span>{s.title}</a></li>)}</ol></nav>}
    </header>
  )
}
export function SideNav({ active }: { active: string }) {
  return (
    <aside className="hidden w-52 shrink-0 xl:block"><nav aria-label="Sections" className="sticky top-24 py-10"><p className="label mb-4">Contents</p>
      <ol className="space-y-1">{SECTIONS.map(s => <li key={s.id}><a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined} className={`group flex items-baseline gap-3 border-l-2 py-1.5 pl-3 text-sm transition ${active === s.id ? 'border-terracotta-700 font-semibold text-brown' : 'border-brown/15 text-brown/65 hover:border-brown/50 hover:text-brown'}`}><span className="font-serif text-terracotta-700">{s.n}</span><span className="leading-snug">{s.title}</span></a></li>)}</ol></nav></aside>
  )
}
