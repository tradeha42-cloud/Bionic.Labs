import { Product, RoadmapItem, Testimonial, Stat } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'vibecard',
    name: 'VibeCard',
    tagline: 'The Digital Flex 💳',
    description: 'Your digital identity that slaps harder than a follow request. Stop handing out paper like a boomer.',
    features: ['Glass-morphism Designs', 'NFC Enabled', '25+ App Integrations', 'Dark Mode Analytics'],
    cta: 'Claim Your Vibe',
    status: 'LIVE',
    badges: ['V1 LIVE', 'V2 SOON'],
    gradient: 'from-purple-600 to-blue-600',
    icon: 'card',
    link: '#vibecard'
  },
  {
    id: 'bionic-ai',
    name: 'BionicAI Trading',
    tagline: 'The Money Machine 📈',
    description: '644 days of winning Bitcoin trades. Swing big, win steady like a crypto baller.',
    features: ['AI Signal Processing', 'Auto-Copy Trading', 'Risk Management V3', 'Whale Alerts'],
    cta: 'Start Printing',
    status: 'BETA',
    gradient: 'from-emerald-500 to-cyan-500',
    icon: 'chart',
    link: '#trading'
  },
  {
    id: 'ride-or-die',
    name: 'RIDE OR DIE',
    tagline: 'The Savage Quiz 🚗',
    description: 'Find your dream car or get roasted trying. AI-powered matching for petrol heads.',
    features: ['Roast Mode Enabled', 'Dream Garage Builder', 'Personality Match', 'Shareable Results'],
    cta: 'Get Roasted',
    status: 'SOON',
    gradient: 'from-orange-500 to-red-600',
    icon: 'car',
    link: '#quiz'
  }
];

export const ROADMAP: RoadmapItem[] = [
  { quarter: 'Q1 2024', title: 'VibeCard Genesis', description: 'Launch of V1 Glass cards. Sold out first batch.', done: true, icon: '💳' },
  { quarter: 'Q2 2024', title: 'Bionic Brain', description: 'AI Trading algorithm backtesting complete. 92% win rate.', done: true, icon: '🧠' },
  { quarter: 'Q3 2024', title: 'The Roast Update', description: 'RIDE OR DIE Quiz beta launch. Savage mode engaged.', done: false, icon: '🔥' },
  { quarter: 'Q4 2024', title: 'VibeCard V2', description: 'Pro analytics, team dashboard, and metal cards.', done: false, icon: '💎' },
  { quarter: 'Q1 2025', title: 'Metaverse HQ', description: 'Virtual gallery for your NFT and Car collection.', done: false, icon: '🌐' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Alex C.', handle: '@crypto_god', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', quote: "Literally the cleanest UI I've ever seen. BionicAI paid for my Tesla. No cap. 🧢" },
  { id: 2, name: 'Sarah J.', handle: '@design_queen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', quote: "VibeCard is an absolute conversation starter at networking events. It just glows differently." },
  { id: 3, name: 'Mike T.', handle: '@speed_demon', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike', quote: "I got roasted so hard by the car quiz I cried. 10/10 would recommend." },
];

export const STATS: Stat[] = [
  { label: 'Total Users', value: '14.2K', growth: '+12%' },
  { label: 'Cards Active', value: '8,402', growth: '+24%' },
  { label: 'Trades Won', value: '644', growth: '100%' },
];