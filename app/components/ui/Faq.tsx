import { Plus } from 'lucide-react';
import SplitText from './SplitText';
import { JsonLd, faqSchema } from '@/lib/seo';

interface FaqProps {
  title?: string;
  intro?: React.ReactNode;
  items: { question: string; answer: string }[];
}

/** Questions as native disclosures: work without JavaScript, findable with Ctrl+F. */
export default function Faq({ title = 'Questions people ask', intro, items }: FaqProps) {
  if (items.length === 0) return null;
  return (
    <section className="bg-white">
      <JsonLd data={faqSchema(items)} />
      <div className="wrap band grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <h2 className="t-title max-w-[10ch]"><SplitText>{title}</SplitText></h2>
          {intro && <p className="t-lead mt-6 max-w-[34ch] text-muted">{intro}</p>}
        </div>
        <div className="border-t-2 border-ink">
          {items.map((item, i) => (
            <details key={item.question} open={i === 0} className="group/faq border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="t-sub">{item.question}</span>
                <span className="grid size-10 flex-none place-items-center rounded-full bg-mist transition-colors group-open/faq:bg-sun">
                  <Plus size={20} className="transition-transform duration-300 group-open/faq:rotate-45" aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-8 text-[1.0625rem] leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
