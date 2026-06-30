import React, { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck, Zap, Bot, Users, Star, MessageSquarePlus } from "lucide-react";

interface ClientJourneyProps {
  onRequestDemo: () => void;
}

export default function ClientJourney({ onRequestDemo }: ClientJourneyProps) {
  const [partnerName, setPartnerName] = useState("");
  const [partnerFeedback, setPartnerFeedback] = useState("");
  const [rating, setRating] = useState(5);
  const [wasSubmitted, setWasSubmitted] = useState(false);

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName || !partnerFeedback) return;
    
    // Simulate logging validation
    setWasSubmitted(true);
    setTimeout(() => {
      setPartnerName("");
      setPartnerFeedback("");
      setRating(5);
    }, 4500);
  };

  return (
    <div id="client-journey-page-container" className="pt-24 pb-20 bg-stone-50/40 animate-fade-in">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Editorial Subheader Grid */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-[10px] font-mono uppercase font-bold tracking-widest text-stone-700">
            <Sparkles className="w-3 h-3 text-stone-700" />
            <span>Founding Client Portal</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-stone-900 max-w-2xl mx-auto leading-tight">
            We are currently partnering with a select group of businesses for our launch.
          </h1>
          
          <p className="text-stone-500 font-serif text-sm md:text-lg max-w-lg mx-auto">
            “No proxies. No administrative layers. Join us as a founding member, and be the first to share your customized journey.”
          </p>
        </div>

        {/* Bento Board: The Quality Guarantee */}
        <div id="quality-guarantee-grid" className="bg-white border border-stone-200 rounded-3xl p-6 md:p-10 shadow-sm space-y-8 mb-12">
          <div className="border-b border-stone-100 pb-5 text-center md:text-left">
            <h2 className="text-lg font-bold font-mono tracking-wider uppercase text-stone-900 flex items-center justify-center md:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-stone-700" />
              <span>Our Quality Guarantee</span>
            </h2>
            <p className="text-xs text-stone-450 mt-1 uppercase font-mono font-medium tracking-widest">
              Every system built must operate flawlessly
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Guarantee 1 */}
            <div className="space-y-3 p-2 group">
              <div className="w-9 h-9 rounded-xl bg-stone-50 flex items-center justify-center text-stone-800 border border-stone-100 group-hover:scale-105 transition-transform duration-300">
                <Zap className="w-4 h-4 text-stone-700" />
              </div>
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-stone-900">
                Performance First
              </h3>
              <p className="text-[12px] leading-relaxed text-stone-550">
                Every customized frontend framework is compiled for raw speed. We target sub-100ms loading speeds with guaranteed 99%+ Lighthouse scores out of the box.
              </p>
            </div>

            {/* Guarantee 2 */}
            <div className="space-y-3 p-2 group">
              <div className="w-9 h-9 rounded-xl bg-stone-50 flex items-center justify-center text-stone-800 border border-stone-100 group-hover:scale-105 transition-transform duration-300">
                <Users className="w-4 h-4 text-stone-700" />
              </div>
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-stone-900">
                Direct Access
              </h3>
              <p className="text-[12px] leading-relaxed text-stone-550">
                You work directly with Zen (lead engineer/founder) and our core systems team. No managers, sales brokers, or design proxies. Pure collaborative creation.
              </p>
            </div>

            {/* Guarantee 3 */}
            <div className="space-y-3 p-2 group">
              <div className="w-9 h-9 rounded-xl bg-stone-50 flex items-center justify-center text-stone-800 border border-stone-100 group-hover:scale-105 transition-transform duration-300">
                <Bot className="w-4 h-4 text-stone-700" />
              </div>
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-stone-900">
                Transparent Delivery
              </h3>
              <p className="text-[12px] leading-relaxed text-stone-550">
                Receive an interactive, fully-functional web sandbox prototype built specifically for your concept within 48 hours of initial design registration.
              </p>
            </div>
          </div>
        </div>

        {/* Founding Partner Conversion Card */}
        <div id="founding-partner-cta-card" className="bg-stone-900 text-white rounded-3xl p-8 md:p-12 text-center space-y-6 relative overflow-hidden shadow-lg border border-stone-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,113,108,0.1),transparent_45%)] pointer-events-none" />
          
          <h3 className="text-xl md:text-3xl font-sans font-semibold tracking-tight text-white leading-tight">
            Be our next success story — Request a live demo sandbox
          </h3>
          
          <p className="text-stone-400 font-mono text-[10px] md:text-xs uppercase tracking-widest max-w-lg mx-auto">
            Experience Zenwebora's extreme compiler speeds and luxury minimalist interfaces on your own product with zero upfront commitment.
          </p>

          <div className="pt-2">
            <button
              onClick={onRequestDemo}
              className="px-6 py-3.5 bg-white text-stone-950 hover:bg-stone-100 rounded-full text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 transform active:scale-95 cursor-pointer shadow-sm flex items-center gap-2 mx-auto"
            >
              <span>Start Your Journey with Zen</span>
              <ArrowRight className="w-4.5 h-4.5 text-stone-950" />
            </button>
          </div>
        </div>

        {/* Real-time Launch Partner Log Sandbox */}
        <div id="launch-partner-log-portal" className="mt-12 bg-stone-100/50 border border-stone-200 rounded-3xl p-6 md:p-8 space-y-6 text-left">
          <div>
            <h3 className="text-sm font-bold font-mono uppercase tracking-widest text-stone-900 flex items-center gap-2">
              <MessageSquarePlus className="w-4.5 h-4.5 text-stone-700" />
              <span>Pilot Partner Evaluation Sandbox</span>
            </h3>
            <p className="text-[11px] font-mono text-stone-500 mt-1 uppercase tracking-wider">
              Verification Terminal // share honest early evaluation
            </p>
          </div>

          {!wasSubmitted ? (
            <form onSubmit={handleSubmitFeedback} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono uppercase font-bold tracking-widest text-stone-550 block">My Brand Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. NeoVantage Labs"
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    className="w-full bg-white border border-stone-200 focus:border-stone-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-colors"
                  />
                </div>
                
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono uppercase font-bold tracking-widest text-stone-550 block">Overall Experience Rating</label>
                  <div className="flex items-center gap-2 h-[41px]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="text-stone-300 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        <Star className={`w-5 h-5 ${star <= rating ? "text-amber-400 fill-amber-400" : "text-stone-300"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono uppercase font-bold tracking-widest text-stone-550 block">Partner Feedback Log</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about the compilation speed, aesthetic refinement, or direct collaboration experience with Zen..."
                  value={partnerFeedback}
                  onChange={(e) => setPartnerFeedback(e.target.value)}
                  className="w-full bg-white border border-stone-200 focus:border-stone-900 rounded-xl p-4 text-xs focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-5 py-2.5 bg-stone-950 hover:bg-stone-900 text-white rounded-xl text-[10px] uppercase font-mono font-bold tracking-widest transition-colors cursor-pointer shadow-xs"
              >
                File Sandbox Pilot Evaluation
              </button>
            </form>
          ) : (
            <div className="py-6 text-center space-y-3 bg-white border border-stone-200/80 rounded-2xl animate-fade-in shadow-3xs">
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center mx-auto">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-stone-900">
                Pilot Log Queued Successfully
              </p>
              <p className="text-[11px] text-stone-500 max-w-sm mx-auto px-4 font-serif">
                “Your telemetry is registered. We display authentic, real feedback from select launch pilots upon live verification.”
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
