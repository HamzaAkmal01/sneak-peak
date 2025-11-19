"use client";
import { useCart } from "@/components/cart-context";
import SiteNavbar from "@/components/site-navbar";
import { useState } from "react";
export const dynamic = "force-static";

type Product = {
  id: string;
  name: string;
  image: string;
  rating: number; // 1..5
  price: string; // "$8.65"
  compareAt?: string; // when on sale
};

const featured: Product = {
  id: "porsche",
  name: "Porsche Sneaker",
  image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1600&auto=format&fit=max",
  rating: 4,
  price: "$1.92",
  compareAt: "$3.88",
};

const others: Product[] = [
  {
    id: "yezzy",
    name: "Yezzy Style Sneaker",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=max",
    rating: 4,
    price: "$14.42",
  },
  {
    id: "white",
    name: "White Sneaker",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=max",
    rating: 5,
    price: "$8.65",
  },
  {
    id: "ninja",
    name: "Ninja Style Sneaker",
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1000&auto=format&fit=max",
    rating: 4,
    price: "$11.54",
    compareAt: "$14.42",
  },
  {
    id: "creative",
    name: "Creative Sneaker",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=max",
    rating: 3,
    price: "$11.54",
    compareAt: "$14.42",
  },
  {
    id: "blow",
    name: "Blow Sneaker",
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1000&auto=format&fit=max",
    rating: 4,
    price: "$8.65",
  },
  {
    id: "apuzzle",
    name: "Apuzzle Sneaker",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=max",
    rating: 4,
    price: "$14.42",
  },
];

export default function BestSellersPage() {
  return (
    <main className="bg-white">
      <SiteNavbar />
      <div className="pt-20" />
      <section className="mx-auto max-w-7xl px-6 py-6 md:py-10">
        {/* Header with background word */}
        <div className="relative flex h-[220px] w-full items-center justify-center">
          <div aria-hidden className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center">
            <span className="text-[15vw] leading-none font-extrabold tracking-[0.2em] text-black/10">SNEAKER</span>
          </div>
          <div className="relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight lowercase">best seller</h1>
            <p className="mt-2 text-xs tracking-[0.35em] text-black/80">PRODUCTS</p>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Featured left (md:col-span-2, md:row-span-2) */}
          <FeaturedCard product={featured} />

          {/* Right side smaller cards */}
          {others.map((p) => (
            <SmallCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}

function Stars({ value }: { value: number }) {
  const v = Math.max(0, Math.min(5, value));
  return <div className="text-[11px] leading-none text-black/70">{"★".repeat(v)}{"☆".repeat(5 - v)}</div>;
}

function FeaturedCard({ product }: { product: Product }) {
  return (
    <article className="md:col-span-2 md:row-span-2 rounded-xl border border-black/10 bg-white shadow-[0_10px_30px_-24px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-[16/13] overflow-hidden rounded-t-xl bg-white">
        {product.compareAt && (
          <span className="absolute left-3 top-3 rounded-full bg-black px-2 py-1 text-[10px] font-semibold tracking-wide text-white">sale!</span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="px-5 py-4 text-center">
        <div className="text-[15px] font-semibold text-black">{product.name}</div>
        <div className="mt-1"><Stars value={product.rating} /></div>
        <div className="mt-2 text-[15px]">
          {product.compareAt ? (
            <>
              <span className="mr-2 text-[13px] text-black/45 line-through">{product.compareAt}</span>
              <span className="font-semibold text-black">{product.price}</span>
            </>
          ) : (
            <span className="font-medium text-black">{product.price}</span>
          )}
        </div>
      </div>
    </article>
  );
}


function SmallCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  
  const handleAddToCart = () => {
    add({ id: product.id, name: product.name, price: parseFloat(product.price.replace(/[^0-9.]/g, "")), image: product.image });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <article className="group relative overflow-hidden rounded-xl border border-black/10 bg-white">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl bg-white">
        {product.compareAt && (
          <span className="absolute left-3 top-3 rounded-full bg-black px-2 py-1 text-[10px] font-semibold tracking-wide text-white">sale!</span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="px-4 py-4 text-center">
        <div className="text-[14px] font-semibold text-black">{product.name}</div>
        <div className="mt-1"><Stars value={product.rating} /></div>
        <div className="mt-2 text-[14px]">
          {product.compareAt ? (
            <>
              <span className="mr-2 text-[12px] text-black/45 line-through">{product.compareAt}</span>
              <span className="font-semibold text-black">{product.price}</span>
            </>
          ) : (
            <span className="font-medium text-black">{product.price}</span>
          )}
        </div>
      </div>
      <button
        type="button"
        className={`absolute inset-x-0 bottom-0 translate-y-full px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 group-hover:translate-y-0 ${
          isAdded 
            ? 'bg-red-500 text-white scale-105' 
            : 'bg-black text-white hover:scale-105'
        }`}
        onClick={handleAddToCart}
      >
        {isAdded ? 'Added!' : 'Add to cart'}
      </button>
    </article>
  );
}


