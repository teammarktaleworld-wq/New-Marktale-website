import Image from 'next/image';

const logos = [
  { name: 'Biryani Bar Kitchener', file: 'Biryani-Bar-Kitchener-Logo-1-scaled-1.png' },
  { name: 'Last Mile Care', file: 'LMC-logo-scaled.png' },
  { name: 'Dee Cee Accessories', file: 'Dee-Cee-Accessories (1).png' },
  { name: 'Noida Run Half Marathon', file: 'Noida-Run-logo.png' },
  { name: 'String Theory', file: 'string-theory-logo-.png' },
  { name: 'Theme Interiors', file: 'Theme-Interiors-e1747653537500.png' },
  { name: 'Prun Sports', file: 'Prun-Sports-logo.png' },
  { name: 'Writing Rodgers', file: 'Writing-Rodgers.png' },
  { name: 'Indian Jewelryish', file: 'Indian-Jewelryish.png' },
  { name: 'Surbhee PEB', file: 'Surbhee-PEB-e1747653635952.png' },
  { name: 'Jann Dhwani', file: 'JD-Logo.png' },
];

export default function ClientStrip() {
  return (
    <section aria-label="Clients" className="overflow-hidden bg-ink py-10 md:py-12">
      <div className="flex w-max animate-marquee [--duration:45s] hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex items-center">
            {logos.map((logo) => (
              <li key={logo.file} className="px-8 md:px-12">
                <Image
                  src={`/logos/${logo.file}`}
                  alt={copy === 0 ? logo.name : ''}
                  width={160}
                  height={64}
                  className="h-12 w-auto max-w-[150px] object-contain md:h-16"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
