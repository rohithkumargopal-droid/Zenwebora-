import React, { useState, useEffect } from "react";
import { Sparkles, Menu, X, Code2, Mail } from "lucide-react";

interface HeaderProps {
  onRequestDemo: () => void;
  activeView: "home" | "journey";
  onSwitchView: (view: "home" | "journey") => void;
}

export default function Header({ onRequestDemo, activeView, onSwitchView }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        id="zenwebora-fixed-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-350 ${
          isScrolled
            ? "bg-white/85 backdrop-blur-md border-b border-stone-200/60 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo with Creative Spark */}
          <button
            onClick={() => onSwitchView("home")}
            className="flex items-center gap-2 text-xl font-bold font-display tracking-tight text-stone-900 group focus:outline-none cursor-pointer"
          >
            <div className="p-1.5 bg-stone-100 rounded-lg text-stone-900 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
              <Code2 className="w-4.5 h-4.5" />
            </div>
            <span className="font-display font-semibold tracking-widest text-sm uppercase">
              ZENWEBORA<span className="text-stone-400 font-bold">.</span>
            </span>
          </button>

          {/* Desktop Nav Actions style with active item underscores */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              onClick={() => onSwitchView("home")}
              className={`transition-colors font-mono uppercase tracking-[0.08em] text-[10px] cursor-pointer pb-0.5 border-b-2 ${
                activeView === "home" ? "text-stone-950 border-stone-950 font-bold" : "text-stone-500 border-transparent hover:text-stone-850"
              }`}
            >
              System Overview
            </button>
            <button
              onClick={() => onSwitchView("journey")}
              className={`transition-colors font-mono uppercase tracking-[0.08em] text-[10px] cursor-pointer pb-0.5 border-b-2 ${
                activeView === "journey" ? "text-stone-950 border-stone-950 font-bold" : "text-stone-500 border-transparent hover:text-stone-850"
              }`}
            >
              Client Journey (Reviews Portal)
            </button>

            {activeView === "home" && (
              <>
                <span className="w-[1px] h-3 bg-stone-200" />
                <a href="#process" className="text-stone-500 hover:text-stone-850 transition-colors font-mono uppercase tracking-[0.08em] text-[10px]">
                  Process
                </a>
                <a href="#gallery" className="text-stone-500 hover:text-stone-850 transition-colors font-mono uppercase tracking-[0.08em] text-[10px]">
                  Blueprints
                </a>
                <a href="#testimonials" className="text-stone-500 hover:text-stone-850 transition-colors font-mono uppercase tracking-[0.08em] text-[10px]">
                  Endorsements
                </a>
              </>
            )}
          </nav>

          {/* Persistent CTA actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="mailto:zenwebora@gmail.com"
              className="p-2 rounded-full hover:bg-stone-100 border border-stone-200 text-stone-600 hover:text-stone-950 transition-all duration-200"
              title="Mail Zen Directly"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={onRequestDemo}
              className="relative inline-flex items-center justify-center bg-transparent hover:bg-stone-900 text-stone-900 hover:text-white font-mono text-[10px] uppercase tracking-widest font-semibold px-4.5 py-2.5 rounded-full border border-stone-900 transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-sm group"
            >
              <Sparkles className="w-3 h-3 mr-2 animate-pulse group-hover:scale-110 transition-transform" />
              <span>Request Free Demo</span>
            </button>
          </div>

          {/* Mobile hamburger toggles */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onRequestDemo}
              className="inline-flex items-center justify-center bg-stone-900 text-white font-mono px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer active:scale-95"
            >
              Free Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-stone-50 border border-stone-200 text-stone-700 active:scale-95 transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Slide Overlay */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-panel" className="fixed inset-0 z-30 pt-24 px-6 bg-white/98 backdrop-blur-xl md:hidden animate-fade-in flex flex-col justify-between pb-8 border-b border-stone-200">
          <div className="space-y-4 pt-6 text-left">
            <button
              onClick={() => {
                onSwitchView("home");
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left text-xl font-bold font-display pb-2 border-b border-stone-100 transition-colors ${
                activeView === "home" ? "text-stone-950 font-bold" : "text-stone-400"
              }`}
            >
              System Overview
            </button>
            <button
              onClick={() => {
                onSwitchView("journey");
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left text-xl font-bold font-display pb-2 border-b border-stone-100 transition-colors ${
                activeView === "journey" ? "text-stone-950 font-bold" : "text-stone-400"
              }`}
            >
              Client Journey (Reviews)
            </button>
            
            {activeView === "home" && (
              <div className="space-y-4 pt-2 pl-4">
                <a
                  href="#process"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-stone-500 hover:text-stone-850 transition"
                >
                  Our Process
                </a>
                <a
                  href="#gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-stone-500 hover:text-stone-850 transition"
                >
                  Production Blueprints
                </a>
                <a
                  href="#testimonials"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-stone-500 hover:text-stone-850 transition"
                >
                  Client Endorsements
                </a>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="h-[1px] bg-stone-100 w-full" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-mono text-stone-500 gap-2">
              <span>ZENWEBORA STUDIO HUB</span>
              <a href="mailto:zenwebora@gmail.com" className="text-stone-900 hover:underline font-bold">
                zenwebora@gmail.com
              </a>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestDemo();
              }}
              className="w-full flex items-center justify-center gap-2 bg-stone-900 text-white hover:bg-stone-800 font-bold py-3.5 rounded-xl cursor-pointer font-display"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Activate Demo System</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
