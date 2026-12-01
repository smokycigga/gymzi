export const SITE_URL = 'https://www.gymzi.in'

export const links = {
  register: `${SITE_URL}/register`,
  login: `${SITE_URL}/login`,
  trainers: `${SITE_URL}/trainers`,
  nutritionists: `${SITE_URL}/nutritionists`,
  events: `${SITE_URL}/events`,
  gyms: `${SITE_URL}/gyms`,
  privacy: `${SITE_URL}/privacy`,
  terms: `${SITE_URL}/terms`,
  contact: 'mailto:hello@gymzi.in',
}

export const sectionNav = [
  { label: 'Trainers', href: '#trainers' },
  { label: 'Nutrition', href: '#nutrition' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Find your fit', href: '#training-paths' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Events', href: '#events' },
  { label: 'Gyms', href: '#gyms' },
  { label: 'Work with us', href: '#work-with-us' },
]

export const headerNav = sectionNav.filter((item) =>
  ['#trainers', '#nutrition', '#events'].includes(item.href),
)

export const announcement = {
  lead: 'No membership and no lock-in.',
  rest: 'You pay for the session you book.',
}

export const socials = [
  { label: 'Instagram', href: 'https://instagram.com/gymzi' },
  { label: 'YouTube', href: 'https://youtube.com/@gymzi' },
  { label: 'Facebook', href: 'https://facebook.com/gymzi' },
  { label: 'X', href: 'https://x.com/gymzi' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/gymzi' },
]

export const disciplines = [
  'Calisthenics',
  'Yoga',
  'Zumba',
  'Bodyweight strength',
  'Boxing pads',
  'HIIT',
  'Mobility',
  'Kickboxing',
  'Core & abs',
  'Skipping rope',
  'Dance fitness',
  'Prenatal',
  'Kids fitness',
  'Aerobics',
  'Resistance bands',
  'Meditation',
  'Breathwork',
  'Stretching',
  'Self-defence',
  'Postnatal',
]

export const steps = [
  {
    title: 'Say what you want',
    body: 'Fat loss, a first pull-up, calmer knees, more energy at 4pm. Pick the goal, not the equipment.',
  },
  {
    title: 'Pick your trainer',
    body: 'Discipline, rate, reviews and the hours they are actually free. At home, online, or with your group.',
  },
  {
    title: 'Show up and get checked on',
    body: 'Sessions, plans and your nutritionist all sit in one thread. Miss one and someone notices.',
  },
]

export const trainerPoints = [
  {
    title: 'Verified before they are listed',
    body: 'ID and certification checked by us. Nobody appears in your feed on the strength of a good profile photo.',
  },
  {
    title: 'One coach, three formats',
    body: 'The same trainer at your door, live on video, or taking your whole group. Switch whenever your week changes.',
  },
  {
    title: 'Rated by people in your city',
    body: 'Reviews come from sessions actually taken through Gymzi, not from anyone who felt like leaving one.',
  },
  {
    title: 'Priced per session',
    body: 'You see the rate before you book, and you pay for the hour you booked. No packages bought up front.',
  },
]

export const formats = [
  {
    tag: 'At home',
    icon: 'house',
    title: 'A trainer at your door',
    body: 'They arrive with a mat, bands and whatever the session needs. Nothing to carry, nowhere to drive.',
    image: '/images/format-home.jpg',
    alt: 'A trainer at an apartment door carrying a rolled yoga mat',
  },
  {
    tag: 'Online',
    icon: 'video',
    title: 'Live classes online',
    body: 'A 6am class from your bedroom, with a coach actually watching your form — not a video on loop.',
    image: '/images/format-online.jpg',
    alt: 'A woman holding a squat in her bedroom in front of a laptop video call',
  },
  {
    tag: 'With your crew',
    icon: 'users',
    title: 'Bring your people',
    body: 'Split one trainer with friends or flatmates. One session, divided — and nobody quietly skips.',
    image: '/images/format-group.jpg',
    alt: 'Four friends training together with a coach in a park',
  },
  {
    tag: 'At a gym',
    icon: 'dumbbell',
    title: 'Gym floors, soon',
    body: 'Rates, timings, crowd and facilities on every listing, with a free trial to book. We are signing up gyms now.',
    image: '/images/format-gym.jpg',
    alt: 'A quiet gym floor in early morning light',
  },
] as const

export const groupRates = [
  {
    label: 'Just me',
    pays: 1,
    earns: 1,
    note: 'One-to-one. The whole hour is yours, and the trainer is paid for all of it.',
  },
  {
    label: 'Two of us',
    pays: 0.65,
    earns: 1.3,
    note: 'A third off each, and the hour is worth more to the trainer than a solo booking.',
  },
  {
    label: 'Three',
    pays: 0.55,
    earns: 1.65,
    note: 'Almost half price each. Same hour on the calendar, noticeably better paid.',
  },
  {
    label: 'Four of us',
    pays: 0.48,
    earns: 1.9,
    note: "Under half price each, and the best-paid hour on your trainer's week.",
  },
]

export const nutritionSteps = [
  {
    title: 'Body-type assessment',
    body: 'Measurements, routine, sleep, what you actually eat and any bloodwork you have. Fifteen minutes, before the first consult.',
  },
  {
    title: 'A plan built on your food',
    body: "Regional, seasonal, and priced for your week. It lives in the app beside today's session — not in a folder you never open.",
  },
  {
    title: 'Weekly check-in, adjusted',
    body: 'Your trainer sees the plan, your nutritionist sees the sessions. One direction instead of two people guessing.',
  },
]

export const events = [
  {
    tag: 'Bootcamps',
    title: 'Park sessions run by trainers in your area',
    body: 'Usually free, usually early, always outdoors.',
    image: '/images/event-bootcamp.jpg',
    alt: 'A bootcamp group training in a park at sunrise',
  },
  {
    tag: 'Runs',
    title: 'City run groups training for the same race',
    body: 'Pace groups so you are not the slowest or the fastest one there.',
    image: '/images/event-run.jpg',
    alt: 'A run group jogging down a tree-lined road at dawn',
  },
  {
    tag: 'Workshops',
    title: 'Two hours on one thing, taught properly',
    body: 'Mobility, a first pull-up, lifting technique, breathwork.',
    image: '/images/event-workshop.jpg',
    alt: 'A coach demonstrating pull-up technique to a small group',
  },
  {
    tag: 'Studio nights',
    title: 'Zumba, dance and class nights at local studios',
    body: 'Ticketed, capped, and posted with the exact address.',
    image: '/images/event-studio.jpg',
    alt: 'An evening dance fitness class in a studio',
  },
]

export const gymListing = [
  { term: 'Rates', detail: 'Monthly and quarterly, on the listing' },
  { term: 'Timings', detail: 'Open, close and what runs 24×7' },
  { term: 'Floor traffic', detail: 'How full it gets, hour by hour' },
  { term: 'Who trains there', detail: 'Gender mix and women-only hours' },
  { term: 'Facilities', detail: 'Equipment, parking, showers, creche, pool' },
  { term: 'Free trial', detail: 'Book a first visit from the listing' },
]

export const partners = [
  {
    title: 'I train people',
    summary: 'Your disciplines, your rates, your hours.',
    points: [
      {
        title: 'One profile, three formats',
        body: 'Price home visits, online classes and group sessions separately. Fill whichever the week wants.',
      },
      {
        title: 'Groups pay you more',
        body: 'Four people in one hour beats one, and it is the same hour on your calendar.',
      },
      {
        title: 'Clients arrive searching',
        body: 'You surface to people already looking for your discipline within a few kilometres.',
      },
      {
        title: 'Paid before you arrive',
        body: 'Money is collected at booking. Cancellation rules are yours, set once.',
      },
    ],
    cta: 'Register as trainer',
    note: 'Free to list. Live in about 10 minutes.',
  },
  {
    title: 'I guide nutrition',
    summary: 'Plans built on body type, not templates.',
    points: [
      {
        title: 'Assess before you advise',
        body: 'Body type, routine, sleep and bloodwork arrive before the consult starts.',
      },
      {
        title: 'Plans, not PDFs',
        body: "It sits in the app they already open, right next to today's session.",
      },
      {
        title: 'Check-ins run themselves',
        body: 'Weight, adherence and photos land on schedule. You read and adjust.',
      },
      {
        title: 'Paired with their trainer',
        body: 'The coach training them sees the plan too. One direction instead of two.',
      },
    ],
    cta: 'Register as nutritionist',
    note: 'Free to list. Take your first consult this week.',
  },
  {
    title: 'I run a gym',
    summary: 'Get listed before the gym side opens.',
    points: [
      {
        title: 'Listed on the details that matter',
        body: 'Rates, hours, facilities and live floor traffic. People arrive already sure about you.',
      },
      {
        title: 'Fill the quiet hours',
        body: 'Free trial slots at off-peak times, without discounting what your members already pay.',
      },
      {
        title: 'Rent your floor to groups',
        body: 'Trainers book your space for group sessions in the empty middle of the day.',
      },
      {
        title: 'Host events',
        body: 'Put a bootcamp or an in-house competition on the city calendar from your dashboard.',
      },
    ],
    cta: 'Register my gym',
    note: 'Free to list. Early access while we build the gym side.',
  },
]

export const joinStats = [
  { value: '~2 min', label: 'to create an account' },
  { value: 'Free', label: 'to join and to browse' },
  { value: 'No lock-in', label: 'session by session, your call' },
]
