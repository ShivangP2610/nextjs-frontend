import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/search/SearchBar";

export default function Home() {
  const suggestions = [
    "221111",
    "Nurse",
    "Engineer",
    "Construction",
    "Accountant",
    "Programmer",
    "Security",
    "Legal",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#0077B6] selection:text-white overflow-x-hidden">
      <Header />

      <main className="flex-1">
        <section className="relative pt-16 pb-28 px-6 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-tr from-blue-400/10 to-cyan-400/10 blur-[160px] pointer-events-none rounded-full"></div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Content / Search */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[#0077B6]/10 border border-[#0077B6]/20 text-[#0077B6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                ✨ Australia General Skilled Migration Platform
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Discover Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-blue-600">
                  ANZSCO Pathway
                </span>
              </h1>

              <p className="text-sm text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Empowering your migration future with real-time Australian visa
                codes, occupational tracking, and smart state analytics.
              </p>

              <SearchBar />

              {/* Suggestions Tags */}
              <div className="text-xs text-slate-500 flex flex-wrap justify-center lg:justify-start items-center gap-2 pt-2">
                <span className="font-bold text-slate-700">Popular:</span>
                {suggestions.map((tag) => (
                  <span
                    key={tag}
                    className="text-[#0077B6] hover:text-white bg-white hover:bg-[#0077B6] px-3 py-1 rounded-xl border border-slate-200 transition cursor-pointer font-medium shadow-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div>
                <Link
                  href="/points-calculator"
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 px-6 py-3.5 rounded-2xl shadow-md transition hover:border-[#0077B6]"
                >
                  <span>🧮</span> Skill Visa Point Calculator →
                </Link>
              </div>
            </div>

            {/* Right Side: 3D Floating Map with Clean Light Container */}
            <div className="lg:col-span-5 flex justify-center relative perspective-[1000px]">
              <div className="relative w-full max-w-[480px] aspect-square rounded-3xl backdrop-blur-2xl border border-slate-200 bg-white/80 p-8 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.08)] group transition-all duration-700 hover:border-[#0077B6]/50 hover:shadow-[0_25px_60px_rgba(0,119,182,0.15)] hover:-translate-y-3">
                {/* Subtle Background Glow Layer */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#0077B6]/5 via-transparent to-blue-500/5 opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                {/* Pulse Ring Effect */}
                <div className="absolute inset-0 rounded-3xl border border-[#0077B6]/30 animate-pulse pointer-events-none"></div>

                {/* 3D Floating Image Container */}
                <div className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-110">
                  <Image
                    src="/australia-map.png"
                    alt="Australia Map Graphic"
                    fill
                    className="object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.15)] transition-all duration-700"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section className="max-w-7xl mx-auto px-6 py-24 relative">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Interactive Migration Tools
            </h2>
            <p className="text-xs text-slate-500">
              Targeted search facilities designed to filter optimal residency
              pathways.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative bg-white border border-slate-200 p-8 rounded-3xl space-y-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] group hover:border-[#0077B6]/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-md group-hover:scale-110 transition-transform">
                🗺️
              </div>
              <h3 className="text-xl font-bold text-slate-900">Search by State</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Discover state-sponsored visa allocations, regional lists, and
                nomination guidelines instantly.
              </p>
              <span className="text-xs font-bold text-[#0077B6] group-hover:underline flex items-center gap-1">
                Explore Maps →
              </span>
            </div>

            <div className="relative bg-white border border-slate-200 p-8 rounded-3xl space-y-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] group hover:border-[#0077B6]/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-md group-hover:scale-110 transition-transform">
                🏛️
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Assessing Authority
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Quickly map your specific qualification code to the correct
                skill-assessing authority.
              </p>
              <span className="text-xs font-bold text-[#0077B6] group-hover:underline flex items-center gap-1">
                Check Authorities →
              </span>
            </div>

            <div className="relative bg-white border border-slate-200 p-8 rounded-3xl space-y-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] group hover:border-[#0077B6]/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-md group-hover:scale-110 transition-transform">
                🔍
              </div>
              <h3 className="text-xl font-bold text-slate-900">Visa Finder Pro</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Smart filter for subclass 189, 190, and 491 general skilled
                migration options seamlessly.
              </p>
              <span className="text-xs font-bold text-[#0077B6] group-hover:underline flex items-center gap-1">
                Start Finder →
              </span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}