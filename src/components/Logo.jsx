import { LOGO_FULL, LOGO_MARK } from '@/data/logo';

/**
 * Vinyas Elegance logo (vector). Colour follows the surrounding text colour.
 *   variant – 'full' (monogram + wordmark) | 'mark' (monogram only)
 *   title   – accessible name; pass '' when a parent link already names it
 */
export default function Logo({ variant = 'full', title = 'Vinyas Elegance', className = '' }) {
  const logo = variant === 'mark' ? LOGO_MARK : LOGO_FULL;
  const labelled = !!title;
  return (
    <svg
      className={`logo logo--${variant} ${className}`}
      viewBox={logo.viewBox}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      <path fillRule="evenodd" d={logo.d} />
    </svg>
  );
}
