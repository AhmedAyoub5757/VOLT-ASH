const PILLARS = [
  {
    index: "01",
    eyebrow: "Garment Longevity",
    title: "Fabric & Care",
    body: "Cold gentle wash, line dry in shade. Each weave is pre-washed in small batches to hold drape and color across seasons.",
  },
  {
    index: "02",
    eyebrow: "Tailored Confidence",
    title: "Easy Size Exchanges",
    body: "Between sizes? Request a complimentary size swap within 14 days of delivery—unworn, tags intact, zero restocking fee.",
  },
  {
    index: "03",
    eyebrow: "Atelier Handling",
    title: "Direct Dispatch",
    body: "Orders placed before 2 PM ship same-day in plastic-free archival tissue, with every delivery note read prior to packing.",
  },
];

export default function CartAssurance() {
  return (
    <section
      aria-label="Care and fit promise"
      className="mt-[10dvh] border-t pt-[6dvh]"
      style={{ borderColor: "rgba(26,26,26,0.12)" }}
    >
      <div className="mb-8 flex flex-col gap-1.5">
        <span
          className="text-[10px] font-medium uppercase tracking-[0.35em]"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}
        >
          The Studio Standard
        </span>
        <h2
          className="text-[clamp(1.4rem,2.6vw,1.9rem)]"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
        >
          Before your order leaves the table.
        </h2>
      </div>

      <div
        className="grid grid-cols-1 divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0"
        style={{ borderColor: "rgba(26,26,26,0.12)" }}
      >
        {PILLARS.map((pillar) => (
          <div
            key={pillar.index}
            className="flex flex-col justify-between gap-4 py-7 md:px-7 md:first:pl-0 md:last:pr-0"
          >
            <div className="flex items-center justify-between">
              <span
                className="text-[10px] font-medium uppercase tracking-[0.28em]"
                style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}
              >
                {pillar.eyebrow}
              </span>
              <span
                className="text-[11px]"
                style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.35)" }}
              >
                {pillar.index}
              </span>
            </div>

            <div>
              <h3
                className="mb-2 text-[1.25rem]"
                style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
              >
                {pillar.title}
              </h3>
              <p
                className="text-[13px] leading-relaxed"
                style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.65)" }}
              >
                {pillar.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}