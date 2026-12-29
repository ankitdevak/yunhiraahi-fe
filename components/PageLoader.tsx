import BrandLogo from '@/components/BrandLogo';

export default function PageLoader({ className = '' }: { className?: string }) {
  return (
    <div className={`page-loader-screen ${className}`} role="status" aria-live="polite" aria-busy="true">
      <BrandLogo />
      <span className="page-loader-spinner" aria-hidden="true" />
      <span className="page-loader-message">Finding your way…</span>
    </div>
  );
}
