import React from "react";
import Link from "next/link";
import ProductCard from "./product-card";

const sampleProducts = [
  {
    id: "1",
    name: "White Sneaker",
    imageSrc: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=max",
    price: "PKR 2,450",
    rating: 4,
  },
  {
    id: "2",
    name: "Blow Sneaker",
    imageSrc: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=max",
    price: "PKR 2,450",
    rating: 4,
  },
  {
    id: "3",
    name: "Porsche Sneaker",
    imageSrc: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=max",
    price: "PKR 545",
    compareAtPrice: "PKR 1,100",
    onSale: true,
    rating: 4,
  },
  {
    id: "4",
    name: "Air Hurache Sneaker",
    imageSrc: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=max",
    price: "PKR 2,450",
    rating: 4,
  },
];

export default function DesktopProducts() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid grid-cols-4 gap-8">
        {sampleProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/productDisplay"
          className="inline-flex items-center justify-center rounded-md border border-black px-6 py-3 text-sm font-semibold text-black hover:bg-black hover:text-white transition-colors"
        >
          Shop more products
        </Link>
      </div>
    </section>
  );
}


