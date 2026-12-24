'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';

/** Instagram thumbnails can disappear at any time; this swaps in a local picture when one does. */
export default function FallbackImage({ src, fallback, alt, ...props }: ImageProps & { fallback: string }) {
  const [failed, setFailed] = useState(false);
  return <Image src={failed ? fallback : src} alt={alt} onError={() => setFailed(true)} {...props} />;
}
