"use client";

import { useState } from "react";

export default function FloatingInput({
  label, value, onChange, type = "text", required = true, maxLength,
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; required?: boolean; maxLength?: number;
}) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div className="relative flex flex-col" style={{ paddingTop: 18 }}>
      <label
        className="pointer-events-none absolute left-0 transition-all duration-250 ease-out"
        style={{
          fontFamily: "var(--font-ui)",
          top: floated ? 0 : 22,
          fontSize: floated ? 11 : 14,
          letterSpacing: floated ? "0.15em" : "0",
          textTransform: floated ? "uppercase" : "none",
          color: focused ? "var(--color-red)" : "rgba(26,26,26,0.45)",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        required={required}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="bg-transparent pb-2 text-[15px] outline-none"
        style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}
      />
      <div className="relative h-[1px] w-full" style={{ background: "rgba(26,26,26,0.15)" }}>
        <div
          className="absolute left-0 top-0 h-[1.5px] transition-all duration-400 ease-out"
          style={{ width: focused ? "100%" : "0%", background: "var(--color-red)" }}
        />
      </div>
    </div>
  );
}