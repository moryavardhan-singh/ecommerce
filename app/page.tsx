import Link from "next/link";
import { getProducts } from "@/lib/mongodb";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="space-y-0">
      <Hero />
      <section id="collection" className="mx-auto w-full max-w-6xl px-6 py-20 space-y-12">
        <div className="flex items-end justify-between border-b-4 border-slate-200 dark:border-zinc-800 pb-4">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white">The Collection</h2>
          </div>
          <div className="text-sm font-bold uppercase tracking-widest text-slate-500">
            {products.length} {products.length === 1 ? 'Item' : 'Items'}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="bg-slate-50 dark:bg-zinc-900 border-4 border-dashed border-slate-200 dark:border-zinc-800 py-32 text-center flex flex-col items-center">
            <div className="bg-slate-200 dark:bg-zinc-800 p-6 mb-6">
              <svg className="h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-3">Collection is Empty</h3>
            <p className="text-slate-500 font-medium max-w-sm mb-6">We are currently sourcing new essentials for the modern pioneer.</p>
            <Link className="bg-primary text-primary-foreground px-6 py-3 font-bold uppercase tracking-widest hover:opacity-90" href="/add-product">
              Curate a Product
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
