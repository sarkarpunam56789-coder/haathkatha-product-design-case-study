import { ArrowUpRight } from 'lucide-react'
import Section, { H3 } from '../components/Section'
import { GITHUB_URL, LIVE_URL, PORTFOLIO_URL } from '../lib/links'
const UL = ({ items }: { items: string[] }) => <ul className="list-disc space-y-2 pl-5 text-[16px]">{items.map(i => <li key={i}>{i}</li>)}</ul>
export default function Learnings() {
  return (
    <Section id="learnings" n="10" title="Learnings, impact and future opportunities" stages={['Test']}>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div><H3>What I delivered</H3><UL items={['A responsive front-end MVP with a customer experience and an artisan studio.', 'Discovery with search and filters, plus product storytelling.', 'Enquiry interactions from customer form to artisan inbox.', 'A reusable component set and a documented design system.']} /></div>
        <div><H3>Impact, honestly</H3><p className="copy text-[16px]">The impact so far is a working, documented MVP. I have no user or business metrics, and I am not claiming any.</p></div>
      </div>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div><H3>Key design challenges</H3><UL items={['Designing for low digital confidence without talking down to people.', 'Foregrounding the maker’s story without inventing real people, hence the Demo labels.', 'Making warm brand colours accessible.', 'Adapting layouts for each screen size instead of shrinking one.', 'Staying honest about scope with no backend.']} /></div>
        <div><H3>Important product decisions</H3><UL items={['Enquiry instead of checkout: payments need a backend, and a cautious first-time buyer may prefer to ask first.', 'A separate Studio area so each audience gets a simple interface.', 'Story as a required product field.', 'Honest labelling of anything unavailable or demo.']} /></div>
      </div>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div><H3>What I learned</H3><UL items={['Brand colours need accessible extensions before they work for text.', 'Empty, error and success states matter as much as the main screen.', 'Photography carries trust. Placeholders showed how much of the product’s credibility rests on real images.', 'Real research would change my priorities, and I have not yet done it.']} /></div>
        <div><H3>What I would improve</H3><UL items={['Test with real artisans and customers first.', 'Add a studio overview and product editing.', 'Replace all illustrative imagery with licensed or owned photography.']} /></div>
      </div>
      <div><H3>Future opportunities</H3><div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{['Regional language support and voice-assisted descriptions', 'Guided artisan onboarding', 'Payment and order management, and shipping integration', 'Photography guidance for first-time listers'].map(x => <p key={x} className="border-l-2 border-terracotta-700 pl-3 text-[16px]">{x}</p>)}</div></div>
      <div className="space-y-3 text-sm leading-relaxed text-brown/80">
        <p><strong>Contribution.</strong> I led the product concept, problem framing, product direction, user journeys, feature decisions, visual direction and design choices, and reviewed the final product. AI tools assisted with early prototyping and parts of the front-end development.</p>
        <p><strong>Imagery note.</strong> Photographs in the product are illustrative imagery. They do not show HaathKatha users or participating artisans, and they are not testimonials.</p></div>
      <div className="rounded-2xl bg-brown p-8 text-ivory md:p-12">
        <p className="font-serif text-3xl leading-tight md:text-4xl">HaathKatha is a first step toward a bigger question: how can a platform make a maker’s hands, place and story as visible as the thing they made?</p>
        <p className="mt-4 text-lg text-ivory/80">The honest next step is to ask real artisans.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{[['View live project', LIVE_URL, true], ['GitHub repository', GITHUB_URL, false], ['My portfolio', PORTFOLIO_URL, false]].map(([t, u, p]) => <a key={t as string} href={u as string} target="_blank" rel="noopener noreferrer" className={`btn ${p ? 'bg-ivory text-brown hover:bg-sand' : 'border-2 border-ivory/40 text-ivory hover:border-ivory'}`}>{t as string} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>)}</div></div>
    </Section>
  )
}
