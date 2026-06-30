import React, { useState, useEffect } from "react";
import { ArrowUpRight, Flame, Layers, Gauge, ExternalLink, Sparkles, Plus, X, Laptop, Image as ImageIcon, Check } from "lucide-react";
import { TemplateItem } from "../types";
import TemplatePreviewModal from "./TemplatePreviewModal";

interface TemplateGalleryProps {
  onRequestDemo: () => void;
}

export default function TemplateGallery({ onRequestDemo }: TemplateGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  
  // Custom templates stored in localStorage
  const [customTemplates, setCustomTemplates] = useState<TemplateItem[]>([]);
  
  // Modals visibility states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPreviewTemplate, setSelectedPreviewTemplate] = useState<TemplateItem | null>(null);

  // Add Template Form fields
  const [formTitle, setFormTitle] = useState("");
  const [formType, setFormType] = useState<"restaurant" | "portfolio" | "ecommerce" | "saas">("saas");
  const [formDescription, setFormDescription] = useState("");
  const [formFeatures, setFormFeatures] = useState("");
  const [formTechStack, setFormTechStack] = useState("");
  const [formLighthouse, setFormLighthouse] = useState(99);
  const [formImageUrl, setFormImageUrl] = useState("");
  const [validationError, setValidationError] = useState("");

  // Preset Unsplash Image Options to make adding a template extremely easy and gorgeous
  const presetImages = [
    {
      label: "Modern Clinic",
      url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=650&q=80"
    },
    {
      label: "Fitness Club",
      url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=650&q=80"
    },
    {
      label: "Real Estate Luxury",
      url: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=650&q=80"
    },
    {
      label: "Creative Agency Hub",
      url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=650&q=80"
    },
    {
      label: "Educational Platform",
      url: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=650&q=80"
    }
  ];

  // Base hardcoded templates
  const hardcodedTemplates: TemplateItem[] = [
    {
      id: "tpl-1",
      title: "PlatePalette | Fine Dining",
      type: "restaurant",
      typeName: "Restaurant & Eatery",
      description: "A gorgeous gourmet culinary layout featuring smart interactive menus, reservations scheduler, and touch-responsive dish previews.",
      imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=650&q=80",
      lighthouseScore: 100,
      features: ["SmartReservation", "Asset Optimizer", "Dynamic Menu Filtering"],
      techStack: ["React 19", "Tailwind v4", "Lucide Icons"],
      liveUrl: "#"
    },
    {
      id: "tpl-2",
      title: "MinimalArch | Design Portfolio",
      type: "portfolio",
      typeName: "Creative & Agency",
      description: "Exquisite visual-heavy grid template utilizing minimal layout grids, elegant contrast, and high-performance GSAP scroll reveal transitions.",
      imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=650&q=80",
      lighthouseScore: 99,
      features: ["GSAP Scroller", "Adaptive WebP Grid", "Lazy Asset Loader"],
      techStack: ["GSAP v3", "Framer Motion", "Tailwind CSS"],
      liveUrl: "#"
    },
    {
      id: "tpl-3",
      title: "CartCraft | Next-Gen E-Com",
      type: "ecommerce",
      typeName: "Digital E-Commerce",
      description: "Sub-100ms product discovery template. Integrated with predictive search query tools, instant item caching, and elegant slider interfaces.",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=650&q=80",
      lighthouseScore: 98,
      features: ["Instant Cart Hooks", "Multi-Currency Matrix", "Optimized Checkout Flow"],
      techStack: ["React", "Express Router", "Stripe API Proxy"],
      liveUrl: "#"
    },
    {
      id: "tpl-4",
      title: "SaaSify | Enterprise Platform",
      type: "saas",
      typeName: "Corporate Portal",
      description: "A responsive analytics layout equipped with custom SVG charts, client boards, and secure environment dashboard blocks.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=650&q=80",
      lighthouseScore: 99,
      features: ["Structured DB Hooks", "SVG Visualizer Grid", "Fast API Telemetry"],
      techStack: ["D3.js integration", "Express App", "Vite Bundler"],
      liveUrl: "#"
    },
    {
      id: "tpl-5",
      title: "VividSolis | Creative Studio",
      type: "portfolio",
      typeName: "Art & Motion",
      description: "A dark high-contrast media grid focusing on video integration and fullscreen image cards, built with optimized buffering hooks.",
      imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=650&q=80",
      lighthouseScore: 99,
      features: ["Smart Media Prefetch", "Modular Glass Panels", "Custom Slider"],
      techStack: ["React 19", "GSAP Drift", "Tailwind CSS"],
      liveUrl: "#"
    },
    {
      id: "tpl-6",
      title: "FinMatrix | Asset Dashboard",
      type: "saas",
      typeName: "Financial Systems",
      description: "Luminous tracking panels built to monitor high-frequency transactions and financial indices. Zero lag on real-time rendering ticks.",
      imageUrl: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&w=650&q=80",
      lighthouseScore: 100,
      features: ["Sub-ms Interval Ticks", "Secure OAuth Flow", "High-Contrast Interface"],
      techStack: ["Pure JS Renderers", "Tailwind CSS", "Recharts Components"],
      liveUrl: "#"
    }
  ];

  // Retrieve templates on mount
  useEffect(() => {
    const cached = localStorage.getItem("zenwebora_custom_templates");
    if (cached) {
      try {
        setCustomTemplates(JSON.parse(cached));
      } catch (err) {
        console.error("Failed to parse custom templates:", err);
      }
    }
  }, []);

  const totalTemplates = [...hardcodedTemplates, ...customTemplates];

  const filteredTemplates = activeCategory === "all"
    ? totalTemplates
    : totalTemplates.filter(t => t.type === activeCategory);

  const categories = [
    { value: "all", label: "All Layouts" },
    { value: "restaurant", label: "Restaurants" },
    { value: "portfolio", label: "Portfolios" },
    { value: "ecommerce", label: "E-Commerce" },
    { value: "saas", label: "SaaS Platforms" }
  ];

  // Handle adding a new template
  const handleAddTemplateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    if (!formTitle.trim()) {
      setValidationError("Please specify a blueprint title.");
      return;
    }
    if (!formDescription.trim()) {
      setValidationError("A brief explanation description is required.");
      return;
    }

    const cleanedFeatures = formFeatures.trim()
      ? formFeatures.split(",").map(f => f.trim()).filter(Boolean)
      : ["High Performance", "Optimized Core", "Responsive Blocks"];

    const cleanedStack = formTechStack.trim()
      ? formTechStack.split(",").map(s => s.trim()).filter(Boolean)
      : ["React", "Tailwind CSS"];

    const finalImage = formImageUrl.trim() || presetImages[0].url;

    // Map Category to localized human labels
    const typeLabelMapping: Record<string, string> = {
      restaurant: "Premium Eatery",
      portfolio: "Agency Portfolio",
      ecommerce: "Fast Digital Commerce",
      saas: "Cloud Platform Dashboard"
    };

    const newTemplate: TemplateItem = {
      id: `custom-tpl-${Date.now()}`,
      title: formTitle,
      type: formType,
      typeName: typeLabelMapping[formType] || "SaaS Portal",
      description: formDescription,
      imageUrl: finalImage,
      lighthouseScore: Number(formLighthouse) || 99,
      features: cleanedFeatures,
      techStack: cleanedStack,
      liveUrl: "#"
    };

    const updated = [...customTemplates, newTemplate];
    setCustomTemplates(updated);
    localStorage.setItem("zenwebora_custom_templates", JSON.stringify(updated));

    // Reset Form Input states
    setFormTitle("");
    setFormDescription("");
    setFormFeatures("");
    setFormTechStack("");
    setFormImageUrl("");
    setFormLighthouse(99);
    setIsAddModalOpen(false);
  };

  // Helper to remove custom template
  const handleDeleteCustomTemplate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this custom template blueprint?")) {
      const filtered = customTemplates.filter(t => t.id !== id);
      setCustomTemplates(filtered);
      localStorage.setItem("zenwebora_custom_templates", JSON.stringify(filtered));
    }
  };

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white relative">
      {/* Delicate layout grid pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Title Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-xl text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-50 border border-stone-200 text-stone-600 text-[10px] font-mono mb-4 uppercase tracking-widest font-semibold">
              <Layers className="w-3.5 h-3.5" />
              <span>Production-Ready Layouts</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black font-display text-stone-900 leading-tight">
              The Zenwebora Template Sandbox<span className="text-stone-450 font-bold">.</span>
            </h2>
            <p className="text-stone-500 text-sm md:text-base mt-4 font-sans leading-relaxed">
              Select an optimized blueprint from our catalog, or register a custom website template to design and preview!
            </p>
          </div>

          {/* Tab Button Filters & Add Button */}
          <div className="flex flex-wrap items-center gap-1.5 bg-stone-50 p-1.5 rounded-xl border border-stone-200 self-start lg:self-end">
            <div className="flex flex-wrap items-center gap-1">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-3 py-2 rounded-lg text-[10px] font-bold font-mono uppercase tracking-widest transition-all duration-250 cursor-pointer ${
                    activeCategory === cat.value
                      ? "bg-stone-900 text-white shadow-xs"
                      : "text-stone-500 hover:text-stone-900 hover:bg-stone-100"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="h-6 w-[1px] bg-stone-250 mx-1 hidden sm:block" />

            {/* CTA Trigger to Add a New Template */}
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 rounded-lg text-[10px] font-bold font-mono uppercase tracking-widest bg-stone-900 hover:bg-stone-800 text-white gap-1.5 flex items-center transition-all cursor-pointer shadow-xs shrink-0"
              id="add-template-btn"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Template</span>
            </button>
          </div>
        </div>

        {/* Template Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPreviewTemplate(item)}
              title="Click to explore interactive sandbox preview"
              className="group relative bg-white border border-stone-200 hover:border-stone-400 p-4 rounded-2xl transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(28,25,23,0.02)] hover:shadow-[0_20px_40px_-15px_rgba(28,25,23,0.06)] flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Image Showcase Frame */}
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-stone-50 mb-5 border border-stone-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />

                  {/* Lighthouse Badge overlay */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-stone-200 text-[9px] font-mono font-bold text-stone-700 shadow-sm">
                    <Gauge className="w-3.5 h-3.5 text-stone-600" />
                    <span>Speed Score:</span>
                    <strong className="text-stone-900 font-extrabold">{item.lighthouseScore}%</strong>
                  </div>

                  {/* If custom, allow removal */}
                  {item.id.startsWith("custom-tpl-") ? (
                    <button
                      onClick={(e) => handleDeleteCustomTemplate(item.id, e)}
                      title="Remove template blueprint"
                      className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-650 shadow-sm transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-white/95 backdrop-blur-md border border-stone-200 text-stone-750 shadow-sm">
                      <Flame className="w-4 h-4 text-stone-800" />
                    </div>
                  )}
                </div>

                {/* Categories and Titles */}
                <span className="font-mono text-[9px] tracking-widest uppercase text-stone-400 font-bold mb-1.5 block">
                  {item.typeName}
                </span>
                <h3 className="text-lg font-semibold font-display text-stone-900 group-hover:text-stone-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed mt-2.5 font-sans min-h-[50px]">
                  {item.description}
                </p>

                {/* Core Features */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="px-2 py-0.5 rounded bg-stone-50 border border-stone-200/60 text-[9px] font-mono text-stone-650 font-semibold"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer: Tech Stack and CTAs */}
              <div className="border-t border-stone-100 pt-4 mt-6">
                <div className="flex items-center justify-between text-[10px] font-mono text-stone-400 mb-4 tracking-wider">
                  <span>Stack:</span>
                  <span className="text-stone-700 font-semibold max-w-[180px] truncate" title={item.techStack.join(" / ")}>
                    {item.techStack.join(" / ")}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestDemo();
                    }}
                    className="w-full flex items-center justify-center gap-1.5 bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 text-[10px] font-bold py-2.5 rounded-lg font-mono tracking-widest uppercase transition-colors cursor-pointer shadow-3xs"
                  >
                    <span>Request</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPreviewTemplate(item);
                    }}
                    className="w-full flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-white text-[10px] font-bold py-2.5 rounded-lg border border-transparent transition-all cursor-pointer font-mono tracking-widest uppercase shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                    <span>Live Preview</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL: Register/Add Custom Layout Blueprint */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-stone-950/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-stone-200 w-full max-w-xl rounded-2xl shadow-2xl p-6 md:p-8 text-left space-y-5 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-start border-b border-stone-100 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-stone-900 font-display">Add Website Template</h3>
                <p className="text-xs text-stone-400 font-sans mt-1">Specify layout details to incorporate custom designs in the interactive preview sandbox.</p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {validationError && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-mono">
                {validationError}
              </div>
            )}

            <form onSubmit={handleAddTemplateSubmit} className="space-y-4 font-sans">
              
              {/* Title Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase font-mono tracking-wider text-stone-500">Template Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DentisCare | Dental Office"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full text-xs border border-stone-200 p-2.5 rounded-lg text-stone-900 bg-stone-50 focus:bg-white focus:ring-1 focus:ring-stone-400 focus:outline-hidden"
                />
              </div>

              {/* Category selector */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase font-mono tracking-wider text-stone-500">Category Group</label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value as any)}
                  className="w-full text-xs border border-stone-200 p-2.5 rounded-lg text-stone-900 bg-stone-50 focus:bg-white focus:outline-hidden"
                >
                  <option value="saas">SaaS / Dashboards</option>
                  <option value="portfolio">Portfolios / Design Agencies</option>
                  <option value="ecommerce">E-Commerce / Stores</option>
                  <option value="restaurant">Restaurants / Fine Eating</option>
                </select>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase font-mono tracking-wider text-stone-500">High-Level Concept Description</label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. A state-of-the-art interactive healthcare scheduler layout built for dental experts, including dynamic clinic staff profiles..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full text-xs border border-stone-200 p-2.5 rounded-lg text-stone-900 bg-stone-50 focus:bg-white focus:ring-1 focus:ring-stone-400 focus:outline-hidden"
                />
              </div>

              {/* Preset cover or manual cover */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase font-mono tracking-wider text-stone-500 block">Cover Layout Image</label>
                
                {/* Visual Picker */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {presetImages.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormImageUrl(p.url)}
                      className={`text-[10px] font-mono border p-2 rounded-lg flex items-center justify-between text-left truncate transition ${
                        formImageUrl === p.url
                          ? "border-stone-900 bg-stone-50 font-bold"
                          : "border-stone-200 hover:bg-stone-50 text-stone-600"
                      }`}
                    >
                      <span className="truncate">{p.label}</span>
                      {formImageUrl === p.url && <Check className="w-3 h-3 text-stone-950 ml-1 shrink-0" />}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setFormImageUrl("")}
                    className={`text-[10px] font-mono border p-2 rounded-lg flex items-center gap-1.5 transition ${
                      formImageUrl && !presetImages.some(p => p.url === formImageUrl)
                        ? "border-stone-900 bg-stone-50 font-bold"
                        : "border-stone-200 hover:bg-stone-50 text-stone-600"
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                    <span>Custom Link</span>
                  </button>
                </div>

                {/* Custom URL Input if required */}
                {(!presetImages.some(p => p.url === formImageUrl) || !formImageUrl) && (
                  <input
                    type="url"
                    placeholder="Enter https:// unsplash.com/ image link..."
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    className="w-full text-xs border border-stone-200 p-2.5 rounded-lg text-stone-900 bg-stone-50 focus:bg-white focus:outline-hidden"
                  />
                )}
              </div>

              {/* Double Column Features & Stacks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase font-mono tracking-wider text-stone-500 block">Features (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Online Flow, Fast Buffer, Web3 Log"
                    value={formFeatures}
                    onChange={(e) => setFormFeatures(e.target.value)}
                    className="w-full text-xs border border-stone-200 p-2.5 rounded-lg text-stone-900 bg-stone-50 focus:bg-white focus:outline-hidden"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase font-mono tracking-wider text-stone-500 block">Tech stack (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. React 19, Tailwind, AWS Cloud"
                    value={formTechStack}
                    onChange={(e) => setFormTechStack(e.target.value)}
                    className="w-full text-xs border border-stone-200 p-2.5 rounded-lg text-stone-900 bg-stone-50 focus:bg-white focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Lighthouse Speed Grade Score slider */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase font-mono tracking-wider text-stone-500">
                  <span>Target Lighthouse Score</span>
                  <span className="text-stone-900 text-xs font-black">{formLighthouse}% Speed Range</span>
                </div>
                <input
                  type="range"
                  min="90"
                  max="100"
                  value={formLighthouse}
                  onChange={(e) => setFormLighthouse(Number(e.target.value))}
                  className="w-full accent-stone-900 cursor-pointer"
                />
              </div>

              {/* CTA Form Submittor Button */}
              <button
                type="submit"
                className="w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white text-[10px] font-bold uppercase font-mono tracking-widest rounded-xl transition-all cursor-pointer shadow-md"
              >
                Register Layout Blueprint
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Sandbox Interactive Full-screen Viewer */}
      {selectedPreviewTemplate && (
        <TemplatePreviewModal
          isOpen={!!selectedPreviewTemplate}
          onClose={() => setSelectedPreviewTemplate(null)}
          template={selectedPreviewTemplate}
          onRequestDemo={onRequestDemo}
        />
      )}
    </section>
  );
}
