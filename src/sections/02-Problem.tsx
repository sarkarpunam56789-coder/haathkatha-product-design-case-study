import Section, { Cite, H3, Tag } from '../components/Section'
import { ProblemDiagram } from '../components/Diagrams'
const art = [['Digital selling barriers', 'In a Digital Empowerment Foundation survey of 2,000+ handicraft workers, only about 20% had any training in digital selling. Device access, language and confidence also hold artisans back.', 1, 'Secondary research'], ['Showing handmade work well', 'Etsy’s own guidance leans heavily on photography, recommending photos of at least 2000 pixels. Some platforms exist mainly to supply photography and description support.', 6, 'Secondary research'], ['Limited online visibility', 'The 2019-20 Handloom Census puts online at about 0.2% of handloom weavers’ sales.', 1, 'Secondary research'], ['Communicating the craft story', 'Etsy encourages sellers to share story, workspace and process because it builds trust. Writing that story is extra work for someone unsure about digital tools.', 7, 'Assumption']] as const
const cus = [['Finding authentic handmade products', 'Online buyers need to be able to tell handmade from factory-made.', 1, 'Secondary research'], ['Understanding who made it', 'Platforms that foreground artisan stories suggest the maker matters. I assume it affects confidence to enquire.', 4, 'Assumption'], ['Finding meaningful product detail', 'Materials, region and time taken are what I expected buyers to want before enquiring.', 0, 'Assumption']] as const
const List = ({ t, items }: { t: string; items: typeof art | typeof cus }) => (
  <div><H3>{t}</H3><ul className="divide-y divide-brown/15 border-y border-brown/15">{items.map(([h, d, s, k]) => <li key={h} className="py-4"><div className="flex flex-wrap items-center gap-2"><p className="font-semibold">{h}</p><Tag kind={k} /></div><p className="mt-1 text-[15px] leading-relaxed text-brown/85">{d}{s > 0 && <> <Cite n={s} /></>}</p></li>)}</ul></div>
)
export default function Problem() {
  return (
    <Section id="problem" n="02" title="The problem" stages={['Empathize', 'Define']}>
      <p className="font-serif text-2xl leading-snug md:text-3xl">Traditional artisans lack simple ways to present their work and stories online without digital skills they may not have. Customers who want authentic handmade crafts struggle to learn who made a piece and why it matters.</p>
      <ProblemDiagram />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2"><List t="Artisan challenges" items={art} /><List t="Customer challenges" items={cus} /></div>
      <div><H3>How might we…</H3><ul className="space-y-2 text-[17px]"><li>…let an artisan list a product and tell its story with as little typing and jargon as possible?</li><li>…make the maker as visible as the product?</li><li>…give customers enough confidence to enquire without a payment system?</li></ul></div>
    </Section>
  )
}
