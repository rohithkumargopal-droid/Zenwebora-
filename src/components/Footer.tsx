import React from "react";
import { Code2, ArrowUpCircle, Mail, Compass, Shield } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer-section" className="bg-white border-t border-stone-200 pt-20 pb-8 text-sm text-stone-500 relative overflow-hidden">
      {/* Background elegant cream spots */}
      <div className="absolute bottom-0 right-0 w-44 h-44 bg-stone-50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Logo Brand presentation */}
          <div className="md:col-span-5 space-y-5 text-left">
            <a
              href="#"
              className="flex items-center gap-2 text-xl font-bold font-display tracking-tight text-stone-900 group focus:outline-none"
            >
              <div className="p-1.5 bg-stone-100 rounded-lg text-stone-900">
                <Code2 className="w-4.5 h-4.5" />
              </div>
              <span className="font-display font-semibold tracking-widest text-sm uppercase">
                ZENWEBORA<span className="text-stone-400 font-bold">.</span>
              </span>
            </a>
            <p className="text-stone-500 max-w-sm leading-relaxed text-xs font-sans">
              Zenwebora specializes in high-fidelity, high-conversion, edge-distributed code frameworks. We integrate GSAP visual choreography with sub-100ms web compilation.
            </p>
            <div className="flex items-center gap-2.5 text-[10px] text-stone-450 font-mono font-bold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-stone-400 animate-pulse" />
              <span>GLOBAL DISTRIBUTED AGENCY TEAM</span>
            </div>
          </div>

          {/* Sitemaps anchors */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-[10px] uppercase tracking-widest font-mono font-bold text-stone-900 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-stone-400" />
              <span>Sitemap</span>
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <a href="#process" className="text-stone-505 hover:text-stone-900 transition-colors duration-200 block">
                  // Core Pillars
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-stone-505 hover:text-stone-900 transition-colors duration-200 block">
                  // Production Sandboxes
                </a>
              </li>
              <li>
                <a href="#clients" className="text-stone-505 hover:text-stone-900 transition-colors duration-200 block">
                  // Partner Operators
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-stone-505 hover:text-stone-900 transition-colors duration-200 block">
                  // Lead Review Logs
                </a>
              </li>
            </ul>
          </div>

          {/* Quick contact coordinates */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-[10px] uppercase tracking-widest font-mono font-bold text-stone-900 flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-stone-400" />
              <span>Direct Coordinates</span>
            </h4>
            <p className="text-xs text-stone-550 max-w-xs leading-relaxed font-sans">
              Have specific speed benchmarks or architecture parameters to meet? Email Zenwebora directly.
            </p>
            <a
              href="mailto:zenwebora@gmail.com"
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-lg bg-stone-50 hover:bg-stone-100 text-stone-800 font-mono text-xs transition-colors duration-200 border border-stone-200 font-semibold shadow-sm"
            >
              <span>zenwebora@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Closing baseline footer row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-stone-200 text-xs">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 text-center sm:text-left text-stone-400 font-mono">
            <span>© 2026 Zenwebora. Engineered by Specialists.</span>
            <span className="sm:inline hidden text-stone-300">•</span>
            <span className="flex items-center gap-1 text-stone-450 font-sans">
              <Shield className="w-3.5 h-3.5 text-stone-400" />
              Lead capture validated locally in full-stack Sandbox
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-stone-500 hover:text-stone-900 transition-colors duration-200 uppercase font-mono tracking-widest text-[10px] cursor-pointer"
            aria-label="Back to page head"
          >
            <span>Scroll Back To Head</span>
            <ArrowUpCircle className="w-4 h-4 text-stone-800" />
          </button>
        </div>
      </div>
    </footer>
  );
}
