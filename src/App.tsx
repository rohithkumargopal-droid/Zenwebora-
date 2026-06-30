import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Process from "./components/Process";
import TemplateGallery from "./components/TemplateGallery";
import Pricing from "./components/Pricing";
import Clients from "./components/Clients";
import Testimonials from "./components/Testimonials";
import DemoModal from "./components/DemoModal";
import AdminLeads from "./components/AdminLeads";
import Footer from "./components/Footer";
import ClientJourney from "./components/ClientJourney";
import AIConcierge from "./components/AIConcierge";

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [leadUpdateTrigger, setLeadUpdateTrigger] = useState(0);
  const [activeView, setActiveView] = useState<"home" | "journey">("home");

  const triggerModalOpen = () => {
    setIsDemoModalOpen(true);
  };

  const triggerModalClose = () => {
    setIsDemoModalOpen(false);
  };

  const notifyLeadSuccess = () => {
    // Increment tracker to refresh internal admin visual table lists
    setLeadUpdateTrigger((prev) => prev + 1);
  };

  const scrollToGalleries = () => {
    const gallerySection = document.getElementById("gallery");
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSwitchView = (view: "home" | "journey") => {
    setActiveView(view);
    // Smooth scroll back to upper viewport limits
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-white text-stone-900 selection:bg-stone-900 selection:text-white">
      {/* 1. Header with dynamic sticky properties & modal opener */}
      <Header
        onRequestDemo={triggerModalOpen}
        activeView={activeView}
        onSwitchView={handleSwitchView}
      />

      {activeView === "home" ? (
        <>
          {/* 2. Hero Section containing floating designs with GSAP drifting animations */}
          <Hero 
            onExploreTemplates={scrollToGalleries} 
            onRequestDemo={triggerModalOpen} 
          />

          {/* 3. Clients Horizontal endless marquee row */}
          <Clients />

          {/* 4. Features & Processes Section highlighting the 3 tactical pillars */}
          <Process />

          {/* 5. Production Blueprints sandbox template catalog section */}
          <TemplateGallery onRequestDemo={triggerModalOpen} />

          {/* 5.5. Real-coded minimalist pricing grid section */}
          <Pricing onRequestDemo={triggerModalOpen} />

          {/* 6. Vetted client review slider carousel */}
          <Testimonials />
        </>
      ) : (
        /* Dedicated luxury Reviews Portal & Launch Success page */
        <ClientJourney onRequestDemo={triggerModalOpen} />
      )}

      {/* 7. Footer section with coords & sitemaps */}
      <Footer />

      {/* 8. Admin Database Sandbox Leads Table (for verification & client diagnostics) */}
      <AdminLeads key={leadUpdateTrigger} />

      {/* 9. Specialized lead form request overlay context */}
      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={triggerModalClose} 
        onLeadCaptured={notifyLeadSuccess}
      />

      {/* 10. Intelligent AI Concierge floating operator */}
      <AIConcierge onRequestDemo={triggerModalOpen} />
    </div>
  );
}
