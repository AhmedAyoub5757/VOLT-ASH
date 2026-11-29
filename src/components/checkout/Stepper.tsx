const STEPS = ["Contact", "Shipping", "Payment", "Review"];

export default function Stepper({ current }: { current: number }) {
  return (
    <div className="mx-auto mb-[6dvh] flex w-full max-w-[560px] items-center">
      {STEPS.map((label, i) => (
        <div key={label} className="flex flex-1 items-center">
          <div className="flex flex-col items-center gap-2">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full text-[13px] transition-colors duration-400"
              style={{
                fontFamily: "var(--font-display)",
                background: i <= current ? "var(--color-red)" : "transparent",
                border: `1.5px solid ${i <= current ? "var(--color-red)" : "rgba(26,26,26,0.25)"}`,
                color: i <= current ? "var(--color-cream)" : "rgba(26,26,26,0.4)",
              }}
            >
              {i + 1}
            </div>
            <span
              className="text-[10px] uppercase tracking-[0.1em]"
              style={{ fontFamily: "var(--font-ui)", color: i <= current ? "var(--color-ink)" : "rgba(26,26,26,0.4)" }}
            >
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className="mx-2 h-[1.5px] flex-1" style={{ marginBottom: 18 }}>
              <div
                className="h-full transition-all duration-500 ease-out"
                style={{ width: i < current ? "100%" : "0%", background: "var(--color-red)" }}
              />
              <div className="h-full" style={{ marginTop: -1.5, background: "rgba(26,26,26,0.15)" }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}