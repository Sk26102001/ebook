import React from 'react';
import defaultLogo from '../../assets/logo.png';
import { useOrders } from '../../context/OrderContext';

/**
 * Displays the store logo (from admin settings override or bundled brand logo asset).
 */
export default function BrandLogo({
  className = 'w-10 h-10',
  imgClassName = 'w-full h-full object-contain',
  alt,
  src,
}) {
  const { settings } = useOrders();
  const logoSrc = src || settings?.logoUrl || defaultLogo;
  const label = alt || settings?.siteName || 'Educational Downloadable Ebook';

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden select-none ${className}`}
    >
      <img
        src={logoSrc}
        alt={`${label} logo`}
        className={imgClassName}
      />
    </div>
  );
}
