import Link from "next/link";

export function Header() {
  return (
    <header className="border-b-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-zinc-950 sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter uppercase text-slate-900 dark:text-white">Morya's Shop</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          <Link className="hover:text-primary transition-colors" href="/#collection">
           Home
          </Link>
          <Link className="hover:text-primary transition-colors" href="/login">
            Sign In
          </Link>
          <Link className="hover:text-primary transition-colors" href="/signup">
            Sign Up
          </Link>
          <Link className="bg-primary text-primary-foreground px-5 py-2 hover:opacity-90 transition-opacity flex items-center gap-2" href="/add-product">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
            Add Product
          </Link>
        </nav>
      </div>
    </header>
  );
}
