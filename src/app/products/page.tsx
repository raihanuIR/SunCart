import Link from "next/link";
import products from "@/data/products.json";
import { Star } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-10 space-y-8 animate__animated animate__fadeIn">
      {/* Header */}
      <div className="text-center md:text-left space-y-2">
        <h1 className="text-4xl font-extrabold text-base-content tracking-tight">Summer Essentials Catalog</h1>
        <p className="text-base-content/60 text-lg">
          Browse our collections of top-grade outfits, skincare, sunglasses, and beach accessories.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="card bg-base-100 shadow-md border border-base-200 hover:shadow-lg transition-all group overflow-hidden"
          >
            {/* Product Image */}
            <figure className="relative h-64 w-full bg-base-200 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 right-4 badge badge-primary font-bold">{product.category}</span>
            </figure>

            {/* Product Info */}
            <div className="card-body p-6 space-y-3">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-primary uppercase tracking-wider">{product.brand}</div>
                <h3 className="card-title text-lg font-bold text-base-content leading-tight line-clamp-1">
                  {product.name}
                </h3>
              </div>

              {/* Rating and Stock */}
              <div className="flex items-center gap-1.5 text-sm font-bold text-amber-500">
                <Star className="h-4 w-4 fill-amber-500 stroke-none" />
                <span>{product.rating}</span>
                <span className="text-xs text-base-content/40 font-normal">({product.stock} items left)</span>
              </div>

              <p className="text-sm text-base-content/60 line-clamp-2">{product.description}</p>

              {/* Price and Details Link */}
              <div className="flex items-center justify-between pt-3 border-t border-base-200 mt-2">
                <span className="text-2xl font-extrabold text-base-content">${product.price.toFixed(2)}</span>
                <Link href={`/products/${product.id}`} className="btn btn-primary btn-sm font-semibold rounded-lg">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
