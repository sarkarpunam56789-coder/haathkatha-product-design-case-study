import Section, { Cite, H3, Table } from '../components/Section'
const C = ({ n }: { n: number }) => <Cite n={n} />
const rows = [
  ['What it is', <>Marketplace developed by Digital India Corporation under the Ministry of Textiles <C n={4} /></>, 'Global handmade and vintage marketplace', <>A programme for artisans on Flipkart’s marketplace, launched 2019 <C n={9} /></>, <>Describes itself as a discovery and listing platform, not a marketplace <C n={8} /></>],
  ['Product discovery', <>Showcases GI-tagged and ODOP items <C n={4} /></>, <>Search ranked on keywords and listing quality <C n={6} /></>, 'Through Flipkart’s general marketplace. Samarth-specific discovery not verified', <>“Shop by State” browsing per a third-party blog <C n={10} />. Verify on site</>],
  ['Artisan storytelling', <>Factsheet highlights success stories <C n={4} />. Product-level storytelling not verified</>, <>About section encouraged: story, workspace, team <C n={7} /></>, <>Artist stories published on Flipkart’s stories site <C n={9} />. In-listing storytelling not verified</>, <>Began as a blog about artisan stories <C n={11} /></>],
  ['Seller onboarding', <>Guided onboarding for artisans, weavers and producer organisations <C n={4} /></>, <>Self-serve, supported by the Seller Handbook <C n={6} /></>, <>Onboarding, cataloguing, account management, business insights, seller support, reduced commission where eligible, warehousing <C n={9} /></>, <>Artisans create a profile and list products <C n={8} /></>],
  ['Product presentation', 'Not verified', <>Structured listing: photos, title, price, delivery, policies, description, reviews, attributes, tags, maker story <C n={6} /></>, <>Cataloguing support <C n={9} /></>, 'Not verified'],
  ['Customer trust', <>Government-backed positioning <C n={4} /></>, <>Policies, reviews and About section <C n={6} /><C n={7} /></>, <>Large-marketplace brand plus government and NGO partnerships <C n={12} /></>, <>Enquiries reach sellers via WhatsApp <C n={8} /></>],
]
const insights = [['Existing platforms already invest in artisan support and trust.', 'HaathKatha should not compete on scale.'], ['Onboarding help often depends on programmes, partners or training.', 'Onboarding friction looks real. Opportunity: a self-serve flow simple enough to need less hand-holding.'], ['Storytelling is recommended or editorial, but listing-level prominence is not verified everywhere.', 'Opportunity: make the story a core field on every product and profile.'], ['Enquiry-led contact is an established pattern.', 'AuthIndia routes enquiries through WhatsApp, so HaathKatha’s enquiry model is a pragmatic choice, not a novelty.']]
export default function Competitors() {
  return (
    <Section id="competitors" n="04" title="Competitors and key insights" stages={['Empathize', 'Define']}>
      <p className="copy">This compares what each platform’s public documentation says, accessed 3 December 2026. It is not a hands-on usability audit. “Not verified” means I found no source, not that the feature is absent.</p>
      <Table min={900} head={['', 'India Handmade', 'Etsy', 'Flipkart Samarth', 'AuthIndia']} rows={rows} />
      <div><H3>Key insights</H3><ol className="divide-y divide-brown/15 border-y border-brown/15">{insights.map(([h, d], i) => <li key={h} className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[3rem_1fr]"><span className="font-serif text-2xl text-terracotta-700">{i + 1}</span><div><p className="font-semibold">{h}</p><p className="mt-1 text-[15px] text-brown/85">{d}</p></div></li>)}</ol></div>
      <div className="border-l-4 border-matcha-700 bg-sand/40 p-5"><p className="label">Positioning, honestly</p><p className="mt-1 font-serif text-xl leading-snug">These platforms overlap with HaathKatha’s goals. HaathKatha is a small, story-first MVP exploring how simple the artisan side can be. It is not a replacement for any of them.</p></div>
    </Section>
  )
}
