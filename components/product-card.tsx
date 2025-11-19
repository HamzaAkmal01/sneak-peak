"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/components/cart-context";

type Product = {
  id: string;
  name: string;
  imageSrc: string;
  price: string;
  compareAtPrice?: string;
  onSale?: boolean;
  rating?: number; // 0-5
};

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  const rating = Math.max(0, Math.min(5, product.rating ?? 0));
  const { add } = useCart();
  return (
    <div className="group relative overflow-hidden rounded-xl border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.25)]">
      {/* Media */}
      <Link href={`/products/${product.id}`} className="block focus:outline-none">
        <div
          className="relative aspect-[4/3] w-full overflow-hidden"
          style={{
            background: "radial-gradient(120% 80% at 50% 0%, rgba(0,0,0,0.04), rgba(0,0,0,0.02))",
          }}
        >
          {product.onSale && (
            <span className="absolute left-3 top-3 rounded-full bg-black px-2 py-1 text-[10px] font-semibold tracking-wide text-white">
              SALE
            </span>
          )}
          <img
            src={product.imageSrc}
            alt={product.name}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.07]"
          />
        </div>
      </Link>

      {/* Body */}
      <div className="px-4 py-4 text-center">
        <Link href={`/products/${product.id}`} className="block text-[15px] font-semibold tracking-tight text-black hover:underline">
          {product.name}
        </Link>
        {rating > 0 && (
          <div className="mt-1 text-[11px] leading-none text-yellow-600">{"★".repeat(rating)}{"☆".repeat(5 - rating)}</div>
        )}
        <div className="mt-2 text-[15px]">
          {product.onSale && product.compareAtPrice ? (
            <>
              <span className="mr-2 align-middle text-[13px] text-black/45 line-through">{product.compareAtPrice}</span>
              <span className="align-middle font-semibold text-black">{product.price}</span>
            </>
          ) : (
            <span className="font-medium text-black">{product.price}</span>
          )}
        </div>
      </div>

      {/* Slide-up Add Bar */}
      <button
        type="button"
        className="absolute inset-x-0 bottom-0 translate-y-full bg-black px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-white transition-transform duration-300 group-hover:translate-y-0"
        aria-label="Add to cart"
        onClick={() => add({ id: product.id, name: product.name, price: parsePrice(product.price), image: product.imageSrc })}
      >
        Add to cart
      </button>
    </div>
  );
}

function parsePrice(price: string): number {
  // Accept formats like "PKR 2,450" or "2450" etc.
  const digits = price.replace(/[^0-9]/g, "");
  return Number(digits || 0);
}


