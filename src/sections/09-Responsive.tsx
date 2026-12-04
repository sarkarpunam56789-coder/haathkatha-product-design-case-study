import Section, { H3, Table } from '../components/Section'
import Placeholder from '../components/Placeholder'
const Trio = ({ p, t }: { p: string; t: string }) => (
  <div className="grid grid-cols-2 items-end gap-4 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,.7fr)] sm:gap-5">
    <Placeholder name={`${p}-desktop`} label={`${t}: desktop`} ratio="aspect-[16/11]" className="col-span-2 sm:col-span-1" />
    <Placeholder name={`${p}-tablet`} label={`${t}: tablet`} ratio="aspect-[3/4]" frame="phone" />
    <Placeholder name={`${p}-mobile`} label={`${t}: mobile`} ratio="aspect-[9/19]" frame="phone" />
  </div>
)
export default function Responsive() {
  return (
    <Section id="responsive" n="09" title="Responsive experience and product validation" stages={['Prototype', 'Test']}>
      <div className="space-y-6"><Trio p="01-home" t="Home" /><Trio p="04-product" t="Product" /></div>
      <Table min={680} head={['', 'Mobile (under 768px)', 'Tablet (768 to 1023px)', 'Desktop (1024px and up)']} rows={[['Navigation', 'Bottom tab bar', 'Top navigation', 'Top navigation'], ['Product grid', '2 columns', '3 columns', '4 columns'], ['Product page', 'Single column, story first', 'Single column', 'Two columns, sticky image'], ['Filters', 'Wrapping chips', 'Wrapping chips', 'Wrapping chips'], ['Studio', 'Scrollable tab row', 'Scrollable tab row', 'Scrollable tab row']]} />
      <p className="copy">Inputs are 48px, chips 44px and tab targets 60px. On small screens the order is title, price, availability, maker, story, materials, then the enquiry form.</p>
      <div><H3>Implementation status</H3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">{[['Implemented in the MVP', 'Browse, search, filters, sort. Product and artisan pages. Favourites. Enquiry form with validation. Studio profile. Add, manage and delete products. Enquiry inbox. Responsive layouts. Demo labelling.'], ['Needs a backend', 'Accounts and login. Payments and orders. Cloud image upload. Real enquiry delivery by email, SMS or WhatsApp. Data shared across devices. Moderation. Following artisans.'], ['Needs usability testing', 'Whether artisans can create a profile and list a product unaided. Whether filters are understood. Whether customers feel confident enquiring. Whether story and trust cues work. Language needs.']].map(([t, d]) => <div key={t} className="rounded-xl border border-brown/20 bg-white p-5"><h4 className="text-lg">{t}</h4><p className="mt-2 text-[15px] leading-relaxed text-brown/85">{d}</p></div>)}</div></div>
      <div><H3>Validation plan</H3><p className="copy mb-4">Nothing below has been run. It is what I would do next.</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div><p className="label mb-2">Tasks</p><ul className="list-disc space-y-1.5 pl-5 text-[15px]"><li><strong>Artisan:</strong> create a profile, add a product with photo and story, mark it unavailable, find an enquiry.</li><li><strong>Customer:</strong> find a handmade item by craft and region, read the maker’s story, send an enquiry.</li></ul></div>
          <div><p className="label mb-2">Metrics</p><ul className="list-disc space-y-1.5 pl-5 text-[15px]"><li>Product-listing completion rate</li><li>Enquiry completion rate</li><li>Task success rate</li><li>Time to complete each task</li><li>Errors and assistance needed</li></ul></div></div>
        <p className="mt-4 text-[15px]"><strong>Checks not yet run:</strong> automated accessibility audit, screen-reader pass and real-device testing.</p>
        <p className="mt-4 rounded-lg border border-terracotta-700/40 p-4 font-semibold">Results so far: none. I have not yet tested HaathKatha with real artisans or customers.</p></div>
    </Section>
  )
}
