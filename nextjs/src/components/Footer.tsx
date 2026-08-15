import Link from "next/link";

const countries: string[] = [
  "India",
  "Singapore",
  "Vietnam",
  "Malaysia",
  "Philippines",
  "Cambodia",
  "Thailand",
  "China",
  "Nepal",
  "Sri Lanka",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#f4faff_25%,#f8fbff_100%)] pb-12 pt-20 text-sm text-slate-600 shadow-[inset_0_1px_0_rgba(15,23,42,0.04)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),transparent_60%)]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[220px] w-[680px] -translate-x-1/2 rounded-full bg-cyan-500/8 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 pb-14 md:grid-cols-4">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0077B6] to-[#00B4D8] text-lg font-black text-white shadow-[0_12px_30px_rgba(0,119,182,0.25)]">
              E
            </div>
            <h3 className="text-base font-extrabold uppercase tracking-[0.18em] text-slate-900">
              EMC Australia
            </h3>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-slate-600">
            Australia General Skilled Migration. Advanced search facility to
            access precise visa options.
          </p>
          <p className="text-[11px] leading-normal text-slate-500">
            <strong>Disclaimer:</strong> General information only and does not
            constitute formal migration advice.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0077B6]">
            Global Offices
          </h4>
          <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600">
            {countries.map((c) => (
              <li
                key={c}
                className="group flex cursor-pointer items-center gap-1.5 transition hover:text-[#0077B6]"
              >
                <span className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 transition-transform duration-300 group-hover:scale-125" />
                  <span className="absolute h-1.5 w-1.5 rounded-full bg-cyan-500/50 opacity-0 group-hover:opacity-100 group-hover:motion-safe:animate-ping" />
                </span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  {c}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0077B6]">
            Head Office
          </h4>
          <p className="text-xs leading-relaxed text-slate-600">
            Level-14, 333 Collins Street, Melbourne, Victoria-3000 Australia.
            <br />
            Tel: +61 3 8639 5861 | 1300 896 519
          </p>

          {/* <Link
            href="/appointment"
            className="group relative isolate inline-flex items-center overflow-hidden rounded-full bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#0ea5e9] px-6 py-3 text-xs font-bold text-white shadow-[0_18px_38px_rgba(0,119,182,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_rgba(0,119,182,0.34)]"
          >
            <span className="absolute inset-0 -z-10 bg-[#0A2540] opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
            <span className="pointer-events-none absolute -right-5 -top-5 h-12 w-12 rotate-[-20deg] scale-75 rounded-full border-2 border-dashed border-[#FCD34D] opacity-0 transition-all duration-500 ease-out group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-90" />
            <span className="relative z-10 flex items-center gap-2">
              Contact Us Now
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link> */}

          <Link href="/appointment" className="appointment-cta">
            <span className="appointment-cta-overlay" />

            <span className="appointment-cta-ring" />

            <span className="appointment-cta-content">
              Contact Us Now
              <span className="appointment-cta-arrow">→</span>
            </span>
          </Link>
        </div>

        <div className="space-y-4">
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0077B6]">
            LESO Framework
          </h4>
          <p className="text-xs leading-relaxed text-slate-600">
            Medium &amp; Long-term Skills List (MLTSSL), Short-term List
            (STSOL), and Regional List (ROL) integration.
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl border-t border-slate-200 px-6 pt-6 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
        ACN: 166 012 808 © EMC Australia {new Date().getFullYear()}. All rights
        reserved.
      </div>
    </footer>
  );
}
