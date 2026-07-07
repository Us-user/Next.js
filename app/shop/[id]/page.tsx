import React from "react";
import Link from "next/link";

export interface IParams {
  id: string;
}

const ALL_PRODUCTS = [
  {
    id: "prod-1",
    name: "Classic Trench Coat",
    price: 189,
    category: "Apparel",
    image: "/images/trench-coat.png",
    tag: "New",
    description: "A timeless double-breasted silhouette made from water-resistant cotton-blend gabardine. Designed with structural shoulders, storm flaps, and a removable waist belt for custom shaping.",
    details: [
      "Relaxed fit designed for layering",
      "Double-breasted button closure",
      "Adjustable buckle cuffs and waist belt",
      "Fully lined with sustainable viscose"
    ],
    fabric: "65% Organic Cotton, 35% Recycled Polyester. Lining: 100% Ecovero Viscose.",
    care: "Dry clean only. Iron on low heat if needed.",
    colors: ["#D4C5B9", "#2B2B2B"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "prod-2",
    name: "Knit Merino Sweater",
    price: 110,
    category: "Apparel",
    image: "/images/sweater.png",
    tag: "Bestseller",
    description: "A relaxed-fit crewneck sweater crafted from premium extra-fine merino wool. Designed with drop shoulders and soft ribbed trims, providing natural warmth and a incredibly soft feel against the skin.",
    details: [
      "Drop shoulders with relaxed body drape",
      "Ribbed crew neck, cuffs, and hem",
      "Naturally thermoregulating and odor-resistant",
      "Fine 12-gauge knit construction"
    ],
    fabric: "100% Extra-fine Merino Wool (Mulesing-free).",
    care: "Hand wash cold. Lay flat to dry. Do not tumble dry.",
    colors: ["#1F1F1F", "#EAE6DF"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "prod-3",
    name: "Wide-Leg Pleated Trousers",
    price: 95,
    category: "Apparel",
    image: "/images/trousers.png",
    tag: "Trending",
    description: "High-waisted trousers with sharp double pleats, draped beautifully for a sophisticated yet relaxed look. Crafted from a mid-weight breathable linen-tencel blend, perfect for transitional seasons.",
    details: [
      "High-rise waist with wide, straight leg",
      "Double pleats at front, pressed creases",
      "Belt loops and functional side pockets",
      "Concealed hook, bar, and zip closure"
    ],
    fabric: "55% Organic Linen, 45% Tencel Lyocell.",
    care: "Machine wash cold on gentle cycle. Hang to dry.",
    colors: ["#E8E3DC", "#1A1A1A"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "prod-4",
    name: "Leather Shoulder Bag",
    price: 220,
    category: "Accessories",
    image: "/images/bag.png",
    tag: "Limited",
    description: "A structured, minimal shoulder bag in textured vegetable-tanned Italian leather. Detailed with a polished solid brass buckle and adjustable shoulder strap, it opens to a roomy interior lined in cotton canvas.",
    details: [
      "Adjustable shoulder strap with brass hardware",
      "Magnetic flap closure",
      "Interior slip pocket for phone and keys",
      "Handcrafted in a family-run Tuscan workshop"
    ],
    fabric: "100% Vegetable-tanned Italian Cowhide Leather. Lining: 100% Cotton Canvas.",
    care: "Wipe with a soft dry cloth. Apply leather conditioner once a year.",
    colors: ["#704A33", "#121212"],
    sizes: ["One Size"]
  },
  {
    id: "prod-5",
    name: "Organic Linen Shirt",
    price: 85,
    category: "Apparel",
    image: "/images/linen-shirt.png",
    tag: "Essential",
    description: "An airy, classic button-down shirt woven from premium flax linen sourced from Normandy. Cut for a relaxed silhouette with a structured collar, ideal for warm weather styling or open layering.",
    details: [
      "Relaxed fit with a slightly curved hem",
      "Traditional button-down front with mother-of-pearl buttons",
      "Single chest patch pocket",
      "Breathable and naturally textured flax fibers"
    ],
    fabric: "100% Organic Flax Linen.",
    care: "Machine wash warm on gentle cycle. Hang or tumble dry low.",
    colors: ["#FFFFFF", "#B2C3D2"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "prod-6",
    name: "Chelsea Suede Boots",
    price: 240,
    category: "Footwear",
    image: "/images/boots.png",
    tag: "Classic",
    description: "Elegant ankle-high boots crafted in soft calf suede with elasticated side panels for an easy slip-on fit. Set on a durable rubber-injected leather sole, offering style and flexibility.",
    details: [
      "Premium Italian calf suede upper",
      "Elastic side gores and webbing pull tabs",
      "Leather lining and cushioned footbed",
      "Stacked leather heel with protective rubber grip"
    ],
    fabric: "100% Calf Suede Upper. Lining: 100% Calf Leather. Sole: Leather/Rubber.",
    care: "Clean with suede brush. Apply water repellant spray before first wear.",
    colors: ["#C2B09B", "#5C5043"],
    sizes: ["36", "37", "38", "39", "40", "41"]
  }
];

const Page = async ({ params }: { params: IParams }) => {
  const { id } = await params;
  const prod = ALL_PRODUCTS.find((el) => el.id === id);

  if (!prod) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-24 px-6 bg-stone-50 text-center">
        <svg className="h-16 w-16 text-stone-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h1 className="text-2xl font-serif text-stone-900 mb-2">Product Not Found</h1>
        <p className="text-sm text-stone-500 mb-6">The product catalog item you are looking for does not exist or has been removed.</p>
        <Link
          href="/shop"
          className="bg-stone-900 text-stone-50 hover:bg-stone-800 px-6 py-2.5 text-xs tracking-widest uppercase font-semibold transition-colors"
        >
          Return to Shop Catalog
        </Link>
      </div>
    );
  }

  // Get related products (excluding the current one)
  const relatedProds = ALL_PRODUCTS.filter((item) => item.id !== prod.id).slice(0, 3);

  return (
    <div className="flex-grow bg-stone-50 text-stone-900 selection:bg-stone-200">
      
      {/* Breadcrumbs Navigation */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8">
        <nav className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold flex items-center gap-2">
          <Link href="/" className="hover:text-stone-900 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-stone-900 transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-stone-600 font-medium">{prod.name}</span>
        </nav>
      </div>

      {/* Main Details Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Side: Product Portrait Photo */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative aspect-[3/4] w-full max-w-lg bg-stone-100 overflow-hidden shadow-lg border border-stone-200/20">
            <img
              src={prod.image}
              alt={prod.name}
              className="object-cover w-full h-full transform hover:scale-102 transition-transform duration-700"
            />
            {prod.tag && (
              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-[9px] font-bold tracking-widest text-stone-900 px-2.5 py-1 uppercase border border-stone-100">
                {prod.tag}
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Specifications & Order Form */}
        <div className="lg:col-span-5 text-left space-y-6 lg:space-y-8 flex flex-col justify-start">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400">
              {prod.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif text-stone-950 tracking-wide font-light">
              {prod.name}
            </h1>
            <span className="text-2xl font-semibold text-stone-950 block">
              ${prod.price}
            </span>
          </div>

          <div className="h-[1px] w-full bg-stone-200"></div>

          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {prod.description}
          </p>

          {/* Design Selectors Preview (Static Server Components) */}
          <div className="space-y-4 pt-2">
            
            {/* Color preview */}
            <div className="space-y-2">
              <span className="text-[10px] text-stone-400 font-semibold tracking-widest uppercase block">Available Colors</span>
              <div className="flex gap-2">
                {prod.colors.map((c, idx) => (
                  <div
                    key={c}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                      idx === 0 ? "border-stone-900 ring-2 ring-stone-900/10" : "border-stone-300"
                    }`}
                    style={{ backgroundColor: c }}
                  >
                    {idx === 0 && (
                      <span className="w-1.5 h-1.5 bg-white rounded-full mix-blend-difference"></span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Size options */}
            <div className="space-y-2">
              <span className="text-[10px] text-stone-400 font-semibold tracking-widest uppercase block">Select Size</span>
              <div className="flex flex-wrap gap-2">
                {prod.sizes.map((s, idx) => (
                  <button
                    key={s}
                    disabled
                    className={`text-xs font-semibold px-4 py-2 border cursor-not-allowed ${
                      idx === 0
                        ? "bg-stone-900 border-stone-900 text-stone-50"
                        : "border-stone-200 text-stone-400"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Action Trigger */}
          <div className="pt-2">
            <button
              className="w-full bg-stone-900 text-stone-50 hover:bg-stone-800 py-4 text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg rounded-none"
            >
              Add to Bag
            </button>
          </div>

          {/* Pure HTML Collapsible Accordions (details/summary) */}
          <div className="border-t border-stone-200 pt-4 space-y-2">
            
            {/* Accordion 1: Details & Fit */}
            <details className="group border-b border-stone-200/60 pb-3" open>
              <summary className="list-none flex justify-between items-center cursor-pointer text-xs font-bold uppercase tracking-widest text-stone-800 hover:text-stone-950 transition-colors select-none">
                <span>Details & Fit</span>
                <span className="text-stone-400 group-open:rotate-180 transition-transform duration-300">&darr;</span>
              </summary>
              <ul className="text-xs text-stone-600 list-disc pl-4 space-y-1.5 pt-3 leading-relaxed">
                {prod.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </details>

            {/* Accordion 2: Fabric & Care */}
            <details className="group border-b border-stone-200/60 pb-3">
              <summary className="list-none flex justify-between items-center cursor-pointer text-xs font-bold uppercase tracking-widest text-stone-800 hover:text-stone-950 transition-colors select-none">
                <span>Fabric & Care</span>
                <span className="text-stone-400 group-open:rotate-180 transition-transform duration-300">&darr;</span>
              </summary>
              <div className="text-xs text-stone-600 pt-3 leading-relaxed space-y-2">
                <p><strong>Composition:</strong> {prod.fabric}</p>
                <p><strong>Care Instructions:</strong> {prod.care}</p>
              </div>
            </details>

            {/* Accordion 3: Shipping & Returns */}
            <details className="group border-b border-stone-200/60 pb-3">
              <summary className="list-none flex justify-between items-center cursor-pointer text-xs font-bold uppercase tracking-widest text-stone-800 hover:text-stone-950 transition-colors select-none">
                <span>Shipping & Returns</span>
                <span className="text-stone-400 group-open:rotate-180 transition-transform duration-300">&darr;</span>
              </summary>
              <p className="text-xs text-stone-600 pt-3 leading-relaxed">
                We offer free standard shipping on orders over $150. Delivery takes 3-7 business days depending on location. Unused items in their original packaging can be returned within 30 days of delivery.
              </p>
            </details>

          </div>
        </div>
      </section>

      {/* Related Products Recommendation Grid */}
      <section className="bg-white border-t border-stone-200 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-left space-y-2 mb-10">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400">Complete the Look</span>
            <h2 className="text-2xl font-serif text-stone-950">You May Also Like</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedProds.map((product) => (
              <Link
                key={product.id}
                href={`/shop/${product.id}`}
                className="group relative flex flex-col hover:opacity-95 transition-opacity"
              >
                <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden mb-4 border border-stone-200/40">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-103"
                    loading="lazy"
                  />
                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[9px] font-bold tracking-widest text-stone-900 px-2 py-0.5 uppercase border border-stone-100">
                      {product.tag}
                    </span>
                  )}
                </div>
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
        </div>
      </section>

    </div>
  );
};

export default Page;