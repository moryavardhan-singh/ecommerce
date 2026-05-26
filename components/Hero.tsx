import Link from "next/link";

export function Hero() {
  return (
    <section className="bg-primary text-primary-foreground px-8 py-24 text-center shadow-none border-b-8 border-slate-900">
      <div className="mx-auto max-w-3xl">
        <p className="text-xl font-medium mb-10 opacity-90 max-w-2xl mx-auto leading-relaxed">
          Discover Morya's curated collection of daily essentials. Form meets function without compromise. No distractions, just pure utility.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link className="bg-slate-900 text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors" href="/#collection">
            Explore Collection
          </Link>
          <Link className="bg-white text-slate-900 px-8 py-4 font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors" href="/signup">
            Sign Up
          </Link>
        </div>
      </div>
    </section>
  );
}
