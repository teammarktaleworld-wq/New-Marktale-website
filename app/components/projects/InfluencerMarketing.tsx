import Stats from '../ui/Stats';
import CountUp from '@/components/ui/CountUp';
import SplitText from '@/components/ui/SplitText';

const campaigns = [
  { brand: 'Delhi059', creator: '@foodie_canada', platform: 'Instagram', reach: '2.1M', engagement: '8.5%', conversions: '450+', roi: '12x' },
  { brand: 'Dee Cee Accessories', creator: '@fashion_forward', platform: 'Instagram', reach: '1.8M', engagement: '12.3%', conversions: '320+', roi: '15x' },
  { brand: 'Astro Nexus', creator: '@cosmic_vibes', platform: 'YouTube', reach: '3.5M', engagement: '6.8%', conversions: '890+', roi: '18x' },
  { brand: 'Biryani Bar', creator: '@food_explorer', platform: 'Instagram', reach: '2.8M', engagement: '9.2%', conversions: '670+', roi: '14x' },
];

export default function InfluencerMarketing() {
  return (
    <section className="bg-white">
      <div className="wrap band">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <h2 className="t-title max-w-[13ch]"><SplitText>Creators who move the numbers</SplitText></h2>
          <p className="t-lead max-w-[40ch] text-muted">
            We match brands with creators whose audience already cares, then track it down to the sale.
          </p>
        </div>

        <ul className="rise-rows mt-14 border-t-2 border-ink">
          {campaigns.map((campaign) => (
            <li
              key={campaign.brand}
              className="grid items-center gap-x-10 gap-y-5 border-b border-line py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto]"
            >
              <div>
                <h3 className="font-heading text-[clamp(1.625rem,2.7vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                  {campaign.brand}
                </h3>
                <p className="mt-1.5 text-muted">
                  {campaign.creator} on {campaign.platform}
                </p>
              </div>
              <dl className="grid grid-cols-3 gap-4">
                {[
                  ['Reach', campaign.reach],
                  ['Engagement', campaign.engagement],
                  ['Conversions', campaign.conversions],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[0.9375rem] text-muted">{label}</dt>
                    <dd className="t-sub mt-1">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="t-title text-deep">
                <CountUp value={campaign.roi} /> <span className="t-sub">ROI</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-20">
          <Stats
            items={[
              { value: '50+', label: 'creator partnerships' },
              { value: '25M+', label: 'total reach' },
              { value: '15x', label: 'average ROI' },
              { value: '95%', label: 'of campaigns hit their goal' },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
