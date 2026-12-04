import Section from '../components/Section'
import Placeholder from '../components/Placeholder'
const screens = [
  ['01-home-desktop', 'Home', '/', 'Introduces the brand and offers two equal paths.', 'People do not know where to start.', 'Two equal buttons (Discover crafts, I’m an artisan). Featured items are available ones only. Artisans are tagged Demo profiles.', 'Category tiles open a pre-filtered Explore. Save heart on cards.'],
  ['02-explore-desktop', 'Explore', '/explore', 'Browse and search all crafts.', 'Finding a relevant craft quickly.', 'Search, craft and region chips, availability checkbox and sort sit together. A live result count keeps people oriented.', 'Chips toggle on and off. Clear filters.'],
  ['03-explore-filtered-desktop', 'Explore with filters', '/explore?category=…', 'Shows narrowed results and the empty state.', 'Filters that silently return nothing.', 'Filters live in the URL so a result can be shared. A friendly empty message suggests next steps.', 'Combine craft, region, availability and sort.'],
  ['04-product-desktop', 'Product detail', '/product/:id', 'Gives the story, maker and materials, then lets the customer ask.', 'A faceless product page.', 'Story and maker come before specs. Availability is a clear tag. A note says online payment is not available yet.', 'Gallery thumbnails. Save. Inline enquiry form with validation.'],
  ['05-artisan-desktop', 'Artisan profile', '/artisan/:id', 'Shows who is behind the work.', 'Not knowing the maker.', 'Portrait, place, speciality and story lead. The collection follows.', 'Browse the maker’s products.'],
  ['06-saved-desktop', 'Saved', '/saved', 'Keeps favourites for comparison.', 'Losing track of options.', 'Same cards as everywhere. A helpful empty state sends people back to explore.', 'Remove with the heart.'],
  ['07-studio-profile-desktop', 'Studio profile', '/studio/profile', 'The artisan introduces themselves.', 'Not knowing what to write.', 'Plain labels, hints with examples, optional photo, errors beside the field.', 'Save, then links to add a product or view the public page.'],
  ['08-add-product-desktop', 'Add a product', '/studio/products/new', 'Lists a product with a photo and story.', 'Long, intimidating forms.', 'One short form. Photo preview. A profile is required first.', 'Photo upload, validation, publish.'],
  ['09-my-products-desktop', 'My products', '/studio/products', 'Manages listings.', 'No control after publishing.', 'Big visible buttons. Confirmation before deleting.', 'Mark available or unavailable, delete.'],
  ['10-enquiries-desktop', 'Enquiries', '/studio/enquiries', 'Shows who has asked what.', 'Enquiries with nowhere to go.', 'New and Replied status. A demo note explains scope honestly.', 'Mark as replied.'],
]
export default function Solution() {
  return (
    <Section id="solution" n="08" title="The final solution" stages={['Prototype']}>
      <p className="copy">Ten screens from the working web app, in the order a customer and then an artisan meet them. A studio overview, product editing and voice input are not built, so they are not shown.</p>
      <ol className="space-y-16">
        {screens.map(([n, t, r, purpose, problem, ux, inter], i) => (
          <li key={n} className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-10">
            <Placeholder name={n} label={`Screenshot: ${t}`} className={i % 2 ? 'md:order-2' : ''} />
            <div><p className="font-serif text-4xl text-terracotta-700">{String(i + 1).padStart(2, '0')}</p><h3 className="text-2xl">{t}</h3><code className="text-xs text-brown/70">{r}</code>
              <dl className="mt-4 space-y-3 text-[15px] leading-snug">{[['Purpose', purpose], ['Problem it addresses', problem], ['Key UX decisions', ux], ['Key interactions', inter]].map(([k, v]) => <div key={k}><dt className="text-xs font-semibold uppercase tracking-wider text-brown/70">{k}</dt><dd className="mt-0.5">{v}</dd></div>)}</dl></div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
