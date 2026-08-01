import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import products from "@/data/products.json";
import { Star, ShieldCheck, Truck, RefreshCw, ShoppingCart, ArrowLeft } from "lucide-react";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Server-side authentication check using Better Auth APIs
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  
  const { id } = await params;

  // Protect the route: if no session exists, redirect to login page with callbackUrl
  if (!session) {
    redirect(`/login?callbackUrl=/products/${id}`);
  }

  // Find product by id (parse string to number)
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <span className="text-6xl">🕵️</span>
        <h1 className="text-2xl font-bold text-base-content">Product Not Found</h1>
        <p className="text-base-content/60">The product you are trying to view does not exist or has been removed.</p>
        <Link href="/products" className="btn btn-primary btn-sm">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isLowStock = product.stock <= 5;

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 space-y-6 animate__animated animate__fadeIn">
      {/* Back Button */}
      <Link href="/products" className="btn btn-ghost btn-sm gap-1 pl-0 text-base-content/70 hover:bg-transparent hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to Catalog
      </Link>

      {/* Product Split Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-base-100 p-6 md:p-10 rounded-3xl border border-base-200 shadow-sm items-start">
        {/* Product Image */}
        <div className="w-full h-[350px] md:h-[450px] relative rounded-2xl overflow-hidden bg-base-200 border border-base-300 shadow-inner animate__animated animate__fadeInLeft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-6 animate__animated animate__fadeInUp">
          <div className="space-y-2">
            <span className="badge badge-primary font-bold">{product.category}</span>
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">{product.brand}</div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-base-content leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 text-amber-500 font-bold">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className={`h-5 w-5 ${
                    idx < Math.floor(product.rating)
                      ? "fill-amber-500 stroke-none"
                      : "stroke-amber-500 fill-none"
                  }`}
                />
              ))}
            </div>
            <span className="text-base-content text-base font-semibold">{product.rating} / 5.0</span>
          </div>

          <div className="divider my-2"></div>

          {/* Pricing and Stock */}
          <div className="flex flex-wrap items-baseline gap-4">
            <span className="text-4xl font-black text-base-content">${product.price.toFixed(2)}</span>
            <span className={`badge p-3 font-semibold ${
              isLowStock ? "badge-warning" : "badge-success text-white"
            }`}>
              {isLowStock ? `Only ${product.stock} items left (Low Stock!)` : "In Stock"}
            </span>
          </div>

          <p className="text-base text-base-content/70 leading-relaxed">
            {product.description}
          </p>

          {/* Quantity Selector and Purchase */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <div className="join border border-base-300 rounded-lg">
              <button className="join-item btn btn-ghost btn-sm font-bold">-</button>
              <input className="join-item input input-ghost input-sm w-12 text-center font-bold" type="text" defaultValue="1" readOnly />
              <button className="join-item btn btn-ghost btn-sm font-bold">+</button>
            </div>
            <button className="btn btn-primary flex-1 gap-2 font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform">
              <ShoppingCart className="h-5 w-5" /> Add to SunCart
            </button>
          </div>

          <div className="divider my-2"></div>

          {/* Features / Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-base-content/70 pt-2">
            <div className="flex items-center gap-2 p-3 bg-base-200/50 rounded-xl">
              <Truck className="h-5 w-5 text-primary shrink-0" />
              <span>Free Delivery on orders over $50</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-base-200/50 rounded-xl">
              <RefreshCw className="h-5 w-5 text-primary shrink-0" />
              <span>Easy 30-Day Returns</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-base-200/50 rounded-xl">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              <span>100% Original Products</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
