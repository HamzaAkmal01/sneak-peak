"use client";

import React from "react";
import Link from "next/link";

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconBag() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 2h12v4H6z" />
      <path d="M3 6h18l-1.5 14.5a2 2 0 0 1-2 1.5H6.5a2 2 0 0 1-2-1.5L3 6z" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export default function MobileHome() {
  return (
    <div className="md:hidden w-full min-h-svh bg-white">
      {/* Announcement bar */}
      <div className="w-full text-center text-[11px] tracking-wide text-black/70 py-2 border-b border-black/10">
        Authenticity Guaranteed.
      </div>

      {/* Top nav */}
      <div className="flex items-center justify-between px-4 py-3">
        <button aria-label="Open menu" className="text-black">
          <IconMenu />
        </button>
        <div className="flex items-center gap-1 select-none">
          <span className="inline-block h-5 w-6 bg-black" aria-hidden />
          <span className="inline-block h-5 w-6 bg-black ml-1" aria-hidden />
          <span className="sr-only">Brand</span>
        </div>
        <div className="flex items-center gap-4 text-black">
          <button aria-label="Search"><IconSearch /></button>
          <button aria-label="Bag"><IconBag /></button>
        </div>
      </div>

      {/* Hero section */}
      <section className="relative overflow-hidden mx-3 mb-6 rounded-md" aria-label="Hero">
        <div className="relative h-[380px] w-full bg-[#2F4CF4]">
          {/* Grid of sneakers */}
          <div className="absolute inset-0 grid grid-cols-3 gap-4 p-4">
            {Array.from({ length: 18 }).map((_, i) => (
              <img
                key={i}
                src="/shoe (2).png"
                alt="Sneaker"
                className="w-full h-auto object-contain drop-shadow-[0_6px_6px_rgba(0,0,0,0.35)]"
                style={{ transform: `rotate(${(i % 6) * 6 - 12}deg)` }}
              />
            ))}
          </div>

          {/* CTA */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Link
              href="#shop"
              className="inline-flex items-center justify-center bg-black text-white px-6 py-3 text-xs tracking-widest font-semibold"
            >
              SHOP SHOES
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


