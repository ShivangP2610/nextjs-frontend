"use client";

import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/search/SearchBar";
import EarthGlobe from "@/components/EarthGlobe";

const suggestions: string[] = [
  "221111",
  "Nurse",
  "Engineer",
  "Construction",
  "Accountant",
  "Programmer",
  "Security",
  "Legal",
];

/** Reveals a section with a fade-up as it scrolls into view. */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.18 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

const featureCards = [
  {
    title: "Search by State",
    copy: "Discover state-sponsored visa allocations, regional lists, and nomination guidelines instantly.",
    cta: "Explore Maps",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M9 20l-5.447-2.724A1 1 0 0 1 3 16.382V5.618a1 1 0 0 1 1.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0 0 21 18.382V7.618a1 1 0 0 0-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
  {
    title: "Assessing Authority",
    copy: "Quickly map your specific qualification code to the correct skill-assessing authority.",
    cta: "Check Authorities",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M12 3l8 4-8 4-8-4 8-4z" />
        <path d="M4 11v6c0 1 3.6 3 8 3s8-2 8-3v-6" />
        <path d="M12 11v9" />
      </svg>
    ),
  },
  {
    title: "Visa Finder Pro",
    copy: "Smart filter for subclass 189, 190, and 491 general skilled migration options seamlessly.",
    cta: "Start Finder",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </svg>
    ),
  },
];

const occupations = [
  {
    title: "Registered Nurse",
    demand: "High demand",
    state: "NSW • VIC • WA",
    accent: "from-[#0077B6] to-[#00B4D8]",
  },
  {
    title: "Software Engineer",
    demand: "Very high demand",
    state: "NSW • QLD • VIC",
    accent: "from-[#0ea5e9] to-[#38bdf8]",
  },
  {
    title: "Electrician",
    demand: "Strong pipeline",
    state: "QLD • VIC • SA",
    accent: "from-[#14b8a6] to-[#2dd4bf]",
  },
  {
    title: "Accountant",
    demand: "Steady demand",
    state: "NSW • VIC • TAS",
    accent: "from-[#2563eb] to-[#60a5fa]",
  },
  {
    title: "Civil Engineer",
    demand: "High demand",
    state: "NSW • VIC • QLD",
    accent: "from-[#8b5cf6] to-[#a78bfa]",
  },
  {
    title: "Developer Programmer",
    demand: "Very high demand",
    state: "NSW • VIC • WA",
    accent: "from-[#f59e0b] to-[#fbbf24]",
  },
  {
    title: "Architect",
    demand: "Strong pipeline",
    state: "NSW • VIC • QLD",
    accent: "from-[#ec4899] to-[#f472b6]",
  },
  {
    title: "Marketing Specialist",
    demand: "Steady demand",
    state: "NSW • VIC • SA",
    accent: "from-[#10b981] to-[#34d399]",
  },
];

