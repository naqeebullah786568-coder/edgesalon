import { Service, Staff, GalleryItem, DealOffer, WorkingHour } from './types';

export const SERVICES: Service[] = [
  // Hair Category
  {
    id: 'hair-1',
    name: 'Classic Signature Haircut',
    category: 'hair',
    price: 35,
    durationMin: 30,
    description: 'A precision haircut tailored to your head shape, including shampoo, hot towel finish, and custom styling.',
    popular: true
  },
  {
    id: 'hair-2',
    name: 'Skin Fade / Taper Fade',
    category: 'hair',
    price: 45,
    durationMin: 45,
    description: 'Expertly blended fade starting from bald skin. Includes lining up, blow dry, and matte clay styling.',
    popular: true
  },
  {
    id: 'hair-3',
    name: 'Buzz Cut & Line Up',
    category: 'hair',
    price: 25,
    durationMin: 20,
    description: 'Single-guard clipper cut with clean outlining, sharp neck shave, and scalp conditioning.'
  },
  {
    id: 'hair-4',
    name: 'Long Hair Scissor Sculpt',
    category: 'hair',
    price: 50,
    durationMin: 60,
    description: 'Artistic scissor work for medium to long hairstyles, focusing on volume, flow, texturizing, and styling.'
  },

  // Beard Category
  {
    id: 'beard-1',
    name: 'Classic Beard Trim & Edge',
    category: 'beard',
    price: 25,
    durationMin: 25,
    description: 'Clipper trim, razor edge perimeter line, finished with luxury soothing beard oils and a hot towel sweep.',
    popular: true
  },
  {
    id: 'beard-2',
    name: 'Royal Hot Towel Shave',
    category: 'beard',
    price: 40,
    durationMin: 45,
    description: 'Traditional straight razor shave with double pre-shave lather, three hot towels, cold stone massage, and aftershave balm.'
  },
  {
    id: 'beard-3',
    name: 'Beard Grooming & Color Fill',
    category: 'beard',
    price: 35,
    durationMin: 35,
    description: 'Complete trim and design plus subtle natural hair tinting to fill patches and refine beard density.'
  },

  // Facial Category
  {
    id: 'facial-1',
    name: 'Charcoal Pore-Cleanse Treatment',
    category: 'facial',
    price: 30,
    durationMin: 30,
    description: 'Deep exfoliating charcoal mask, steam extraction, face scrub to lift dead skin, and intense moisturizer.'
  },
  {
    id: 'facial-2',
    name: 'Premium Hydrating Express Facial',
    category: 'facial',
    price: 45,
    durationMin: 40,
    description: 'Premium clay facial combined with warm vapor therapy, refreshing mist, jade roller therapy, and premium serums.'
  },

  // Styling Category
  {
    id: 'styling-1',
    name: 'Wash, Blow Dry & Pomade Styling',
    category: 'styling',
    price: 20,
    durationMin: 15,
    description: 'Refreshing wash with scalp massage, high-volume blow-dry styling, and premium hold pomade application.'
  },
  {
    id: 'styling-2',
    name: 'Hair Design / Freestyle Line Art',
    category: 'styling',
    price: 15,
    durationMin: 15,
    description: 'Custom creative geometric or organic lines carved into hair fade by master stylists.'
  }
];

export const STAFF: Staff[] = [
  {
    id: 'staff-1',
    name: 'Marcus Vance',
    role: 'Master Barber & Founder',
    rating: 4.9,
    specialty: 'High-precision skin fades and structural long-hair texturing',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: 'staff-2',
    name: 'Armani Kross',
    role: 'Senior Grooming Expert',
    rating: 4.8,
    specialty: 'Royal straight-razor hot shave and detailed beard sculpts',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    id: 'staff-3',
    name: 'Elena Rostova',
    role: 'Lead Stylist & Skin Specialist',
    rating: 4.9,
    specialty: 'Contemporary styling, dynamic hair designs, and facial therapeutic sessions',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Textured Modern Taper Fade',
    category: 'hairstyle',
    imageUrl: '/src/assets/images/hairstyle_pompadour_1779257787371.png',
    description: 'Sharp mid taper fade, highly texturized top styling with a touch of lightweight pomade.'
  },
  {
    id: 'gal-2',
    title: 'Precision Beard Outline & Sharp Contrast',
    category: 'hairstyle',
    imageUrl: '/src/assets/images/beard_grooming_style_1779257803361.png',
    description: 'Meticulously crafted cheek contour line with smooth skin transition fade below the jaw.'
  },
  {
    id: 'gal-3',
    title: 'Modern Low Taper with Loose Curls',
    category: 'hairstyle',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=500&h=500',
    description: 'Natural curly hair structured elegantly, retaining soft bounciness with a clean skin neck-taper.'
  },
  {
    id: 'gal-4',
    title: 'Side Part Classic Executive Comb-over',
    category: 'hairstyle',
    imageUrl: 'https://images.unsplash.com/photo-1605497746444-ac9dbd3bf48a?auto=format&fit=crop&q=80&w=500&h=500',
    description: 'A timeless barber shop staple. Razor-parted hard line with high shine classic pomade finish.'
  },
  {
    id: 'gal-5',
    title: 'Signature Before & After Shifting Transformation',
    category: 'before_after',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=500&h=500', // dynamic slider preview
    beforeImageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=500&h=500', // messy longer hair
    afterImageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=500&h=500', // sharp finish look
    description: 'From an overgrown, shapeless cut to an elegant, high-profile razor fade with styled texture.'
  },
  {
    id: 'gal-6',
    title: 'Grooming Contrast Transition',
    category: 'before_after',
    imageUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=500&h=500',
    beforeImageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=500&h=500', // wild scruffy beard
    afterImageUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=500&h=500', // perfectly neat beard and trim
    description: 'Reshaping wild, dry facial hair into an ultra-sharp boxed beard profile with deep oil hydration.'
  },
  {
    id: 'gal-7',
    title: 'Premium Lounge & Dynamic Backlit Mirrors',
    category: 'environment',
    imageUrl: '/src/assets/images/salon_hero_interior_1779257768135.png',
    description: 'Our modern, comfortable wait area and working styling stations designed for true relaxation.'
  },
  {
    id: 'gal-8',
    title: 'Humble Detail Tools & Shaving Lathers',
    category: 'environment',
    imageUrl: 'https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?auto=format&fit=crop&q=80&w=500&h=500',
    description: 'Our handpicked professional straight razors, artisanal shaving brushes, and bespoke organic scents.'
  }
];

