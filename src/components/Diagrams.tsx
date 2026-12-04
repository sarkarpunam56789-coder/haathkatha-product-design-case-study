import { ArrowDown, ArrowRight } from 'lucide-react'
import { STAGES } from '../lib/links'

const proc = [
  ['Empathize', 'Secondary research and four platforms compared', '02 · 03 · 04', 'problem'],
  ['Define', 'Problem statement, hypothesis personas, principles', '02 · 05', 'strategy'],
  ['Ideate', 'Feature prioritisation, logo and interface exploration', '05 · 07', 'design'],
  ['Prototype', 'Flows, design system, mobile prototype, responsive app', '06 · 07 · 08 · 09', 'flows'],
  ['Test', 'Validation plan and honest limits. No user testing yet', '09 · 10', 'responsive'],
]
export function ProcessDiagram() {
  return (
    <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-brown/20 bg-brown/20 md:grid-cols-5" aria-label="Five-stage design thinking process">
      {proc.map(([s, d, secs, id], i) => (
        <li key={s} className="bg-ivory">
          <a href={`#${id}`} className="group block h-full p-5 transition hover:bg-sand/50">
            <span className="font-serif text-3xl text-terracotta-700">{i + 1}</span>
            <h3 className="mt-1 text-lg">{STAGES[i]}</h3>
            <p className="mt-2 text-sm leading-snug text-brown/80">{d}</p>
            <p className="mt-3 text-xs font-semibold text-matcha-700">Sections {secs}</p>
          </a>
        </li>
      ))}
    </ol>
  )
}

export function ProblemDiagram() {
  const a = ['Little or no digital-selling training', 'Hard to photograph and describe handmade work', 'Low online visibility', 'Craft story is hard to put into words']
  const c = ['Hard to tell handmade from factory-made', 'Unclear who made it', 'Thin product detail']
  const Col = ({ t, items }: { t: string; items: string[] }) => (
    <div className="rounded-xl border border-brown/20 bg-white p-5"><p className="label">{t}</p><ul className="mt-3 space-y-2">{items.map(x => <li key={x} className="border-l-2 border-terracotta-700 pl-3 text-[15px] leading-snug">{x}</li>)}</ul></div>
  )
  return (
    <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
      <Col t="Artisans face" items={a} />
      <div className="mx-auto flex flex-col items-center gap-2 text-center md:max-w-[9rem]"><ArrowDown className="md:hidden" aria-hidden="true" /><span className="rounded-full bg-matcha-700 px-4 py-3 text-sm font-semibold leading-snug text-white">A bridge: story + simple tools</span><ArrowDown className="md:hidden" aria-hidden="true" /></div>
      <Col t="Customers face" items={c} />
    </div>
  )
}

export function Flow({ steps, note }: { steps: { t: string; s?: string }[]; note?: string }) {
  return (
    <div>
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-stretch">
        {steps.map((x, i) => (
          <li key={x.t} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
            <div className="w-full flex-1 self-stretch rounded-xl border border-brown/25 bg-white p-4"><p className="font-serif text-lg leading-tight">{x.t}</p>{x.s && <p className="mt-1 text-xs text-brown/70">{x.s}</p>}</div>
            {i < steps.length - 1 && <><ArrowDown className="text-matcha-700 md:hidden" aria-hidden="true" /><ArrowRight className="hidden shrink-0 text-matcha-700 md:block" aria-hidden="true" /></>}
          </li>
        ))}
      </ol>
      {note && <p className="mt-3 text-sm text-brown/70">{note}</p>}
    </div>
  )
}

export function Sitemap() {
  const cust = [['Home', '/'], ['Explore', '/explore'], ['Product', '/product/:id'], ['Artisan', '/artisan/:id'], ['Saved', '/saved']]
  const stud = [['My profile', '/studio/profile'], ['My products', '/studio/products'], ['Add a product', '/studio/products/new'], ['Enquiries', '/studio/enquiries']]
  const Box = ({ t, items }: { t: string; items: string[][] }) => (
    <div className="rounded-xl border border-brown/20 bg-white p-5"><p className="label">{t}</p>
      <ul className="mt-3 space-y-2">{items.map(([n, r]) => <li key={r} className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-brown/10 pb-2 last:border-0"><span className="font-semibold">{n}</span><code className="text-xs text-brown/70">{r}</code></li>)}</ul></div>
  )
  return <div><p className="mb-3 rounded-full bg-matcha-700 px-5 py-2 text-center text-sm font-semibold text-white md:mx-auto md:w-fit">HaathKatha</p><div className="grid grid-cols-1 gap-4 md:grid-cols-2"><Box t="Customer site" items={cust} /><Box t="Artisan Studio (entered via “For artisans”)" items={stud} /></div></div>
}
