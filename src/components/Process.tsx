import React from "react";
import { Link2, Sparkles, Rocket, ArrowUpRight, Zap, Target, Gauge } from "lucide-react";
import { FeaturePillar } from "../types";

export default function Process() {
  const pillars: FeaturePillar[] = [
    {
      id: "pillar-1",
      num: "01",
      title: "Find & Connect",
      description: "We deep-dive into your existing audience profile and data metrics, linking our high-performance layout pipelines directly into your operational stack with zero disruption.",
      iconName: "Link2",
      benefits: [
        "Unify with CRMs (Salesforce, HubSpot)",
        "Zero-delay telemetry hooks",
        "Multi-region deployment sharding"
      ]
    },
    {
      id: "pillar-2",
      num: "02",
      title: "Value-First Approach",
      description: "No corporate fluff or design jargon. Every line of code exists to lower time-to-first-byte (TTFB), optimize conversions, and lift bottom-line metrics.",
      iconName: "Sparkles",
      benefits: [
        "Elimination of slow bulky JS libraries",
        "Maximized layout alignment score",
        "Pristine core web vitals optimization"
      ]
    },
    {
      id: "pillar-3",
      num: "03",
      title: "Fast Launch",
      description: "We deploy custom static server models and smart server caching, letting your app reach deployment pipelines in days rather than quarters. Built for immediate scale.",
      iconName: "Rocket",
      benefits: [
        "Automated build pipelines",
        "Global CDN edge replication",
        "Instant responsive device checks"
      ]
    }
  ];

  return (
    <section id="process" className="py-24 md:py-32 bg-white relative border-y border-stone-200">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-stone-50/20 to-white opacity-80 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-50 border border-stone-200 text-stone-600 text-[10px] font-mono mb-4 uppercase tracking-widest font-semibold">
            <Target className="w-3.5 h-3.5" />
            <span>How We Partner With You</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-display text-stone-900 leading-tight">
            Our Three High-Yield Pillars of Delivery<span className="text-stone-400 font-bold">.</span>
          </h2>
          <p className="text-stone-500 text-sm md:text-base mt-4 font-sans leading-relaxed">
            Most agencies charge you for meetings; we charge for measurable velocity. Our systematic approach ensures we execute with ultimate precision.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((p, idx) => {
            return (
              <div
                key={p.id}
                className="group relative bg-white border border-stone-200 hover:border-stone-400 p-8 rounded-2xl transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(28,25,23,0.03)] hover:shadow-[0_20px_40px_-15px_rgba(28,25,23,0.06)] flex flex-col justify-between overflow-hidden"
              >
                {/* Visual ambient accent inside the card on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-stone-50 rounded-full blur-2xl group-hover:bg-stone-100 transition-all duration-300 pointer-events-none" />

                <div>
                  {/* Card head: Number, Icon, Title */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-3xl font-bold text-stone-200 group-hover:text-stone-300 transition-colors">
                      {p.num}
                    </span>
                    <div className="p-3 bg-stone-50 border border-stone-200 text-stone-850 rounded-xl group-hover:bg-stone-900 group-hover:text-white group-hover:border-stone-900 transition-all duration-300">
                      {idx === 0 && <Link2 className="w-4.5 h-4.5" />}
                      {idx === 1 && <Sparkles className="w-4.5 h-4.5" />}
                      {idx === 2 && <Rocket className="w-4.5 h-4.5" />}
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-semibold font-display text-stone-900 transition-colors">
                    {p.title}
                  </h3>

                  <p className="text-xs md:text-sm text-stone-500 mt-3 mb-6 leading-relaxed font-sans">
                    {p.description}
                  </p>
                </div>

                {/* Bullet items list */}
                <div className="border-t border-stone-100 pt-6 mt-4">
                  <ul className="space-y-3 text-[11px] font-mono text-stone-500 group-hover:text-stone-700 transition-colors">
                    {p.benefits.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stone-300" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center justify-between mt-6 text-[10px] text-stone-500 group-hover:text-stone-900 font-bold uppercase tracking-widest transition-all duration-300">
                    <span className="font-mono">Pillar Verified</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process visual benchmark card below the grids */}
        <div className="mt-12 p-6 md:p-8 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white border border-stone-200 hover:border-stone-300 text-stone-800 rounded-xl shadow-sm">
              <Gauge className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="text-base font-semibold text-stone-900 font-display">Engineered for Sub-100ms Performance</h4>
              <p className="text-xs text-stone-500 mt-0.5 max-w-lg font-sans">
                We purge unused code, bundle stylesheets seamlessly, optimize assets, and serve static code directly onto global edge nodes.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white border border-stone-200 px-4 py-2.5 rounded-xl text-[10px] font-mono text-stone-700 font-semibold tracking-wider shadow-sm">
            <Zap className="w-3.5 h-3.5 text-stone-700 font-bold" />
            <span>LATENCY CRITICAL VERIFIED</span>
          </div>
        </div>
      </div>
    </section>
  );
}
