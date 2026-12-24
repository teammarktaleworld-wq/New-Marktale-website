/** The two logo circles trading places. */
export default function Loader({ label = 'Loading' }: { label?: string }) {
  return (
    <span role="status" className="loader">
      <span className="sr-only">{label}</span>
    </span>
  );
}
