'use client';

import { waLink } from '@/data/content';

/** Every booking/enquiry button goes straight to WhatsApp with its prefilled message. */
export default function WhatsAppButton({ message = 'availability', label, variant = 'solid', className = '', ...rest }) {
  return (
    <a
      className={`btn btn--${variant} ${className}`}
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      <span>{label}</span>
      <span className="sr-only"> on WhatsApp (opens WhatsApp)</span>
    </a>
  );
}
