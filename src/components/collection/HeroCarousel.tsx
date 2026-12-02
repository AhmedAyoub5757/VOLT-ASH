"use client";

import Image from "next/image";

export default function HeroCarousel() {
  return (
    <section
      data-navbar-theme="dark"
      className="relative w-full overflow-hidden"
      style={{ height: "56dvh" }}
    >
      <Image
        src="/assets/brand/checkout.jpg"
        alt="VOLT & ASH checkout"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    </section>
  );
}
