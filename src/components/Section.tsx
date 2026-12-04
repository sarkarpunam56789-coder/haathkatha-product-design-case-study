import type { ReactNode } from 'react'
import { STAGES, type Stage } from '../lib/links'
export function StageTracker({ active }: { active: Stage[] }) {
  return (
    <ol className="mt-5 grid max-w-xs grid-cols-5 gap-1.5" aria-label={`Design thinking stage: ${active.join(', ')}`}>
      {STAGES.map(s => { const on = active.includes(s); return <li key={s}><span className={`block h-1.5 rounded-full ${on ? 'bg-terracotta-700' : 'bg-brown/15'}`} /><span className={`mt-1 block text-[10px] leading-tight ${on ? 'font-semibold text-brown' : 'text-brown/50'}`}>{s}</span></li> })}
    </ol>
  )
}
export default function Section({ id, n, title, stages, children }: { id: string; n: string; title: string; stages: Stage[]; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="reveal scroll-mt-20 border-t border-brown/20 py-16 md:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <header className="min-w-0 lg:col-span-4"><div className="lg:sticky lg:top-28">
          <p className="font-serif text-6xl text-terracotta-700 md:text-7xl" aria-hidden="true">{n}</p>
          <h2 id={`${id}-h`} className="mt-2 text-3xl leading-tight md:text-4xl"><span className="sr-only">{n}. </span>{title}</h2>
          <StageTracker active={stages} />
        </div></header>
        <div className="min-w-0 space-y-12 lg:col-span-8">{children}</div>
      </div>
    </section>
  )
}
export const H3 = ({ children }: { children: ReactNode }) => <h3 className="mb-3 text-xl md:text-2xl">{children}</h3>
export const Tag = ({ kind }: { kind: 'Secondary research' | 'Assumption' | 'Built' | 'Untested' }) => <span className="tag">{kind}</span>
export const Cite = ({ n }: { n: number }) => <sup><a href={`#s${n}`} className="font-semibold text-terracotta-700 underline">S{n}</a></sup>
export function Table({ head, rows, min = 640 }: { head: string[]; rows: ReactNode[][]; min?: number }) {
  return (
    <div className="-mx-5 overflow-x-auto px-5" tabIndex={0} role="region" aria-label="Scrollable table">
      <table className="w-full border-collapse" style={{ minWidth: min }}>
        <thead><tr>{head.map(h => <th key={h} scope="col" className="th">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row" className="td text-left font-semibold">{c}</th> : <td key={j} className="td">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}
