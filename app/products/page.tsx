"use client";

import SiteNavbar from "@/components/site-navbar";
import FeaturedHeader from "@/components/featured-header";

export default function ProductsPage() {
  return (
    <main>
      <SiteNavbar />
      <div className="pt-20 bg-white">
        <FeaturedHeader />
        <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="mt-2 text-black/70">Coming soon. This page will list all products.</p>
        </section>
      </div>
    </main>
  );
}


