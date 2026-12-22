// Body By Ryan — central content.
// Real photos live in /images (optimized web copies in /images/web).
// Stock URLs below are TEMPORARY stand-ins until Ryan sends more shots.
// TODO (needs Ryan): surname, social links, bio details, client
// testimonials, credentials, gym/coaching/food photos, Mini Cut offer.
import ryanPortrait1 from '../images/web/ryan-portrait-1.jpg'
import ryanPortrait2 from '../images/web/ryan-portrait-2.jpg'
import ryanSmile1 from '../images/web/ryan-smile-1.jpg'
import ryanSmile2 from '../images/web/ryan-smile-2.jpg'
import ryanCandid1 from '../images/web/ryan-candid-1.jpg'

export const BRAND = 'Body By Ryan'
export const TRAINER = 'Ryan'
export const FIRST_NAME = 'Ryan'

// TODO: replace with Ryan's real links.
export const INSTAGRAM_URL = '#contact'

export const SOCIALS = [
  { label: 'Instagram', href: '#contact' },
  { label: 'TikTok', href: '#contact' },
  { label: 'YouTube', href: '#contact' },
  { label: 'Facebook', href: '#contact' },
  { label: 'X (Twitter)', href: '#contact' },
]

const stock = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

export const PHOTOS = {
  heroMain: ryanSmile1,
  heroSmall: ryanPortrait2,
  aboutMain: ryanPortrait1,
  aboutSmall: ryanSmile2,
  pep: ryanCandid1,
  contact: ryanSmile1,
}

export const GALLERY = [
  { src: ryanPortrait1, caption: 'City miles', alt: 'Ryan standing on a sunny city street' },
  { src: ryanSmile1, caption: 'Golden hour', alt: 'Ryan smiling with his hand in his hair' },
  { src: ryanCandid1, caption: 'Off duty', alt: 'Ryan laughing candidly outdoors' },
  { src: ryanPortrait2, caption: 'Main character', alt: 'Ryan facing the camera in sunglasses' },
  { src: ryanSmile2, caption: 'Smile reps', alt: 'Ryan smiling with his hand on his head' },
]

export const HERO = {
  eyebrow: 'Online fitness coach',
  titleA: 'Real coaching for',
  titleAccent: 'real life.',
  sub: 'I’m Ryan — I help busy people get strong, eat well, and stay consistent, without crash diets or cookie-cutter programs.',
  primaryCta: 'Start training',
  secondaryCta: 'See client results',
  points: ['Custom-built plans', 'No crash diets', 'Made for your schedule'],
}

export const MARQUEE = [
  'No crash diets',
  'No cookie-cutter plans',
  'No guilt trips',
  'Real food',
  'Real strength',
  'Real life',
]

export const BIO = [
  'Hey — I’m Ryan, your online fitness coach. No drill-sergeant act, no 47-supplement morning routine. Just straight-talking coaching that fits into a real, busy life.',
  'My approach is simple: training you don’t dread, food you actually like, and small habits that stack into big change. If you hate broccoli, we’re not building your plan around broccoli.',
  'Whether it’s your first workout in years or your five-hundredth, I’ll meet you where you are — and keep you moving forward.',
]

export const OFFERINGS = [
  '1:1 online coaching',
  'Custom training plans',
  'Flexible nutrition guidance',
  'Daily accountability',
]

export const PILLARS = [
  {
    title: 'Personalized Plans',
    tag: '100% you',
    img: stock('photo-1565299624946-b28f40a0ae38'),
    alt: 'A slice of pizza being lifted from a pie — placeholder until Ryan sends food shots',
    body: [
      'When it comes to pizza, the same toppings aren’t right for everyone. When it comes to your health, you’re not the same as everyone else, either.',
      'You won’t get a generic PDF or a copy-pasted program — your training and nutrition are built 100% around you.',
    ],
  },
  {
    title: 'Endless Flexibility',
    tag: 'Your rules',
    img: stock('photo-1476480862126-209bfaa8edc8'),
    alt: 'A runner training outside at sunrise — placeholder until Ryan sends coaching shots',
    body: [
      'Hate broccoli? Then broccoli isn’t on your plan. The best program is the one you actually enjoy enough to stick with.',
      'When something isn’t working, we adjust. And I’ll teach you along the way, so your results stick for good.',
    ],
  },
  {
    title: 'Realistic Results',
    tag: 'For life',
    img: stock('photo-1541534741688-6078c6bfb5c5'),
    alt: 'An athlete training with battle ropes — placeholder until Ryan sends gym shots',
    body: [
      'No overnight transformations, no 30-day miracles. Just steady progress that reshapes your life instead of pausing it.',
      'Quick fixes never last. I’ll set you up for a lifetime of success — not another round of what you’ve already tried.',
    ],
  },
  {
    title: 'Fun. Serious Fun.',
    tag: 'Love the process',
    img: stock('photo-1552674605-db6ffd4facb5'),
    alt: 'A runner mid-stride outdoors — placeholder until Ryan sends lifestyle shots',
    body: [
      'I love this stuff, and I want you to love it too. Training shouldn’t feel like punishment — and with me, it won’t.',
      'We’ll get serious when it counts. But what’s the point of any of this if we can’t enjoy the ride?',
    ],
  },
]

export const PEPTALK = {
  body: [
    'If you’ve made it this far down the page, hear this: no matter how many times you stumble, fall off track, or hit an obstacle — you can’t mess this up.',
    'You CAN do this. It’ll be hard. If it were easy, everyone would already be doing it — and that’s exactly what makes it worth it.',
  ],
  sign: 'Embrace the grind.',
}

// TODO: replace with Ryan's real client stories. These are placeholders.
export const TESTIMONIALS = [
  {
    quote:
      'I’d tried every diet out there and always burned out by week three. Ryan built everything around my schedule and my actual life — a year later I’m down 35 pounds and I’ve kept it off.',
    name: 'Marcus',
    detail: 'Down 35 lbs, kept it off',
  },
  {
    quote:
      'The accountability changed everything for me. Check-ins, quick answers, zero judgment when life got messy. I finally feel like someone’s in my corner.',
    name: 'Priya',
    detail: 'Found her consistency',
  },
  {
    quote:
      'I walked into a gym for the first time at 42 because Ryan made it feel doable. Now I train four days a week and I genuinely look forward to it.',
    name: 'Dan',
    detail: 'From zero to 4x a week',
  },
]

export const MINICUT = {
  title: 'Join my 30-Day Mini Cut — free!',
  body: 'A month-long guided cut that teaches you to lose fat the realistic, sustainable way.',
  perks: ['Fat-loss guide', 'Tasty recipes', 'Workout programs', 'Price: $0'],
  cta: 'DM me “MINICUT”',
}

export const CONTACT = {
  title: 'Let’s get to work',
  body: 'Questions about coaching, something I posted, or anything else at all — reach out. I actually answer.',
}
