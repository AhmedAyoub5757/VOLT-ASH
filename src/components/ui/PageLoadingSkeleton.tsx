export default function PageLoadingSkeleton({
  variant = "page",
}: {
  variant?: "page" | "collection";
}) {
  const isCollection = variant === "collection";

  return (
    <main
      data-aos-ignore
      aria-busy="true"
      aria-label={isCollection ? "Loading collection" : "Loading page"}
      className="min-h-[100dvh] bg-[var(--color-cream)] px-5 pb-20 pt-[13dvh] md:px-12"
    >
      <div role="status" className="sr-only">
        Loading {isCollection ? "collection" : "page"}...
      </div>

      <div className="mx-auto max-w-[1400px]">
        <div className="skeleton-shimmer h-2.5 w-28 rounded-full" />
        <div className="mt-5 flex flex-col gap-3">
          <div className="skeleton-shimmer h-10 w-[min(34rem,85%)] rounded-lg md:h-14" />
          <div className="skeleton-shimmer h-3 w-[min(24rem,70%)] rounded-full" />
        </div>

        {isCollection ? (
          <>
            <div className="mt-10 flex flex-wrap gap-2 border-y border-black/10 py-5">
              {Array.from({ length: 10 }).map((_, index) => (
                <div
                  key={index}
                  className="skeleton-shimmer h-8 w-14 rounded-full"
                />
              ))}
              <div className="skeleton-shimmer ml-auto h-8 w-28 rounded-full" />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <div className="skeleton-shimmer aspect-[4/5] rounded-2xl" />
                  <div className="flex items-center justify-between gap-3">
                    <div className="skeleton-shimmer h-3 w-2/3 rounded-full" />
                    <div className="skeleton-shimmer h-3 w-10 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="skeleton-shimmer mt-10 h-[35dvh] min-h-56 rounded-2xl md:h-[46dvh]" />
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="skeleton-shimmer aspect-[4/5] rounded-2xl" />
              ))}
            </div>
            <div className="mt-12 flex flex-col gap-3">
              <div className="skeleton-shimmer h-4 w-5/6 rounded-full" />
              <div className="skeleton-shimmer h-4 w-2/3 rounded-full" />
              <div className="skeleton-shimmer h-4 w-3/4 rounded-full" />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
