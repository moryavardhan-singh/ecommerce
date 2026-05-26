import Link from "next/link";

export function ProductCard({ product }: { product: any }) {
  return (
    <article className="flex flex-col justify-between border-4 border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-colors hover:border-primary dark:hover:border-primary">
      <Link href={`/product/${product.id}`} className="block group">
        <div className="aspect-[4/3] bg-slate-100 dark:bg-zinc-900 flex items-center justify-center border-b-4 border-slate-200 dark:border-zinc-800 overflow-hidden relative">
           {product.imageUrl ? (
             <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
           ) : (
             <svg className="h-16 w-16 text-slate-300 dark:text-zinc-700 transition-transform duration-700 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
           )}
        </div>
      </Link>
      <div className="p-6 flex-1 flex flex-col">
        <Link href={`/product/${product.id}`} className="hover:text-primary transition-colors">
          <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white line-clamp-1">{product.name}</h3>
        </Link>
        <p className="mt-3 text-sm font-medium text-slate-500 line-clamp-2 flex-1 leading-relaxed">{product.description || "No description provided."}</p>
        <div className="mt-6 pt-6 border-t-2 border-slate-100 dark:border-zinc-800">
          <div className="mb-4">
            <span className="text-2xl font-black text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/edit-product/${product.id}`} className="flex-1 text-center bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-300 font-bold uppercase tracking-widest text-xs px-4 py-3 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors">
              Edit
            </Link>
            <button className="flex-[2] bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold uppercase tracking-widest text-xs px-4 py-3 hover:bg-primary dark:hover:bg-primary hover:text-white transition-colors">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
