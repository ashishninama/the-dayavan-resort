export type GalleryCategory =
  | 'Resort Exterior'
  | 'Gardens & Lawns'
  | 'Weddings & Events'
  | 'Interiors'
  | 'Food & Dining'
  | 'Amenities';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Resort Exterior',
  'Gardens & Lawns',
  'Weddings & Events',
  'Interiors',
  'Food & Dining',
  'Amenities',
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Accommodation', href: '#accommodation' },
  { label: 'Weddings & Events', href: '#weddings' },
  { label: 'Dining', href: '#dining' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const ENQUIRY_TYPES = [
  'Wedding Enquiry',
  'Event Enquiry',
  'Room Enquiry',
  'Dining Enquiry',
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export interface ResortInfo {
  name: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  rating: string;
  reviewCountDisplay: string;
  exactReviewCount: string;
  checkIn: string;
  googleMapsUrl: string;
  mapsEmbedUrl: string;
  googleReviewsUrl: string;
}

export const RESORT_INFO: ResortInfo = {
  name: 'The Dayavan Resort',
  address:
    'Sardar Patel Ring Road, Near Torrent Power Sub Station, Odhav Industrial Estate, Odhav, Ahmedabad, Kathwada, Gujarat – 382430',
  phoneDisplay: '+91 98255 27780',
  phoneHref: '+919825527780',
  whatsappNumber: '919825527780',
  rating: '4.1',
  reviewCountDisplay: 'approx. 1.7K',
  exactReviewCount: '1,680',
  checkIn: '1:00 PM',
  googleMapsUrl:
    'https://www.google.com/maps/place/The+Dayavan+Resort/@23.0459199,72.6847147,17z/data=!4m9!3m8!1s0x395e87135d09bb13:0x94ee2b6f35f56bd!5m2!4m1!1i2!8m2!3d23.0459199!4d72.6847147!16s%2Fg%2F11cjnp341q?entry=ttu',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=23.0459199,72.6847147&hl=en&z=15&output=embed',
  googleReviewsUrl:
    'https://www.google.com/travel/search?g2lbs=ALtlIY2S6UIw6Z7AnZ2TEIKI_9zSg51ZpAPfxs6xQSw2HN-h4JotlkZpd6eBQsYhxV8OELkDEYHXusfY3mBIzD3GgLpb5b4AdQPvWMri7blKJINc_WJpdouXkw5GdWqCa0W8NuCAAB5rd1Dl2EyAqRgS_JFXQhmovvmxpiGhtJPVTlCto0JK_uRNMYzTQcGAv3G9gYKhiCvt8ltOZMWozDCJUE9_LrwbcC4SuJzJQV6L0LbreAf9B_Nd5x0ty6le_dI1inLUU9Xe&hl=en-IN&gl=in&cs=1&ssta=1&q=The+Dayavan+Resort&ts=CAEaRgooEiYyJDB4Mzk1ZTg3MTM1ZDA5YmIxMzoweDk0ZWUyYjZmMzVmNTZiZBIaEhQKBwjqDxAMGBUSBwjqDxAMGBYYATICEAA&qs=CAEyE0Nnb0l2YTM5bXVfV3VLY0pFQUU4AkIJCb1WX_O24k4J&ap=ugEHcmV2aWV3cw&ictx=111',
};

export interface PhotoAsset {
  url: string;
  alt: string;
  caption?: string;
}

export interface HeroTriptychItem extends PhotoAsset {
  label: string;
  imageClassName?: string;
}

export interface GalleryPhoto extends PhotoAsset {
  id: string;
  title: string;
  category: GalleryCategory;
  aspectClass?: string;
}

export interface ExperienceItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  ctaLabel: string;
  enquiryType: string;
  href?: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  rating: number;
  attribution: string;
  date?: string;
  visible?: boolean;
}

/**
 * Combined 3-image Hero Triptych replacing the previous pink fountain image,
 * using the exact three authentic photographs selected by the client.
 */
export const HERO_TRIPTYCH: HeroTriptychItem[] = [
  {
    url: '/images/hero-canopy.jpg',
    label: 'Evening Ambiance',
    alt: 'Illuminated golden circular garden canopy at night at The Dayavan Resort',
    // Zoom/align top cleanly to crop out the camera watermark at bottom-left corner
    imageClassName: 'object-[center_12%] scale-[1.16]',
  },
  {
    url: '/images/dining-buffet.jpg',
    label: 'Culinary Spread',
    alt: 'Pure vegetarian buffet counter spread under wooden pavilion with fruit carvings at The Dayavan Resort',
    imageClassName: 'object-center',
  },
  {
    url: '/images/hero-pavilion-night.png',
    label: 'Garden Pavilion',
    alt: 'Glowing glass-walled dining pavilion framed by palm trees at night at The Dayavan Resort',
    imageClassName: 'object-center',
  },
];

// About Section — Night-lit lotus garden arch + official gold "THE DAYAVAN RESORT" entrance monument
export const ABOUT_PHOTOS: { primary: PhotoAsset; secondary: PhotoAsset } = {
  primary: {
    url: '/images/about-garden-lights.jpg',
    alt: 'Illuminated garden lawn with spherical lights, palm trees, and lotus sculpture at The Dayavan Resort',
  },
  secondary: {
    url: '/images/dayavan-sign.jpg',
    alt: 'Official gold-lettered The Dayavan Resort stone entrance monument framed by lush green hedges',
  },
};

// Weddings & Events Feature — Grand carved white palace facade with floral drapes
export const WEDDING_PHOTO: PhotoAsset = {
  url: '/images/wedding-evening.jpg',
  alt: 'Carved white palace facade with floral drapes and evening uplighting at The Dayavan Resort',
  caption: 'Evening Celebrations · The Dayavan Resort, Ahmedabad',
};

// Accommodation & Hospitality Context — Sunlit garden-view pavilion overlooking lush palms
export const ACCOMMODATION_PHOTO: PhotoAsset = {
  url: '/images/gal-int-2.jpg',
  alt: 'Sunlit glass-walled garden hospitality pavilion surrounded by palm trees at The Dayavan Resort',
  caption: 'Welcoming hospitality grounds · Check-in 1:00 PM',
};

// Dining Feature — 2 unique pure vegetarian food photographs (flush editorial split)
export const DINING_PHOTOS: PhotoAsset[] = [
  {
    url: '/images/dining-dish-3.jpg',
    alt: 'Pure vegetarian curry, crispy papad, and freshly baked roti served at The Dayavan Resort',
  },
  {
    url: '/images/gal-int-6.jpg',
    alt: 'Warm Indo-Chinese vegetarian noodle soup bowl at The Dayavan Resort',
  },
];

// Experiences & Facilities — 6 unique crisp local images accurately matched to every heading
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'weddings-receptions',
    kicker: 'Celebrations',
    title: 'Weddings & Receptions',
    description:
      'Bring family traditions and evening receptions together across welcoming celebration spaces designed to honour your milestone.',
    image: '/images/exp-banquet.jpg',
    imageAlt: 'Floral ceiling wedding reception stage with chandeliers and red and gold brocade at The Dayavan Resort',
    ctaLabel: 'Enquire About Weddings',
    enquiryType: 'Wedding Enquiry',
  },
  {
    id: 'outdoor-lawns',
    kicker: 'Open-Air Spaces',
    title: 'Outdoor Lawns',
    description:
      'Spacious open-air grounds surrounded by greenery, ideal for daytime ceremonies, festive evenings, and gatherings beneath the Ahmedabad sky.',
    image: '/images/exp-building.jpg',
    imageAlt: 'Aerial night view of an illuminated outdoor lawn celebration at The Dayavan Resort',
    ctaLabel: 'Explore Event Options',
    enquiryType: 'Event Enquiry',
    href: '#weddings',
  },
  {
    id: 'banquet-indoor',
    kicker: 'Indoor Functions',
    title: 'Banquet & Indoor Functions',
    description:
      'Comfortable indoor banquet and dining facilities suited for formal occasions, intimate family ceremonies, corporate gatherings, and seasonal events.',
    image: '/images/gal-int-1.jpg',
    imageAlt: 'Refined cream and marble indoor dining and banquet hall with crystal chandeliers at The Dayavan Resort',
    ctaLabel: 'Enquire About Indoor Events',
    enquiryType: 'Event Enquiry',
  },
  {
    id: 'family-celebrations',
    kicker: 'Togetherness',
    title: 'Family Celebrations',
    description:
      'A relaxed, family-friendly environment with poolside serenity for birthdays, anniversaries, reunions, and joyful weekend get-togethers.',
    image: '/images/exp-pool-palms.jpg',
    imageAlt: 'Outdoor swimming pool with circular kids pool and palm trees at The Dayavan Resort',
    ctaLabel: 'Plan a Gathering',
    enquiryType: 'Event Enquiry',
  },
  {
    id: 'dining-experience',
    kicker: 'Pure Vegetarian',
    title: 'Dining Experience',
    description:
      'Enjoy a varied pure vegetarian culinary spread bringing together flavours inspired by North Indian, Chinese, Italian, Mexican, and Thai cuisines.',
    image: '/images/dining-curry-2.jpg',
    imageAlt: 'Rich pure vegetarian North Indian curry platter served at The Dayavan Resort',
    ctaLabel: 'Explore Dining',
    enquiryType: 'Dining Enquiry',
    href: '#dining',
  },
  {
    id: 'accommodation',
    kicker: 'Guest Stays',
    title: 'Accommodation',
    description:
      'Convenient on-site stay options for wedding families and visiting guests, with check-in at 1:00 PM. Contact our team directly to confirm room availability.',
    image: '/images/accommodation-ext.jpg',
    imageAlt: 'Illuminated Ganesha courtyard entrance at The Dayavan Resort at night',
    ctaLabel: 'Enquire About Rooms',
    enquiryType: 'Room Enquiry',
    href: '#accommodation',
  },
];

