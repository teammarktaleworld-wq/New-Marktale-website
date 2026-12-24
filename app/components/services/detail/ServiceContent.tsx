import { cn } from '@/lib/utils';
import type { ServiceSection } from '@/lib/servicesData';

/** "Discovery: we define goals" becomes a bold lead and its explanation. */
const splitLead = (item: string) => {
  const at = item.indexOf(': ');
  return at > 0 && at < 60 ? { lead: item.slice(0, at), rest: item.slice(at + 2) } : { lead: null, rest: item };
};

function SectionList({ list, type }: Pick<ServiceSection, 'list' | 'type'>) {
  if (!list?.length) return null;
  const ordered = type === 'process';
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={cn('mt-10', type === 'grid' && 'grid gap-x-10 sm:grid-cols-2')}>
      {list.map((item, i) => {
        const { lead, rest } = splitLead(item);
        return (
          <li key={item} className="flex gap-6 border-t border-current/20 py-5">
            {ordered && (
              <span aria-hidden="true" className="w-8 flex-none font-heading text-[2.25rem] font-bold leading-none text-sky">
                {i + 1}
              </span>
            )}
            <div>
              {lead && <h3 className="t-sub mb-2">{lead}</h3>}
              <p className={cn('text-[1.0625rem] leading-relaxed', lead ? 'text-muted' : 'font-medium')}>{rest}</p>
            </div>
          </li>
        );
      })}
    </Tag>
  );
}

export default function ServiceContent({ sections }: { sections: ServiceSection[] }) {
  return (
    <div className="border-t border-line bg-white">
      {sections.map((section, i) => {
        const highlight = section.type === 'highlight';
        return (
          <section key={section.title ?? i} className={cn(highlight ? 'bg-deep text-white' : 'bg-white')}>
            <div className="wrap grid gap-8 py-16 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
              <div>
                {section.title && (
                  <h2 className="t-title lg:sticky lg:top-[calc(var(--nav-h)+40px)] lg:text-[clamp(2rem,3.2vw,3rem)]">
                    {section.title}
                  </h2>
                )}
              </div>
              <div>
                {section.subtitle && <p className="t-sub mb-4">{section.subtitle}</p>}
                <p className={cn('t-lead max-w-[62ch]', highlight ? 'text-white' : 'text-ink-soft')}>{section.content}</p>
                <SectionList list={section.list} type={section.type} />
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
