// The outline of a PostSnippet, shown while posts load. It repeats the card's paddings and line heights,
// so the page doesn't jump when the real cards take its place
export function PostSnippetSkeleton() {
  return (
    <div className="accent-surface h-full rounded-3xl">
      <div className="flex animate-pulse flex-col gap-4 p-6 motion-reduce:animate-none md:p-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-6.5 w-24 rounded-full bg-white/10" />
            <div className="h-3 w-20 rounded-full bg-white/5" />
          </div>

          <div className="size-10 shrink-0 rounded-full bg-white/10" />
        </div>

        <div className="flex h-8 items-center md:h-9">
          <div className="h-6 w-3/5 rounded-lg bg-white/10 md:h-7" />
        </div>

        <div>
          <div className="flex h-6.5 items-center">
            <div className="h-3.5 w-full rounded-full bg-white/5" />
          </div>
          <div className="flex h-6.5 items-center">
            <div className="h-3.5 w-2/3 rounded-full bg-white/5" />
          </div>
        </div>

        <div className="flex gap-1.5 pt-2">
          <div className="h-5.5 w-16 rounded-full bg-white/5" />
          <div className="h-5.5 w-24 rounded-full bg-white/5" />
          <div className="h-5.5 w-14 rounded-full bg-white/5" />
        </div>
      </div>
    </div>
  );
}
