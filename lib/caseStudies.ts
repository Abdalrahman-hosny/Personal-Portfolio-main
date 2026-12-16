export type CaseStudy = {
  slug: string
  title: string
  subtitle: string
  status: 'live' | 'demo'
  statusNote: string
  year: string
  role: string
  stack: string[]
  image: string
  mark?: string
  liveUrl?: string
  repoUrl?: string
  problem: string
  built: string[]
  notes: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ahgzly',
    title: 'احجزلي — Ahgzly',
    subtitle: 'Football pitch booking for Fayoum, Beni Suef and Minya',
    status: 'live',
    statusNote: 'Live product. Payments run in Paymob test mode, so no money is collected.',
    year: '2026',
    role: 'Project scope: front end, API routes, database',
    stack: ['Next.js', 'React', 'PostgreSQL', 'Tailwind CSS', 'Paymob'],
    image: '/projects/malaeb.png',
    liveUrl: 'https://ahgzly-malaeb.vercel.app',
    problem:
      'Pitch owners take bookings by phone and lose slots to double bookings. Players need to see what is actually free tonight, in their own markaz, without calling anyone.',
    built: [
      'Booking flow that walks governorate → markaz → pitch → start time and duration, with server-side conflict checks so two people cannot take the same slot.',
      'Admin dashboard where the owner manages pitches, prices and per-page SEO, plus owner accounts that only see their own pitch bookings once approved.',
      'Weekly recurring bookings with a personal confirmation link per week, released automatically if the player does not confirm in time.',
      'Card and wallet checkout through Paymob, labelled as a test until production keys exist, with a "pay at the pitch" fallback.',
    ],
    notes: [
      'The hard part was time: 30-minute granularity with 1.5 and 2 hour bookings meant availability had to be computed from durations, not fixed slots.',
      'Seed data covers 22 marakez and 66 pitches so the flow can be reviewed end to end without a real club.',
    ],
  },
  {
    slug: 'masar',
    title: 'مسار — Masar',
    subtitle: 'Full-stack learning platform for preparatory and secondary students',
    status: 'live',
    statusNote:
      'Live at m-asar.vercel.app with a seeded demo database. Demo accounts only, no real student data.',
    year: '2026',
    role: 'Project scope: pages, server actions, database schema, seed data, sessions and roles',
    stack: ['Next.js', 'React', 'TypeScript', 'SQLite', 'Tailwind CSS'],
    image: '/projects/masar.png',
    mark: '/projects/masar-mark.svg',
    liveUrl: 'https://m-asar.vercel.app',
    repoUrl: 'https://github.com/Abdalrahman-hosny/masar',
    problem:
      'School-age students get a folder of files, not a course: no order, no way to tell what is finished, and nothing that shows a teacher where the class actually is.',
    built: [
      'Six grades from preparatory 1 to secondary 3, 27 subjects and 162 lessons organised into units, held in a SQLite database rather than hardcoded arrays.',
      'Lesson pages with previous and next navigation and a completion action, plus a quiz after key lessons that is graded on the server and returns a per-question review with explanations.',
      'A student dashboard with per-subject progress, the next lesson to open, recent attempts and subject announcements.',
      'A teacher dashboard with their subjects and a roster of completed lessons, quiz counts and averages, and an editor that publishes or hides lessons and adds quiz questions.',
      'Cookie sessions with scrypt-hashed passwords and three seeded roles; guest sessions store progress under that session only.',
    ],
    notes: [
      'Grading never happens in the browser: the quiz posts answers to a route handler that scores them against the database and writes the attempt.',
      'Data layer is SQLite in development and a hosted libSQL database in production, behind one query layer, so the same code runs in both places.',
      'Content is seeded, so a reviewer sees the same lessons and the same progress state on every run; npm run db:reset rebuilds it.',
      'Deliberately a different visual language from the other projects: warm paper, forest green, ruled tables and tabular numerals, with one motion vocabulary that respects prefers-reduced-motion.',
    ],
  },
  {
    slug: 'taraddod',
    title: 'تَرَدُّد — Taraddod',
    subtitle: 'Arabic-first storefront and admin console for desk and audio gear',
    status: 'live',
    statusNote:
      'Live at trdd.vercel.app with a seeded demo catalogue. Checkout is simulated (دفع تجريبي): no payment provider is connected and no money moves.',
    year: '2026',
    role: 'Project scope: storefront, cart and checkout, admin console, database schema, seed data, sessions and validation',
    stack: ['Next.js', 'React', 'TypeScript', 'SQLite', 'Tailwind CSS', 'zod'],
    image: '/projects/taraddod.png',
    mark: '/projects/taraddod-mark.svg',
    liveUrl: 'https://trdd.vercel.app',
    repoUrl: 'https://github.com/Abdalrahman-hosny/taraddod',
    problem:
      'Small Egyptian shops sell through DMs: no stock count, no order history, and no way to tell a paid order from a cancelled one. The project is a complete loop from catalogue to fulfilment, in Arabic and right to left.',
    built: [
      'Storefront with server-side filtering, search, sort and pagination over 199 products in 10 categories, per-variant stock, product pages, wishlist and account order history.',
      'Cart with coupons and a free-shipping meter, checkout across Egypt\'s 27 governorates, a simulated card payment step, order confirmation with a status timeline and order tracking.',
      'Admin console with KPIs and a 14-day chart, low-stock and top-product lists, order handling with guarded status transitions, product create and edit with per-variant stock, coupons and customers.',
      '19 route handlers with zod validation, scrypt passwords and HttpOnly session cookies, Origin checks on mutations and a login rate limit.',
      'Order creation runs in a transaction with a stock decrement and oversell protection; cancelling an order restores stock; products are archived rather than deleted.',
    ],
    notes: [
      'Payment is simulated end to end and no payment provider is connected; the checkout screen says so in Arabic before the payment step.',
      'Data layer is SQLite in development and a hosted libSQL database in production, so stock and orders survive a redeploy.',
      'Verified with 52 API assertions and 23 headless-browser assertions, and a clean production build.',
      'Design is a deliberate third language: near-white paper, black 1px rules, a brutalist grid, chartreuse and cobalt accents and self-hosted Arabic fonts; the product photography is real licensed photographs; motion collapses under prefers-reduced-motion.',
    ],
  },
  {
    slug: 'thanweya-store',
    title: 'Thanweya Store',
    subtitle: 'Educational e-commerce for secondary-school books',
    status: 'live',
    statusNote: 'Live store at thanwiastore.com.',
    year: '2025',
    role: 'Project scope: front end',
    stack: ['React', 'JavaScript', 'Bootstrap'],
    image: '/projects/thanweya.png',
    liveUrl: 'https://thanwiastore.com',
    problem: 'Books and study packs were being sold through messages, with no catalogue and no cart.',
    built: [
      'Arabic storefront with product catalogue, cart flow and a checkout path tuned for a phone-first audience.',
      'Teacher-code discount flow for schools and tutors.',
      'Responsive RTL layout built on Bootstrap components, with a dark presentation for product pages.',
    ],
    notes: ['Bootstrap kept the build light for a small store while still allowing custom product presentation.'],
  },
]

export const bySlug = (slug: string) => caseStudies.find((c) => c.slug === slug)
