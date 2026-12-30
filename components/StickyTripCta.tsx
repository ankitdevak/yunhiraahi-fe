'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { featuredTrip as trip } from '@/lib/trips';

/** Mobile-only bar that keeps the featured trip one tap away once the visitor scrolls past the hero. */
export default function StickyTripCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.75;
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 320; // don't cover the footer contacts
      setVisible(pastHero && !nearEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  return <div className={`sticky-trip-cta${visible ? ' is-visible' : ''}`} aria-hidden={!visible}>
    <div className="sticky-trip-copy"><b>{trip.name}</b><span>{trip.shortDates} · from {trip.price}</span></div>
    <Link className="sticky-trip-button" href={trip.href} tabIndex={visible ? 0 : -1}>View trip <Arrow /></Link>
  </div>;
}
