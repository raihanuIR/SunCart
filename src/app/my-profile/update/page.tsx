"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Edit3, User, Image as ImageIcon, ArrowLeft, AlertCircle } from "lucide-react";

export default function UpdateProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  
  const [name, setName] = useState(session?.user?.name || "");
  const [photoUrl, setPhotoUrl] = useState(session?.user?.image || "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Protect the route client-side (checks session state)
  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login?callbackUrl=/my-profile/update");
    }
  }, [session, isPending, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    setSubmitting(true);

    try {
      const { error: updateError } = await authClient.updateUser({
        name: name.trim(),
        image: photoUrl.trim() || undefined,
      });

      if (updateError) {
        setError(updateError.message || "Failed to update profile information.");
      } else {
        router.push("/my-profile");
        router.refresh();
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (isPending) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!session) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 flex flex-col items-center gap-6 animate__animated animate__fadeIn">
      {/* Back Button */}
      <div className="w-full max-w-md text-left">
        <Link href="/my-profile" className="btn btn-ghost btn-sm gap-1 pl-0 text-base-content/70 hover:bg-transparent hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to Profile
        </Link>
      </div>

      <div key={session.user.email} className="card w-full max-w-md bg-base-100 shadow-xl border border-base-200">
        <div className="card-body p-6 md:p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-extrabold text-base-content flex items-center justify-center gap-2">
              <Edit3 className="h-5 w-5 text-primary" /> Update Profile
            </h1>
            <p className="text-sm text-base-content/60 mt-1">Edit your public profile information</p>
          </div>

          {error && (
            <div className="alert alert-error text-sm py-3 px-4 rounded-lg flex items-start gap-2 mb-4 animate__animated animate__shakeX">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div className="form-control">
              <label className="label py-1">
                <span className="label-text font-semibold">Full Name</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="input input-bordered w-full pl-10"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={submitting}
                  required
                />
              </div>
            </div>

            {/* Photo URL Input */}
            <div className="form-control">
              <label className="label py-1">
                <span className="label-text font-semibold">Profile Photo URL</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <ImageIcon className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type="url"
                  placeholder="https://example.com/avatar.jpg"
                  className="input input-bordered w-full pl-10"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  disabled={submitting}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2">
              <button
                type="submit"
                className="btn btn-primary w-full font-bold"
                disabled={submitting}
              >
                {submitting ? <span className="loading loading-spinner"></span> : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
