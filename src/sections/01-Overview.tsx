import { ExternalLink } from 'lucide-react'
import Placeholder from '../components/Placeholder'
import { LiveButton } from '../components/Header'
import { ProcessDiagram } from '../components/Diagrams'
import { H3 } from '../components/Section'
import { GITHUB_URL } from '../lib/links'
const facts = [['Role', 'Product Designer / UI/UX Designer'], ['Project type', 'Self-initiated'], ['Platform', 'Responsive web application'], ['Timeline', '1 week'], ['Status', 'Front-end MVP, demo data']]
const deliverables = ['Secondary research synthesis and competitor analysis', 'Two provisional personas, principles and MVP prioritisation', 'Information architecture and user flows', 'Design system: colour, type, components, accessibility', 'Interactive 8-screen mobile prototype', 'Responsive web app: customer experience and artisan studio', 'Product documentation']
export default function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-h" className="reveal scroll-mt-20 py-14 md:py-24">
      <p className="label">01 · Project overview · Product design case study</p>
      <div className="mt-6 grid items-end gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <h1 id="overview-h" className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[5.25rem]">Every hand has <span className="italic text-terracotta-700">a story.</span></h1>
          <p className="mt-6 max-w-xl font-serif text-xl leading-snug text-brown/90 md:text-2xl">HaathKatha is a responsive web platform that helps traditional Indian artisans share their craft and the stories behind it, and helps customers find out who made what they buy.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3"><LiveButton className="!min-h-[56px] !px-8 text-lg" /><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View on GitHub <ExternalLink size={16} aria-hidden="true" /></a></div>
        </div>
        <Placeholder name="01-home-desktop" label="Screenshot: HaathKatha home page (desktop)" ratio="aspect-[4/3]" className="lg:col-span-5 lg:translate-y-6" />
      </div>
      <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-brown/20 py-6 md:grid-cols-5">{facts.map(([k, v]) => <div key={k}><dt className="label">{k}</dt><dd className="mt-1 font-semibold leading-snug">{v}</dd></div>)}</dl>
      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <p className="copy">India’s handmade crafts carry generations of skill. Online, that skill often disappears behind a product photo and a price. HaathKatha is my attempt to put the maker back into the picture.</p>
          <p className="copy">I designed it for two people at once: the artisan who may be new to digital tools, and the customer who wants something genuinely handmade and wants to know where it came from.</p>
          <p className="copy">In one week I took it from problem framing to a working, responsive front-end MVP, following the five stages of Design Thinking.</p>
          <div className="border-l-4 border-matcha-700 bg-sand/40 p-5"><p className="label">The problem in one line</p><p className="mt-1 font-serif text-xl leading-snug">Artisans have few simple ways to show their work and story online, and customers struggle to learn who made a piece and why it matters.</p></div>
          <div><p className="label">Vision</p><p className="copy mt-1">Make traditional crafts easier to discover, and let each maker’s story travel with their work.</p></div>
        </div>
        <div className="min-w-0 lg:col-span-5"><H3>Key deliverables</H3><ul className="space-y-2">{deliverables.map(d => <li key={d} className="border-b border-brown/10 pb-2 text-[15px]">{d}</li>)}</ul>
          <p className="mt-6 rounded-lg border border-terracotta-700/40 p-4 text-sm leading-snug"><strong>Honest status.</strong> Front-end MVP with demo data. No backend, login or payment. Not yet tested with real artisans or customers.</p></div>
      </div>
      <div className="mt-16"><p className="label mb-3">The process: five stages of Design Thinking</p><ProcessDiagram /></div>
    </section>
  )
}
