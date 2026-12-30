import { ogContentType, ogSize, socialCard } from '@/lib/og';

export const alt = "Sangla Holi 2027 — a 5-day small-group trip to Kinnaur, 20–24 March 2027";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return socialCard({
    eyebrow: "KINNAUR · HIMACHAL PRADESH",
    title: "Sangla Holi 2027",
    description: "Five days of festival, village life and mountain views with a small group of six. Pickup from Chandigarh.",
    image: "/assets/images/sangla-2027/sangla-holi-ai-illustration.jpg",
    badge: "20–24 March 2027 · From ₹14,999",
  });
}
