export default function Loading() {
  return (
    <div role="status" className="grid min-h-[75svh] items-center gap-10 bg-[image:var(--canopy)] px-[var(--site-gutter)] py-14 md:grid-cols-2">
      <span className="sr-only">Loading page…</span>
      <div aria-hidden="true" className="grid gap-4">
        <div className="shimmer shimmer-bg mb-4 h-3 w-1/4 rounded" />
        <div className="shimmer shimmer-bg h-12 w-5/6 rounded-lg" />
        <div className="shimmer shimmer-bg h-12 w-2/3 rounded-lg" />
        <div className="shimmer shimmer-bg mt-5 h-4 w-4/5 rounded" />
        <div className="shimmer shimmer-bg h-4 w-3/5 rounded" />
      </div>
      <div aria-hidden="true" className="shimmer shimmer-bg aspect-[4/3] rounded-2xl" />
    </div>
  );
}
