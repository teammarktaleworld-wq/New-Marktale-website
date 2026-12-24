'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';

const GA_ID = 'G-N1L0FK93ML';

/** Calls, emails and WhatsApp chats are leads too, wherever the link sits on the site. */
function contactEvent(href: string) {
  if (href.startsWith('tel:')) return 'phone_click';
  if (href.startsWith('mailto:')) return 'email_click';
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp_click';
  return null;
}

export default function GoogleAnalytics() {
  // The team's own work in the admin area would only distort the visitor numbers.
  const isAdmin = usePathname()?.startsWith('/admin');

  useEffect(() => {
    if (isAdmin) return;
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element).closest?.('a')?.getAttribute('href');
      const name = href && contactEvent(href);
      if (name) track(name, { page_path: window.location.pathname });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
