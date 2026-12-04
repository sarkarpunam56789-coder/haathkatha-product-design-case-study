import Section, { Cite, H3 } from '../components/Section'
const findings = [
  ['Online selling is still very small.', <>The Handloom Census 2019-20 puts online at 0.2% of weavers’ sales, and a separate survey reports under 1% of handloom weavers and craftspersons sell online. <Cite n={1} /></>],
  ['A skills gap, and an appetite to close it.', <>About 20% of artisans surveyed had digital-selling training, yet over 90% were interested in learning social media marketing. <Cite n={1} /></>],
  ['Literacy, devices and language all matter.', <>The same article names limited digital literacy, inaccessible devices, language barriers and low confidence. <Cite n={1} /></>],
  ['Income is under pressure.', <>66% of handloom weavers earned under INR 5,000 a month in the 2019-20 census, as reported by the authors. <Cite n={1} /></>],
  ['Buyers need help recognising handmade.', <>Consumer awareness and authenticity markers are called out as important. <Cite n={1} /></>],
  ['Voice and language support is an identified opportunity.', <>The authors suggest voice-based and language-support technology could ease digitisation for artisans. <Cite n={1} /></>],
  ['Qualitative studies point the same way.', <>A 2023 study examines barriers and drivers of digital entrepreneurship in Indian handicrafts <Cite n={2} />. A study of ten women Kashida embroidery artisans in Rajasthan found limited digital literacy and generational gaps <Cite n={3} />. The sample is small, so I treat it as illustrative.</>],
]
const sources = [
  ['Parul Gupta and Abhishek Modi (Sattva Knowledge Institute), “Indian artisans are still missing from e-commerce platforms”, India Development Review, 13 Jan 2023.', 'https://idronline.org/article/ecosystem-development/indian-artisans-are-still-missing-from-e-commerce-platforms/'],
  ['Digital and innovative entrepreneurship in the Indian handicraft sector, Journal of Innovation and Entrepreneurship, 2023.', 'https://link.springer.com/content/pdf/10.1186/s13731-023-00337-5.pdf'],
  ['Exploring the digital spaces of women artisans in Kashida crafts, Thar Desert of western Rajasthan.', 'https://www.ebsco.com/articles/science/961786e9-f6f6-52e3-8209-28df0387bddb/exploring-the-digital-spaces-of-women-artisans-in-kashida-crafts-case-stories-from-thar-desert-of-western-rajasthan'],
  ['India Handmade: Digital India page and PIB factsheet.', 'https://pib.gov.in/FactsheetDetails.aspx?Id=150719'],
  ['Background only, not cited in text: Inderscience article on factors affecting artisans’ digital adoption.', 'https://inderscience.com/filter.php?aid=140829'],
  ['Etsy Seller Handbook, “The Anatomy of a Well-Crafted Etsy Listing”.', 'https://www.etsy.com/seller-handbook/article/1347574487014'],
  ['Etsy Seller Handbook, tips for getting featured (About section guidance).', 'https://www.etsy.com/seller-handbook/article/tips-for-getting-featured-on-etsy/44104253845'],
  ['AuthIndia, About us.', 'https://www.authindia.com/about-us'],
  ['Flipkart Stories, Samarth launch, 31 July 2019.', 'https://stories.flipkart.com/flipkart-samarth-indian-artisans-weavers-craftsmen'],
  ['Ginesys, “7 best marketplaces in India to sell handmade items” (third-party blog).', 'https://www.ginesys.in/blog/7-best-marketplaces-in-india-to-sell-handmade-items'],
  ['YourStory, “Six marketplaces empowering artisans across India”.', 'https://yourstory.com/smbstory/six-marketplaces-empowering-artisans-across-india'],
  ['PIB, Flipkart Samarth MoU with the Ministry of Rural Development, 2 Nov 2021.', 'https://pib.gov.in/PressReleasePage.aspx?PRID=1768894'],
]
export default function Research() {
  return (
    <Section id="research" n="03" title="Research and discovery" stages={['Empathize']}>
      <p className="rounded-lg border border-terracotta-700/40 p-4 font-semibold leading-snug">Secondary research only. I did not interview artisans or customers.</p>
      <ol className="divide-y divide-brown/15 border-y border-brown/15">{findings.map(([h, d], i) => <li key={i} className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[3rem_1fr]"><span className="font-serif text-2xl text-terracotta-700">{i + 1}</span><div><p className="font-semibold">{h}</p><p className="mt-1 text-[15px] leading-relaxed text-brown/85">{d}</p></div></li>)}</ol>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div><H3>What I took from it</H3><ul className="list-disc space-y-2 pl-5"><li>Keep forms short, plain-language and step by step.</li><li>Reduce typing wherever possible.</li><li>Make the story a first-class field.</li><li>Show handmade cues: materials, maker, region.</li><li>Design phone-first with large touch targets.</li></ul></div>
        <div><H3>Assumptions, not yet tested</H3><ul className="list-disc space-y-2 pl-5"><li>Artisans prefer large, obvious actions over dense interfaces.</li><li>Voice input would help artisans describe their work (not built).</li><li>Customers weigh the maker’s story before enquiring.</li><li>An enquiry feels safer than a checkout for a first-time artisan and a cautious buyer.</li><li>Most artisans would start on a phone.</li></ul></div>
      </div>
      <p className="copy"><strong>Limits.</strong> Most figures date from 2019 to 2023 and reach me second-hand through one article. They are national, not specific to any one region or craft.</p>
      <div><H3>Sources</H3><p className="mb-3 text-sm text-brown/70">All accessed 3 December 2026.</p>
        <ol className="space-y-3 text-sm">{sources.map(([t, u], i) => <li key={u} id={`s${i + 1}`} className="scroll-mt-24 grid grid-cols-[2.5rem_1fr] gap-1"><span className="font-semibold text-terracotta-700">S{i + 1}</span><span>{t} <a href={u} target="_blank" rel="noopener noreferrer" className="break-all underline">{u}</a></span></li>)}</ol></div>
    </Section>
  )
}
