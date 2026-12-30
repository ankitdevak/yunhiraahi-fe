'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import BrandLogo from '@/components/BrandLogo';
import Arrow from '@/components/Arrow';
import ThemeToggle from '@/components/ThemeToggle';
import { featuredTrip as trip } from '@/lib/trips';

export default function SiteHeader({ active, cta = 'Come along', ctaHref = '/contact' }: { active?: string; cta?: string; ctaHref?: string }) {
  const [open, setOpen] = useState(false);
  const [journeysOpen, setJourneysOpen] = useState(false);
  const journeysRef = useRef<HTMLDivElement>(null);

  // Close the Journeys menu on Escape or a click outside it.
  useEffect(() => {
    if (!journeysOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setJourneysOpen(false); };
    const onClick = (e: MouseEvent) => { if (!journeysRef.current?.contains(e.target as Node)) setJourneysOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, [journeysOpen]);

  const close = () => { setOpen(false); setJourneysOpen(false); };
  const links = [
    { label: 'Stories', href: '/stories' },
    { label: 'Our story', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return <header className={`site-header${open ? ' nav-open' : ''}`}>
    <BrandLogo />
    <nav id="primary-navigation" aria-label="Main navigation">
      <div className={`nav-journeys${journeysOpen ? ' is-open' : ''}`} ref={journeysRef}>
        <button type="button" className="nav-journeys-toggle" aria-expanded={journeysOpen} aria-controls="journeys-menu" aria-current={active === 'Journeys' ? 'page' : undefined} onClick={() => setJourneysOpen(v => !v)}>
          Journeys <span className="nav-new-dot" aria-hidden="true" /><span className="sr-only">(new trip)</span> <span className="nav-caret" aria-hidden="true" />
        </button>
        <div className="journeys-menu" id="journeys-menu">
          <Link className="journeys-feature" href={trip.href} onClick={close}>
            <span className="journeys-feature-image"><Image src={trip.image} alt="" fill sizes="160px" quality={60} /></span>
            <span className="journeys-feature-copy">
              <span className="journeys-feature-label">NEXT DEPARTURE · {trip.region.toUpperCase()}</span>
              <b>{trip.name}</b>
              <span>{trip.dates}</span>
              <span className="journeys-feature-meta">From {trip.price} · {trip.seats}</span>
            </span>
          </Link>
          <div className="journeys-links">
            <Link href={trip.href} onClick={close}>Itinerary & details <Arrow /></Link>
            <a href={trip.guideHref} download onClick={close}>Download the trip guide (PDF) <Arrow diagonal /></a>
            <Link href={trip.enquireHref} onClick={close}>Ask about seats <Arrow /></Link>
            <Link href="/#journeys" onClick={close}>All journeys <Arrow /></Link>
          </div>
        </div>
      </div>
      {links.map(link => <Link key={link.label} href={link.href} prefetch aria-current={active === link.label ? 'page' : undefined} onClick={close}>{link.label}</Link>)}
    </nav>
    <ThemeToggle />
    <Link className="header-cta" href={ctaHref}>{cta} <Arrow diagonal /></Link>
    <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span/><span/><span/></button>
  </header>;
}