export const DEALS: DealOffer[] = [
  {
    code: 'WELCOME15',
    title: '15% Off Your First Visit',
    discountPercent: 15,
    description: 'Never stepped foot in our salon? Get a taste of excellence. Applicable for any individual haircut or beard service on your first booking.',
    expiryDate: '2026-06-30'
  },
  {
    code: 'COMBO25',
    title: 'The Gentleman Combo Special',
    discountPercent: 25,
    description: 'Bundle our Signature Haircut + Classic Beard Trim. Generates a total savings of 25% off regular prices with supreme styling included.',
    expiryDate: '2026-08-15',
    isPackage: true,
    packagePrice: 45, // original: 35 + 25 = 60, discounted pack: 45
    includedServices: ['Classic Signature Haircut', 'Classic Beard Trim & Edge']
  },
  {
    code: 'WEEKDAY10',
    title: 'Mid-Week Dynamic Rejuvenation',
    discountPercent: 10,
    description: 'Receive 10% off any premium facials, treatments or scissor cuts booked between Tuesday and Thursday before 3:00 PM.',
    expiryDate: '2026-07-31'
  },
  {
    code: 'ROYALCOMBO',
    title: 'The Royal Spa Treatment',
    discountPercent: 30,
    description: 'Deep premium package: Skin Fade Haircut + Royal Hot Towel Shave + Express Clay Facial. Complete makeover designed for supreme royalty.',
    expiryDate: '2026-09-01',
    isPackage: true,
    packagePrice: 90, // original: 45 + 40 + 45 = 130
    includedServices: ['Skin Fade / Taper Fade', 'Royal Hot Towel Shave', 'Premium Hydrating Express Facial']
  }
];

export const WORKING_HOURS: WorkingHour[] = [
  { day: 'Monday', hours: 'Closed', closed: true },
  { day: 'Tuesday', hours: '09:00 AM - 08:00 PM', closed: false },
  { day: 'Wednesday', hours: '09:00 AM - 08:00 PM', closed: false },
  { day: 'Thursday', hours: '09:00 AM - 09:00 PM', closed: false },
  { day: 'Friday', hours: '09:00 AM - 09:00 PM', closed: false },
  { day: 'Saturday', hours: '09:00 AM - 07:00 PM', closed: false },
  { day: 'Sunday', hours: '10:00 AM - 05:00 PM', closed: false }
];

export const ABOUT_STORY = {
  title: 'Crafting Hair, Sculpting Confidence',
  paragraphs: [
    'Founded in 2018 with a humble single chair, our Salon & Barber Shop was built on a singular vision: to treat barbering and hair care not as a simple maintenance routine, but as a fine craft. We combine time-honored traditional hot-towel razor styling with cutting-edge hair texturing methods.',
    'Every stylist and barber in our chairs has undergone rigorous training, mastering the structural mechanics of bone structures, hair flows, and skin care. We strictly use organic, sulfate-free lotions, custom-churned pomades, and small-batch facial clays.',
    'Step soundly into a relaxing, hospitable atmosphere fitted with artisanal espresso, bespoke ambient soundtracks, and heavy leather comfort. Leave rejuvenated, looking sharp, and carrying absolute confidence.'
  ],
  stats: [
    { label: 'Years Experience', value: '8+' },
    { label: 'Happy Clients', value: '12K+' },
    { label: 'Master Stylists', value: '3' },
    { label: 'Rating Stars', value: '4.9★' }
  ]
};
