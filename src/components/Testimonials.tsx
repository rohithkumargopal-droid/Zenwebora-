import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star, ShieldCheck } from "lucide-react";
import { TestimonialItem } from "../types";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const list: TestimonialItem[] = [
    {
      id: "test-1",
      name: "Arthur Vance",
      role: "Director of Engineering",
      company: "AlphaLink Systems",
      quote: "Our previous legacy page took upwards of 4.2 seconds to load fully, killing marketing conversion. Zenwebora rebuilt our platform in two weeks. Loading rate is now under 120ms globally, and conversion jumped 380% immediately.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
    },
    {
      id: "test-2",
      name: "Sophia Lin",
      role: "VP of Digital Acquisition",
      company: "CartCraft Global",
      quote: "The visual modularity is remarkable. We were skeptical that adding floating design mockups behind the text would degrade scroll rates on mobile. Thanks to their GSAP layer caching, FPS stays at a locked 60. Sub-100ms TTFB is real.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80"
    },
    {
      id: "test-3",
      name: "Marc Henderson",
      role: "Founder & Creative Principal",
      company: "MinimalArch Group",
      quote: "Most development agencies struggle to preserve high-fidelity creative mockups. Zenwebora honors beautiful graphic assets while delivering absolute peak code compile quality. The templates are a production masterpiece.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80"
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  const current = list[activeIndex];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-stone-50 border-t border-stone-200 overflow-hidden relative">
      {/* Background soft glow elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-stone-100 rounded-full blur-3xl pointer-events-none opacity-20" />

      <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-stone-600 text-[10px] font-mono mb-4 uppercase tracking-widest font-semibold">
            <Quote className="w-3.5 h-3.5" />
            <span>Client Sincerity</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-display text-stone-900 tracking-tight leading-tight">
            Endorsements of Velocity<span className="text-stone-400 font-bold">.</span>
          </h2>
          <p className="text-stone-500 text-xs md:text-sm max-w-sm mx-auto mt-3 font-sans leading-relaxed">
            Real performance telemetry results shared by real directors operating real systems.
          </p>
        </div>

        {/* Carousel Interactive Showcase Frame based on stack */}
        <div className="relative min-h-[360px] md:min-h-[300px] flex items-center justify-center bg-white border border-stone-200/80 p-6 md:p-12 rounded-3xl shadow-[0_12px_40px_-15px_rgba(28,25,23,0.03)]">
          <div className="absolute top-6 left-6 text-stone-100">
            <Quote className="w-16 h-16 opacity-30 stroke-[3]" />
          </div>

          <div className="relative w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Left avatar with visual active stats indicator */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-full p-1 bg-stone-100 border border-stone-200 mb-4 shadow-sm">
                <img
                  src={current.image}
                  alt={current.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full filter grayscale hover:grayscale-0 transition-all duration-300 pointer-events-auto"
                />
                <div className="absolute -bottom-1 -right-1 bg-stone-900 p-1.5 rounded-full border border-white text-white" title="Vetted operator">
                  <ShieldCheck className="w-3 h-3" />
                </div>
              </div>
              <h4 className="text-stone-900 font-semibold font-display text-lg">{current.name}</h4>
              <p className="text-[10px] text-stone-450 font-mono mt-0.5 uppercase tracking-wider">{current.role}</p>
              <p className="text-[10px] font-bold text-stone-600 font-mono tracking-widest uppercase mt-1">@{current.company}</p>
            </div>

            {/* Right quote content */}
            <div className="md:col-span-8 text-left flex flex-col justify-between h-full">
              <div>
                {/* Visual rating stars utilizing luxury gold tones */}
                <div className="flex items-center gap-1 mb-4 text-stone-800">
                  {Array.from({ length: current.rating }).map((_, rIdx) => (
                    <Star key={rIdx} className="w-3.5 h-3.5 fill-stone-800 stroke-[1]" />
                  ))}
                </div>

                <blockquote className="text-sm md:text-base leading-relaxed text-stone-700 font-medium font-sans italic">
                  "{current.quote}"
                </blockquote>
              </div>

              {/* Slider Nav Controls */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-stone-100">
                {/* Dots indicator index */}
                <div className="flex items-center gap-2">
                  {list.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={() => setActiveIndex(dotIdx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeIndex === dotIdx ? "w-6 bg-stone-900" : "w-1.5 bg-stone-200 hover:bg-stone-300"
                      }`}
                      aria-label={`Slide target ${dotIdx}`}
                    />
                  ))}
                </div>

                {/* Arrow actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2 rounded-lg bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-300 transition-all duration-200 cursor-pointer active:scale-95 shadow-xs"
                    aria-label="Previous list review"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2 rounded-lg bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-300 transition-all duration-200 cursor-pointer active:scale-95 shadow-xs"
                    aria-label="Next list review"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
