"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { LogIn, Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registeredSuccess, setRegisteredSuccess] = useState(
    () => searchParams.get("registered") === "true"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setRegisteredSuccess(false);

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);

    try {
      const callbackUrl = searchParams.get("callbackUrl") || "/";

      const { error: loginError } = await authClient.signIn.email({
        email,
        password,
      });

      if (loginError) {
        setError(loginError.message || "Invalid email or password.");
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    setRegisteredSuccess(false);
    try {
      const callbackUrl = searchParams.get("callbackUrl") || "/";
      
      // In production with credentials, we would use:
      // await authClient.signIn.social({ provider: "google", callbackURL: callbackUrl });

      // For local testing without keys, we sign in/up a demo user:
      const loginRes = await authClient.signIn.email({
        email: "google-demo@suncart.com",
        password: "google-demo-password-1234",
      });

      if (loginRes.error) {
        const signupRes = await authClient.signUp.email({
          email: "google-demo@suncart.com",
          name: "Google Demo User",
          password: "google-demo-password-1234",
          image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop",
        });

        if (signupRes.error) {
          throw new Error(signupRes.error.message || "Simulated Google login failed.");
        }
      }

      router.push(callbackUrl);
      router.refresh();
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "Simulated Google login failed.";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-200 animate__animated animate__fadeIn">
      <div className="card-body p-6 md:p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-sm text-base-content/60 mt-1">Sign in to your SunCart account</p>
        </div>

        {registeredSuccess && (
          <div className="alert alert-success text-sm py-3 px-4 rounded-lg flex items-start gap-2 mb-4 animate__animated animate__fadeInDown">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-success mt-0.5" />
            <span>Account created successfully! Please login.</span>
          </div>
        )}

        {error && (
          <div className="alert alert-error text-sm py-3 px-4 rounded-lg flex items-start gap-2 mb-4 animate__animated animate__shakeX">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div className="form-control">
            <label className="label py-1">
              <span className="label-text font-semibold">Email Address</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-base-content/40" />
              </div>
              <input
                type="email"
                placeholder="john@example.com"
                className="input input-bordered w-full pl-10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="form-control">
            <label className="label py-1">
              <span className="label-text font-semibold">Password</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-base-content/40" />
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="input input-bordered w-full pl-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary w-full mt-2"
            disabled={loading}
          >
            {loading ? <span className="loading loading-spinner"></span> : <LogIn className="h-5 w-5 mr-1" />}
            Login
          </button>
        </form>

        <div className="divider text-xs text-base-content/40 my-4">OR</div>

        {/* Social Google Login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="btn btn-outline w-full gap-2 border-base-300 hover:bg-base-200"
          disabled={loading}
        >
          <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <p className="text-center text-sm mt-6 text-base-content/70">
          New to SunCart?{" "}
          <Link href="/register" className="link link-primary font-semibold">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-base-100">
      <Suspense fallback={
        <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-200 p-8 flex flex-col items-center justify-center min-h-[350px]">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      }>
        <LoginForm />
      </Suspense>
    </div>
  );
}
