import Link from "next/link";
import products from "@/data/products.json";
import { Sun, Flame, Droplet, Shield, ArrowRight } from "lucide-react";

export default function HomePage() {
  // Show first 3 products as "Popular Products" as requested
  const popularProducts = products.slice(0, 3);

  const tips = [
    {
      icon: <Droplet className="h-8 w-8 text-sky-500" />,
      title: "Stay Hydrated",
      description: "Drink at least 3 liters of water daily to keep your skin hydrated and maintain energy levels under the sun.",
    },
    {
      icon: <Shield className="h-8 w-8 text-emerald-500" />,
      title: "Reapply Sunscreen",
      description: "Apply SolGuard SPF 50+ mineral sunscreen every 2 hours, especially after swimming or perspiring.",
    },
    {
      icon: <Sun className="h-8 w-8 text-amber-500" />,
      title: "Seek Shade & Protect",
      description: "Wear sunglasses and a wide-brimmed hat. Avoid direct sun exposure between 10 AM and 4 PM when rays are strongest.",
    },
  ];

  const brands = [
    { name: "SunShade", logo: "🕶️", desc: "Premium UV eyewear" },
    { name: "AquaLuxe", logo: "🌊", desc: "Turkish cotton beach gear" },
    { name: "SolGuard", logo: "🧴", desc: "Dermatologist-tested skincare" },
    { name: "IslandVibe", logo: "🌴", desc: "Vibrant tropical apparel" },
  ];

  return (
    <div className="space-y-16 pb-16 animate__animated animate__fadeIn">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300 min-h-[500px] flex items-center justify-center text-center p-8 md:p-16 rounded-b-[2rem] shadow-md text-white overflow-hidden">
        {/* Decorative background sun overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
        
        <div className="max-w-3xl relative z-10 space-y-6">
          <div className="flex justify-center gap-2 mb-2">
            <span className="badge badge-warning text-white font-bold p-3 gap-1 animate__bounce">
              <Flame className="h-4 w-4 fill-white" /> Hot Deals
            </span>
            <span className="badge badge-error text-white font-bold p-3">
              Summer Sale 50% OFF
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-sm leading-tight">
            Embrace the Sunshine with <br />
            <span className="bg-gradient-to-r from-yellow-100 to-white bg-clip-text text-transparent">
              SunCart Essentials
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto font-medium">
            Explore curated summer outfits, luxury sunglasses, water-resistant skincare, and premium beach accessories.
          </p>
          
        </div>
      </section>

      {/* Popular Products */}
      <section className="container mx-auto px-4 md:px-8 space-y-8">
        <div className="text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-base-content">Popular Products</h2>
            <p className="text-base-content/60 mt-1">Our customers&apos; absolute summer favorites, order yours today</p>
          </div>
          <Link href="/products" className="btn btn-ghost text-primary font-bold gap-1 group">
            See All Products <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularProducts.map((product) => (
            <div key={product.id} className="card bg-base-100 shadow-lg border border-base-200 hover:shadow-xl hover:-translate-y-1 transition-all group overflow-hidden">
              <figure className="relative h-64 w-full bg-base-200 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 badge badge-primary font-bold">{product.category}</span>
              </figure>
              <div className="card-body p-6 space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="card-title text-lg font-bold group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                  <div className="flex items-center gap-1 shrink-0 text-amber-500 text-sm font-semibold bg-amber-50 px-2 py-1 rounded">
                    ★ {product.rating}
                  </div>
                </div>
                <p className="text-sm text-base-content/60 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-2xl font-extrabold text-base-content">${product.price.toFixed(2)}</span>
                  <Link href={`/products/${product.id}`} className="btn btn-primary btn-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Extra Section 1: Summer Care Tips */}
      <section className="bg-base-200/50 py-16 border-y border-base-200">
        <div className="container mx-auto px-4 md:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-base-content">Summer Care Tips</h2>
            <p className="text-base-content/60">Expert tips to stay healthy, protected, and feeling fresh throughout the summer heat</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tips.map((tip, idx) => (
              <div key={idx} className="card bg-base-100 p-6 shadow-md border border-base-200 hover:shadow-lg transition-shadow text-center items-center space-y-3">
                <div className="p-4 bg-base-200 rounded-full">{tip.icon}</div>
                <h3 className="text-xl font-bold text-base-content">{tip.title}</h3>
                <p className="text-sm text-base-content/75 leading-relaxed">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Section 2: Top Brands */}
      <section className="container mx-auto px-4 md:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold text-base-content">Top Brands</h2>
          <p className="text-base-content/60">We partner with the world&apos;s leading brands to guarantee premium materials and protection</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {brands.map((brand, idx) => (
            <div key={idx} className="card bg-base-100 p-6 shadow-sm border border-base-200 hover:border-primary/30 text-center items-center space-y-2 hover:-translate-y-1 hover:shadow-md transition-all">
              <span className="text-4xl">{brand.logo}</span>
              <h3 className="text-lg font-bold text-base-content">{brand.name}</h3>
              <p className="text-xs text-base-content/50">{brand.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
