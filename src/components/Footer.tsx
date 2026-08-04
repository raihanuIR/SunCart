import { Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center w-full py-10 px-4 sm:px-8 bg-base-200 text-base-content rounded-t-3xl border-t border-base-300 mt-auto gap-y-6">
      {/* Line 1: Links */}
      <div className="flex flex-row justify-center gap-x-6 text-sm sm:text-base font-semibold">
        <Link href="/" className="link link-hover hover:text-primary transition-colors">Home</Link>
        <Link href="/products" className="link link-hover hover:text-primary transition-colors">Products</Link>
        <Link href="/my-profile" className="link link-hover hover:text-primary transition-colors">My Profile</Link>
      </div>
      
      {/* Line 2: Contact Information */}
      <div className="flex flex-row flex-wrap justify-center items-center gap-x-4 sm:gap-x-8 gap-y-2 text-xs sm:text-sm text-base-content/80 mt-2">
        <div className="flex items-center gap-1.5 whitespace-nowrap hover:text-primary transition-colors">
          <Mail className="h-4 w-4 text-primary" />
          <span>support@suncart.com</span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap hover:text-primary transition-colors">
          <Phone className="h-4 w-4 text-primary" />
          <span>+1 (800) SUN-CART</span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap hover:text-primary transition-colors">
          <MapPin className="h-4 w-4 text-primary" />
          <span>Sunnyvale, CA, USA</span>
        </div>
      </div>

      {/* Line 3: Social Links */}
      <div className="mt-2">
        <div className="flex justify-center gap-4">
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle btn-sm text-base-content hover:text-primary hover:bg-base-300/50 transition-all">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle btn-sm text-base-content hover:text-primary hover:bg-base-300/50 transition-all">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
            </svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle btn-sm text-base-content hover:text-primary hover:bg-base-300/50 transition-all">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>

      {/* Line 4: Copyright Info */}
      <div className="text-[11px] sm:text-xs text-base-content/60 mt-2 text-center px-4 leading-relaxed">
        <p>Copyright © {new Date().getFullYear()} - All rights reserved by SunCart Ltd. | Designed for Ultimate Summer Essentials</p>
      </div>
    </footer>
  );
}
