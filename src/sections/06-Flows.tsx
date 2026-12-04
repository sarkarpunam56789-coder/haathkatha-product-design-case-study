import Section, { H3 } from '../components/Section'
import { Flow, Sitemap } from '../components/Diagrams'
export default function Flows() {
  return (
    <Section id="flows" n="06" title="Information architecture and user flows" stages={['Prototype']}>
      <div><H3>Sitemap, as built</H3><Sitemap /></div>
      <div><H3>Customer journey</H3>
        <Flow steps={[{ t: 'Home', s: 'Two equal paths' }, { t: 'Explore', s: 'Search and filters' }, { t: 'Product details', s: 'Story, maker, materials' }, { t: 'Enquiry', s: 'Form on the product page' }]} note="The artisan profile is a side step from the product page and links back to the maker’s collection. Saved is a branch from any product card. The enquiry form sits on the product page, so the diagram shows what exists." /></div>
      <div><H3>Artisan journey</H3>
        <Flow steps={[{ t: 'Studio', s: 'Via “For artisans”' }, { t: 'My profile', s: 'Who made it' }, { t: 'Add a product', s: 'Photo, price, story' }, { t: 'My products', s: 'Availability, delete' }, { t: 'Enquiries', s: 'New and replied' }]} note="Adding a product asks for a profile first, so nobody lists work without saying who made it." /></div>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div><H3>Navigation</H3><ul className="list-disc space-y-2 pl-5 text-[16px]"><li><strong>Mobile:</strong> bottom tab bar (Home, Explore, Saved, For artisans).</li><li><strong>Tablet and desktop:</strong> top navigation with a saved-count badge.</li><li><strong>Studio:</strong> a scrollable tab row with a live count of new enquiries.</li></ul></div>
        <div><H3>Decision and known gap</H3><p className="copy text-[16px]">I kept the artisan side in its own Studio area so each audience gets a simple interface. There is no studio overview page yet: the prototype’s dashboard was folded into separate pages, and a combined overview is a candidate improvement.</p></div>
      </div>
    </Section>
  )
}
