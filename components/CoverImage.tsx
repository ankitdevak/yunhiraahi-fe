import Image from 'next/image';

/**
 * A full-bleed photo that fills its container, replacing CSS background images.
 * Next.js serves it resized and in WebP/AVIF for each screen. Pass `priority` only for the first, above-the-fold
 * photo on a page; everything else lazy-loads as it scrolls into view.
 * Crop position comes from the container's CSS `--pos` variable (e.g. `--pos: center 58%`).
 */
export default function CoverImage({ src, className, sizes = '100vw', priority = false, alt = '' }: {
  src: string; className: string; sizes?: string; priority?: boolean; alt?: string;
}) {
  return <div className={className} aria-hidden={alt ? undefined : true}>
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={70} className="cover-image" />
  </div>;
}
