import React from "react";
import Link from "next/link";

const FEATURED_PRODUCTS = [
  {
    id: "prod-1",
    name: "Classic Trench Coat",
    price: 189,
    category: "Apparel",
    image: "/images/trench-coat.png",
    tag: "New"
  },
  {
    id: "prod-2",
    name: "Knit Merino Sweater",
    price: 110,
    category: "Apparel",
    image: "/images/sweater.png",
    tag: "Bestseller"
  },
  {
    id: "prod-3",
    name: "Wide-Leg Pleated Trousers",
    price: 95,
    category: "Apparel",
    image: "/images/trousers.png",
    tag: "Trending"
  },
  {
    id: "prod-4",
    name: "Leather Shoulder Bag",
    price: 220,
    category: "Accessories",
    image: "/images/bag.png",
    tag: "Limited"
  }
];

export default function HomePage() {
  return (
    <div className="flex-1 bg-stone-50 text-stone-900 selection:bg-stone-200">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F4F1EC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text */}
          <div className="space-y-6 md:space-y-8 text-left">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-stone-500 block">
              Summer Capsule 2026
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-stone-950 leading-tight">
              Quiet luxury,<br />
              <span className="font-normal italic text-stone-800">effortless grace</span>
            </h1>
            <p className="text-stone-600 max-w-md text-sm sm:text-base leading-relaxed">
              Curated premium essentials designed for longevity. Meticulously sourced natural fibers, architectural cuts, and high-fashion minimalism.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-block bg-stone-900 text-stone-50 hover:bg-stone-800 px-8 py-3.5 text-xs tracking-widest uppercase font-semibold transition-all duration-300 shadow-sm"
              >
                Shop The Collection
              </Link>
            </div>

            {/* Simple Value Points */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-stone-200/60">
              <div>
                <span className="block font-serif text-2xl font-light text-stone-900">100%</span>
                <span className="text-[10px] uppercase tracking-widest text-stone-500">Organic Linen</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-light text-stone-900">Italy</span>
                <span className="text-[10px] uppercase tracking-widest text-stone-500">Handcrafted</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-light text-stone-900">Eco</span>
                <span className="text-[10px] uppercase tracking-widest text-stone-500">Certified</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="relative flex justify-center">
            <div className="absolute -inset-4 bg-stone-200/50 rounded-2xl transform rotate-2 -z-10 transition-transform duration-700"></div>
            <div className="relative aspect-[3/4] w-full max-w-md overflow-hidden bg-stone-100 shadow-xl group border border-stone-200/20">
              <img
                src="/images/hero.png"
                alt="High-fashion model wearing minimalist clothing"
                className="object-cover w-full h-full transform transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Featured Pieces Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-8 bg-stone-50">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-stone-200/60 pb-6">
          <div className="text-left space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400">Shop Arrivals</span>
            <h2 className="text-3xl font-serif text-stone-950">Timeless Essentials</h2>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-widest font-semibold text-stone-600 hover:text-stone-950 border-b border-stone-300 hover:border-stone-900 pb-1 transition-all duration-200"
          >
            View All Pieces &rarr;
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_PRODUCTS.map((product) => (
            <Link key={product.id} href={`/shop/${product.id}`} className="group relative flex flex-col hover:opacity-95 transition-opacity">
              {/* Product Image Frame */}
              <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden mb-4 border border-stone-200/40">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Optional Tag */}
                {product.tag && (
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[9px] font-bold tracking-widest text-stone-900 px-2.5 py-1 uppercase border border-stone-100">
                    {product.tag}
                  </span>
                )}
              </div>

              {/* Product Info */}
              <div className="space-y-1 text-left">
                <span className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold block">
                  {product.category}
                </span>
                <h3 className="font-serif text-base text-stone-900 tracking-wide">
                  {product.name}
                </h3>
                <span className="text-sm font-semibold text-stone-900 block">${product.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Info/Ethos Banner */}
      <section className="bg-stone-900 text-stone-100 py-16 text-center">
        <div className="max-w-2xl mx-auto px-6 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-stone-400 uppercase">Our Ethos</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light tracking-wide">
            Designed for life. Worn for generations.
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
            We operate in limited numbers to eliminate excess waste. Every piece is constructed from organic raw materials in Italian family-run ateliers.
          </p>
        </div>
      </section>

    </div>
  );
}