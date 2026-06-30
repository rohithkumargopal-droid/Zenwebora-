import React, { useState, useEffect } from "react";
import { X, Smartphone, Tablet, Monitor, Info, Sparkles, CheckCircle, ArrowRight, Star, Flame, ShoppingCart, Plus, Minus, Send, RefreshCw, Layers } from "lucide-react";
import { TemplateItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface TemplatePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  template: TemplateItem;
  onRequestDemo: () => void;
}

export default function TemplatePreviewModal({
  isOpen,
  onClose,
  template,
  onRequestDemo
}: TemplatePreviewModalProps) {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  
  // Interactive Simulation States
  // 1. Restaurant state
  const [selectedMenuCategory, setSelectedMenuCategory] = useState<string>("signature");
  const [seats, setSeats] = useState<number>(2);
  const [bookingDate, setBookingDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [bookingTime, setBookingTime] = useState<string>("19:30");
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);

  // 2. Portfolio state
  const [activeProjectIdx, setActiveProjectIdx] = useState<number>(0);

  // 3. E-commerce state
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string>("p-1");

  // 4. SaaS platform state
  const [pingStatus, setPingStatus] = useState<"idle" | "pinging" | "success">("idle");
  const [pingOutput, setPingOutput] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>("overview");

  // 5. Crypto/Financial state
  const [rates, setRates] = useState({ btc: 65203, eth: 3241, sol: 148, zen: 42 });
  const [tradeAmount, setTradeAmount] = useState<string>("100");
  const [tradeConfirmed, setTradeConfirmed] = useState<string | null>(null);

  // Fluctuating rates simulation
  useEffect(() => {
    if (template.id === "tpl-6" && isOpen) {
      const interval = setInterval(() => {
        setRates(prev => ({
          btc: prev.btc + Math.floor(Math.random() * 81 - 40),
          eth: prev.eth + Math.floor(Math.random() * 9 - 4),
          sol: prev.sol + Math.floor(Math.random() * 3 - 1),
          zen: prev.zen + Number((Math.random() * 0.4 - 0.2).toFixed(2))
        }));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [template.id, isOpen]);

  // Clean-up booking and other temporary simulation user actions
  useEffect(() => {
    if (isOpen) {
      setBookingConfirmed(false);
      setCart([]);
      setPingStatus("idle");
      setPingOutput(["System online. Diagnostic route ready."]);
      setTradeConfirmed(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Render correct simulated section designs inside the virtual browser window viewport
  const renderTemplateSimulation = () => {
    const isCustomText = !["tpl-1", "tpl-2", "tpl-3", "tpl-4", "tpl-5", "tpl-6"].includes(template.id);
    
    // IF CUSTOM TEMPLATE
    if (isCustomText) {
      return (
        <div className="bg-stone-50 font-sans min-h-full flex flex-col">
          {/* Mock Header */}
          <header className="border-b border-stone-200 bg-white px-6 py-4 flex items-center justify-between">
            <span className="font-mono font-bold text-stone-900 tracking-wider text-sm">
              ▲ {template.title.split("|")[0]}
            </span>
            <div className="hidden sm:flex items-center gap-6 text-xs font-mono text-stone-500 uppercase tracking-widest font-semibold">
              <span className="cursor-pointer text-stone-900">Concept</span>
              <span className="cursor-pointer hover:text-stone-900">Features</span>
              <span className="cursor-pointer hover:text-stone-900">Integration</span>
            </div>
            <button
              onClick={onRequestDemo}
              className="text-[10px] font-mono px-3.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-lg uppercase tracking-wider"
            >
              Get Template
            </button>
          </header>

          {/* Hero Section */}
          <div className="bg-white py-16 px-6 md:px-12 border-b border-stone-150 text-left">
            <div className="max-w-2xl mx-auto space-y-5">
              <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-stone-400 bg-stone-100 px-2.5 py-1 rounded">
                Category: {template.typeName}
              </span>
              <h1 className="text-3xl md:text-5xl font-black font-display text-stone-900 leading-tight">
                {template.title}
              </h1>
              <p className="text-stone-500 text-sm md:text-base leading-relaxed">
                {template.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onRequestDemo}
                  className="px-6 py-3 rounded-xl bg-stone-900 text-white font-mono text-xs uppercase tracking-widest font-bold hover:bg-stone-800 transition-all shadow-md active:scale-95"
                >
                  Configure & Deploys Concept
                </button>
              </div>
            </div>
          </div>

          {/* Main Showcase / Visual Section */}
          <div className="py-16 px-6 bg-stone-100/50">
            <div className="max-w-3xl mx-auto">
              <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-lg bg-white relative">
                <img
                  src={template.imageUrl}
                  alt={template.title}
                  className="w-full h-80 object-cover opacity-95"
                />
                <div className="p-8 text-left">
                  <h3 className="text-xl font-bold text-stone-900 font-display">Handcrafted Features Log</h3>
                  <p className="text-xs text-stone-500 mt-1 mb-6">Fully compiled static output guaranteed to load sub-150ms globally.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {template.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-200">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div className="leading-tight">
                          <span className="font-mono font-bold text-stone-800 text-[11px] block">{feat}</span>
                          <span className="text-[10px] text-stone-400">High-performance reactive component bundle.</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack Footer */}
          <footer className="mt-auto border-t border-stone-250 bg-stone-900 py-12 px-6 flex flex-col md:flex-row items-center justify-between text-stone-400 font-mono text-xs gap-6">
            <div className="text-left">
              <span className="text-stone-100 font-bold block">ZENWEBORA DEPLOYMENT</span>
              <span className="text-[10px] text-stone-500 block mt-1">Lighthouse Speed Rating: {template.lighthouseScore}% Guaranteed</span>
            </div>
            <div className="text-right">
              <span className="text-[10px]">Framework Stack utilized:</span>
              <span className="text-white block mt-1">{template.techStack.join(" // ")}</span>
            </div>
          </footer>
        </div>
      );
    }

    // 1. PlatePalette Gourmet Restaurant
    if (template.id === "tpl-1") {
      const gourmetItems = {
        signature: [
          { name: "Cast-Iron Seared Dry-Aged Filet", price: "$64", desc: "Hand-selected prime cuts, infused with black truffle cultured butter, rosemary smoke." },
          { name: "Pan-Roasted Diver Sea Scallops", price: "$48", desc: "Served over cauliflower silk, champagne chervil foam, roasted local hazelnuts." }
        ],
        starters: [
          { name: "Organic Beetroot & Goat Curd Tart", price: "$22", desc: "Wild thyme honey crust, microgreens, charred walnut oil compression." },
          { name: "Artisanal Heirloom Burrata Blend", price: "$24", desc: "Confit cherry tomatoes, sweet basil crystals, cold-pressed Tuscan olive oil." }
        ],
        desserts: [
          { name: "Smoked Madagascan Vanilla Soufflé", price: "$18", desc: "Dark single-origin Peruvian chocolate fluid core, sea salt crumble." },
          { name: "Meyer Lemon Verbena Mousse", price: "$16", desc: "Citrus dust, chamomile sorbet pearls, dehydrated meringue." }
        ]
      };

      return (
        <div className="bg-stone-950 text-stone-100 font-serif min-h-full selection:bg-amber-450 selection:text-stone-950">
          {/* Header */}
          <nav className="border-b border-amber-900/20 bg-stone-950/90 px-6 py-5 flex items-center justify-between sticky top-0 z-30 backdrop-blur-md">
            <span className="font-sans font-bold text-amber-500 uppercase tracking-widest text-[11px]">PlatePalette</span>
            <div className="hidden sm:flex col gap-6 font-sans text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
              <span className="hover:text-amber-500 cursor-pointer">The Experience</span>
              <span className="hover:text-amber-500 cursor-pointer">Menu</span>
              <span className="hover:text-amber-500 cursor-pointer">Reservations</span>
            </div>
            <button onClick={onRequestDemo} className="border border-amber-500/40 text-amber-500 px-4 py-1.5 rounded bg-transparent hover:bg-amber-500 hover:text-stone-950 font-sans text-[10px] uppercase font-bold tracking-widest transition-all">
              Reserve Online
            </button>
          </nav>

          {/* Hero space */}
          <div className="py-20 text-center px-4 md:px-8 border-b border-amber-900/10 relative overflow-hidden bg-[radial-gradient(circle_at_center,rgba(180,83,9,0.1)_0%,transparent_70%)]">
            <div className="max-w-2xl mx-auto space-y-6">
              <span className="text-[10px] uppercase tracking-widest text-amber-500 font-sans font-bold">Maddison 3-Star Culinary Arts</span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-stone-50 tracking-tight leading-none">
                Pure Gourmet Craftsmanship
              </h1>
              <p className="font-sans text-xs text-stone-400 max-w-lg mx-auto leading-relaxed">
                An immersive gastronomic journey prioritizing visual simplicity, seasonal local purveyors, and master-level technical kitchen execution.
              </p>
              <div className="pt-4">
                <a href="#booking-form" className="inline-block px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-sans font-bold uppercase tracking-widest text-[10px] rounded transition">
                  Secure A Table (Simulated)
                </a>
              </div>
            </div>
          </div>

          {/* Culinary Menu Filtering Section */}
          <div className="py-16 px-6 md:px-12 max-w-4xl mx-auto">
            <div className="text-center space-y-3 mb-10">
              <span className="text-[9px] font-sans font-bold text-amber-500/70 uppercase tracking-widest block">Autumn Edition</span>
              <h2 className="text-2xl font-bold tracking-tight text-stone-100">Hand-Selected Gourmets</h2>
              <div className="w-12 h-[1px] bg-amber-500 mx-auto" />
              
              {/* Category Toggles */}
              <div className="flex justify-center gap-2 mt-6 font-sans text-[9px] uppercase tracking-widest">
                {Object.keys(gourmetItems).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedMenuCategory(cat)}
                    className={`px-4 py-1.5 rounded transition ${
                      selectedMenuCategory === cat
                        ? "bg-amber-500 text-stone-950 font-bold"
                        : "text-stone-400 hover:bg-stone-900"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(gourmetItems as any)[selectedMenuCategory].map((dish: any, idx: number) => (
                <div key={idx} className="space-y-1.5 text-left border-l border-amber-500/20 pl-4">
                  <div className="flex justify-between items-baseline gap-2">
                    <h4 className="font-bold text-stone-100 text-[14px] hover:text-amber-400 transition-colors">{dish.name}</h4>
                    <span className="w-12 border-b border-stone-800 shrink" />
                    <span className="font-sans text-sm text-amber-500 font-bold">{dish.price}</span>
                  </div>
                  <p className="font-sans text-stone-400 text-[11px] leading-relaxed">
                    {dish.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Booking Module */}
          <div id="booking-form" className="py-16 px-6 bg-stone-900/40 border-t border-amber-900/15">
            <div className="max-w-md mx-auto bg-stone-900 border border-amber-500/10 p-6 md:p-8 rounded-2xl text-left font-sans space-y-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-amber-500">Curated Resevation</h3>
                <p className="text-[10px] text-stone-400 mt-1 uppercase tracking-wider">Lighthouse Guaranteed Instant Scheduler Interface</p>
              </div>

              {!bookingConfirmed ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] text-stone-400 tracking-wider uppercase mb-1.5">Guests count</label>
                      <select
                        value={seats}
                        onChange={(e) => setSeats(Number(e.target.value))}
                        className="w-full text-xs font-semibold bg-stone-950 border border-stone-850 p-2 rounded-lg text-white"
                      >
                        <option value="1">1 Person</option>
                        <option value="2">2 Persons</option>
                        <option value="4">4 Persons</option>
                        <option value="6">6 Persons</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] text-stone-400 tracking-wider uppercase mb-1.5">Reservation date</label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full text-xs font-semibold bg-stone-950 border border-stone-850 p-2 rounded-lg text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] text-stone-400 tracking-wider uppercase mb-1.5">Select service time</label>
                    <div className="grid grid-cols-4 gap-2 text-[10px] font-bold text-center">
                      {["17:30", "18:45", "19:30", "21:00"].map((t) => (
                        <button
                          key={t}
                          onClick={() => setBookingTime(t)}
                          className={`py-2 rounded-lg border transition ${
                            bookingTime === t
                              ? "bg-amber-500 text-stone-950 border-amber-500"
                              : "bg-stone-950 text-stone-400 border-stone-850 hover:bg-stone-900"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingConfirmed(true)}
                    className="w-full py-3 rounded-lg text-xs font-bold uppercase tracking-widest text-stone-950 bg-amber-500 hover:bg-amber-450 transition-all cursor-pointer"
                  >
                    Confirm Private Reservation
                  </button>
                </div>
              ) : (
                <div className="p-6 bg-stone-950 border border-amber-500/20 text-center rounded-xl space-y-4 animate-fade-in text-[11px]">
                  <CheckCircle className="w-10 h-10 text-amber-500 mx-auto" />
                  <div className="space-y-1">
                    <span className="font-serif block font-bold text-white text-base">We have reserved your table!</span>
                    <span className="text-stone-400 block">Table for {seats} on {bookingDate} at {bookingTime}.</span>
                    <span className="text-[10px] text-stone-500 block">A formal confirmation notification summary has been sent.</span>
                  </div>
                  <button
                    onClick={() => setBookingConfirmed(false)}
                    className="text-[9px] font-bold uppercase tracking-widest underline text-amber-500 hover:text-amber-400 block mx-auto"
                  >
                    Modify booking details
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // 2. MinimalArch portfolio
    if (template.id === "tpl-2") {
      const projects = [
        { title: "Solis Pavilion // Osaka", type: "Visual Arts Studio", year: "2025", desc: "A geometric celebration of cement and floor-to-ceiling glass, framing natural sunlight streams and shadow layouts.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80" },
        { title: "Nox Library Corridor", type: "Civic Public Library", year: "2024", desc: "Minimal timber arches and quiet reading lounges wrapping a monolithic inner repository monolith.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80" },
        { title: "Hale Residences", type: "Luxury Sea View Villa", year: "2026", desc: "Floating concrete slabs extending towards sea view lines. Sub-terrestrial geothermal cooling systems integrated.", img: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&w=700&q=80" }
      ];

      return (
        <div className="bg-stone-50 text-stone-900 font-mono min-h-full flex flex-col text-left">
          {/* Header */}
          <header className="border-b border-stone-200 bg-white/80 backdrop-blur-md px-6 py-5 flex items-center justify-between sticky top-0 z-30">
            <span className="font-bold text-xs uppercase tracking-widest text-stone-950">MINIMAL_ARCH</span>
            <span className="text-[10px] text-stone-400 select-none">ARCHITECTURE STUDIO // 2026</span>
            <button onClick={onRequestDemo} className="px-3.5 py-1 bg-stone-900 hover:bg-stone-800 text-white font-bold text-[10px] uppercase tracking-wider rounded">
              Inquire Project
            </button>
          </header>

          {/* Hero */}
          <div className="py-20 px-6 max-w-3xl border-b border-stone-200">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">Concept No_103</span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-display leading-tight text-stone-950 mt-3 select-none">
              Architecting Spatial Narratives_
            </h1>
            <p className="text-xs text-stone-500 font-sans mt-5 max-w-lg leading-relaxed font-medium">
              We design spaces that speak by discarding noise. Clean lines, organic textures, structural honesty, and raw structural materials form our layout code.
            </p>
          </div>

          {/* Portfolio Viewer */}
          <div className="py-16 px-6 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch items-center">
            {/* Project List Column */}
            <div className="space-y-3.5 flex flex-col justify-center">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Active blueprints:</span>
              <div className="space-y-2">
                {projects.map((proj, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveProjectIdx(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-xs transition-all ${
                      activeProjectIdx === idx
                        ? "bg-white border-stone-900 shadow-sm"
                        : "bg-stone-100/50 hover:bg-stone-100 border-transparent text-stone-500"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-stone-950">{proj.title}</span>
                      <span>_0{idx + 1}</span>
                    </div>
                    <span className="text-[10px] italic block">{proj.type} ({proj.year})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Immersive Selected Product Image View */}
            <div className="rounded-xl overflow-hidden border border-stone-200 bg-white p-3 space-y-4">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-stone-100 relative">
                <img
                  src={projects[activeProjectIdx].img}
                  alt={projects[activeProjectIdx].title}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
              </div>
              <div className="text-left font-sans text-xs text-stone-600 px-1 leading-relaxed">
                <span className="font-mono text-[9px] font-bold block text-stone-900 uppercase tracking-widest mb-1.5">Design Guideline</span>
                {projects[activeProjectIdx].desc}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 3. E-commerce template (CartCraft)
    if (template.id === "tpl-3") {
      const storeProducts = [
        { id: "p-1", name: "Solis Matte-Alloy Desk Lamp", price: 189, rating: 4.9, img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=220&q=80" },
        { id: "p-2", name: "Minimalist Birch Desk Shelving", price: 245, rating: 4.8, img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=220&q=80" },
        { id: "p-3", name: "Modular Brass Index Organizers", price: 79, rating: 5.0, img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=220&q=80" }
      ];

      const addToCart = (product: typeof storeProducts[0]) => {
        setCart(prev => {
          const exists = prev.find(item => item.id === product.id);
          if (exists) {
            return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
          }
          return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
        });
      };

      const updateCartQty = (id: string, delta: number) => {
        setCart(prev => {
          return prev.map(item => {
            if (item.id === id) {
              const next = item.qty + delta;
              return next > 0 ? { ...item, qty: next } : null;
            }
            return item;
          }).filter(Boolean) as any;
        });
      };

      const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

      return (
        <div className="bg-stone-50 text-stone-900 font-sans min-h-full flex flex-col text-left selection:bg-stone-900 selection:text-white">
          {/* Header */}
          <nav className="border-b border-stone-200 bg-white px-6 py-4 flex items-center justify-between sticky top-0 z-30">
            <span className="font-mono font-bold uppercase tracking-wider text-sm text-stone-900">CartCraft_</span>
            <div className="flex items-center gap-4">
              <div className="flex gap-4 text-xs font-mono font-bold uppercase tracking-widest text-stone-500">
                <span className="cursor-pointer text-stone-900">Store</span>
                <span className="cursor-pointer hover:text-stone-900">About</span>
              </div>
              <div className="relative p-2 bg-stone-100 rounded-lg shrink-0">
                <ShoppingCart className="w-4 h-4 text-stone-700" />
                {cart.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-stone-900 text-white font-mono text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {cart.reduce((a, b) => a + b.qty, 0)}
                  </span>
                )}
              </div>
            </div>
          </nav>

          {/* Products/Cart visual layout splitting */}
          <div className="p-6 md:p-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start w-full">
            {/* Products catalog lists */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-1.5 border-b border-stone-200 pb-4">
                <span className="text-[10px] font-mono uppercase text-stone-400 font-bold tracking-widest">Desk Accessories</span>
                <h2 className="text-2xl font-black font-display text-stone-950">Minimalist Workspace Essentials</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {storeProducts.map((prod) => (
                  <div key={prod.id} className="bg-white border border-stone-200 p-4 rounded-xl flex flex-col justify-between hover:shadow-md transition">
                    <div className="space-y-3">
                      <div className="aspect-square w-full rounded-lg bg-stone-50 overflow-hidden border border-stone-100 relative">
                        <img src={prod.img} alt={prod.name} className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-white border border-stone-200 text-[9px] font-mono font-bold flex items-center gap-1">
                          <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-500" />
                          {prod.rating}
                        </span>
                      </div>
                      <h4 className="font-bold text-stone-900 text-xs leading-snug">{prod.name}</h4>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <span className="font-mono text-sm font-black text-stone-900">${prod.price}.00</span>
                      <button
                        onClick={() => addToCart(prod)}
                        className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white font-mono text-[10px] uppercase font-bold tracking-wider rounded-lg transition"
                      >
                        Add +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Checkout Cart Panel */}
            <div className="bg-white border border-stone-200 p-6 rounded-xl space-y-6 shadow-sm">
              <h3 className="font-mono font-bold text-xs uppercase tracking-widest border-b border-stone-200 pb-3 text-stone-900">
                Reactive Order Summary
              </h3>

              {cart.length === 0 ? (
                <div className="py-12 text-center text-stone-400 space-y-2">
                  <ShoppingCart className="w-8 h-8 text-stone-300 mx-auto" />
                  <p className="text-xs font-mono">Your virtual cart is empty.</p>
                  <p className="text-[10px] font-sans text-stone-400">Click &quot;Add +&quot; to test our sub-100ms instant cart total caching logic.</p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-3 divide-y divide-stone-100">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-xs pt-3 first:pt-0">
                        <div className="space-y-1 pr-4 max-w-[150px]">
                          <span className="font-bold text-stone-900 block truncate">{item.name}</span>
                          <span className="font-mono text-[10px] text-stone-400">${item.price} each</span>
                        </div>
                        <div className="flex items-center gap-2 border border-stone-200 rounded-lg p-1 bg-stone-50 shrink-0">
                          <button onClick={() => updateCartQty(item.id, -1)} className="p-1 hover:bg-stone-250 rounded transition text-stone-500">
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="font-mono text-xs font-bold text-stone-850 px-0.5">{item.qty}</span>
                          <button onClick={() => addToCart(item as any)} className="p-1 hover:bg-stone-250 rounded transition text-stone-500">
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-stone-200 pt-4 space-y-2 text-xs">
                    <div className="flex justify-between items-center text-stone-500">
                      <span>Simulated Taxes (8%):</span>
                      <span className="font-mono">${(cartTotal * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-stone-900 font-extrabold border-t border-stone-100 pt-2 text-sm">
                      <span>Total Order Amount:</span>
                      <span className="font-mono">${(cartTotal * 1.08).toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={onRequestDemo}
                    className="w-full py-3 bg-stone-950 hover:bg-stone-900 text-white font-mono text-[10px] font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2"
                  >
                    <span>Proceed To Sandbox Buy ↗</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // 4. SaaSify (Enterprise platform)
    if (template.id === "tpl-4") {
      const handlePingTest = () => {
        setPingStatus("pinging");
        setPingOutput(prev => [...prev, `[${new Date().toLocaleTimeString()}] Fetching health state from proxy API...`]);
        
        setTimeout(() => {
          setPingStatus("success");
          setPingOutput(prev => [
            ...prev,
            `[${new Date().toLocaleTimeString()}] Connected to telemetry port 3000 successfully.`,
            `[${new Date().toLocaleTimeString()}] Status: 200 OK (latency = 31ms).`
          ]);
        }, 1200);
      };

      return (
        <div className="bg-stone-900 text-stone-100 font-sans min-h-full flex flex-col text-left selection:bg-cyan-500 selection:text-stone-950">
          <header className="border-b border-stone-800 bg-stone-950 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400">▲ SAASIFY_CLOUD</span>
            <div className="hidden sm:flex gap-4 text-[10px] uppercase font-mono tracking-wider text-stone-400 font-semibold">
              <span className="cursor-pointer text-white">Console</span>
              <span className="cursor-pointer hover:text-white">API Docs</span>
            </div>
            <button onClick={onRequestDemo} className="bg-cyan-500 text-stone-950 hover:bg-cyan-400 text-[10px] font-mono uppercase font-black px-3.5 py-1.5 rounded-lg tracking-wider">
              Get SaaS Engine
            </button>
          </header>

          <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8 w-full">
            <div className="space-y-4">
              <span className="text-[10px] font-mono text-cyan-400 font-bold tracking-widest uppercase">Kubernetes Ingress Portal</span>
              <h1 className="text-3xl md:text-5xl font-black font-display text-white leading-tight">Unifying Complex Cloud Data Operations_</h1>
              <p className="text-xs text-stone-400 max-w-xl leading-relaxed">
                Connect external databases instantly, deploy edge routing modules, and monitor container diagnostics directly via a high-performance, responsive central control panel.
              </p>
            </div>

            {/* Dashboard Blocks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-stone-950 border border-stone-800 p-5 rounded-xl space-y-1.5">
                <span className="text-stone-500 font-mono text-[9px] uppercase tracking-wider block">Live memory allocated:</span>
                <span className="text-white text-3xl font-extrabold tracking-tight font-mono block">14.02 GB</span>
                <span className="text-[10px] text-emerald-400 font-mono">✓ System healthy (39% used)</span>
              </div>
              <div className="bg-stone-950 border border-stone-800 p-5 rounded-xl space-y-1.5">
                <span className="text-stone-500 font-mono text-[9px] uppercase tracking-wider block">DNS Latency response:</span>
                <span className="text-white text-3xl font-extrabold tracking-tight font-mono block">31 ms</span>
                <span className="text-[10px] text-cyan-400 font-mono">⚡ 12% faster than last check</span>
              </div>
              <div className="bg-stone-950 border border-stone-800 p-5 rounded-xl space-y-1.5">
                <span className="text-stone-500 font-mono text-[9px] uppercase tracking-wider block">Container Uptime metric:</span>
                <span className="text-white text-3xl font-extrabold tracking-tight font-mono block">99.998%</span>
                <span className="text-[10px] text-stone-500 font-mono">Region: Cloud Run sandbox_01</span>
              </div>
            </div>

            {/* Interactive Live API Tool */}
            <div className="bg-stone-950 border border-stone-800 rounded-xl overflow-hidden shadow-md">
              <div className="bg-stone-900 border-b border-stone-800 px-5 py-3.5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-cyan-400">Endpoint Diagnostic Simulator</span>
                <button
                  type="button"
                  onClick={handlePingTest}
                  disabled={pingStatus === "pinging"}
                  className="px-3 py-1.5 bg-stone-850 hover:bg-stone-800 text-stone-100 font-mono text-[9px] uppercase font-bold rounded-lg border border-stone-750 flex items-center gap-1.5 disabled:opacity-50"
                >
                  {pingStatus === "pinging" ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin text-cyan-400" />
                      <span>Fetching...</span>
                    </>
                  ) : (
                    <>
                      <span>Trigger Diagnostic API Ping</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 font-mono text-[11px] text-stone-300 space-y-2 bg-stone-950 min-h-[140px] max-h-[220px] overflow-y-auto">
                {pingOutput.map((out, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-cyan-500 shrink-0 select-none">&gt;&gt;</span>
                    <span>{out}</span>
                  </div>
                ))}
                {pingStatus === "pinging" && (
                  <div className="text-cyan-400 animate-pulse flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    <span>Awaiting network response from node...</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 5. VividSolis (Creative Studio)
    if (template.id === "tpl-5") {
      const artProjects = [
        { title: "Solis Brand Alignment", tag: "Creative Direction", desc: "Crafting a luminous editorial brand identity for modern solar-tech collectives.", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80" },
        { title: "Tactile Typography Exp", tag: "Design Exploration", desc: "A custom woodcut & metal printing typeface layout study.", img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=700&q=80" }
      ];

      return (
        <div className="bg-stone-950 text-stone-100 font-sans min-h-full flex flex-col text-left selection:bg-white selection:text-black">
          <header className="border-b border-stone-900 bg-stone-950 px-6 py-5 flex items-center justify-between sticky top-0 z-30">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-stone-50">VIVIDSOLIS.STUDIO</span>
            <button onClick={onRequestDemo} className="border border-stone-800 text-[10px] font-mono px-4 py-1.5 rounded bg-transparent hover:bg-stone-50 hover:text-black uppercase font-bold tracking-widest transition-all">
              Initiate Project
            </button>
          </header>

          <div className="py-20 px-6 max-w-4xl mx-auto space-y-12">
            <div className="space-y-4 text-center max-w-2xl mx-auto">
              <span className="text-[10px] font-mono uppercase bg-stone-900 px-3 py-1 rounded text-stone-400 font-bold tracking-widest">Global Motion Hub</span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-white font-display">Unlocking Media Energy.</h1>
              <p className="text-xs text-stone-400 leading-relaxed font-sans max-w-md mx-auto">
                We craft visual concepts that demand attention. Moving images, extreme high-contrast layouts, elegant media buffers.
              </p>
            </div>

            {/* Slider / Showcase Interaction */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {artProjects.map((proj, idx) => (
                <div key={idx} className="bg-stone-900/40 border border-stone-900 rounded-2xl overflow-hidden p-4 space-y-4 hover:border-stone-800 transition">
                  <div className="aspect-[16/10] bg-stone-950 rounded-xl overflow-hidden">
                    <img src={proj.img} alt={proj.title} className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-500" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-mono uppercase text-stone-500 font-bold">{proj.tag}</span>
                    <h3 className="font-display font-extrabold text-sm text-white">{proj.title}</h3>
                    <p className="text-[11px] text-stone-400 leading-relaxed">{proj.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 6. FinMatrix (Financial portal)
    if (template.id === "tpl-6") {
      const handleTrade = (e: React.FormEvent) => {
        e.preventDefault();
        if (!tradeAmount || isNaN(Number(tradeAmount)) || Number(tradeAmount) <= 0) return;
        setTradeConfirmed(`Simulated order locked! Exchanged $${tradeAmount} for ${(Number(tradeAmount) / rates.zen).toFixed(4)} ZEN tokens at rate $${rates.zen.toFixed(2)}.`);
      };

      return (
        <div className="bg-stone-950 text-stone-100 font-mono min-h-full flex flex-col text-left selection:bg-emerald-500 selection:text-black">
          <header className="border-b border-stone-900 bg-stone-950 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
            <span className="text-emerald-500 font-bold text-xs flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-550 animate-pulse" />
              FIN_MATRIX v2.0
            </span>
            <div className="text-[10px] text-stone-500 hidden sm:block">
              SYS STATUS: <span className="text-emerald-400 font-bold">100% DISPATCH COMPILABILITY</span>
            </div>
            <button onClick={onRequestDemo} className="border border-emerald-500/30 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500 hover:text-black text-[10px] font-bold px-3.5 py-1.5 rounded transition">
              Launch Panel
            </button>
          </header>

          <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8 w-full">
            <div className="max-w-2xl">
              <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400 block mb-2 font-mono">Automated Asset Registry</span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none">High-Frequency Tick Monitoring Panel_</h2>
            </div>

            {/* Price Cards Tick Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-stone-900 border border-stone-850 p-4 rounded-xl space-y-1">
                <span className="text-[9px] text-stone-500 uppercase font-mono block">Bitcoin (BTC)</span>
                <span className="text-white text-md font-bold block">${rates.btc.toLocaleString()}</span>
                <span className="text-[9px] text-emerald-400 animate-pulse select-none">Live fluctuations ticking</span>
              </div>
              <div className="bg-stone-900 border border-stone-850 p-4 rounded-xl space-y-1">
                <span className="text-[9px] text-stone-500 uppercase font-mono block">Ethereum (ETH)</span>
                <span className="text-white text-md font-bold block">${rates.eth.toLocaleString()}</span>
                <span className="text-[9px] text-emerald-400 select-none">+0.49% ticker state</span>
              </div>
              <div className="bg-stone-900 border border-stone-850 p-4 rounded-xl space-y-1">
                <span className="text-[9px] text-stone-500 uppercase font-mono block">Solana (SOL)</span>
                <span className="text-white text-md font-bold block">${rates.sol.toFixed(2)}</span>
                <span className="text-[9px] text-emerald-400 select-none">Ingress optimal</span>
              </div>
              <div className="bg-stone-900 border border-emerald-500/20 p-4 rounded-xl space-y-1 bg-emerald-900/10">
                <span className="text-[9px] text-emerald-400 uppercase font-bold block">Zenwebora Token (ZEN)</span>
                <span className="text-emerald-500 text-md font-bold block">${rates.zen.toFixed(2)}</span>
                <span className="text-[9px] text-emerald-400/70 select-none">Utility Token</span>
              </div>
            </div>

            {/* Quick simulated exchange block */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-stone-900/50 border border-stone-850 rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xs text-stone-200 uppercase tracking-wider mb-2">Simulated Liquidity & Arbitrage Engine</h3>
                  <p className="text-[11px] text-stone-400 leading-relaxed font-sans font-medium">
                    Test our sub-millisecond price fluctuation listener. As rates ticking fluctuate in real-time above, the execution slips are compiled and recalculated values are instantaneously updateable.
                  </p>
                </div>
                <div className="border-t border-stone-800 pr-5 pt-4 mt-6 flex justify-between items-center text-[10px] text-stone-500">
                  <span>Latency rating: 12ms network roundtrip</span>
                  <span className="text-emerald-400 font-bold">● CLOUD SERVER ONLINE</span>
                </div>
              </div>

              {/* Order builder form */}
              <div className="bg-stone-900 border border-stone-850 p-5 rounded-xl space-y-4">
                <span className="font-bold text-[10px] uppercase text-emerald-400 tracking-wider block">Zen Swap Order Box</span>

                {!tradeConfirmed ? (
                  <form onSubmit={handleTrade} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-[9px] text-stone-400 tracking-wider uppercase mb-1">Exchange amount (USD)</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-stone-500 text-[10px] font-bold font-sans">$</span>
                        <input
                          type="number"
                          value={tradeAmount}
                          onChange={(e) => setTradeAmount(e.target.value)}
                          className="w-full text-xs font-mono font-bold bg-stone-950 border border-stone-800 rounded-lg p-2.5 pl-6 text-white focus:border-emerald-500 focus:outline-hidden"
                          placeholder="Amount in dollars"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 text-[10px] text-stone-400">
                      <div className="flex justify-between">
                        <span>Rate:</span>
                        <span>1 ZEN = ${rates.zen.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-white font-bold">
                        <span>Expected ZEN:</span>
                        <span>{(Number(tradeAmount || 0) / rates.zen).toFixed(4)} ZEN</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-450 text-black text-[10px] font-bold uppercase rounded-lg tracking-widest transition-all cursor-pointer"
                    >
                      Process Simulated Slip
                    </button>
                  </form>
                ) : (
                  <div className="bg-stone-950 border border-emerald-500/20 rounded-xl p-4 space-y-3 font-sans text-center">
                    <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto" />
                    <p className="text-[11px] text-stone-350 leading-relaxed font-mono">
                      {tradeConfirmed}
                    </p>
                    <button
                      onClick={() => setTradeConfirmed(null)}
                      className="text-[10px] font-bold uppercase font-mono text-emerald-400 hover:text-emerald-300 underline"
                    >
                      Setup another custom order
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-md flex flex-col justify-start items-center p-0 md:p-6 lg:p-10">
        
        {/* Upper controls toolbar */}
        <div className="w-full max-w-7xl bg-stone-900 border-b md:border border-stone-800 text-stone-300 px-4 md:px-6 py-3.5 md:rounded-t-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0 font-mono text-[11px] shadow-lg sticky top-0 md:relative z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded bg-stone-800 hover:bg-stone-700 font-bold transition-all flex items-center gap-1.5 cursor-pointer text-stone-200"
            >
              <span>← Exit Preview</span>
            </button>
            <div className="h-4 w-[1px] bg-stone-800 hidden sm:block" />
            <div className="text-left hidden md:block">
              <span className="font-bold text-white block uppercase tracking-wider text-[10px] leading-tight">Live Sandbox Interactive Environment</span>
              <span className="text-stone-500 text-[9px] block">Evaluating: &quot;{template.title}&quot;</span>
            </div>
          </div>

          {/* Viewport Width Toggles */}
          <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-lg border border-stone-800 shrink-0">
            <button
              onClick={() => setViewport("desktop")}
              className={`p-1.5 rounded-md flex items-center gap-1 font-bold ${
                viewport === "desktop" ? "bg-stone-850 text-cyan-400 font-extrabold" : "hover:bg-stone-900 text-stone-500"
              }`}
              title="Desktop width simulation"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="text-[9px] uppercase hidden sm:inline">Desktop</span>
            </button>
            <button
              onClick={() => setViewport("tablet")}
              className={`p-1.5 rounded-md flex items-center gap-1 font-bold ${
                viewport === "tablet" ? "bg-stone-850 text-cyan-400 font-extrabold" : "hover:bg-stone-900 text-stone-500"
              }`}
              title="Tablet width simulation"
            >
              <Tablet className="w-3.5 h-3.5" />
              <span className="text-[9px] uppercase hidden sm:inline">Tablet</span>
            </button>
            <button
              onClick={() => setViewport("mobile")}
              className={`p-1.5 rounded-md flex items-center gap-1 font-bold ${
                viewport === "mobile" ? "bg-stone-850 text-cyan-400 font-extrabold" : "hover:bg-stone-900 text-stone-500"
              }`}
              title="Mobile portrait width simulation"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="text-[9px] uppercase hidden sm:inline">Mobile</span>
            </button>
          </div>

          {/* Claim Template CTA */}
          <div className="flex items-center gap-3">
            <div className="items-center gap-1.5 text-emerald-400 hidden lg:flex bg-emerald-950/40 px-2.5 py-1.5 rounded-lg border border-emerald-900/30 font-bold select-none text-[10px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{template.lighthouseScore}% Speed Grade Certified</span>
            </div>
            
            <button
              onClick={() => {
                onClose();
                onRequestDemo();
              }}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-450 text-stone-950 font-bold uppercase rounded-lg tracking-widest text-[10px] shrink-0 transition shadow-md cursor-pointer flex items-center gap-1"
            >
              <span>CLAIM THE DESIGN</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Dynamic Sandbox Viewport Container */}
        <div className="w-full max-w-7xl flex-1 bg-stone-900 overflow-hidden flex items-center justify-center p-2.5 md:p-6 md:border-x md:border-b md:border-stone-800 md:rounded-b-2xl relative">
          <div className="absolute inset-0 bg-stone-950 bg-[radial-gradient(#1c1917_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-75 pointer-events-none" />
          
          {/* Simulated hardware viewport container frame */}
          <div
            className={`h-full min-h-[460px] max-h-[820px] bg-white text-stone-900 rounded-xl overflow-hidden shadow-2xl border border-stone-800/60 relative flex flex-col transition-all duration-300 relative z-10 w-full ${
              viewport === "desktop" ? "max-w-7xl h-full" :
              viewport === "tablet" ? "max-w-2xl h-[90%]" : "max-w-[370px] h-[85%]"
            }`}
          >
            {/* Mock browser address bar */}
            <div className="bg-stone-100 border-b border-stone-200/80 px-4 py-2 flex items-center gap-3.5 shrink-0 select-none">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-stone-300" />
              </div>
              <div className="flex-1 bg-white border border-stone-200/60 rounded px-3 py-1 font-mono text-[9px] text-stone-400 text-left truncate flex items-center gap-1.5 shadow-3xs">
                <span className="text-emerald-600 font-bold">https://</span>
                <span>zenwebora.live/sandbox-preview/{template.id || "concept-draft"}</span>
              </div>
              <span className="text-[9px] font-mono font-bold text-stone-400">Sandbox Preview Active</span>
            </div>

            {/* Simulated Live Web Content viewport content frame */}
            <div className="flex-1 overflow-y-auto min-h-0 bg-white">
              {renderTemplateSimulation()}
            </div>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
