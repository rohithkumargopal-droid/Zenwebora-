import React from "react";
import { Check, Shield, Zap, ArrowRight, Sparkles, ShoppingBag, Globe, Coins } from "lucide-react";

interface PricingProps {
  onRequestDemo: () => void;
}

export default function Pricing({ onRequestDemo }: PricingProps) {
  const tiers = [
    {
      name: "Standard Blueprint",
      price: "$10",
      period: "starting rate",
      description: "Our high-fidelity static layout engine optimized for conversion, speed, and premium local representation.",
      icon: <Zap className="w-5 h-5 text-stone-700" />,
      tagline: "Vetted for sub-100ms speeds",
      features: [
        "Certified 99%+ Lighthouse Speed score",
        "Bespoke lightweight design (no bulky page builders)",
        "Fully responsive fluid layout system",
        "SEO-prime structural semantics",
        "Direct contact form with secure local persistence",
        "VBR global CDN edge-deployment ready"
      ],
      primaryCta: "Request Standard Demo",
      popular: false
    },
    {
      name: "E-Commerce Suite",
      price: "$50",
      period: "starting rate",
      description: "High-performance store dynamic layouts featuring rich product shelves, quick cart actions, and secure payment proxying.",
      icon: <ShoppingBag className="w-5 h-5 text-stone-900" />,
      tagline: "The gold standard for modern boutiques",
      features: [
        "All features of the Standard Blueprint",
        "Optimized client-side basket & secure drawer checks",
        "Polished visual product grid & quick filtration",
        "High-conversion secure checkout integrations",
        "Frictionless asset loading via asset compression",
        "Optional real-time inventory counter status indicators"
      ],
      primaryCta: "Activate E-commerce Sandbox",
      popular: true
    }
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 bg-white relative overflow-hidden border-t border-stone-150">
      {/* Decorative luxury radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(#f5f5f4_1px,transparent_1px)] [background-size:20px_20px] opacity-60 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Title Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-50 border border-stone-200 text-stone-600 text-[10px] font-mono mb-4 uppercase tracking-widest font-semibold shadow-2xs">
            <Coins className="w-3.5 h-3.5 text-stone-600" />
            <span>Honest Parameters</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black font-display text-stone-900 tracking-tight leading-tight">
            Transparent Pricing Structure<span className="text-stone-400 font-bold">.</span>
          </h2>
          
          <p className="text-stone-500 text-sm md:text-base mt-4 font-sans leading-relaxed">
            Every template is completely custom-coded in modern React & Tailwind CSS. No third-party drag-and-drop site builders. Experience elite performance standards at clear scale.
          </p>
        </div>

        {/* Pricing Layout Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`relative bg-white border rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_12px_30px_-15px_rgba(28,25,23,0.02)] hover:shadow-[0_20px_45px_-12px_rgba(28,25,23,0.06)] hover:-translate-y-1 ${
                tier.popular 
                  ? "border-stone-400 ring-1 ring-stone-400/20" 
                  : "border-stone-200"
              }`}
            >
              {/* Highlight Tag */}
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-stone-900 border border-stone-850 text-white text-[9px] font-mono font-bold uppercase tracking-widest shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-white animate-pulse" />
                  <span>Custom Handcrafted Gold Standard</span>
                </div>
              )}

              <div>
                {/* Header card segment */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100 shadow-3xs">
                    {tier.icon}
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase text-stone-400 tracking-widest bg-stone-50/50 px-2 py-1 rounded">
                    {tier.tagline}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-display text-stone-900">
                  {tier.name}
                </h3>
                
                <p className="text-xs text-stone-500 mt-2 font-sans leading-relaxed">
                  {tier.description}
                </p>

                {/* Price block */}
                <div className="my-6 py-4 border-y border-stone-100 flex items-baseline gap-2">
                  <span className="text-4xl md:text-5xl font-black font-display text-stone-900 tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-xs font-mono font-bold text-stone-400 uppercase tracking-widest">
                    / {tier.period}
                  </span>
                </div>

                {/* Checklist of functional items */}
                <ul className="space-y-3.5 text-left mb-8">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-stone-600">
                      <div className="p-0.5 rounded bg-stone-100 border border-stone-205/40 text-stone-800 shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-stone-700 stroke-[3]" />
                      </div>
                      <span className="font-sans leading-normal">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conversion Actions */}
              <div>
                <button
                  onClick={onRequestDemo}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-[10px] font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer ${
                    tier.popular
                      ? "bg-stone-900 hover:bg-stone-800 text-white shadow-sm hover:shadow-md"
                      : "bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 hover:text-stone-900 shadow-3xs"
                  }`}
                >
                  <span>{tier.primaryCta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
                
                <div className="flex items-center justify-center gap-1.5 mt-4 text-[9px] font-mono font-bold text-stone-400 uppercase tracking-wider">
                  <Shield className="w-3.5 h-3.5 text-stone-400" />
                  <span>No upfront commitment required</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Telemetry automation footnote */}
        <div className="mt-16 text-center max-w-md mx-auto p-4 rounded-2xl bg-stone-50 border border-stone-200/80 shadow-3xs">
          <p className="text-[10px] font-mono text-stone-500 uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-ping" />
            <span>n8n Pipeline Connection Verified</span>
          </p>
          <p className="text-[11px] text-stone-500 mt-1 font-sans">
            Lead activation requests run through secure real-time workflows to trigger emails, calendars, and spreadsheets automatically.
          </p>
        </div>

      </div>
    </section>
  );
}
