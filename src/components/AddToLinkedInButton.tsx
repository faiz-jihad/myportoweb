import React from 'react';
import { buildLinkedInCertUrl, type LinkedInCertInput } from '../lib/linkedin';

export interface AddToLinkedInButtonProps {
  cert: LinkedInCertInput;
  label?: string;
  className?: string;
}

/**
 * Komponen tombol React / Next.js untuk menambahkan sertifikasi langsung ke profil LinkedIn.
 * Menggunakan elemen <a> murni sehingga kompatibel dengan React (Vite) maupun Next.js App Router.
 */
export const AddToLinkedInButton: React.FC<AddToLinkedInButtonProps> = ({
  cert,
  label = 'Add to LinkedIn Profile',
  className = '',
}) => {
  const href = buildLinkedInCertUrl(cert);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${cert.name}`}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[9px] bg-[#0A66C2] text-white font-bold text-[14px] no-underline hover:bg-[#004182] transition-colors ${className}`}
    >
      {/* Official-style LinkedIn Icon */}
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
      <span>{label}</span>
    </a>
  );
};

