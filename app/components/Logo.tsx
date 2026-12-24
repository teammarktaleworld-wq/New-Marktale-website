import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import SantaCap from './christmas/SantaCap';

/** White wordmark, cropped to its edges, for dark backgrounds. Set the height through className. */
export default function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label="MarkTale home" className="relative inline-block flex-none">
      <Image
        src="/logos/MarkTale-logo-transparent.png"
        alt="MarkTale, Turning Your Tale into Sales"
        width={1003}
        height={372}
        priority={priority}
        sizes="260px"
        className={cn('w-auto', className)}
      />
      <SantaCap />
    </Link>
  );
}
