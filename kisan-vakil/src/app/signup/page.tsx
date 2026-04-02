"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else if (data.session) {
      // Logged in immediately (email confirm disabled)
      router.push("/dashboard");
    } else {
      // Email confirmation required
      setSuccess(true);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAF8] flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md space-y-12 animate-in fade-in duration-700">
        {/* Branding */}
        <div className="text-center space-y-6">
          <Link href="/">
            <img src="/logo.png" alt="Logo" className="h-32 w-auto mx-auto object-contain hover:scale-105 transition-all" />
          </Link>
          <div className="space-y-2">
            <h1 className="text-5xl font-black text-[#1A1A1A] tracking-tighter uppercase leading-none">
              Get Started
            </h1>
            <p className="text-xl font-bold text-zinc-400 uppercase tracking-widest">
              Join KISAN <span className="text-[#056637]">वकील</span> today
            </p>
          </div>
        </div>

        {/* Signup Form */}
        <div className="simple-card border-4 p-10 space-y-8 shadow-2xl bg-white">
          {error && (
            <div className="p-4 bg-red-50 border-2 border-red-100 rounded-2xl text-red-600 font-bold text-center">
              {error}
            </div>
          )}

          {success ? (
            <div className="space-y-8 text-center py-10">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-12 h-12 text-[#056637]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-black uppercase tracking-tighter text-[#1A1A1A]">Check Your Email</h3>
                <p className="text-xl font-bold text-zinc-500 leading-tight">
                  We've sent a verification link to <span className="text-[#056637]">{email}</span>. Please click it to activate your account.
                </p>
              </div>
              <button 
                onClick={() => router.push("/login")}
                className="primary-btn h-20 text-2xl"
              >
                Go to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSignup} className="space-y-8">

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-widest text-zinc-400 ml-2">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-20 px-8 bg-zinc-50 border-2 border-zinc-100 rounded-3xl outline-none focus:border-[#056637] transition-all text-xl font-bold"
                placeholder="अशोक कुमार"
              />
            </div>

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
                Signing up...
              </div>
            ) : "Join Now"}
          </button>
            </form>
          )}
        </div>

        <div className="text-center space-y-4">
          <p className="text-lg font-bold text-zinc-400 uppercase tracking-widest">
            Already have an account?
          </p>
          <Link 
            href="/login" 
            className="text-2xl font-black text-[#056637] uppercase tracking-tighter hover:underline block"
          >
            Login to Your Account
          </Link>
        </div>
      </div>
    </div>
  );
}
