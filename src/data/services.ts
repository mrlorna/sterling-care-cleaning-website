export type PageRoute = 'home' | 'about' | 'gallery' | 'services' | 'contact';

export type ServiceCategory = 'all' | 'home' | 'specialist' | 'outdoor';

export type GalleryCategory = 'all' | 'residential' | 'construction' | 'specialist' | 'outdoor';

export interface CleaningService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  scope: string;
  image?: string;
  imageAlt?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  area: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  description: string;
  image: string;
}

export const COMPANY = {
  name: 'Sterling Care & Cleaning Services',
  shortName: 'Sterling Care',
  founded: '2021',
  location: 'Makerere Kikoni, Kampala, Uganda',
  hours: 'Mon – Sat · 7:00 AM – 6:00 PM',
  phoneDisplay: '0708 216 403',
  phoneRaw: '0708216403',
  phoneIntl: '+256708216403',
  whatsappNumber: '256708216403',
  email: 'sterlingcarecleanings@yahoo.com',
  logoPath: '/assets/aistudio/sterling_emblem_only.png',
  logoFooterPath: '/assets/aistudio/sterling_emblem_footer_white.png',
  heroImage: '/src/assets/images/hero_cleaner_sterling_1798821111993.jpg',
  interiorImage: '/src/assets/images/hero_spotless_interior_1798820011281.jpg',
  careKitImage: '/src/assets/images/about_sterling_team_1798821110849.jpg',
  teamGroupImage: '/src/assets/images/about_team_group_1798822972318.jpg',
} as const;

export const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'home', label: 'Home & Regular' },
  { id: 'specialist', label: 'Deep & Specialist' },
  { id: 'outdoor', label: 'Outdoor & Pest' },
];

export const CLEANING_SERVICES: CleaningService[] = [
  {
    id: 'residential-cleaning',
    number: '01',
    title: 'Residential Cleaning',
    category: 'home',
    categoryLabel: 'Home & Regular',
    summary: 'Spotless kitchens, bedrooms, living rooms, and baths tailored to your home.',
    scope: 'Houses · Apartments · Villas',
    image: '/src/assets/images/service_residential_clean_1798820010910.jpg',
    imageAlt: 'Spotless modern grey kitchen after residential cleaning',
  },
  {
    id: 'post-construction',
    number: '02',
    title: 'Post Construction Services',
    category: 'specialist',
    categoryLabel: 'Deep & Specialist',
    summary: 'Fine dust, paint specks, and debris cleared so new builds are move-in ready.',
    scope: 'New builds · Renovations · Handovers',
    image: '/src/assets/images/service_post_construction_1798820009646.jpg',
    imageAlt: 'Newly built interior hallway gleaming after post-construction cleaning',
  },
  {
    id: 'carpet-cleaning',
    number: '03',
    title: 'Carpet Cleaning',
    category: 'specialist',
    categoryLabel: 'Deep & Specialist',
    summary: 'Deep steam extraction that lifts stains, odours, and trapped dust safely.',
    scope: 'Rugs · Wall-to-wall · Office floors',
    image: '/src/assets/images/service_carpet_deep_1798820010911.jpg',
    imageAlt: 'Freshly groomed plush cool grey carpet with clean lines',
  },
  {
    id: 'outdoor-support',
    number: '04',
    title: 'Outdoor & Support Services',
    category: 'outdoor',
    categoryLabel: 'Outdoor & Pest',
    summary: 'Sweeping, pressure washing, compound care, and reliable event support teams.',
    scope: 'Compounds · Driveways · Events',
    image: '/src/assets/images/service_outdoor_compound_1798820012111.jpg',
    imageAlt: 'Clean grey paved driveway and manicured garden compound',
  },
  {
    id: 'deep-cleaning',
    number: '05',
    title: 'Deep Cleaning',
    category: 'specialist',
    categoryLabel: 'Deep & Specialist',
    summary: 'Intensive top-to-bottom cleaning for hidden grime, grout, ceilings, and appliances.',
    scope: 'Move-in · Move-out · Seasonal',
    image: '/src/assets/images/service_deep_clean_1798823816142.jpg',
    imageAlt: 'Sparkling deep-cleaned modern grey bathroom and glass shower',
  },
  {
    id: 'regular-cleaning',
    number: '06',
    title: 'Regular Cleaning Services',
    category: 'home',
    categoryLabel: 'Home & Regular',
    summary: 'Consistent daily, weekly, or monthly upkeep by vetted, uniformed staff.',
    scope: 'Homes · Offices · Institutions',
    image: '/src/assets/images/service_regular_clean_1798823815989.jpg',
    imageAlt: 'Freshly tidied modern open-plan office and lounge space',
  },
  {
    id: 'fumigation',
    number: '07',
    title: 'Fumigation',
    category: 'outdoor',
    categoryLabel: 'Outdoor & Pest',
    summary: 'Safe, effective pest control protecting spaces from insects and rodents.',
    scope: 'Residential · Commercial · Warehouses',
    image: '/src/assets/images/service_fumigation_1798823816164.jpg',
    imageAlt: 'Uniformed specialist performing precision indoor fumigation along baseboard',
  },
  {
    id: 'sanitation-services',
    number: '08',
    title: 'Sanitation Services',
    category: 'home',
    categoryLabel: 'Home & Regular',
    summary: 'Thorough disinfection and washroom hygiene using approved, safe agents.',
    scope: 'Clinics · Schools · Workplaces',
    image: '/src/assets/images/service_sanitation_1798823816422.jpg',
    imageAlt: 'Spotless sanitised reception and stainless steel hand-hygiene station',
  },
  {
    id: 'specialised-cleaning',
    number: '09',
    title: 'Specialised Cleaning',
    category: 'specialist',
    categoryLabel: 'Deep & Specialist',
    summary: 'Gentle, precise care for upholstery, glass facades, marble, and delicate surfaces.',
    scope: 'Sofas · Glass · Stone floors',
    image: '/src/assets/images/service_specialised_1798823816539.jpg',
    imageAlt: 'Freshly cleaned grey sofa with maroon throw and crystal-clear glass doors',
  },
];

