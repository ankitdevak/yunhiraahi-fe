import { ogContentType, ogSize, socialCard } from '@/lib/og';

export const alt = "Our story — the people behind YunHiRaahi";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return socialCard({
    eyebrow: "OUR STORY",
    title: "Yun hi mile,\nraahi ban gaye.",
    description: "The people behind YunHiRaahi, and why we travel slower: local life, everyday stories and thoughtful comfort.",
    image: "/assets/images/sunset-mountain-pause.jpg",
  });
}
