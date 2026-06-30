import React, { useEffect, useRef } from "react";
import { ArrowRight, Sparkles, Send, Flame, Zap, ShieldCheck } from "lucide-react";
import { gsap } from "gsap";

interface HeroProps {
  onExploreTemplates: () => void;
  onRequestDemo: () => void;
}

export default function Hero({ onExploreTemplates, onRequestDemo }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const FloatingThumbnails = [
    {
      id: "ecom-1",
      title: "CartCraft E-Com",
      url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=350&q=70",
      top: "12%", left: "14%"
    },
    {
      id: "rest-1",
      title: "PlatePalette Eatery",
      url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=350&q=70",
      top: "20%", left: "76%"
    },
    {
      id: "port-1",
      title: "MinimalArch Folio",
      url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=350&q=70",
      top: "54%", left: "78%"
    },
    {
      id: "saas-1",
      title: "SaaSify Portal",
      url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=350&q=70",
      top: "64%", left: "8%"
    },
    {
      id: "ag-1",
      title: "VividSolis Studio",
      url: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=350&q=70",
      top: "38%", left: "64%"
    },
    {
      id: "fina-1",
      title: "FinMatrix Asset",
      url: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&w=350&q=70",
      top: "72%", left: "45%"
    }
  ];

  useEffect(() => {
    // Select all floating template card wrappers
    const cards = containerRef.current?.querySelectorAll(".floating-bubble-card");
    if (!cards || cards.length === 0) return;

    // Use GSAP to stagger and float elements endlessly (slow and fluid breeze movement)
    cards.forEach((card) => {
      const driftSpeed = Math.random() * 15 + 20; // 20s to 35s for super slow drifting breeze
      const delayTime = Math.random() * 2;

      const runFloatingTimeline = () => {
        gsap.to(card, {
          x: `+=${Math.random() * 100 - 50}`,
          y: `+=${Math.random() * 100 - 50}`,
          rotation: `+=${Math.random() * 12 - 6}`,
          scale: `+=${Math.random() * 0.06 - 0.03}`,
          duration: driftSpeed,
          delay: delayTime,
          ease: "sine.inOut",
          onComplete: () => runFloatingTimeline()
        });
      };
      runFloatingTimeline();
    });

    // Gentle pulse of ambient light elements
    const spots = containerRef.current?.querySelectorAll(".glowing-mist-spot");
    if (spots) {
      gsap.to(spots, {
        opacity: 0.4,
        scale: 1.1,
        duration: 10,
        stagger: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    }
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen pt-32 md:pt-40 pb-20 px-4 md:px-8 flex items-center overflow-hidden bg-white hero-glow-radial"
    >
      {/* Visual background noise grid lines - delicate and elegant */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />

      {/* Floating Background Glow Mists - subtle, creamy, and non-distracting */}
      <div className="glowing-mist-spot absolute -top-40 right-10 w-[45vw] h-[45vw] bg-stone-100 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-500" />
      <div className="glowing-mist-spot absolute -bottom-20 left-10 w-[35vw] h-[35vw] bg-stone-50 rounded-full blur-3xl opacity-30 pointer-events-none" />

      {/* Drift Background Thumbnails (GSAP Enhanced, Glass-pane aesthetics) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {FloatingThumbnails.map((thumb) => (
          <div
            key={thumb.id}
            className="floating-bubble-card absolute bg-white/80 backdrop-blur-md p-1 rounded-xl border border-stone-200/60 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden pointer-events-auto select-none hover:border-stone-400 hover:scale-[1.03] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] cursor-help transition-all duration-500 md:block hidden"
            style={{
              top: thumb.top,
              left: thumb.left,
              width: "150px",
              opacity: 0.7,
              willChange: "transform, opacity"
            }}
            title={`Preview Live: ${thumb.title}`}
          >
            <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-stone-50 border border-stone-100">
              <img
                src={thumb.url}
                alt={thumb.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
            <div className="flex items-center justify-between mt-2 px-1 text-[9px] font-mono font-semibold text-stone-500 uppercase tracking-widest">
              <span>{thumb.title}</span>
              <span className="text-stone-900 font-bold">100%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Primary Hero Layout Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Core Content Left Side */}
        <div className="lg:col-span-7 select-text">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-55 border border-stone-200 text-stone-600 text-[10px] font-mono mb-8 uppercase tracking-widest">
            <Zap className="w-3 h-3 text-stone-600" />
            <span>ESTHETICS & LATENCY EXCELLENCE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7.5xl font-extrabold font-display leading-[1.08] text-stone-900 tracking-tight">
            Digital Excellence, <br />
            <span className="text-gradient-luxury italic font-normal">Crafted by Zen.</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-stone-550 font-normal mt-6 mb-10 max-w-xl leading-relaxed">
            We build crisp, edge-compiled, lightweight digital structures that load instantly, secure absolute brand authority, and maximize cash flow conversion. Pure, high-yield digital craftsmanship.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <button
              onClick={onExploreTemplates}
              className="bg-stone-900 hover:bg-stone-850 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 font-sans flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.98] group cursor-pointer"
            >
              <span>Explore Blueprints</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onRequestDemo}
              className="bg-white border border-stone-200 hover:border-stone-400 text-stone-800 font-semibold px-8 py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] shadow-sm"
            >
              <Send className="w-4 h-4 text-stone-600" />
              <span>Contact Zen</span>
            </button>
          </div>

          {/* Performance trust highlights */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-14 border-t border-stone-200 pt-8 max-w-lg">
            <div>
              <p className="text-2xl sm:text-3xl font-bold font-display text-stone-900">0.2s</p>
              <p className="text-[10px] text-stone-400 font-mono mt-1 uppercase tracking-widest">AV. PAGE LOAD</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold font-display text-stone-900">100 / 100</p>
              <p className="text-[10px] text-stone-400 font-mono mt-1 uppercase tracking-widest">LIGHTHOUSE SPEED</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold font-display text-stone-900">4.8x</p>
              <p className="text-[10px] text-stone-400 font-mono mt-1 uppercase tracking-widest">CONVERSION LIFT</p>
            </div>
          </div>
        </div>

        {/* Right Side Visual Mockup representing 'High Performance' with white luxury flair */}
        <div className="lg:col-span-5 relative lg:block hidden">
          <div className="relative mx-auto max-w-sm rounded-2xl bg-white p-1 border border-stone-200 shadow-xl shadow-stone-200/50">
            <div className="bg-stone-50 rounded-xl p-6 relative overflow-hidden border border-stone-100">
              <div className="absolute top-0 right-0 w-20 h-20 bg-stone-100 rounded-full blur-2xl" />

              {/* Header simulator */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-100" />
                </div>
                <div className="px-2.5 py-0.5 rounded-full bg-stone-200/60 text-stone-800 text-[9px] font-mono uppercase tracking-widest font-semibold">
                  ZEN ACTIVE CORE
                </div>
              </div>

              {/* Chart simulation */}
              <div className="space-y-4">
                <div className="p-3 bg-white rounded-lg border border-stone-100 shadow-sm">
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider font-semibold block">Core Web Vitals</span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-semibold text-stone-800">Largest Contentful Paint</span>
                    <span className="text-[10px] text-stone-500 font-mono">0.12s (Passes)</span>
                  </div>
                  <div className="w-full bg-stone-100 rounded-full h-1 mt-2 overflow-hidden">
                    <div className="bg-stone-900 h-1 rounded-full w-[95%]" />
                  </div>
                </div>

                <div className="p-3 bg-white rounded-lg border border-stone-100 shadow-sm">
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider font-semibold block">Server Timing</span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-semibold text-stone-800">First Input Delay</span>
                    <span className="text-[10px] text-stone-500 font-mono">1.1ms (Ultra Fast)</span>
                  </div>
                  <div className="w-full bg-stone-100 rounded-full h-1 mt-2 overflow-hidden">
                    <div className="bg-stone-900 h-1 rounded-full w-[98%]" />
                  </div>
                </div>

                {/* Micro benchmarks list */}
                <div className="space-y-2 text-[11px] font-mono pt-4 border-t border-stone-200 text-stone-500">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-stone-900 shrink-0" />
                    <span>Edge CDN Routing Cache Enabled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="w-3.5 h-3.5 text-stone-900 shrink-0" />
                    <span>Dynamic Image Asset Sharding</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
