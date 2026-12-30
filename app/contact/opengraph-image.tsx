import { ogContentType, ogSize, socialCard } from '@/lib/og';

export const alt = "Contact YunHiRaahi — call, WhatsApp or email";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return socialCard({
    eyebrow: "CONTACT & ENQUIRIES",
    title: "Let’s plan\nyour next journey.",
    description: "Call or WhatsApp +91 85955 77908, or email yunhiraahi@gmail.com. We reply as soon as we can.",
    image: "/assets/images/10B2EE33-B6DD-4C0A-820D-E50B5EE887D3_1_105_c.jpeg",
  });
}
