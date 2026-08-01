import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded-t-3xl border-t border-base-300 mt-auto">
      <div className="grid grid-flow-col gap-4 text-base font-semibold">
        <Link href="/" className="link link-hover">Home</Link>
        <Link href="/products" className="link link-hover">Products</Link>
        <Link href="/my-profile" className="link link-hover">My Profile</Link>
      </div>
      
      {/* Contact Information */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-center items-center text-sm text-base-content/80 mt-2">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-primary" />
          <span>support@suncart.com</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-primary" />
          <span>+1 (800) SUN-CART</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          <span>Sunnyvale, CA, USA</span>
        </div>
      </div>

      {/* Social Links */}
      <div className="mt-2">
        <div className="grid grid-flow-col gap-4">
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle btn-sm text-base-content hover:text-primary">
            <Twitter className="h-5 w-5" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle btn-sm text-base-content hover:text-primary">
            <Facebook className="h-5 w-5" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle btn-sm text-base-content hover:text-primary">
            <Instagram className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="text-xs text-base-content/60 mt-2">
        <p>Copyright © {new Date().getFullYear()} - All rights reserved by SunCart Ltd.</p>
        <p className="mt-1">Designed for Ultimate Summer Essentials</p>
      </div>
    </footer>
  );
}
