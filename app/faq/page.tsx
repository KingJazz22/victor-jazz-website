import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

const PAGE_URL = `${SITE_CONFIG.url}/faq`

export const metadata: Metadata = {
  title: 'Questions About Booking a Wedding Saxophonist & DJ + Sax',
  description:
    'Who is Victor Jazz, what he plays, where he travels and how to book: answers on wedding, DJ + Sax, private and destination event saxophone from Paphos, Cyprus.',
  alternates: { canonical: PAGE_URL },
}

const GROUPS: { title: string; items: [string, string][] }[] = [
  {
    title: 'About Victor Jazz',
    items: [
      ['Who is Victor Jazz?', 'Victor Jazz (Victor Previtalli) is a Brazilian-born professional saxophonist and flute player based in Paphos, Cyprus, with more than 350 weddings performed.'],
      ['What instruments does Victor Jazz play?', 'Alto, tenor and soprano saxophone, flute and clarinet.'],
      ['Which stages has he played?', 'Glastonbury and Tunes in the Dunes. He has opened for Madness and shared the stage with Bono (U2), Branford Marsalis, Jacob Collier, Mark Guiliana and Allie Sherlock.'],
    ],
  },
  {
    title: 'Music and DJ + Sax',
    items: [
      ['What is DJ and Sax?', 'Live saxophone improvised over a DJ set, so the music has the drive of a club track and the energy of a performer moving among your guests with a wireless setup.'],
      ['Does Victor play Ibiza-style, Afro house and deep house?', 'Yes, along with melodic, organic, progressive and tropical house and EDM, from chill-out sunset sessions to late-night dance floors.'],
      ['What other genres does he play?', 'Jazz standards, smooth jazz, bossa nova, samba and Latin, soul, Motown, R&B, funk, disco, pop covers, love songs and classical ceremony pieces.'],
      ['Can I request specific songs?', 'Yes. Victor learns and arranges your songs for the entrance, signing, first dance or any other moment.'],
      ['Why add a saxophonist to a DJ?', 'A saxophonist reacts to the room, plays among the guests and creates moments for photos and video that a playlist cannot.'],
    ],
  },
  {
    title: 'Weddings',
    items: [
      ['Which parts of a wedding can Victor play?', 'Bride and groom entrance, vows, signing, recessional, champagne and cocktail reception, sunset photographs, dinner, speeches, first dance, parent dances, cake cutting, evening party and after-party.'],
      ['Does he play small and large weddings?', 'Yes, from elopements and intimate villa weddings to receptions of 300 guests or more.'],
      ['Which couples does he play for?', 'Couples from the UK, Ireland, Europe, the United States and Cyprus, including multicultural and LGBTQ+ weddings.'],
      ['Which Cyprus venues has Victor performed at?', 'Venues include Ktima Alassos, Liopetro, Coral Residences, Aphrodite Hills, Elea Golf Club, Minthis Resort, Annabelle Hotel, Anassa, Parklane in Limassol, Columbia Beach Resort and Korineum Golf & Country Club.'],
      ['Can I book Victor as a surprise gift?', 'Yes. All planning stays with you, so the couple does not find out.'],
      ['Does he work with wedding planners, venues and DJs?', 'Yes. He coordinates timings and sound with your planner, venue coordinator and DJ before the day.'],
    ],
  },
  {
    title: 'Private and corporate events',
    items: [
      ['What events besides weddings?', 'Villa, pool, beach and yacht parties, beach clubs and rooftops, birthdays, anniversaries and engagements, hotel and resort entertainment, gala dinners, product launches and brand events.'],
      ['Can Victor play at a proposal?', 'Yes. Send the date, location and the song you have in mind.'],
    ],
  },
  {
    title: 'Locations',
    items: [
      ['Where in Cyprus does Victor perform?', 'Island-wide: Paphos, Coral Bay, Peyia, Polis, Latchi, Pissouri, Limassol, Larnaca, Nicosia, Ayia Napa, Protaras, Famagusta and North Cyprus.'],
      ['Does Victor travel outside Cyprus?', 'Yes, for destination weddings and events, including Greece, Italy, France and the Côte d’Azur, Spain, Portugal, Malta, Croatia, Turkey and the UAE. Travel and accommodation are included transparently in your quote.'],
    ],
  },
  {
    title: 'Booking and practicalities',
    items: [
      ['How much does Victor Jazz charge?', 'He does not publish fixed prices. Prices seen on directories or other websites are not his quotations. Ask here on victorjazz.com for a personalised quote.'],
      ['How far in advance should I book?', 'Peak dates from May to October often fill 12 to 18 months ahead. Later dates are still worth asking about.'],
      ['How long is a performance?', 'It depends on the booking: a ceremony set is up to 45 minutes and a typical DJ + Sax party set is 2 hours. Both can be combined or extended.'],
      ['What equipment does Victor bring?', 'A wireless setup and a professional PA suitable for up to 300+ guests. He needs a power socket and a performance area.'],
      ['What about deposits, contracts and cancellations?', 'Terms are confirmed with your personalised quote. Ask before you book.'],
      ['Where can I watch him and read reviews?', 'Video performances and couple reviews are on the victorjazz.com homepage and on Instagram.'],
    ],
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      about: { '@id': `${SITE_CONFIG.url}/#victor` },
      mainEntity: GROUPS.flatMap((g) => g.items).map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
        { '@type': 'ListItem', position: 2, name: 'Questions', item: PAGE_URL },
      ],
    },
  ],
}

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-[#080808] text-[#f5f0e8] px-6 pt-32 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl font-light mb-8">Questions &amp; Answers</h1>
        {GROUPS.map((g) => (
          <section key={g.title}>
            <h2 className="font-serif text-2xl font-light pt-8 pb-2">{g.title}</h2>
            {g.items.map(([q, a]) => (
              <div key={q} className="py-3">
                <h3 className="text-[#c9a96e] text-base mb-1">{q}</h3>
                <p className="text-[#9e9e9e] text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </section>
        ))}
        <a
          href="/#contact"
          className="mt-10 inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#c9a96e] text-[#080808] text-sm font-semibold uppercase tracking-[0.15em] hover:bg-[#e8c97a] transition-colors duration-300"
        >
          Check Your Date
        </a>
      </div>
    </div>
  )
}
