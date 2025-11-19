"use client";

import React from "react";

export default function FeaturedHeader() {
  return (
    <section
      className="relative flex h-[220px] w-full items-center justify-center bg-white"
      aria-label="Featured products header"
    >
      {/* Background word */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
      >
        <span className="text-[15vw] leading-none font-extrabold tracking-[0.2em] text-black/7">
          SNEAKER
        </span>
      </div>

      {/* Foreground titles */}
      <div className="relative text-center">
        <h2 className="text-5xl font-extrabold text-black">browse</h2>
        <p className="mt-2 text-xs tracking-[0.35em] text-black/80">PRODUCTS</p>
      </div>
    </section>
  );
}


