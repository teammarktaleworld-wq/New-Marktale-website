import CountUp from './CountUp';

/** A row of figures on hairlines. */
export default function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-10 border-t-2 border-current pt-8 md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-2 opacity-75">{item.label}</dt>
          <dd className="t-title"><CountUp value={item.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
