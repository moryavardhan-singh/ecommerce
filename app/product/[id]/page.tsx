import { getProductById } from "@/lib/mongodb";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl py-12 px-6">
      <div className="mb-8">
        <Link className="text-slate-500 font-bold uppercase tracking-widest hover:text-primary flex items-center gap-2 transition-colors inline-flex" href="/#collection">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Collection
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white dark:bg-zinc-950 border-4 border-slate-200 dark:border-zinc-800">
        <div className="aspect-square bg-slate-100 dark:bg-zinc-900 flex items-center justify-center relative overflow-hidden border-b-4 md:border-b-0 md:border-r-4 border-slate-200 dark:border-zinc-800">
          {product.imageUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <svg className="h-32 w-32 text-slate-300 dark:text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          )}
        </div>
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate-900 dark:text-white mb-6">
            {product.name}
          </h1>
          <div className="text-3xl font-black text-slate-900 dark:text-white mb-8">
            ${product.price.toFixed(2)}
          </div>
          
          <div className="mb-12">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white mb-4 border-b-2 border-slate-100 dark:border-zinc-800 pb-2">Description</h3>
            <p className="text-lg font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
              {product.description || "No detailed description provided for this essential."}
            </p>
          </div>

          <div className="flex flex-col gap-4 mt-auto">
            <button className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black uppercase tracking-widest px-8 py-5 hover:bg-primary dark:hover:bg-primary hover:text-white transition-colors text-lg">
              Add to Cart
            </button>
            <Link href={`/edit-product/${product.id}`} className="w-full text-center bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-300 font-bold uppercase tracking-widest px-8 py-4 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors">
              Edit Product
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
