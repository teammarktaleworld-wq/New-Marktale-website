import Link from 'next/link';

export default function AnnouncementBar() {
  return (
    <Link
      href="/contact"
      className="group flex h-[var(--bar-h)] items-center justify-center gap-2 bg-sun px-4 text-center text-sm font-medium text-ink"
    >
      <span>
        Free brand analysis<span className="hidden sm:inline">, no strings attached</span>
      </span>
      <span className="font-semibold underline decoration-2 underline-offset-4 group-hover:no-underline">
        Book yours
      </span>
    </Link>
  );
}