export default function Home() {
  const card1 = useReveal<HTMLDivElement>();
  const card2 = useReveal<HTMLDivElement>();
  const card3 = useReveal<HTMLDivElement>();
  const occupationSection = useReveal<HTMLDivElement>();
  const cardReveals = [card1, card2, card3];

  const [occupationStart, setOccupationStart] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [selectedSuggestion, setSelectedSuggestion] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true); // પહેલા કાર્ડને બહાર કાઢવા અને શિફ્ટ કરવા માટે એનિમેશન ટ્રીગર થશે

      setTimeout(() => {
        setOccupationStart((prev) => (prev + 1) % occupations.length);
        setIsTransitioning(false);
      }, 500); // 500ms પછી ઇન્ડેક્સ બદલાશે જેથી શિફ્ટિંગ એકદમ નેચરલ લાગે
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const visibleOccupations = Array.from({ length: 4 }, (_, index) => {
    return occupations[(occupationStart + index) % occupations.length];
  });

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-slate-50 font-sans text-slate-800 selection:bg-[#0077B6] selection:text-white">
      <Header />

      <main className="flex-1">
        <section className="hero-section relative overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(0,119,182,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.14),transparent_28%),linear-gradient(180deg,#f7fbff_0%,#edf6ff_30%,#f8fbff_100%)] px-6 pb-28 pt-16">
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <div className="absolute left-[-8rem] top-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-[120px]" />
            <div className="absolute right-[-4rem] top-8 h-80 w-80 rounded-full bg-blue-400/15 blur-[120px]" />
            <div className="absolute inset-x-0 bottom-[-4rem] h-56 bg-[radial-gradient(ellipse_at_center,rgba(96,165,250,0.18),transparent_60%)]" />
          </div>

          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-grid" />

          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
            viewBox="0 0 1200 700"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M-50 550 C 200 450, 350 620, 550 480 S 900 250, 1250 320"
              fill="none"
              stroke="#0077B6"
              strokeWidth="2"
              strokeDasharray="2 14"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-8 text-center lg:col-span-7 lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0077B6]/20 bg-white/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0077B6] shadow-[0_8px_24px_rgba(0,119,182,0.07)] backdrop-blur-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 motion-safe:animate-[sparkle_2.6s_ease-in-out_infinite]"
                  aria-hidden="true"
                >
                  <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z" />
                </svg>
                Australia General Skilled Migration Platform
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-black leading-[0.96] tracking-[-0.06em] text-slate-900 sm:text-6xl xl:text-[5.3rem]">
                  Discover Your{" "}
                  <span className="bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-blue-600 bg-clip-text text-transparent">
                    ANZSCO Pathway
                  </span>
                </h1>

                <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 lg:mx-0">
                  Empowering your migration future with real-time Australian
                  visa codes, occupational tracking, and smart state analytics.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-slate-600 lg:justify-start">
                <span className="font-bold uppercase tracking-[0.2em] text-slate-700">
                  Share this page
                </span>
                <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0077B6]/30 hover:text-[#0077B6]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M18.9 2h3.1l-6.8 7.7L22 22h-6.2l-4.8-7.1L6.2 22H3.1l7.3-8.3L2 2h6.4l4.3 6.4L18.9 2zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20z" />
                  </svg>
                  X
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0077B6]/30 hover:text-[#0077B6]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M24 12.1C24 5.6 18.6 0 12 0S0 5.6 0 12.1C0 18.1 4.4 23 10.2 24v-8.4H7.1v-3.5h3.1V9.4c0-3.1 1.8-4.8 4.7-4.8 1.4 0 2.8.3 2.8.3v3.1h-1.6c-1.5 0-2 1-2 2v2.4h3.4l-.5 3.5h-2.9V24C19.6 23 24 18.1 24 12.1z" />
                  </svg>
                  Facebook
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0077B6]/30 hover:text-[#0077B6]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M6.94 8.14A1.86 1.86 0 1 1 6.94 4.4a1.86 1.86 0 0 1 0 3.74ZM5.2 9.8h3.48v9.9H5.2V9.8Zm5.12 0h3.34v1.36h.05c.46-.89 1.6-1.82 3.3-1.82 3.53 0 4.18 2.32 4.18 5.34v5.02h-3.48V15.5c0-1.26-.03-2.87-1.75-2.87-1.76 0-2.03 1.38-2.03 2.79v4.38H10.32V9.8Z" />
                  </svg>
                  LinkedIn
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0077B6]/30 hover:text-[#0077B6]">
                  <svg
                    viewBox="0 0 32 32"
                    className="h-4 w-4"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g strokeWidth="0">
                      <path
                        d="M16 31C23.732 31 30 24.732 30 17C30 9.26801 23.732 3 16 3C8.26801 3 2 9.26801 2 17C2 19.5109 2.661 21.8674 3.81847 23.905L2 31L9.31486 29.3038C11.3014 30.3854 13.5789 31 16 31Z"
                        fill="#BFC8D0"
                      />
                    </g>
                    <g strokeLinecap="round" strokeLinejoin="round">
                      <path
                        d="M28 16C28 22.6274 22.6274 28 16 28C13.4722 28 11.1269 27.2184 9.19266 25.8837L5.09091 26.9091L6.16576 22.8784C4.80092 20.9307 4 18.5589 4 16C4 9.37258 9.37258 4 16 4C22.6274 4 28 9.37258 28 16Z"
                        fill="url(#paint0_linear_87_7264)"
                      />
                    </g>
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M16 30C23.732 30 30 23.732 30 16C30 8.26801 23.732 2 16 2C8.26801 2 2 8.26801 2 16C2 18.5109 2.661 20.8674 3.81847 22.905L2 30L9.31486 28.3038C11.3014 29.3854 13.5789 30 16 30ZM16 27.8462C22.5425 27.8462 27.8462 22.5425 27.8462 16C27.8462 9.45755 22.5425 4.15385 16 4.15385C9.45755 4.15385 4.15385 9.45755 4.15385 16C4.15385 18.5261 4.9445 20.8675 6.29184 22.7902L5.23077 26.7692L9.27993 25.7569C11.1894 27.0746 13.5046 27.8462 16 27.8462Z"
                      fill="white"
                    />
                    <path
                      d="M12.5 9.49989C12.1672 8.83131 11.6565 8.8905 11.1407 8.8905C10.2188 8.8905 8.78125 9.99478 8.78125 12.05C8.78125 13.7343 9.52345 15.578 12.0244 18.3361C14.438 20.9979 17.6094 22.3748 20.2422 22.3279C22.875 22.2811 23.4167 20.0154 23.4167 19.2503C23.4167 18.9112 23.2062 18.742 23.0613 18.696C22.1641 18.2654 20.5093 17.4631 20.1328 17.3124C19.7563 17.1617 19.5597 17.3656 19.4375 17.4765C19.0961 17.8018 18.4193 18.7608 18.1875 18.9765C17.9558 19.1922 17.6103 19.083 17.4665 19.0015C16.9374 18.7892 15.5029 18.1511 14.3595 17.0426C12.9453 15.6718 12.8623 15.2001 12.5959 14.7803C12.3828 14.4444 12.5392 14.2384 12.6172 14.1483C12.9219 13.7968 13.3426 13.254 13.5313 12.9843C13.7199 12.7145 13.5702 12.305 13.4803 12.05C13.0938 10.953 12.7663 10.0347 12.5 9.49989Z"
                      fill="white"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_87_7264"
                        x1="26.5"
                        y1="7"
                        x2="4"
                        y2="28"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#5BD066" />
                        <stop offset="1" stopColor="#27B43E" />
                      </linearGradient>
                    </defs>
                  </svg>
                  WhatsApp
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0077B6]/30 hover:text-[#0077B6]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    aria-hidden="true"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      <path
                        d="M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12ZM16 12V13.5C16 14.8807 17.1193 16 18.5 16V16C19.8807 16 21 14.8807 21 13.5V12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21H16"
                        stroke="#000000"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </g>
                  </svg>
                  Email
                </button>
              </div>

              <SearchBar selectedSuggestion={selectedSuggestion} />

              <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-500 lg:justify-start">
                <span className="font-bold text-slate-700">Popular:</span>

                {suggestions.map((tag) => (
                  <span
                    key={tag}
                    onClick={() => setSelectedSuggestion(tag)}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-white/90 px-3 py-1.5 font-medium text-[#0077B6] shadow-[0_6px_18px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#0077B6] hover:bg-[#0077B6] hover:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 lg:justify-start">
                <Link
                  href="/points-calculator"
                  className="points-calculator-btn"
                >
                  <span className="points-calculator-overlay" />

                  <span className="points-calculator-ring" />

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="points-calculator-icon"
                    aria-hidden="true"
                  >
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <line x1="8" y1="6" x2="16" y2="6" />
                    <line x1="8" y1="10" x2="8" y2="10.01" />
                    <line x1="12" y1="10" x2="12" y2="10.01" />
                    <line x1="16" y1="10" x2="16" y2="10.01" />
                    <line x1="8" y1="14" x2="8" y2="14.01" />
                    <line x1="12" y1="14" x2="12" y2="14.01" />
                    <line x1="16" y1="14" x2="16" y2="14.01" />
                  </svg>

                  <span className="points-calculator-content">
                    Skill Visa Point Calculator
                  </span>

                  <span className="points-calculator-arrow">→</span>
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-[500px] [transform:perspective(1200px)_rotateX(4deg)_rotateY(-8deg)] motion-safe:animate-[float_7s_ease-in-out_infinite]">
                <div className="absolute inset-6 rounded-full border border-dashed border-[#0077B6]/15 motion-safe:animate-[spin_42s_linear_infinite]" />
                <div className="absolute inset-12 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.16),transparent_60%)] blur-2xl" />

                <div className="relative overflow-hidden rounded-[2rem] border border-[#0077B6]/10 bg-white/70 p-5 shadow-[0_30px_80px_rgba(2,12,27,0.12)] backdrop-blur-xl">
                  <div className="mb-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600">
                    <span>Visa Insights</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600">
                      Live
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                        States
                      </p>
                      <p className="mt-3 text-3xl font-black text-slate-900">
                        12
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Regional nominations
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                        Score
                      </p>
                      <p className="mt-3 text-3xl font-black text-slate-900">
                        88
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Average ranking
                      </p>
                    </div>
                  </div>

                  {/* Globe Container matching exact dimensions */}
                  <div className="relative mt-4 aspect-[1.15] overflow-hidden rounded-[1.8rem] border border-[#0077B6]/15 bg-[radial-gradient(circle_at_top,rgba(0,119,182,0.08),#edf6ff)] p-2 shadow-inner">
                    <div className="absolute inset-2 rounded-[1.5rem] border border-white/70 z-10 pointer-events-none" />

                    <div className="absolute inset-2 overflow-hidden rounded-[1.5rem]">
                      <EarthGlobe />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* other section */}
        <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-8">
          <div
            ref={occupationSection.ref}
            className={`zIndex: 0, mb-16 rounded-[2rem] border border-slate-200 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(239,246,255,0.9))] p-8 shadow-[0_30px_80px_rgba(15,23,42,0.05)] transition-all duration-700 ${occupationSection.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
          >
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0077B6]">
                  Most searched
                </p>
                <h3 className="mt-2 text-3xl font-black tracking-[-0.06em] text-slate-900">
                  Popular occupations right now
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                  Nurse
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                  Engineer
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                  Software
                </span>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4 overflow-hidden relative">
              {visibleOccupations.map((occupation, index) => (
                <div
                  key={`${occupation.title}-${occupationStart}`}
                  className="group rounded-[1.6rem] border border-slate-200 bg-white/80 p-5 shadow-[0_16px_40px_rgba(15,23,42,0.04)] hover:-translate-y-1 hover:border-[#0077B6]/30 hover:shadow-[0_22px_50px_rgba(0,119,182,0.08)]"
                  style={{
                    animation: isTransitioning
                      ? index === 0
                        ? "slideOutLeft 0.5s ease-in-out forwards"
                        : index === 3
                          ? "slideInRight 0.5s ease-in-out forwards"
                          : "none"
                      : "none",
                    transformOrigin:
                      index === 0
                        ? "left center"
                        : index === 3
                          ? "right center"
                          : "center",
                  }}
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${occupation.accent} text-lg font-black text-white shadow-[0_12px_24px_rgba(0,119,182,0.22)]`}
                  >
                    {occupation.title.charAt(0)}
                  </div>

                  <h4 className="text-lg font-bold text-slate-900">
                    {occupation.title}
                  </h4>

                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                    {occupation.demand}
                  </p>

                  <p className="mt-4 text-sm text-slate-600">
                    {occupation.state}
                  </p>

                  <button className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#0077B6]/15 bg-[#0077B6]/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0077B6] transition hover:bg-[#0077B6] hover:text-white">
                    View details
                    <span>→</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0077B6]">
              What you can do here
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Interactive Migration Tools
            </h2>
            <p className="text-xs text-slate-500">
              Targeted search facilities designed to filter optimal residency
              pathways.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {featureCards.map((card, i) => {
              const { ref, visible } = cardReveals[i];
              return (
                <div
                  key={card.title}
                  ref={ref}
                  className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.05)] transition-all duration-700 hover:-translate-y-2 hover:border-[#0077B6]/40 hover:shadow-[0_22px_60px_rgba(14,165,233,0.12)]"
                  style={{
                    transform: visible
                      ? "perspective(1000px) rotateY(0deg) translateY(0)"
                      : "perspective(1000px) rotateY(90deg) translateY(24px)",
                    opacity: visible ? 1 : 0,
                    transitionDelay: visible ? `${i * 120}ms` : "0ms",
                  }}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#38bdf8]" />
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0077B6] to-[#00B4D8] text-white shadow-[0_14px_30px_rgba(0,119,182,0.3)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    {card.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-xs leading-relaxed text-slate-600">
                    {card.copy}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-bold text-[#0077B6] group-hover:underline">
                    {card.cta}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
