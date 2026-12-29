'use client';

import { useState } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import Arrow from '@/components/Arrow';
import ThemeToggle from '@/components/ThemeToggle';

export default function SiteHeader({ active, cta = 'Come along' }: { active?: string; cta?: string }) {
  const [open, setOpen] = useState(false);
  const links = [
    { label: 'Journeys', href: '/#journeys' },
    { label: 'Stories', href: '/stories' },
    { label: 'Our story', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];
  return <header className={`site-header${open ? ' nav-open' : ''}`}>
    <BrandLogo />
    <nav id="primary-navigation" aria-label="Main navigation">{links.map(link => <Link key={link.label} href={link.href} prefetch aria-current={active === link.label ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</Link>)}</nav>
    <ThemeToggle />
    <Link className="header-cta" href="/contact">{cta} <Arrow diagonal /></Link>
    <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span/><span/><span/></button>
  </header>;
}
