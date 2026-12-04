import { MapPin, Globe, Instagram } from 'lucide-react';

export const COMPANY_NAME = 'Cobolt Machineries';

export const socialLinks = [
  {
    id: 'google-review',
    title: 'Share Your Experience',
    description:
      'Have you visited Cobolt Machineries? Share your valuable feedback and help others discover us.',
    ctaLabel: 'Write a Review',
    url: 'https://maps.app.goo.gl/VrUesTW3o6huXYVG9',
    icon: MapPin,
    cardClasses:
      'bg-white border-[#E2E5EC] hover:bg-[#FFFDF9] hover:border-[#D9A74A]',
    accentBarClasses: 'bg-gradient-to-r from-[#D99B26] to-[#F5C563]',
    iconBoxClasses: 'bg-[#FEF7E6] text-[#A16B12] ring-1 ring-[#F4DEAA]',
    watermarkClasses: 'text-[#EFE0BD]',
  },
  {
    id: 'website',
    title: 'Explore Our Website',
    description:
      'Discover our machinery, services and learn more about Cobolt Machineries.',
    ctaLabel: 'Visit Website',
    url: 'https://www.coboltmachineries.com/',
    icon: Globe,
    cardClasses:
      'bg-white border-[#E2E5EC] hover:bg-[#FAFBFD] hover:border-[#64748B]',
    accentBarClasses: 'bg-gradient-to-r from-[#141416] to-[#475569]',
    iconBoxClasses: 'bg-[#F1F4F9] text-[#1E293B] ring-1 ring-[#DCE2EC]',
    watermarkClasses: 'text-[#DCE2EC]',
  },
  {
    id: 'instagram',
    title: 'Follow Us on Instagram',
    description:
      'Explore our latest machinery updates, installations, showcases and events.',
    ctaLabel: 'Visit Instagram',
    url: 'https://www.instagram.com/coboltmachineries?hvrq=bjEzenplY2VveTA5',
    icon: Instagram,
    cardClasses:
      'bg-white border-[#E2E5EC] hover:bg-[#FFFAFB] hover:border-[#FF1F4B]/60',
    accentBarClasses: 'bg-gradient-to-r from-[#FF1F4B] to-[#FB7185]',
    iconBoxClasses: 'bg-[#FFF0F3] text-[#D91641] ring-1 ring-[#FFD6E0]',
    watermarkClasses: 'text-[#F7D7DF]',
  },
];
