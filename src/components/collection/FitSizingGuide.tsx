import { SIZE_ROWS as ROWS, FIT_NOTES } from "@/lib/data/sizing";

export default function FitSizingGuide() {
  return (
    <section className="layout-section w-full" style={{ background: "var(--color-cream)" }}>
      <div className="layout-container flex max-w-[1000px] flex-col gap-10">
        <div className="flex flex-col gap-3 text-center">
          <span className="text-[11px] font-medium uppercase tracking-[0.4em]" style={{ fontFamily: "var(--font-ui)", color: "var(--color-green)" }}>
            Fit &amp; Sizing
          </span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)]" style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}>
            Know Before You Order
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center" style={{ fontFamily: "var(--font-ui)" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(26,26,26,0.15)" }}>
                <th className="py-3 text-[11px] uppercase tracking-[0.15em]" style={{ color: "rgba(26,26,26,0.5)" }}>Size</th>
                <th className="py-3 text-[11px] uppercase tracking-[0.15em]" style={{ color: "rgba(26,26,26,0.5)" }}>Chest (in)</th>
                <th className="py-3 text-[11px] uppercase tracking-[0.15em]" style={{ color: "rgba(26,26,26,0.5)" }}>Waist (in)</th>
                <th className="py-3 text-[11px] uppercase tracking-[0.15em]" style={{ color: "rgba(26,26,26,0.5)" }}>Hip (in)</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.size} style={{ borderBottom: "1px solid rgba(26,26,26,0.08)" }}>
                  <td className="py-3 text-[14px]" style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}>{r.size}</td>
                  <td className="py-3 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{r.chest}</td>
                  <td className="py-3 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{r.waist}</td>
                  <td className="py-3 text-[13px]" style={{ color: "rgba(26,26,26,0.7)" }}>{r.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {FIT_NOTES.map((f) => (
            <div key={f.fit} className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium" style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}>{f.fit}</span>
              <span className="text-[12px]" style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.55)" }}>{f.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}