import { Star } from "lucide-react";
import { Review, averageRating } from "@/lib/data/reviews";

export default function ReviewsSection({ reviews }: { reviews: Review[] }) {
  const avg = averageRating(reviews);

  if (!reviews.length) return null;

  return (
    <section className="mx-auto w-full max-w-[960px] px-6 py-16 md:px-12 md:py-24">
      {/* Header & Aggregate Rating */}
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--color-ink)]/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="mb-2 block font-[var(--font-ui)] text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--color-ink)]/45">
            Customer Feedback
          </span>
          <h2 className="font-[var(--font-display)] text-3xl tracking-tight text-[var(--color-ink)] md:text-4xl">
            Reviews
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-[var(--font-display)] text-3xl leading-none text-[var(--color-ink)]">
            {avg.toFixed(1)}
          </span>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.round(avg)
                      ? "fill-[var(--color-red)] text-[var(--color-red)]"
                      : "fill-transparent text-[var(--color-red)]/30"
                  }
                />
              ))}
            </div>
            <span className="font-[var(--font-ui)] text-xs text-[var(--color-ink)]/55">
              Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </span>
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
        {reviews.map((r, i) => (
          <article
            key={r.id ?? i}
            className="flex flex-col justify-between border-b border-[var(--color-ink)]/10 pb-8"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={13}
                      className={
                        s < r.rating
                          ? "fill-[var(--color-red)] text-[var(--color-red)]"
                          : "fill-transparent text-[var(--color-red)]/30"
                      }
                    />
                  ))}
                </div>
                {r.date && (
                  <time className="font-[var(--font-ui)] text-[11px] text-[var(--color-ink)]/40">
                    {r.date}
                  </time>
                )}
              </div>

              <p className="font-[var(--font-ui)] text-sm leading-relaxed text-[var(--color-ink)]/80">
                "{r.text}"
              </p>
            </div>

            <footer className="mt-5 flex items-center gap-2.5">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-ink)]/5 font-[var(--font-ui)] text-[11px] font-medium text-[var(--color-ink)]">
                {r.author.charAt(0).toUpperCase()}
              </div>
              <span className="font-[var(--font-ui)] text-xs font-medium text-[var(--color-ink)]">
                {r.author}
              </span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}