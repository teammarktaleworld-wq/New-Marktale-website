import Reveal from '../ui/Reveal';

const items = [
  {
    title: 'Strategy before tactics',
    desc: 'We start from data, then blend traditional and digital techniques into a plan made for your brand.',
  },
  {
    title: 'Numbers you can check',
    desc: 'Every service is set up to be tracked, so you can see what your marketing is doing and improve it.',
  },
  {
    title: 'One brand, every channel',
    desc: 'Traditional and digital work together, so people meet the same brand wherever they find you.',
  },
];

export default function PhilosophyGrid() {
  return (
    <section className="bg-sun">
      <div className="wrap band">
        <h2 className="sr-only">How we think</h2>
        <ul className="border-t-2 border-ink">
          {items.map((item) => (
            <li key={item.title} className="border-b-2 border-ink py-9 md:py-12">
              <Reveal className="grid items-end gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16">
                <h3 className="t-hero text-[clamp(2.25rem,5.4vw,5rem)]">{item.title}</h3>
                <p className="t-lead">{item.desc}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
