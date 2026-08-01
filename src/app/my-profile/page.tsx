import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { User, Mail, Edit3 } from "lucide-react";

export default async function MyProfilePage() {
  // Server-side authentication check using Better Auth APIs
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Protect the route: redirect to login if unauthenticated
  if (!session) {
    redirect("/login?callbackUrl=/my-profile");
  }

  const { user } = session;

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 flex justify-center animate__animated animate__fadeIn">
      <div className="card w-full max-w-lg bg-base-100 shadow-xl border border-base-200 overflow-hidden">
        {/* Profile Card Header Cover */}
        <div className="h-32 bg-gradient-to-r from-primary/30 to-secondary/30 relative"></div>

        {/* Profile Details Container */}
        <div className="card-body p-6 md:p-8 pt-0 relative items-center text-center">
          {/* Profile Avatar */}
          <div className="avatar -mt-16 mb-4 border-4 border-base-100 rounded-full shadow-md">
            <div className="w-28 rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop"}
                alt={user.name}
              />
            </div>
          </div>

          <h1 className="text-3xl font-extrabold text-base-content">{user.name}</h1>

          <div className="divider w-full my-4"></div>

          {/* User Details Grid */}
          <div className="w-full space-y-4 text-left px-2">
            <div className="flex items-center gap-3 p-3 bg-base-200/50 rounded-xl">
              <User className="h-5 w-5 text-primary shrink-0" />
              <div>
                <div className="text-xs text-base-content/50 font-semibold uppercase">Full Name</div>
                <div className="text-base font-semibold text-base-content">{user.name}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-base-200/50 rounded-xl">
              <Mail className="h-5 w-5 text-primary shrink-0" />
              <div>
                <div className="text-xs text-base-content/50 font-semibold uppercase">Email Address</div>
                <div className="text-base font-semibold text-base-content truncate">{user.email}</div>
              </div>
            </div>
          </div>

          <div className="divider w-full my-4"></div>

          {/* Action Buttons */}
          <div className="card-actions justify-center w-full gap-3 pt-2">
            <Link
              href="/my-profile/update"
              className="btn btn-primary w-full md:w-auto md:px-8 gap-2 font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              <Edit3 className="h-4 w-4" /> Update Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
