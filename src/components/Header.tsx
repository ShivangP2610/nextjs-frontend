import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-lg">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#0077B6] text-white text-xs py-2 px-4 text-center font-medium tracking-wide">
        🚀 Call us on <span className="font-bold underline">1300 896 519</span> for expert consultation & visa pathways.
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-6 h-28 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative px-2 py-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <div className="relative w-48 h-12">
              <Image 
                src="/logo.png" 
                alt="EMC ANZSCO Search Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
          </div>
        </Link>

        {/* Navigation Links (Dark text for light background) */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-bold tracking-wider text-slate-700">
          <Link href="/" className="text-[#0077B6] hover:text-cyan-600 transition">HOME</Link>
          <Link href="/search" className="hover:text-[#0077B6] transition">SEARCH</Link>
          <Link href="/skilled-occupation" className="hover:text-[#0077B6] transition">LESO OCCUPATIONS</Link>
          <Link href="/more" className="hover:text-[#0077B6] transition">MORE ▾</Link>
        </nav>

        {/* Action CTA Button */}
        <div>
          <Link href="/appointment" className="relative group overflow-hidden rounded-xl p-[1px] font-semibold text-xs shadow-md">
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600"></span>
            <span className="ml-5 relative px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center gap-2 transition-all duration-300 group-hover:bg-opacity-0">
              Schedule Appointment
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}