// Curated Flush 3×2 Gallery — 6 completely distinct authentic images (1 exact match per category)
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-sign-facade',
    title: 'Royal Palace Wedding Facade',
    category: 'Resort Exterior',
    url: '/images/palace-7dome.png',
    alt: 'Illuminated seven-dome royal palace wedding facade at The Dayavan Resort',
  },
  {
    id: 'gal-umbrellas',
    title: 'Decorative Umbrella Walkway',
    category: 'Gardens & Lawns',
    url: '/images/gal-ext-tall.jpg',
    alt: 'Traditional decorative Rajasthani umbrella walkway at dusk at The Dayavan Resort',
  },
  {
    id: 'gal-wedding-arch',
    title: 'Crimson Floral Wedding Arch',
    category: 'Weddings & Events',
    url: '/images/about-grounds.jpg',
    alt: 'Illuminated crimson and gold floral wedding entrance arch at The Dayavan Resort',
  },
  {
    id: 'gal-lounge',
    title: 'Warm Private Dining Lounge',
    category: 'Interiors',
    url: '/images/gal-int-5.jpg',
    alt: 'Intimate indoor dining lounge with warm pendant globe lights at The Dayavan Resort',
  },
  {
    id: 'gal-food-spread',
    title: 'Herb-Garnished Tomato Soup',
    category: 'Food & Dining',
    url: '/images/gal-int-8.jpg',
    alt: 'Hot herb-garnished vegetarian tomato soup served at The Dayavan Resort',
  },
  {
    id: 'gal-pool-night',
    title: 'Evening Pool Illumination',
    category: 'Amenities',
    url: '/images/gal-billiards.jpg',
    alt: 'Outdoor swimming pool illuminated with blue and violet evening lights at The Dayavan Resort',
  },
];

// Authentic Google guest reviews (supplied quote + verified Google reviews)
export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'review-supplied',
    quote:
      'The Food, service, hospitality and location... Everything is awesome about this place.',
    rating: 5,
    attribution: 'Verified Google Guest Feedback',
    visible: true,
  },
  {
    id: 'review-modi-nikil',
    quote:
      "The resort is good for you holiday. It's a very lovely place for family time spend. So go for it ❤️",
    rating: 5,
    attribution: 'Modi Nikil · Google Review',
    date: '7 months ago',
    visible: true,
  },
  {
    id: 'review-himani-savaliya',
    quote:
      'A very good and well maintained property for all your occasions like marriage, birthday parties, anniversary and all other events. Very good location near Sardar Patel Ring Road.',
    rating: 4,
    attribution: 'Himani Savaliya · Google Review',
    date: '4 years ago',
    visible: true,
  },
  {
    id: 'review-chintan-patel',
    quote:
      '"The Dayavan Resort" is definitely a good junction for foodie people. They not only serve mouth watering delicacies but they have also created perfect ambience for person of every age.',
    rating: 5,
    attribution: 'Chintan Patel · Google Review',
    date: '8 years ago',
    visible: true,
  },
];
