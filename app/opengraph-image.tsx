import { ogContentType, ogSize, socialCard } from '@/lib/og';

export const alt = "YunHiRaahi — small-group Himalayan journeys in Himachal and Uttarakhand";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return socialCard({
    eyebrow: "SMALL-GROUP HIMALAYAN JOURNEYS",
    title: "Find your way.\nFeel the journey.",
    description: "Slow, thoughtfully hosted trips through Himachal and Uttarakhand: local people, stories and culture.",
    image: "/assets/images/hero-banner-sangla.jpg",
    badge: "Next: Sangla Holi 2027 · 20–24 March",
  });
}
