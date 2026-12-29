import Image from 'next/image';
import Link from 'next/link';

type BrandLogoProps = {
  className?: string;
  href?: string;
  tone?: 'auto' | 'dark' | 'reverse';
};

export default function BrandLogo({ className = '', href = '/', tone = 'auto' }: BrandLogoProps) {
  const darkOnly = tone === 'dark';

  return (
    <Link className={`brand-logo brand-lockup brand-lockup-${tone}${className ? ` ${className}` : ''}`} href={href} aria-label="YunHiRaahi — Safar Jaari Hai">
      {darkOnly ? (
        <Image src="/assets/images/logo-mark-dark.svg" alt="" aria-hidden="true" width={84} height={84} className="brand-logo-image logo-dark" />
      ) : (
        <>
          <Image src="/assets/images/logo-mark-light.svg" alt="" aria-hidden="true" width={84} height={84} priority className="brand-logo-image logo-light" />
          <Image src="/assets/images/logo-mark-dark.svg" alt="" aria-hidden="true" width={84} height={84} priority className="brand-logo-image logo-dark" />
        </>
      )}
      <span className="brand-words">
        <span className="brand-wordmark">YunHiRaahi</span>
        <span className="brand-tagline">SAFAR JAARI HAI...</span>
      </span>
    </Link>
  );
}
