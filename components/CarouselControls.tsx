'use client';

import { useCallback, useEffect, useState } from 'react';

/**
 * Previous/next buttons, a "03 / 12" counter and a progress bar for a horizontal scroll-snap track.
 * The track itself is plain CSS (it still swipes without JavaScript); these controls show only where
 * the track scrolls (phones), via CSS.
 */
export default function CarouselControls({ trackId, count, label }: { trackId: string; count: number; label: string }) {
  const [index, setIndex] = useState(0);

  const track = () => document.getElementById(trackId);
  const slideWidth = (el: HTMLElement) => {
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap || '0') || 0;
    return first ? first.offsetWidth + gap : el.clientWidth;
  };

  const update = useCallback(() => {
    const el = document.getElementById(trackId);
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setIndex(atEnd ? count - 1 : Math.round(el.scrollLeft / slideWidth(el)));
  }, [trackId, count]);

  useEffect(() => {
    const el = document.getElementById(trackId);
    if (!el) return;
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [trackId, update]);

  const go = (to: number) => {
    const el = track();
    if (!el) return;
    const target = Math.max(0, Math.min(count - 1, to));
    // Update right away: scroll events can lag behind or be skipped, and quick repeated taps must keep advancing.
    setIndex(target);
    el.scrollTo({ left: target * slideWidth(el), behavior: 'smooth' });
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return <div className="carousel-controls" role="group" aria-label={`${label} carousel controls`}>
    <button type="button" className="carousel-button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous photo" aria-controls={trackId}>←</button>
    <div className="carousel-progress" aria-hidden="true"><span style={{ width: `${((index + 1) / count) * 100}%` }} /></div>
    <span className="carousel-count" aria-live="polite">{pad(index + 1)} / {pad(count)}</span>
    <button type="button" className="carousel-button" onClick={() => go(index + 1)} disabled={index >= count - 1} aria-label="Next photo" aria-controls={trackId}>→</button>
  </div>;
}
