"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setImageUrl(data.url);
      } else {
        setMessage(`UPLOAD ERROR: ${data.error}`);
      }
    } catch (err) {
      setMessage("UPLOAD ERROR: Failed to upload file.");
    } finally {
      setIsUploading(false);
    }
  }

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) {
          setMessage("ERROR: Product not found.");
          setIsLoading(false);
          return;
        }
        const data = await res.json();
        setName(data.name);
        setPrice(data.price.toString());
        setDescription(data.description);
        setImageUrl(data.imageUrl || "");
        setIsLoading(false);
      } catch (err) {
        setMessage("ERROR: Failed to load product.");
        setIsLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const response = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description, price, imageUrl }),
    });

    const result = await response.json();

    if (result.success) {
      setMessage(`SUCCESS: PRODUCT UPDATED`);
      setTimeout(() => {
        router.push("/");
      }, 1500);
    } else {
      setMessage(`ERROR: ${result.error || "Could not update product."}`);
    }
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to permanently delete this product?")) return;
    
    const response = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    if (result.success) {
      router.push("/");
    } else {
      setMessage(`ERROR: ${result.error || "Could not delete product."}`);
    }
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-xl py-24 text-center">
        <p className="text-sm font-black uppercase tracking-widest text-slate-500">Loading Product Data...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl py-12 px-6 md:px-0">
      <div className="border-4 border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-8 sm:p-12">
        <h1 className="text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white mb-2">Edit Product</h1>
        <p className="text-slate-500 font-medium border-b-4 border-slate-100 dark:border-zinc-900 pb-6 mb-8">Update details or add an image to your essential.</p>
        
        {message && message.includes("not found") ? (
          <div className="border-l-4 border-red-500 bg-red-50 p-4 text-sm font-black uppercase tracking-widest text-red-700 dark:bg-red-900/20 dark:text-red-400">
            {message}
          </div>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">Product Name</label>
              <input
                className="w-full border-2 border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-4 py-3 text-slate-900 dark:text-white focus:border-primary focus:outline-none transition-colors rounded-none font-medium"
                type="text"
                value={name}
                placeholder="e.g. Minimalist Chair"
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">Price (USD)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-black">$</span>
                <input
                  className="w-full border-2 border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 pl-9 pr-4 py-3 text-slate-900 dark:text-white focus:border-primary focus:outline-none transition-colors rounded-none font-medium"
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="0.00"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">Image (Upload or URL)</label>
              <div className="flex gap-4 items-center">
                <label className={`cursor-pointer ${isUploading ? 'bg-slate-100 dark:bg-zinc-900 text-slate-400' : 'bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-900 dark:text-white'} px-4 py-3 font-bold uppercase tracking-widest text-xs transition-colors shrink-0`}>
                  {isUploading ? "Uploading..." : "Upload File"}
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleFileUpload} 
                    disabled={isUploading}
                  />
                </label>
                <input
                  className="flex-1 w-full border-2 border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-4 py-3 text-slate-900 dark:text-white focus:border-primary focus:outline-none transition-colors rounded-none font-medium"
                  type="url"
                  value={imageUrl}
                  placeholder="Or paste an image URL..."
                  onChange={(event) => setImageUrl(event.target.value)}
                />
              </div>
              {imageUrl && (
                <div className="mt-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Preview: <a href={imageUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">View Image</a>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">Description</label>
              <textarea
                className="w-full border-2 border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-4 py-3 text-slate-900 dark:text-white focus:border-primary focus:outline-none transition-colors rounded-none font-medium resize-none"
                value={description}
                placeholder="Details about this product..."
                onChange={(event) => setDescription(event.target.value)}
                rows={5}
              />
            </div>
            <button
              className="w-full bg-primary px-4 py-4 text-sm font-black uppercase tracking-widest text-primary-foreground hover:bg-slate-900 dark:hover:bg-white dark:hover:text-slate-900 focus:outline-none transition-colors mt-4"
              type="submit"
            >
              Save Changes
            </button>
          </form>
        )}
        
        <div className="mt-8 pt-8 border-t-4 border-slate-100 dark:border-zinc-900 flex items-center justify-between text-sm">
          <Link className="text-slate-500 font-bold uppercase tracking-widest hover:text-primary flex items-center gap-2 transition-colors" href="/">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Cancel
          </Link>
          <button 
            type="button"
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700 font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            Delete Product
          </button>
        </div>
        
        {message && !message.includes("not found") ? (
          <div className={`mt-8 border-l-4 p-4 text-sm font-black uppercase tracking-widest ${message.includes("SUCCESS") ? "border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" : "border-red-500 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400"}`}>
            {message}
          </div>
        ) : null}
      </div>
    </div>
  );
}
