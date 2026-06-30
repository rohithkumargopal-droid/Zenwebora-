import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Sparkles, Briefcase, Mail, User, ArrowRight, Loader2, DollarSign, Clock, AlertCircle, FileSpreadsheet, Check } from "lucide-react";
import { LeadSubmission } from "../types";
import { googleSignIn, initAuth, logout } from "../lib/googleAuth";
import { appendLeadToGoogleSheet, sendGmailNotification } from "../lib/googleWorkspace";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLeadCaptured?: () => void;
}

export default function DemoModal({ isOpen, onClose, onLeadCaptured }: DemoModalProps) {
  const [formData, setFormData] = useState<LeadSubmission>({
    name: "",
    email: "",
    project: "",
    budget: "$10 - $30",
    timeline: "1 - 2 Months"
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [responseDetails, setResponseDetails] = useState<{ n8nTriggered?: boolean; leadId?: string } | null>(null);

  // Google Workspace state inside modal
  const [googleUser, setGoogleUser] = useState<any>(null);
  const [clientAccessToken, setClientAccessToken] = useState<string | null>(null);

  // Stop background scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Sync Google Auth state across session loads
  useEffect(() => {
    if (isOpen) {
      const unsubscribe = initAuth(
        (user, token) => {
          setGoogleUser(user);
          setClientAccessToken(token);
          // Autofill form if fields are currently empty
          setFormData((prev) => ({
            ...prev,
            name: prev.name || user.displayName || "",
            email: prev.email || user.email || ""
          }));
        },
        () => {
          setGoogleUser(null);
          setClientAccessToken(null);
        }
      );
      return unsubscribe;
    }
  }, [isOpen]);

  const handleGoogleLogin = async () => {
    setErrorMsg("");
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setClientAccessToken(result.accessToken);
        setFormData((prev) => ({
          ...prev,
          name: result.user.displayName || prev.name,
          email: result.user.email || prev.email
        }));
      }
    } catch (err) {
      console.error("Failed Google fast-track inside modal:", err);
      setErrorMsg("Google authentication aborted or unavailable in iframe.");
    }
  };

  const handleGoogleLogout = async () => {
    try {
      await logout();
      setGoogleUser(null);
      setClientAccessToken(null);
    } catch (err) {
      console.error("Failed logging out Google user inside modal:", err);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSuccess(true);
        // Client-side synchronization fallbacks if the user is authorized
        if (clientAccessToken) {
          console.log("[Zenwebora Leads Dispatcher] Live customer Google token detected. Running client-side Workspace logging pipeline...");
          
          try {
            // Append lead directly to Google Sheet
            await appendLeadToGoogleSheet(formData, clientAccessToken);
          } catch (sheetErr) {
            console.warn("Client Sheets integration was bypassed or failed:", sheetErr);
          }

          try {
            // Send Gmail notification email to zenwebora@gmail.com and client
            await sendGmailNotification(formData, clientAccessToken);
          } catch (gmailErr) {
            console.warn("Client Gmail notification trigger failed:", gmailErr);
          }
        }

        setResponseDetails({
          n8nTriggered: data.n8nTriggered,
          leadId: data.leadId
        });
        if (onLeadCaptured) {
          onLeadCaptured();
        }
      } else {
        setErrorMsg(data.error || "Something went wrong. Please check your network connection.");
      }
    } catch (err) {
      console.error("Failed to submit lead to backend:", err);
      setErrorMsg("Connection failure. The backend server might be starting up, please try again in a few seconds.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      project: "",
      budget: "$10 - $30",
      timeline: "1 - 2 Months"
    });
    setIsSuccess(false);
    setResponseDetails(null);
    onClose();
  };

  return (
    <div id="demo-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Soft warm dark overlay backdrop */}
      <div 
         id="demo-modal-backdrop"
         className="absolute inset-0 bg-stone-900/60 backdrop-blur-md transition-opacity duration-300"
         onClick={handleReset}
      />

      {/* Modal card content container */}
      <div 
        id="demo-modal-content"
        className="relative w-full max-w-xl bg-white border border-stone-200 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden z-10 transition-all duration-300 max-h-[90vh] overflow-y-auto"
      >
        {/* Soft background radial spots */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-stone-50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-stone-50 rounded-full blur-3xl pointer-events-none" />

        {/* Absolute Exit button */}
        <button
          id="close-demo-modal"
          onClick={handleReset}
          className="absolute top-4 right-4 p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-900 transition-colors z-20 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSuccess ? (
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-1.5 rounded-lg bg-stone-100 text-stone-800">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-stone-600 font-bold">Concept Activation</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-black font-display text-stone-900 pr-6 leading-tight">
              Request a Free Demo Site
            </h3>
            <p className="text-xs text-stone-500 mt-2.5 mb-6 leading-relaxed font-sans">
              Tell us what website layout you need in 60 seconds. Our experts will craft a custom live web sandbox for your business with zero upfront commitments.
            </p>

            {/* Google Fast-Track Authentication Panel */}
            <div className="mb-6 p-4 rounded-xl bg-stone-50 border border-stone-200">
              {googleUser ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {googleUser.photoURL ? (
                      <img 
                        src={googleUser.photoURL} 
                        alt={googleUser.displayName || "User"} 
                        className="w-8 h-8 rounded-full border border-stone-200"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center font-bold text-xs">
                        {googleUser.displayName?.charAt(0) || "G"}
                      </div>
                    )}
                    <div>
                      <span className="block text-[11px] font-bold text-stone-900 leading-tight">
                        Verified via Google
                      </span>
                      <span className="text-[10px] text-stone-500 font-mono">
                        {googleUser.email}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleGoogleLogout}
                    className="text-[10px] font-mono text-stone-400 hover:text-red-600 transition-colors cursor-pointer font-bold"
                  >
                    Disconnect
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-stone-500 font-bold mb-1">
                    <span>Fast-Track Connection</span>
                    <span className="text-stone-300 font-light">Auto-Fill Form</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="gsi-material-button w-full flex items-center justify-center gap-2.5 bg-white hover:bg-stone-50 border border-stone-200 hover:border-stone-300 text-stone-750 font-semibold py-2.5 px-4 rounded-lg transition-all duration-250 cursor-pointer shadow-xs active:translate-y-[1px]"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    </svg>
                    <span className="text-xs font-sans font-bold">Sign in with Google</span>
                  </button>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-xs mb-5 animate-pulse">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-550 mb-1.5 font-bold">
                  Your Full Name <span className="text-stone-400">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Warren Buffett"
                    className="w-full bg-stone-50/60 border border-stone-200 focus:border-stone-900 focus:bg-white rounded-lg py-2.5 pl-10 pr-4 text-sm text-stone-900 font-sans focus:outline-none transition-colors"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-550 mb-1.5 font-bold">
                  Business Email <span className="text-stone-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. CEO@yourfirm.com"
                    className="w-full bg-stone-50/60 border border-stone-200 focus:border-stone-900 focus:bg-white rounded-lg py-2.5 pl-10 pr-4 text-sm text-stone-900 font-sans focus:outline-none transition-colors"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              {/* Budget & Timeline Select grids */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Budget Bracket */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-550 mb-1.5 font-bold">
                    Estimated Budget Range
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600" />
                    <select
                      className="w-full bg-stone-50/60 border border-stone-200 focus:border-stone-900 focus:bg-white rounded-lg py-2.5 pl-9 pr-4 text-sm text-stone-800 font-sans focus:outline-none transition-colors appearance-none cursor-pointer"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="$10 - $30">$10 - $30 USD</option>
                      <option value="$30 - $50">$30 - $50 USD</option>
                      <option value="$50 - $100">$50 - $100 USD</option>
                      <option value="$100 - $200">$100 - $200 USD</option>
                      <option value="$200+">$200+ (Premium)</option>
                    </select>
                  </div>
                </div>

                {/* Timeline Bracket */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-550 mb-1.5 font-bold">
                    Launch Target
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600" />
                    <select
                      className="w-full bg-stone-50/60 border border-stone-200 focus:border-stone-900 focus:bg-white rounded-lg py-2.5 pl-9 pr-4 text-sm text-stone-800 font-sans focus:outline-none transition-colors appearance-none cursor-pointer"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    >
                      <option value="Under 1 Month">Under 1 Month (Express)</option>
                      <option value="1 - 2 Months">1 - 2 Months (Standard)</option>
                      <option value="2 - 4 Months">2 - 4 Months (Full Dev)</option>
                      <option value="4+ Months">4+ Months (Strategic)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Project Concept Textarea Fields */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-550 mb-1.5 font-bold">
                  What webpage layouts & features are needed?
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3.5 w-4 h-4 text-stone-400" />
                  <textarea
                    rows={3}
                    placeholder="e.g. High-performance agency platform, e-commerce with rich product grids & filter tools, booking engines..."
                    className="w-full bg-stone-50/60 border border-stone-200 focus:border-stone-900 focus:bg-white rounded-lg py-2.5 pl-10 pr-4 text-sm text-stone-900 font-sans focus:outline-none transition-colors resize-none"
                    value={formData.project}
                    onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 mt-2 bg-stone-900 hover:bg-stone-800 text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-wait font-mono text-xs uppercase tracking-widest group active:translate-y-[1px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Analyzing Custom Concept...</span>
                  </>
                ) : (
                  <>
                    <span>Request Live Demo Site</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Celebratory Successful Submit Display Layout */
          <div className="py-6 text-center">
            <div className="inline-flex items-center justify-center p-3.5 bg-stone-50 border border-stone-200 text-stone-850 rounded-full mb-5 shadow-sm">
              <CheckCircle2 className="w-10 h-10 text-stone-800" />
            </div>

            <h3 className="text-2xl md:text-3xl font-black font-display text-stone-900 leading-tight">Lead Successfully Captured!</h3>
            <p className="text-sm text-stone-500 mt-2.5 max-w-sm mx-auto leading-relaxed font-sans">
              We logged this request securely in our system. Zenwebora's UI/UX experts are already notified.
            </p>

            <div className="my-6 p-4 rounded-xl bg-stone-50 border border-stone-200 max-w-sm mx-auto text-left space-y-2">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-stone-400 font-mono">Lead ID:</span>
                <span className="text-stone-800 font-mono font-bold">{responseDetails?.leadId}</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-stone-400 font-mono">Automation n8n:</span>
                <span className="font-mono font-bold text-stone-700">
                  {responseDetails?.n8nTriggered ? 'Active & Injected ✓' : 'Local Sandbox File'}
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-stone-400 font-mono">Captured:</span>
                <span className="text-stone-605 font-mono">Immediate</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="inline-flex items-center justify-center bg-stone-950 hover:bg-stone-900 text-white font-mono text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              Exit Sandbox View
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
