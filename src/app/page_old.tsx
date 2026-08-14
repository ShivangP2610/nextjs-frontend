"use client";

import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";

const quickStats = [
  { label: "Active users", value: "1,284", tone: "from-cyan-400/90 to-blue-500/90" },
  { label: "Security score", value: "99.2%", tone: "from-emerald-400/90 to-teal-500/90" },
  { label: "Avg. response", value: "0.4s", tone: "from-amber-300/90 to-orange-500/90" },
];

const trustItems = ["Role-based access", "Encrypted sessions", "Activity monitoring"];

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // const [checkingAuth, setCheckingAuth] = useState(true);


  // useEffect(() => {
  //   fetch("http://localhost:8000/api/user", {
  //     method: "GET",
  //     credentials: "include",
  //     headers: {
  //       "Accept": "application/json",
  //     },
  //   })
  //     .then((res) => {
  //       if (res.ok) {
  //         // Jo already logged in hase, to seedho Dashboard par mokli do!
  //         router.push("/dashboard");
  //       } else {
  //         setCheckingAuth(false); // Login nathi to login screen batavo
  //       }
  //     })
  //     .catch(() => {
  //       setCheckingAuth(false);
  //     });
  // }, [router]);

  // Jo auth check thatu hoy tyare loading screen batavo jethi flash na thase
  // if (checkingAuth) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center bg-[#07101d] text-white">
  //       <p className="text-lg animate-pulse">Checking session...</p>
  //     </div>
  //   );
  // }

// Cookies mathi XSRF-TOKEN read karvani helper function
  function getCookie(name: string) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift();
  }

const handleLogin = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Temporary UI-only behavior: keep the backend code below, but bypass it so
    // the app moves directly to the dashboard when the user clicks Sign in.
    router.push("/dashboard");
    setLoading(false);
    return;

    // try {
    //   // Step 1: Pehla Sanctum CSRF cookie fetch karo
    //   await fetch("http://localhost:8000/sanctum/csrf-cookie", {
    //     credentials: "include",
    //   });

    //   // Step 2: Cookie mathi XSRF-TOKEN read karo
    //   const getCookie = (name: string) => {
    //     const value = `; ${document.cookie}`;
    //     const parts = value.split(`; ${name}=`);
    //     if (parts.length === 2) return parts.pop()?.split(";").shift();
    //   };

    //   const xsrfToken = decodeURIComponent(getCookie("XSRF-TOKEN") || "");

    //   // Step 3: Login API Call karo (Header ma X-XSRF-TOKEN compulsory pass karvo)
    //   const res = await fetch("http://localhost:8000/api/login", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       "Accept": "application/json",
    //       "X-XSRF-TOKEN": xsrfToken, // AA CSRF MISMATCH FIX KARSE
    //     },
    //     credentials: "include",
    //     body: JSON.stringify({ email, password }),
    //   });

    //   if (res.ok) {
    //     router.push("/dashboard");
    //   } else {
    //     const data = await res.json();
    //     setError(data.message || "Invalid credentials");
    //   }
    // } catch (err) {
    //   setError("Something went wrong. Please check your backend.");
    // } finally {
    //   setLoading(false);
    // }
  };
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(96,165,250,0.14),transparent_30%),linear-gradient(135deg,#06111f_0%,#09172a_48%,#0e1b2f_100%)] text-slate-100">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[64px_64px] opacity-30" />
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 py-10 sm:px-8 lg:px-10">
        <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="flex flex-col justify-between rounded-4xl border border-white/10 bg-white/6 p-8 shadow-[0_24px_80px_rgba(2,8,23,0.45)] backdrop-blur-xl sm:p-10">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                  <span className="text-lg font-semibold">P</span>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Pulse Access</p>
                  <p className="text-sm text-slate-300">Secure workspace login</p>
                </div>
              </div>

              <div className="max-w-xl space-y-5">
                <span className="inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                  Fast access for your Laravel-backed auth flow
                </span>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                  Sign in with a calm, focused interface.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                  A premium login screen designed to plug into your API later. Clean typography,
                  strong contrast, and a dashboard preview that makes the app feel complete from day one.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {quickStats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
                    <div className={`mb-4 h-1.5 w-20 rounded-full bg-linear-to-r ${item.tone}`} />
                    <p className="text-sm text-slate-400">{item.label}</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
              {trustItems.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section className="relative flex items-center justify-center">
            <div className="absolute inset-x-8 top-10 h-40 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative w-full max-w-md rounded-4xl border border-white/10 bg-slate-950/70 p-6 shadow-[0_24px_80px_rgba(2,8,23,0.6)] backdrop-blur-xl sm:p-8">
              <div className="mb-8">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">Welcome back</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Log in to continue</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Use your credentials when the Laravel API is connected.
                </p>
              </div>

              {error && (
                <div className="mb-4 rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-200">Email address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50 focus:bg-white/8"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-200">Password</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50 focus:bg-white/8"
                  />
                </label>

                <div className="flex items-center justify-between gap-3 text-sm text-slate-400">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-transparent text-cyan-400 focus:ring-cyan-400" />
                    Remember me
                  </label>
                  <a href="#" className="text-cyan-200 transition hover:text-cyan-100">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 font-semibold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
                >
                  {loading ? "Signing in..." : "Sign in"}
                </button>
              </form>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <p className="font-medium text-white">Next step</p>
                <p className="mt-1 leading-6">
                  Now your form is wired to connect directly with your Laravel backend API.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}