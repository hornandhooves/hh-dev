// All editable site content lives here.
export const company = {
  name: 'Horn & Hooves',
  tagline: 'Made in Texas. Built for what’s next.',
  // Taken from the old Horn & Hooves site. CONFIRM this inbox works before launch.
  email: 'elena@hornandhooves.com',
  // Public address of the site, e.g. 'https://www.yourdomain.com'. Needed for link previews.
  url: '',
}

export const services = [
  {
    id: 'brand', name: 'Brand',
    summary: 'Work out what you stand for and how you look saying it.',
    text: 'For a new business, or one that has outgrown how it presents itself. We help you say clearly who you serve and why they should pick you, then give that a look you can use everywhere.',
    deliverables: [
      ['Positioning', 'A short, plain statement of who you are for and what sets you apart.'],
      ['Identity', 'Logo, colors and type that work on a sign, a phone and a menu.'],
      ['Brand foundations', 'A simple guide so everything you make afterwards matches.'],
    ],
  },
  {
    id: 'product', name: 'Product',
    summary: 'Decide what to build, and try it before paying to build it.',
    text: 'For an idea or a business problem that needs shaping. We work out what your customers need to do, draw the screens and let you click through them while changes are still cheap.',
    deliverables: [
      ['Product strategy', 'What goes in the first release and what can wait.'],
      ['UX and UI design', 'Every screen, laid out so people know what to do next.'],
      ['Prototype', 'A clickable version you can show customers or partners.'],
    ],
  },
  {
    id: 'engineering', name: 'Engineering',
    summary: 'Build the website or app and put it in front of people.',
    text: 'For when you know what you need and want it built properly. We write the software, connect the services you already rely on and get it live.',
    deliverables: [
      ['Websites', 'Fast sites that explain your business and bring in inquiries or bookings.'],
      ['Interactive websites', '3D scenes and motion that respond to visitors, built to stay usable on phones.'],
      ['Web and mobile apps', 'Accounts, payments, scheduling and the other things your customers do.'],
      ['MVPs and custom software', 'A focused first version, or a tool shaped around how you work, including AI and automation where they save real time.'],
    ],
  },
]

export const engagements = [
  ['One focused need', 'A website, an identity or a prototype, with a clear start and finish.'],
  ['End to end', 'Brand, product and engineering together, so nothing gets lost between one team and the next.'],
]

export const steps = [
  ['Talk', 'You tell us about the business and the problem. We say honestly whether we are a good fit.'],
  ['Scope', 'We write down what we will make first, what it costs and how long we expect it to take.'],
  ['Design and build', 'You see work in progress and give feedback while it can still change things.'],
  ['Launch', 'We put it live, walk you through it and agree on any help you want afterwards.'],
]

export const focus = ['Hospitality', 'Wellness', 'Events', 'Local experiences']

// To add a case study, copy an entry. `kind` keeps client work and our own ventures clearly apart.
export const projects = [
  {
    id: 'maris', name: 'Mari’s Balloon Bar', kind: 'Client project', status: 'Completed',
    summary: 'Brand identity and a React website for a balloon decor and event styling business in Austin, Texas.',
    scope: ['Brand identity', 'React website'],
    detail: 'The site shows the business’s balloon installations, backdrops and rentals, and gives visitors a way to check availability.',
    image: '/images/maris-balloon-bar.webp', width: 1400, height: 747,
    alt: 'Mari’s Balloon Bar home page with a pink, lilac and yellow balloon arch',
    link: ['Visit marisballoonbar.com', 'https://marisballoonbar.com/'],
  },
  {
    id: 'kinlo', name: 'Kinlo', kind: 'Our own venture', status: 'In development, not yet released',
    summary: 'A community and events app that helps people find local experiences and meet each other, preparing to launch in Tulum, Mexico.',
    scope: ['Product strategy', 'UX and UI design', 'Mobile and web development'],
    detail: 'We are building Kinlo ourselves, including event creation, ticketing, memberships, check-in and tools for hosts.',
    image: '/images/kinlo-logo.png', logo: true, alt: 'Kinlo logo',
  },
]

export const founders = [
  { name: 'Elena', bio: 'Elena started in design, creating architectural visualizations, and moved into full-stack software engineering. At Horn & Hooves that means caring about both how a product looks and how it works underneath.' },
  { name: 'Carlos', todo: 'To add before launch: two or three sentences about Carlos’s background and role.' },
]
