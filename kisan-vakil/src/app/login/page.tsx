"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      if (error.message.includes("Email not confirmed")) {
        setError("Your email is not confirmed. Please check your inbox for the verification link.");
      } else {
        setError(error.message);
      }
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAF8] flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md space-y-12">
        {/* Branding */}
        <div className="text-center space-y-6">
          <Link href="/">
            <img src="/logo.png" alt="Logo" className="h-32 w-auto mx-auto object-contain hover:scale-105 transition-all" />
          </Link>
          <div className="space-y-2">
            <h1 className="text-5xl font-black text-[#1A1A1A] tracking-tighter uppercase leading-none">
              Welcome Back
            </h1>
            <p className="text-xl font-bold text-zinc-400 uppercase tracking-widest">
              Login to KISAN <span className="text-[#056637]">वकील</span>
            </p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="simple-card border-4 p-10 space-y-8 shadow-2xl">
          {error && (
            <div className="p-4 bg-red-50 border-2 border-red-100 rounded-2xl text-red-600 font-bold text-center">
              {error}
            </div>
          )}

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-widest text-zinc-400 ml-2">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-20 px-8 bg-zinc-50 border-2 border-zinc-100 rounded-3xl outline-none focus:border-[#056637] transition-all text-xl font-bold"
                placeholder="yours@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-widest text-zinc-400 ml-2">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-20 px-8 bg-zinc-50 border-2 border-zinc-100 rounded-3xl outline-none focus:border-[#056637] transition-all text-xl font-bold"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="primary-btn h-20 text-2xl"
          >
            {loading ? (
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                Signing In...
              </div>
            ) : "Login Now"}
          </button>
        </form>

        <div className="text-center space-y-4">
          <p className="text-lg font-bold text-zinc-400 uppercase tracking-widest">
            Don't have an account?
          </p>
          <Link 
            href="/signup" 
            className="text-2xl font-black text-[#056637] uppercase tracking-tighter hover:underline block"
          >
            Create Your Account
          </Link>
        </div>
      </div>
    </div>
  );
}
