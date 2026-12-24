import ScrollWords from '@/components/ui/ScrollWords';
import SplitText from '@/components/ui/SplitText';

const departments = [
  'Social media',
  'Digital strategy',
  'Performance marketing',
  'Design and video',
  'Copywriting',
  'SEO and analytics',
  'Web development',
  'Client service',
];

const teamMembers = [
  {
    name: 'Vaibhav',
    role: 'App Developer',
    description:
      'Builds fast, scalable mobile apps that people find easy to use, from API integration to interface details and performance.',
  },
  {
    name: 'Abhishek',
    role: 'Senior Software Developer',
    description:
      'Works on scalable web applications, backend architecture and databases, and keeps every project secure and efficient.',
  },
  {
    name: 'Priya',
    role: 'Digital Marketing Specialist',
    description:
      'Runs SEO, content planning, social media and performance campaigns that help businesses build a presence online.',
  },
];

export default function TeamCulture() {
  return (
    <section className="bg-deep text-white">
      <div className="wrap band">
        <h2 className="t-title max-w-[15ch]"><SplitText>People you would work with</SplitText></h2>
        <ul className="rise-rows mt-14 grid gap-x-12 gap-y-12 md:grid-cols-3">
          {teamMembers.map((member) => (
            <li key={member.name} className="border-t-2 border-white pt-6">
              <h3 className="font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-none tracking-[-0.035em]">
                {member.name}
              </h3>
              <p className="mt-3 font-semibold text-sun">{member.role}</p>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-white/90">{member.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-20 max-w-[40ch] text-white/90">A team of 50+ across eight departments:</p>
        <ScrollWords className="mt-4 max-w-[34ch] font-heading text-[clamp(1.5rem,2.8vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.025em]">
          {`${departments.join(', ')}.`}
        </ScrollWords>
      </div>
    </section>
  );
}
