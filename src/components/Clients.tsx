import React from "react";
import { Layers, Globe2, Cpu, HardHat, Eye, Workflow, Network, Radio } from "lucide-react";
import { ClientPartner } from "../types";

export default function Clients() {
  const clients: ClientPartner[] = [
    { id: "c1", name: "ALPHALINK", logoText: "AlphaLink", industry: "Fintech Grid" },
    { id: "c2", name: "OMEGADEV", logoText: "OmegaDev", industry: "Web3 Systems" },
    { id: "c3", name: "NEXUS-RETAIL", logoText: "Nexus Retail", industry: "Logistics SaaS" },
    { id: "c4", name: "COSMIC-STUDIO", logoText: "Cosmic Studio", industry: "Media & PR" },
    { id: "c5", name: "VERTEX-SYSTEMS", logoText: "Vertex AI", industry: "Neural Solutions" },
    { id: "c6", name: "STARK-LABS", logoText: "Stark Labs", industry: "Venture Capital" },
    { id: "c7", name: "AURA-CORP", logoText: "Aura Corp", industry: "Creative Agency" },
    { id: "c8", name: "ZEPHYR-CHAIN", logoText: "Zephyr Chain", industry: "Edge Storage" }
  ];

  // Duplicate for endless scroll loop
  const tickerItems = [...clients, ...clients];

  return (
    <section id="clients" className="py-20 bg-stone-50 relative overflow-hidden border-t border-stone-200/80">
      <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-stone-50 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-stone-50 to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-10 text-center relative z-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-stone-400 font-bold block mb-2">
          RECOGNIZED INTERNATIONALLY
        </span>
        <h3 className="text-xl md:text-3xl font-semibold font-display text-stone-900 tracking-tight">
          Trusted by high-growth startups and global operators
        </h3>
      </div>

      {/* Endless Horizontal Scroll Ticker */}
      <div className="relative w-full overflow-hidden flex py-4 mb-4 select-none">
        <div className="animate-ticker flex whitespace-nowrap gap-6 md:gap-12 pl-6">
          {tickerItems.map((partner, idx) => {
            const index = idx % clients.length;
            return (
              <div
                key={`${partner.id}-${idx}`}
                className="inline-flex items-center gap-2.5 bg-white border border-stone-200/60 px-6 py-4 rounded-xl text-stone-750 hover:text-stone-900 hover:border-stone-405 min-w-[200px] md:min-w-[240px] transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.015)] transform"
              >
                {/* Visual Custom Vector Icons based on index */}
                <div className="p-1.5 rounded-lg bg-stone-50 text-stone-700 shrink-0 border border-stone-100">
                  {index === 0 && <Globe2 className="w-4 h-4" />}
                  {index === 1 && <Cpu className="w-4 h-4" />}
                  {index === 2 && <Layers className="w-4 h-4" />}
                  {index === 3 && <Radio className="w-4 h-4" />}
                  {index === 4 && <Network className="w-4 h-4" />}
                  {index === 5 && <HardHat className="w-4 h-4" />}
                  {index === 6 && <Workflow className="w-4 h-4" />}
                  {index === 7 && <Eye className="w-4 h-4" />}
                </div>

                <div className="text-left">
                  <p className="text-xs font-bold font-mono tracking-wider text-stone-800 uppercase">
                    {partner.logoText}
                  </p>
                  <p className="text-[9px] font-mono text-stone-400 uppercase mt-0.5 tracking-wider">
                    {partner.industry}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
