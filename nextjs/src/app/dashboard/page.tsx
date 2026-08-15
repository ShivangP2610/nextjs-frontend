"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState} from "react";
import SearchBar from "@/components/search/SearchBar";

const metrics = [
  { label: "Sessions", value: "12.4k", delta: "+18%" },
  { label: "Conversion", value: "8.7%", delta: "+2.1%" },
  { label: "Latency", value: "320ms", delta: "-14%" },
  { label: "Errors", value: "0.2%", delta: "-0.6%" },
];

const activity = [
  { title: "Maya Patel logged in", time: "2 min ago", detail: "New session from Chrome on Windows" },
  { title: "Security policy updated", time: "12 min ago", detail: "MFA required for admin roles" },
  { title: "Weekly export completed", time: "34 min ago", detail: "Records synced to analytics workspace" },
  { title: "Password reset request", time: "1 hour ago", detail: "Pending review for a finance account" },
];

const shortcuts = ["View users", "Open reports", "Review alerts", "Manage access"];


export default function DashboardPage() {
  const router = useRouter();
  const handleLogout = async () => {
    // Temporary UI-only logout: bypass Laravel API logout and redirect straight to login.
    window.location.replace("/");
    return;

    // try {
    //   const getCookie = (name: string) => {
    //     const value = `; ${document.cookie}`;
    //     const parts = value.split(`; ${name}=`);
    //     if (parts.length === 2) return parts.pop()?.split(";").shift();
    //   };

    //   const xsrfToken = decodeURIComponent(getCookie("XSRF-TOKEN") || "");

    //   await fetch("http://localhost:8000/api/logout", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       "Accept": "application/json",
    //       "X-XSRF-TOKEN": xsrfToken,
    //     },
    //     credentials: "include",
    //   });
    // } catch (e) {
    //   console.error(e);
    // } finally {
    //   // Browser cookies client-side par pan clear karo
    //   document.cookie = "laravel_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    //   document.cookie = "XSRF-TOKEN=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    //   // Hard redirect to login screen
    //   window.location.replace("http://localhost:3000/");
    // }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.16),transparent_28%),linear-gradient(180deg,#07101d_0%,#0b1728_42%,#08101c_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-6 py-6 sm:px-8 lg:px-10">
        {/* <header className="flex flex-col gap-5 rounded-[1.8rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Pulse Access</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              A focused command center for your authenticated users, ready to connect to the Laravel login API later.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-300">
              Signed in as <span className="text-white">admin@pulse.local</span>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10 cursor-pointer"
            >
              Logout
            </button>
          </div>
        </header> */}

        <header className="flex flex-col gap-5 rounded-[1.8rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">
              Pulse Access
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              Dashboard
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              A focused command center for your authenticated users, ready to connect
              to the Laravel login API later.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search */}
            <SearchBar />

            {/* Logged in user */}
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-300">
              Signed in as{" "}
              <span className="text-white">
                admin@pulse.local
              </span>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10 cursor-pointer"
            >
              Logout
            </button>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <article key={metric.label} className="rounded-[1.6rem] border border-white/10 bg-slate-950/45 p-5 shadow-[0_18px_50px_rgba(2,8,23,0.35)]">
              <p className="text-sm text-slate-400">{metric.label}</p>
              <div className="mt-4 flex items-end justify-between gap-4">
                <p className="text-3xl font-semibold text-white">{metric.value}</p>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-200">
                  {metric.delta}
                </span>
              </div>
            </article>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.8rem] border border-white/10 bg-slate-950/45 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Overview</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Activity feed</h2>
              </div>
              <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                Live status: healthy
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {activity.map((item, index) => (
                <article key={item.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold text-white">
                    0{index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-medium text-white">{item.title}</h3>
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.time}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[1.8rem] border border-white/10 bg-linear-to-br from-cyan-400/15 to-blue-500/10 p-6 shadow-[0_18px_60px_rgba(2,8,23,0.35)]">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">Quick actions</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {shortcuts.map((shortcut) => (
                  <button
                    key={shortcut}
                    type="button"
                    className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-4 text-left text-sm font-medium text-white transition hover:border-cyan-300/30 hover:bg-slate-950/60"
                  >
                    {shortcut}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-white/10 bg-slate-950/45 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Notes</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Ready for API wiring</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Once you share the Laravel login endpoint, I can connect the form, manage the auth state,
                and keep the same visual style intact.
              </p>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
