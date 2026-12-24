import { CHRISTMAS_THEME } from '@/lib/christmas';

/**
 * Santa cap that sits on the yellow circle of the cropped MarkTale wordmark
 * (/logos/MarkTale-logo-transparent.png). Sized in percentages, so the parent
 * must be `relative` and wrap the logo tightly.
 */
export default function SantaCap() {
  if (!CHRISTMAS_THEME) return null;

  return (
    <svg
      viewBox="0 0 64 48"
      aria-hidden="true"
      className="absolute pointer-events-none"
      style={{ left: '-4.5%', top: '-24%', width: '24%', transform: 'rotate(-12deg)' }}
    >
      <path
        d="M10 38C11 20 22 5 36 5c11 0 19 9 21 22-5-6-9-8-13-8 4 6 6 12 6 19Z"
        fill="#e11d2e"
      />
      <path d="M44 19c4 6 6 12 6 19h-8c1-8 0-14-4-20 2 0 4 0 6 1Z" fill="#a90f1f" />
      <rect x="4" y="34" width="52" height="12" rx="6" fill="#fff" />
      <circle cx="57" cy="29" r="6" fill="#fff" />
    </svg>
  );
}
