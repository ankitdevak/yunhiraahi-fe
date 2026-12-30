import { ogContentType, ogSize, socialCard } from '@/lib/og';

export const alt = "YunHiRaahi travel stories from Himachal and Uttarakhand";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return socialCard({
    eyebrow: "FIELD NOTES · 2025–26",
    title: "Places we’ve been.\nPeople we remember.",
    description: "Stories and photos from Spiti, Jibhi, Sissu, Harshil, Lipulekh, Niti and Sangla.",
    image: "/assets/images/8155E6E2-C455-43C2-8CD1-B03C8BB97084_1_105_c.jpeg",
  });
}
