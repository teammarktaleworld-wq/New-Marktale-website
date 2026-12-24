import PageHero from '../ui/PageHero';
import Stats from '../ui/Stats';

export default function VisualJourneyHero() {
  return (
    <>
      <PageHero
        title="The work, and what it did"
        description="Marketing, SEO, app and branding case studies from restaurants, ride-hailing, groceries, jewellery and education. Open any of them for the brief, what we made and the result."
      />
      <section className="bg-white">
        <div className="wrap pt-16 md:pt-24">
          <h2 className="sr-only">In numbers</h2>
          <Stats
            items={[
              { value: '30+', label: 'brands built' },
              { value: '10M+', label: 'people reached' },
              { value: '500K+', label: 'lives touched' },
              { value: '4', label: 'countries' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
