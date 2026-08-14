import Link from 'next/link';

export default function Footer() {
  const countries = ['India', 'Singapore', 'Vietnam', 'Malaysia', 'Philippines', 'Cambodia', 'Thailand', 'China', 'Nepal', 'Sri Lanka'];

  return (
    <footer className="bg-white/90 text-slate-600 border-t border-slate-200 pt-20 pb-10 text-sm relative overflow-hidden backdrop-blur-md shadow-inner">
      {/* Soft light glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-cyan-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-slate-200 relative z-10">
        
        {/* Col 1 */}
        <div className="space-y-4">
          <h3 className="text-slate-900 font-extrabold text-base tracking-wider uppercase">EMC Australia</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Australia General Skilled Migration. Advanced search facility to access precise visa options.
          </p>
          <p className="text-[11px] text-slate-500 leading-normal">
            <strong>Disclaimer:</strong> General information only and does not constitute formal migration advice.
          </p>
        </div>

        {/* Col 2 */}
        <div>
          <h4 className="text-[#0077B6] font-semibold mb-4 text-xs tracking-widest uppercase">Global Offices</h4>
          <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600">
            {countries.map((c) => (
              <li key={c} className="hover:text-[#0077B6] transition cursor-pointer flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span> {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 */}
        <div className="space-y-4">
          <h4 className="text-[#0077B6] font-semibold mb-4 text-xs tracking-widest uppercase">Head Office</h4>
          <p className="text-xs leading-relaxed text-slate-600">
            Level-14, 333 Collins Street, Melbourne, Victoria-3000 Australia.<br />
            Tel: +61 3 8639 5861 | 1300 896 519
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md hover:opacity-95 transition">
            Contact Us Now
          </button>
        </div>

        {/* Col 4 */}
        <div className="space-y-4">
          <h4 className="text-[#0077B6] font-semibold mb-4 text-xs tracking-widest uppercase">LESO Framework</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Medium & Long-term Skills List (MLTSSL), Short-term List (STSOL), and Regional List (ROL) integration.
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 text-center text-xs text-slate-500 relative z-10">
        ACN: 166 012 808 © EMC Australia 2026. All rights reserved.
      </div>
    </footer>
  );
}