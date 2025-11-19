import Link from "next/link";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <Link href="/products" className="text-sm text-black/70 hover:underline">← Back to products</Link>
      <div className="mt-6 grid grid-cols-2 gap-10">
        <div className="aspect-square rounded-md bg-black/5 flex items-center justify-center">
          <img src="/placeholder.jpg" alt="Product" className="w-full h-full object-contain" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Product {id}</h1>
          <p className="mt-3 text-lg font-semibold">PKR 2,450</p>
          <p className="mt-4 text-black/70">This is a placeholder product detail page. You can design this later.</p>
          <button className="mt-6 inline-flex items-center justify-center rounded-md bg-black px-5 py-3 text-white text-sm font-semibold">Add to cart</button>
        </div>
      </div>
    </main>
  );
}


