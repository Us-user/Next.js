import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-stone-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Icon / Logo */}
        <Link href="/" className="flex items-center gap-2 text-stone-900 hover:opacity-80 transition-opacity">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          <span className="font-serif tracking-widest text-sm font-medium uppercase">Store</span>
        </Link>

        {/* Navigation */}
        <nav className="flex space-x-8 text-xs tracking-widest uppercase font-medium">
          <Link href="/" className="text-stone-600 hover:text-stone-900 transition-colors">
            Home
          </Link>
          <Link href="/shop" className="text-stone-600 hover:text-stone-900 transition-colors">
            Shop
          </Link>
        </nav>
      </div>
    </header>
  );
}
