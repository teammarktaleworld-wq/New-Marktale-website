
// marktaleworld_updated-\app\layout.tsx


import type { Metadata } from "next";
import { Gabarito, Instrument_Sans } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "./components/GoogleAnalytics";

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.marktaleworld.com"),

  title: {
    default: "Digital Marketing Agency in Delhi & Dubai | MarkTale",
    template: "%s | MarkTale",
  },

  description:
    "MarkTale is a digital marketing agency in New Delhi and Dubai for SEO, website and app development, branding, social media and Google and Meta Ads.",

  authors: [
    {
      name: "MarkTale",
      url: "https://www.marktaleworld.com",
    },
  ],

  creator: "MarkTale",
  publisher: "MarkTale",

  // Each page sets its own title, address and share card through pageMeta() in lib/seo.
  openGraph: { siteName: "MarkTale", locale: "en_IN", type: "website", images: ["/images/og-image.jpg"] },

  verification: {
    // One per Search Console owner. Removing a tag removes that owner's access.
    google: ["APNS6nHozhiQP3ShefFpxbHPSuvD0Nt-YMr-k2Wu9VE", "D2rC9x_OndZUNoi_734281mxXpOVB4wAXyqMbDA4r7s"],
  },
};

/**
 * Root layout — sets up <html>, <body>, fonts, global styles, and
 * site-wide providers (analytics, popups). Does NOT include Navbar or
 * Footer — those live in app/(main)/layout.tsx so the admin routes stay
 * free of them.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${gabarito.variable} ${instrument.variable}`}>
      <body
        className="antialiased font-body flex flex-col min-h-screen"
      >
        {/* Runs before first paint: the intro plays once per browser session. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement,s=sessionStorage;d.dataset.intro=s.getItem('mt_intro')?'seen':'play';s.setItem('mt_intro','1')}catch(e){d.dataset.intro='seen'}",
          }}
        />
        <noscript>
          <style>{'.sfx{transform:none!important;clip-path:none!important;opacity:1!important}'}</style>
        </noscript>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}