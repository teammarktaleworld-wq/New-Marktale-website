import { NEW_YEAR_THEME } from '@/lib/newYear';

/**
 * Party hat for the yellow circle of the cropped MarkTale wordmark
 * (/logos/MarkTale-logo-transparent.png). Sized in percentages, so the parent
 * must be `relative` and wrap the logo tightly.
 */
export default function PartyHat() {
  if (!NEW_YEAR_THEME) return null;

  return (
    <svg
      viewBox="0 0 56 58"
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{ left: '-0.5%', top: '-19%', width: '14.5%', transform: 'rotate(-16deg)' }}
    >
      <defs>
        <clipPath id="party-hat">
          <path d="M28 9 48 50Q28 58 8 50Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#party-hat)">
        <rect width="56" height="58" fill="#0287e7" />
        <path d="M0 33 56 15v9L0 42ZM0 51l56-18v9L0 60Z" fill="#fff" />
      </g>
      <circle cx="28" cy="9" r="7" fill="#fff" stroke="#0b0c10" strokeWidth="2" />
    </svg>
  );
}
