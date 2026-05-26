"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const result = await response.json();

    if (result.success) {
      setMessage(`SUCCESS: Account created for ${result.user.name}.`);
      setName("");
      setEmail("");
      setPassword("");
    } else {
      setMessage(`ERROR: ${result.error || "Signup failed."}`);
    }
  }

  return (
    <div className="mx-auto max-w-md py-24 px-6 md:px-0">
      <div className="border-4 border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-8 sm:p-12">
        <h1 className="text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white mb-2">Join Morya's Shop</h1>
        <p className="text-slate-500 font-medium border-b-4 border-slate-100 dark:border-zinc-900 pb-6 mb-8">Become a member of the collective.</p>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">Full Name</label>
            <input
              className="w-full border-2 border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-4 py-3 text-slate-900 dark:text-white focus:border-primary focus:outline-none transition-colors rounded-none font-medium"
              type="text"
              value={name}
              placeholder="John Doe"
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">Email Address</label>
            <input
              className="w-full border-2 border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-4 py-3 text-slate-900 dark:text-white focus:border-primary focus:outline-none transition-colors rounded-none font-medium"
              type="email"
              value={email}
              placeholder="you@example.com"
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">Password</label>
            <input
              className="w-full border-2 border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-4 py-3 text-slate-900 dark:text-white focus:border-primary focus:outline-none transition-colors rounded-none font-medium"
              type="password"
              value={password}
              placeholder="••••••••"
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <button
            className="w-full bg-slate-900 dark:bg-white px-4 py-4 text-sm font-black uppercase tracking-widest text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-primary dark:hover:text-white focus:outline-none transition-colors mt-4"
            type="submit"
          >
            Sign Up
          </button>
        </form>
        
        <div className="mt-8 pt-8 border-t-4 border-slate-100 dark:border-zinc-900 text-center text-sm font-bold uppercase tracking-widest text-slate-500">
          Already a member? <Link className="text-primary hover:text-slate-900 dark:hover:text-white transition-colors ml-2" href="/login">Sign In</Link>
        </div>
        
        {message ? (
          <div className={`mt-8 border-l-4 p-4 text-sm font-black uppercase tracking-widest ${message.includes("SUCCESS") ? "border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" : "border-red-500 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400"}`}>
            {message}
          </div>
        ) : null}
      </div>
    </div>
  );
}
