import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto py-12 border-t-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-zinc-950 text-slate-500">
      <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center bg-slate-200 dark:bg-zinc-800 text-slate-900 dark:text-white font-bold text-sm rounded-none">
              M
            </div>
            <span className="text-xl font-black tracking-tighter uppercase text-slate-900 dark:text-white">Morya's Shop</span>
          </Link>
          <p className="text-sm font-medium opacity-80 max-w-sm">
            Curating essentials for the modern pioneer. We believe in uncompromising quality, stark aesthetics, and timeless utility.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white mb-4">Support</h4>
          <ul className="space-y-2 text-sm font-medium">
            <li><a href="#" className="hover:text-primary transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Track Order</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white mb-4">Company</h4>
          <ul className="space-y-2 text-sm font-medium">
            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Journal</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 mt-12 pt-8 border-t-2 border-slate-100 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold uppercase tracking-widest">
        <p>© {new Date().getFullYear()} Morya's Shop. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
