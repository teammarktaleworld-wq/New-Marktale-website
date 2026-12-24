import { contact } from '@/lib/contact';
import EnquiryForm, { type EnquiryFormProps } from './EnquiryForm';
import SplitText from '@/components/ui/SplitText';

interface ContactBlockProps {
  title: string;
  intro: string;
  id?: string;
  form?: EnquiryFormProps;
  children?: React.ReactNode;
}

/** Contact details on yellow, enquiry form on white, as one split band. */
export default function ContactBlock({ title, intro, id, form, children }: ContactBlockProps) {
  return (
    <section id={id} className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="bg-sun px-[clamp(1.25rem,4vw,3.5rem)] py-16 md:py-24">
        <h2 className="t-title max-w-[11ch]"><SplitText>{title}</SplitText></h2>
        <p className="t-lead mt-6 max-w-[38ch]">{intro}</p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {contact.offices.map((office) => (
            <address key={office.country} className="not-italic">
              <p className="t-sub">{office.country}</p>
              <a href={office.map} target="_blank" rel="noopener noreferrer" className="mt-2 block hover:underline">
                {office.address}
              </a>
              <a href={office.phoneHref} className="block font-semibold hover:underline">
                {office.phone}
              </a>
            </address>
          ))}
        </div>

        <div className="mt-10 space-y-1">
          <a href={contact.emailHref} className="block break-all font-semibold hover:underline">
            {contact.email}
          </a>
          <p>{contact.hours}</p>
          <p className="pt-3">
            <a href={contact.whatsappHref()} target="_blank" rel="noopener noreferrer" className="tlink">
              Message us on WhatsApp
            </a>
          </p>
        </div>
        {children}
      </div>

      <div className="bg-white px-[clamp(1.25rem,4vw,4.5rem)] py-16 md:py-24">
        <div className="max-w-2xl">
          <EnquiryForm {...form} />
        </div>
      </div>
    </section>
  );
}
