export function ContentCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl border border-neutral-100 overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-100 via-neutral-200 to-neutral-100 animate-shimmer bg-[length:200%_100%]" />
      </div>
      <div className="p-5 space-y-4">
        <div className="h-5 bg-neutral-100 rounded animate-pulse w-3/4" />
        <div className="h-3 bg-neutral-100 rounded animate-pulse w-1/2" />
        <div className="flex gap-4 py-2">
          <div className="h-4 bg-neutral-100 rounded animate-pulse w-20" />
          <div className="h-4 bg-neutral-100 rounded animate-pulse w-24" />
        </div>
        <div className="h-8 bg-neutral-100 rounded animate-pulse w-1/3" />
      </div>
    </div>
  );
}