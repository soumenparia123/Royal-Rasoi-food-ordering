export default function SkeletonCard() {
  return (
    <div className="card-surface overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-surface2" />
      <div className="p-4 space-y-2">
        <div className="h-4 w-3/4 rounded bg-surface2" />
        <div className="h-3 w-1/2 rounded bg-surface2" />
        <div className="h-5 w-2/3 rounded bg-surface2" />
      </div>
    </div>
  );
}