export const COMPANY_STORY = {
  started: 'Started in Makerere Kikoni, Kampala in 2021',
  inspiration:
    'Sterling Care & Cleaning Services began with a simple observation: busy families, students, landlords, and growing businesses needed a cleaning partner they could genuinely trust inside their spaces. What started as a small dedicated crew focused on thorough residential care has grown into a full-service team handling homes, offices, new builds, carpets, fumigation, and outdoor compounds.',
  mission:
    'To deliver dependable, hygienic, and detailed cleaning services with honesty, professionalism, and respect for every property we care for.',
  vision:
    'To be the most trusted and respected cleaning care partner known for consistent standards and spotless environments.',
  values: [
    {
      title: 'Integrity',
      description: 'Honest staff, transparent service, and respect inside every space.',
    },
    {
      title: 'Excellence',
      description: 'Careful detail and thorough workmanship on every assignment.',
    },
    {
      title: 'Reliability',
      description: 'Punctual teams who show up prepared and deliver as promised.',
    },
  ],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder',
    name: 'Jolly Namukasa',
    role: 'Founder & Managing Director',
    bio: 'Leads company direction, quality standards, and client relationships since founding Sterling Care.',
    image: '/src/assets/images/team_member_founder_1798822973821.jpg',
  },
  {
    id: 'operations',
    name: 'David Ssemwogerere',
    role: 'Operations Manager',
    bio: 'Oversees team scheduling, site inspections, safety protocols, and equipment readiness.',
    image: '/src/assets/images/team_member_operations_1798822973537.jpg',
  },
  {
    id: 'supervisor',
    name: 'Grace Atim',
    role: 'Field Team Supervisor',
    bio: 'Guides residential, deep cleaning, and post-construction crews to spotless completion.',
    image: '/src/assets/images/team_member_supervisor_1798822973132.jpg',
  },
  {
    id: 'client-care',
    name: 'Daniel Mukasa',
    role: 'Client Care & Specialist Lead',
    bio: 'Coordinates carpet extraction, fumigation care, and prompt customer follow-ups.',
    image: '/src/assets/images/team_member_client_care_1798822972618.jpg',
  },
];

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'residential', label: 'Residential' },
  { id: 'construction', label: 'Post Construction' },
  { id: 'specialist', label: 'Carpets & Care' },
  { id: 'outdoor', label: 'Outdoor' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'kololo-living-room',
    title: 'Modern Living Room Finish',
    area: 'Kololo, Kampala',
    category: 'residential',
    categoryLabel: 'Residential',
    description: 'Full living room deep clean, glass polishing, and stone floor care.',
    image: '/src/assets/images/hero_spotless_interior_1798820011281.jpg',
  },
  {
    id: 'makerere-kitchen',
    title: 'Apartment Kitchen Reset',
    area: 'Makerere Kikoni',
    category: 'residential',
    categoryLabel: 'Residential',
    description: 'Countertop degreasing, sink sanitisation, and spotless cabinetry.',
    image: '/src/assets/images/service_residential_clean_1798820010910.jpg',
  },
  {
    id: 'ntinda-handover',
    title: 'New Build Hallway Handover',
    area: 'Ntinda, Kampala',
    category: 'construction',
    categoryLabel: 'Post Construction',
    description: 'Complete cement dust, paint speck, and glass railing detailing.',
    image: '/src/assets/images/service_post_construction_1798820009646.jpg',
  },
  {
    id: 'bugolobi-carpet',
    title: 'Lounge Carpet Restoration',
    area: 'Bugolobi, Kampala',
    category: 'specialist',
    categoryLabel: 'Carpets & Care',
    description: 'Deep steam extraction leaving plush fibres fresh and lifted.',
    image: '/src/assets/images/service_carpet_deep_1798820010911.jpg',
  },
  {
    id: 'muyenga-compound',
    title: 'Paved Driveway & Compound Care',
    area: 'Muyenga, Kampala',
    category: 'outdoor',
    categoryLabel: 'Outdoor',
    description: 'Interlock pressure washing, sweeping, and garden perimeter upkeep.',
    image: '/src/assets/images/service_outdoor_compound_1798820012111.jpg',
  },
  {
    id: 'studio-prep',
    title: 'Sanitation & Microfibre Care Kit',
    area: 'Head Office Standard',
    category: 'specialist',
    categoryLabel: 'Carpets & Care',
    description: 'Surface-safe tools prepared before every residential and office visit.',
    image: '/src/assets/images/about_sterling_team_1798821110849.jpg',
  },
];
