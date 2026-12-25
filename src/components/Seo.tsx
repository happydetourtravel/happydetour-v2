// src/components/Seo.tsx
// The Google title and description for every page live here.
// Adding a new page? Copy a line in PAGES and change the address, title, and description.

import { Head } from 'vite-react-ssg'
import { useLocation } from 'react-router-dom'

const SITE = 'https://www.happydetour.com'
const HOME_TITLE = 'Happy Detour Travel | Your Personal Cruise & Travel Advisor'
const HOME_DESCRIPTION =
  'Happy Detour Travel is your personal cruise and travel advisor in Alliance, OH. Virgin Voyages specialist who also books the big cruise lines. Real trips. Real value. Someone actually in your corner.'

type PageInfo = {
  title: string
  description: string
  // hidden: true keeps a page out of Google (client pages and sign in pages)
  hidden?: boolean
}

const PAGES: Record<string, PageInfo> = {
  '/': { title: HOME_TITLE, description: HOME_DESCRIPTION },
  '/about': {
    title: 'About Eric Carney, Cruise Advisor | Happy Detour Travel',
    description: 'Meet Eric Carney, the real person behind Happy Detour Travel in Alliance, OH. A Virgin Voyages specialist who does the digging and gives you straight answers.',
  },
  '/contact': {
    title: 'Contact Eric | Happy Detour Travel',
    description: 'Text or email Eric about your next cruise. We talk through everything before anything is confirmed so there are no surprises.',
  },
  '/faq': {
    title: 'Cruise Booking Questions, Answered | Happy Detour Travel',
    description: 'Still on the fence about using a cruise advisor? Honest answers about how it works, what Eric books, and what happens after you reach out.',
  },
  '/links': {
    title: 'All My Links | Happy Detour Travel',
    description: 'Everything from Happy Detour Travel in one place. Cruise guides, group sailings, the blog, and where to follow along.',
  },
  '/privacy': {
    title: 'SMS Terms & Privacy | Happy Detour Travel',
    description: 'How Happy Detour Travel handles your information and text messages.',
  },
  '/terms': {
    title: 'Terms & Conditions | Happy Detour Travel',
    description: 'The terms and conditions for booking travel with Happy Detour Travel.',
  },
  '/blog': {
    title: 'Cruise Tips & Travel Stories | Happy Detour Travel Blog',
    description: 'Real talk about cruises and travel from Eric at Happy Detour Travel. Packing tips, honest reviews, and stories from on board.',
  },

  // Cruise line guides
  '/cruises/virgin-voyages': {
    title: 'Virgin Voyages Guide: What Is Included | Happy Detour Travel',
    description: 'What is included on Virgin Voyages, what is not, and which fare to pick. A plain English guide from Eric, a First Mate Gold Tier advisor.',
  },
  '/cruises/norwegian': {
    title: 'Norwegian Cruise Line Guide | Happy Detour Travel',
    description: 'Is Norwegian right for you? A simple guide to dining, what your fare includes, and who will love it, from cruise advisor Eric Carney.',
  },
  '/cruises/msc': {
    title: 'MSC Cruises Guide | Happy Detour Travel',
    description: 'Eric has sailed MSC himself. Here is what makes MSC Cruises different, what your fare includes, and who it fits best.',
  },
  '/cruises/royal-caribbean': {
    title: 'Royal Caribbean Guide | Happy Detour Travel',
    description: 'Big ships, lots to do. A simple Royal Caribbean guide covering dining, what is included, and who it fits, from an advisor who has sailed it.',
  },
  '/cruises/carnival': {
    title: 'Carnival Cruise Line Guide | Happy Detour Travel',
    description: 'Thinking about Carnival? See what your fare includes, what costs extra, and who the Fun Ships are best for.',
  },

  // Sailings
  '/cruises/bahamas-key-west': {
    title: 'Bahamas & Key West Cruise, Jan 2027 | Virgin Voyages',
    description: 'Four nights on Virgin Voyages Scarlet Lady from Miami, January 2027. See the itinerary and starting prices, then talk it through with Eric.',
  },
  '/cruises/eastern-caribbean-bimini': {
    title: 'Eastern Caribbean & Bimini Cruise, Mar 2027 | Virgin Voyages',
    description: 'Seven nights on Virgin Voyages Resilient Lady from Miami, March 2027, with a stop at The Beach Club at Bimini. See the itinerary and prices.',
  },
  '/cruises/french-riviera-ibiza': {
    title: 'French Riviera & Ibiza Cruise, June 2027 | Virgin Voyages',
    description: 'Seven nights from Barcelona on Virgin Voyages Resilient Lady, June 27, 2027, with an overnight in Ibiza. See the itinerary and prices.',
  },
  '/cruises/miami-morocco-transatlantic': {
    title: 'Miami to Barcelona Transatlantic, Apr 2027 | Virgin Voyages',
    description: 'Fourteen nights from Miami to Barcelona by way of Morocco on Virgin Voyages Scarlet Lady, April 24, 2027. See the itinerary and prices.',
  },
  '/cruises/alaska-hubbard-glacier': {
    title: 'Alaska & Hubbard Glacier Cruise, Aug 2027 | Virgin Voyages',
    description: 'Nine nights in Alaska from Seattle on Virgin Voyages Brilliant Lady, August 24, 2027. See the itinerary, starting prices, and cabin options.',
  },
  '/virgin': {
    title: 'Virgin Voyages Sailings | Happy Detour Travel',
    description: 'Browse adults only Virgin Voyages sailings picked by Eric, your Virgin Voyages specialist from first question to back home.',
  },
  '/virgin/sisters-at-sea-2027': {
    title: 'Sisters at Sea 2027 on Virgin Voyages | Happy Detour Travel',
    description: 'All four Virgin Voyages ships meet at sea in February 2027. Compare the sailings and starting prices, then talk it through with Eric.',
  },
  '/virgin/true-crime-voyage': {
    title: 'True Crime Voyage, March 2027 | Virgin Voyages Scarlet Lady',
    description: 'True crime podcasts, live at sea. Five nights from Miami to Grand Turk and Bimini on Scarlet Lady, March 20 to 25, 2027.',
  },
  '/virgin/holiday-sailings-2027': {
    title: 'Virgin Voyages Holiday Cruises 2027 | Happy Detour Travel',
    description: 'Spend Thanksgiving, Christmas, or New Year\'s at sea. Compare the adults only 2027 holiday sailings on Virgin Voyages.',
  },
  '/group/transatlantic-10-2027': {
    title: 'Halloween Transatlantic Cruise 2027 | Virgin Voyages Group',
    description: 'Join Eric\'s group from Barcelona to San Juan on Scarlet Lady, October 31 to November 12, 2027. Twelve nights with reserved Sea Terrace cabins.',
  },
  '/group/baja-halloween-2027': {
    title: 'Mexican Riviera Halloween Cruise 2027 | Virgin Voyages',
    description: 'Seven nights from Los Angeles on Virgin Voyages Brilliant Lady, October 23 to 30, 2027. Cabo San Lucas, Mazatlan, and Puerto Vallarta.',
  },

  // Member and client pages
  '/join': { title: 'Join | Happy Detour Travel', description: 'Create your Happy Detour Travel member login.' },
  '/login': { title: 'Sign In | Happy Detour Travel', description: 'Sign in to your Happy Detour Travel account.', hidden: true },
  '/forgot-password': { title: 'Reset Password | Happy Detour Travel', description: 'Reset your Happy Detour Travel password.', hidden: true },
  '/verify': { title: 'Verify Your Email | Happy Detour Travel', description: 'Verify your email for Happy Detour Travel.', hidden: true },
  '/members': { title: 'Members | Happy Detour Travel', description: 'The Happy Detour Travel members area.', hidden: true },
  '/cheri': { title: 'Cheri\'s Birthday Cruise | Happy Detour Travel', description: 'A private trip page from Happy Detour Travel.', hidden: true },
  '/jsister': { title: 'Your Spring Break Cruise Options | Happy Detour Travel', description: 'A private trip page from Happy Detour Travel.', hidden: true },
}

type SeoTagsProps = PageInfo & { path: string; image?: string; type?: 'website' | 'article' }

export function SeoTags({ path, title, description, hidden, image = '/og-image.jpg', type = 'website' }: SeoTagsProps) {
  const url = SITE + path
  const imageUrl = SITE + encodeURI(image)
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={hidden ? 'noindex,nofollow' : 'index,follow'} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Head>
  )
}

export default function Seo() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'

  // Blog posts set their own title from posts.ts
  if (path.startsWith('/blog/')) return null

  // Any page not listed above stays out of Google until you add it
  const page = PAGES[path] ?? { title: HOME_TITLE, description: HOME_DESCRIPTION, hidden: true }
  return <SeoTags path={path} {...page} />
}
