import { MapPin, Globe, Instagram } from 'lucide-react';

export const COMPANY_NAME = 'Cobolt Machineries';

export const socialLinks = [
  {
    id: 'google-review',
    tag: 'Review',
    title: 'Share Your Experience',
    description:
      'Have you visited Cobolt Machineries? Share your valuable feedback and help others discover us.',
    ctaLabel: 'Write a Review',
    url: 'https://g.page/r/CR1Rtd6kD3PxEBM/review',
    icon: MapPin,
    cardClasses: 'bg-[#D5DCE6] group-hover:bg-[#F59E0B]',
    iconBoxClasses: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
    dotClasses: 'bg-[#F59E0B]',
    arrowCapClasses:
      'bg-[#E6EAF2] text-[#334155] group-hover:bg-[#F59E0B] group-hover:text-white',
  },
  {
    id: 'website',
    tag: 'Website',
    title: 'Explore Our Website',
    description:
      'Discover our machinery, services and learn more about Cobolt Machineries.',
    ctaLabel: 'Visit Website',
    url: 'https://www.coboltmachineries.com/',
    icon: Globe,
    cardClasses: 'bg-[#D5DCE6] group-hover:bg-[#64748B]',
    iconBoxClasses: 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]',
    dotClasses: 'bg-[#38BDF8]',
    arrowCapClasses:
      'bg-[#E6EAF2] text-[#334155] group-hover:bg-[#475569] group-hover:text-white',
  },
  {
    id: 'instagram',
    tag: 'Social',
    title: 'Follow Us on Instagram',
    description:
      'Explore our latest machinery updates, installations, showcases and events.',
    ctaLabel: 'Visit Instagram',
    url: 'https://www.instagram.com/coboltmachineries?hvrq=bjEzenplY2VveTA5',
    icon: Instagram,
    cardClasses: 'bg-[#D5DCE6] group-hover:bg-[#FF1F4B]',
    iconBoxClasses: 'bg-[#FFF0F3] border-[#FFD6E0] text-[#E01842]',
    dotClasses: 'bg-[#FF1F4B]',
    arrowCapClasses:
      'bg-[#E6EAF2] text-[#334155] group-hover:bg-[#FF1F4B] group-hover:text-white',
  },
];
