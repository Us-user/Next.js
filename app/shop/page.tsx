import React from "react";
import Link from "next/link";

const ALL_PRODUCTS = [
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
  },
  {
    id: "prod-5",
    name: "Organic Linen Shirt",
    price: 85,
    category: "Apparel",
    image: "/images/linen-shirt.png",
    tag: "Essential"
  },
  {
    id: "prod-6",
    name: "Chelsea Suede Boots",
    price: 240,
    category: "Footwear",
    image: "/images/boots.png",
    tag: "Classic"
  }
];



export default function ShopPage() {
  return (
    <div className="flex-grow bg-stone-50 text-stone-900 selection:bg-stone-200">
      
      {/* Header Area */}
      <div className="border-b border-stone-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-left space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400">Store Catalog</span>
          <h1 className="text-3xl sm:text-4xl font-serif text-stone-950">The Full Collection</h1>
          <p className="text-xs text-stone-500 font-medium tracking-wide mt-1">Showing {ALL_PRODUCTS.length} curated products</p>
        </div>
      </div>

      {/* Catalog Grid Section */}
      <section className="py-16 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-y-12">
          {ALL_PRODUCTS.map((product) => (
            <Link key={product.id} href={`/shop/${product.id}`} className="group relative flex flex-col bg-white p-4 border border-stone-200/50 hover:shadow-lg transition-all duration-300">
              
              {/* Image Frame */}
              <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden mb-4 border border-stone-200/30">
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
              <div className="space-y-1 text-left mt-2">
                <span className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold block">
                  {product.category}
                </span>
                <h3 className="font-serif text-base text-stone-900 tracking-wide">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-sm font-semibold text-stone-900">${product.price}</span>
                  <span className="text-[10px] text-stone-400 border border-stone-200 px-2 py-0.5 uppercase tracking-wider font-semibold">
                    In Stock
                  </span>
                </div>
              </div>

            </Link>
          ))}
        </div>
      </section>

      {/* Trust banner */}
      <section className="bg-stone-900 text-stone-400 text-xs py-10 border-t border-stone-850">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div>
            <p className="text-stone-200 font-serif text-sm">Free worldwide delivery over $150</p>
            <p className="text-[10px] text-stone-500 mt-0.5">Duties & taxes calculated at checkout. Easy 30-day returns.</p>
          </div>
          <div className="flex gap-6 text-[10px] uppercase tracking-widest font-medium text-stone-300">
            <span>Secure SSL checkout</span>
            <span>★ ★ ★ ★ ★ rating</span>
          </div>
        </div>
      </section>

    </div>
  );
}