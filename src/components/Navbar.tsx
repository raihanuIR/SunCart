"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Sun, User, LogOut } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
          router.refresh();
        }
      }
    });
  };

  const isActive = (path: string) => pathname === path;

  return (
    <div className="navbar bg-base-100/90 backdrop-blur-md sticky top-0 z-50 border-b border-base-200 px-4 md:px-8 shadow-sm">
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost text-xl font-bold gap-2 text-primary hover:bg-transparent">
          <Sun className="h-6 w-6 text-warning animate-spin-slow" />
          <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">SunCart</span>
        </Link>
      </div>
      
      <div className="flex-none flex items-center gap-4">
        {/* Navigation Links */}
        <ul className="menu menu-horizontal px-1 gap-1 hidden md:flex font-medium">
          <li>
            <Link href="/" className={isActive("/") ? "active" : ""}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/products" className={isActive("/products") ? "active" : ""}>
              Products
            </Link>
          </li>
          <li>
            <Link href="/my-profile" className={isActive("/my-profile") ? "active" : ""}>
              My Profile
            </Link>
          </li>
        </ul>

        {/* Auth / Avatar Section */}
        <div className="flex items-center gap-2">
          {isPending ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : session?.user ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border border-primary/20">
                <div className="w-10 rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={session.user.name}
                    src={session.user.image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop"}
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow-lg border border-base-200"
              >
                <li className="px-4 py-2 border-b border-base-200 mb-1">
                  <div className="font-semibold text-base-content truncate p-0">{session.user.name}</div>
                  <div className="text-xs text-base-content/60 truncate p-0">{session.user.email}</div>
                </li>
                <li>
                  <Link href="/my-profile" className="justify-between">
                    My Profile
                    <User className="h-4 w-4" />
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout} className="text-error font-medium">
                    Logout
                    <LogOut className="h-4 w-4" />
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="btn btn-ghost btn-sm md:btn-md">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm md:btn-md">
                Register
              </Link>
            </div>
          )}

          {/* Hamburger Menu for Mobile */}
          <div className="dropdown dropdown-end md:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-40 p-2 shadow-md border border-base-200"
            >
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/my-profile">My Profile</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
