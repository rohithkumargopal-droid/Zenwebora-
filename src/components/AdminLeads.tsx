import React, { useState, useEffect } from "react";
import { ListFilter, Calendar, ExternalLink, RefreshCw, Layers, ShieldCheck, Mail, Database, Trash2 } from "lucide-react";
import { LeadSubmission } from "../types";
import { googleSignIn, initAuth, logout } from "../lib/googleAuth";

export default function AdminLeads() {
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Google Workspace States
  const [googleUser, setGoogleUser] = useState<any>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");
  const [spreadsheetId, setSpreadsheetId] = useState<string | null>(null);

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/demo-leads");
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setLeads(data.leads || []);
        }
      }
    } catch (err) {
      console.warn("Failed to retrieve logged leads from Express backend:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeads();
    }
  }, [isOpen]);

  // Auth synchronization listener
  useEffect(() => {
    if (isOpen) {
      const unsubscribe = initAuth(
        (user, token) => {
          setGoogleUser(user);
          setAccessToken(token);
          const cachedSpreadsheetId = localStorage.getItem("zenwebora_leads_spreadsheet_id");
          
          // Seed latest token of the admin securely to server state right away
          fetch("/api/admin/google-token", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              accessToken: token,
              spreadsheetId: cachedSpreadsheetId,
              adminEmail: user.email || "zenwebora@gmail.com"
            })
          })
          .then(res => res.json())
          .then(data => {
            if (data?.ownerToken?.spreadsheetId) {
              setSpreadsheetId(data.ownerToken.spreadsheetId);
              localStorage.setItem("zenwebora_leads_spreadsheet_id", data.ownerToken.spreadsheetId);
            }
          })
          .catch(err => console.error("Could not sync token with registry server:", err));
        },
        () => {
          setGoogleUser(null);
          setAccessToken(null);
        }
      );
      return unsubscribe;
    }
  }, [isOpen]);

  const handleGoogleLogin = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setAccessToken(result.accessToken);
        const cachedSpreadsheetId = localStorage.getItem("zenwebora_leads_spreadsheet_id");
        
        // Seed token securely to server state on login
        const tokenRes = await fetch("/api/admin/google-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            accessToken: result.accessToken,
            spreadsheetId: cachedSpreadsheetId,
            adminEmail: result.user.email || "zenwebora@gmail.com"
          })
        });
        const data = await tokenRes.json();
        if (data?.ownerToken?.spreadsheetId) {
          setSpreadsheetId(data.ownerToken.spreadsheetId);
          localStorage.setItem("zenwebora_leads_spreadsheet_id", data.ownerToken.spreadsheetId);
        }
      }
    } catch (err) {
      console.error("Failed to login to Google Workspace via Admin console:", err);
    }
  };

  const handleGoogleLogout = async () => {
    try {
      await logout();
      setGoogleUser(null);
      setAccessToken(null);
      setSyncMessage("");
    } catch (err) {
      console.error("Failed to disconnect from Google:", err);
    }
  };

  const handleSyncLeads = async () => {
    if (!accessToken || leads.length === 0) return;
    setIsSyncing(true);
    setSyncMessage("Opening synchronization channel & dispatching Workspace tasks... (Google Sheets & Gmail)");

    try {
      const response = await fetch("/api/admin/sync-all", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken })
      });
      const data = await response.json();
      if (data.success) {
        setSyncMessage(`Woo! Synchronization completed. ${data.message}`);
        fetchLeads(); // Fetch latest leads with updated sync checkboxes
      } else {
        setSyncMessage(`Workspace sync completed with warning: ${data.error}`);
      }
    } catch (err) {
      console.error("Synchronization execution crash (network/auth connection):", err);
      setSyncMessage("Failed to finish backend synchronization due to link state.");
    } finally {
      setIsSyncing(false);
    }
  };


  return (
    <div className="border-t border-stone-200 bg-stone-50 py-6 text-center text-xs relative z-30 font-mono">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-stone-500 text-[11px]">
          <Database className="w-3.5 h-3.5 text-stone-700" />
          <span>Local Storage: <code>data/leads.json</code></span>
          <span className="w-1 h-1 rounded-full bg-stone-200" />
          <span>Captured Sandbox Leads: <strong className="text-stone-900">{leads.length} logged</strong></span>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-200 text-stone-750 hover:text-stone-950 font-bold transition-all duration-200 cursor-pointer text-[10px] uppercase tracking-widest shadow-xs"
        >
          {isOpen ? "Close Lead Database Console" : "Open Lead Database Console (Admin Hub)"}
        </button>
      </div>

      {isOpen && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-5 text-left bg-white border border-stone-200 p-6 rounded-2xl animate-fade-in shadow-lg max-h-[400px] overflow-y-auto">
          <div className="flex justify-between items-center mb-4 border-b border-stone-100 pb-3">
            <h4 className="text-stone-900 text-xs font-bold flex items-center gap-2 font-display uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-stone-800" />
              <span>Captured Sandbox Leads Database</span>
            </h4>
            <button
              onClick={fetchLeads}
              disabled={isLoading}
              className="p-1 px-2 border border-stone-200 rounded-md bg-stone-50 text-[10px] hover:text-stone-950 hover:border-stone-400 flex items-center gap-1.5 text-stone-500 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh Records</span>
            </button>
          </div>

          {/* Synchronizer Action Row card */}
          <div className="mb-5 p-4 rounded-xl bg-stone-50 border border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg shrink-0">
                <svg className="w-4 h-4 text-emerald-700" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2.8 14H7.8v-2h8.4v2zm0-3.5H7.8v-2h8.4v2zm0-3.5H7.8V8h8.4v2z" />
                </svg>
              </div>
              <div className="text-left select-none">
                <span className="font-bold text-stone-900 uppercase tracking-wider text-[10px] block">Google Workspace Synchronization</span>
                <span className="text-stone-500 text-[10px]">Sync cached sandbox lead submissions instantly straight into your personal Sheets.</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {!accessToken ? (
                <button
                  onClick={handleGoogleLogin}
                  className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-.1.84-2.81 3.51v2.92h4.51c2.63-2.42 4.15-6 4.15-10.28z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.51-2.92c-1.25.84-2.85 1.34-4.65 1.34-3.58 0-6.61-2.41-7.69-5.67H1.36v3.01C4.04 22.18 8.65 24 12 24z" />
                    <path fill="#FBBC05" d="M4.31 13.84c-.28-.84-.44-1.74-.44-2.68 0-.94.16-1.84.44-2.68V5.47H1.36c-.92 1.84-1.44 3.9-1.44 6.09s.52 4.25 1.44 6.09l3.5-3.01z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.96 1.19 15.24 0 12 0 8.65 0 4.04 1.82 1.36 5.47l3.5 3.01c1.08-3.26 4.11-5.67 7.69-5.67z" />
                  </svg>
                  <span>Connect Google Workspace</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] text-stone-550 border border-stone-200 bg-white rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Synced: {googleUser?.displayName || "Operator"}
                  </span>
                  
                  <button
                    onClick={handleSyncLeads}
                    disabled={isSyncing || leads.length === 0}
                    className="px-3.5 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-bold transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {isSyncing ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin text-white" />
                        <span>Syncing Leads...</span>
                      </>
                    ) : (
                      <>
                        <span>Sync Leads to Sheet</span>
                      </>
                    )}
                  </button>

                  {spreadsheetId && (
                    <a
                      href={`https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold hover:bg-emerald-100 hover:text-emerald-950 transition cursor-pointer flex items-center gap-1"
                    >
                      <span>Open Sheet ↗</span>
                    </a>
                  )}

                  <button
                    onClick={handleGoogleLogout}
                    className="text-stone-400 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded-md font-sans text-xs cursor-pointer font-bold ml-1"
                    title="Disconnect Workspace Auth credentials"
                  >
                    Disconnect
                  </button>
                </div>
              )}
            </div>
          </div>

          {syncMessage && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-100 text-emerald-900 text-[10px] rounded-lg items-center gap-2 flex animate-fade-in font-bold">
              <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce shrink-0" />
              <span>{syncMessage}</span>
            </div>
          )}

          {leads.length === 0 ? (
            <div className="py-12 text-center text-stone-400 space-y-2">
              <Database className="w-8 h-8 text-stone-300 mx-auto" />
              <p className="text-xs font-semibold uppercase tracking-widest">No leads recorded in this session yet.</p>
              <p className="text-xs text-stone-500">Triggers inside the "Request Free Demo" modal automatically logs leads here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="overflow-x-auto">
                <table className="w-full text-[11px] text-stone-600 leading-normal border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-400 font-semibold text-left">
                      <th className="py-2.5 px-3 uppercase tracking-wider text-[10px]">Lead Stamp</th>
                      <th className="py-2.5 px-3 uppercase tracking-wider text-[10px]">Client Contact</th>
                      <th className="py-2.5 px-3 uppercase tracking-wider text-[10px]">Envisioned Concept</th>
                      <th className="py-2.5 px-3 uppercase tracking-wider text-[10px]">Budget / Target</th>
                      <th className="py-2.5 px-3 uppercase tracking-wider text-[10px]">Workspace Pipeline</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, idx) => (
                      <tr key={lead.id || idx} className="border-b border-stone-100 hover:bg-stone-50 transition-colors">
                        <td className="py-3 px-3 whitespace-nowrap text-stone-400">
                          <div className="flex flex-col">
                            <span>{lead.id?.slice(0, 14)}</span>
                            <span className="text-[9px] text-stone-500 font-mono mt-0.5">
                              {lead.createdAt ? new Date(lead.createdAt).toLocaleString() : ""}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex flex-col">
                            <span className="text-stone-900 font-semibold text-xs">{lead.name}</span>
                            <span className="text-stone-700 text-[10px] flex items-center gap-1 mt-0.5 font-mono select-all font-bold">
                              <Mail className="w-3 h-3 text-stone-400 shrink-0" />
                              {lead.email}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-3 max-w-[280px] break-words text-stone-600 font-sans text-xs">
                          {lead.project}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <div className="flex flex-col items-start gap-1">
                            <span className="px-2 py-0.5 rounded bg-stone-100 border border-stone-200 text-stone-850 text-[9px] font-bold">
                              {lead.budget}
                            </span>
                            <span className="text-stone-450 text-[9px]">
                              {lead.timeline}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <div className="flex flex-col gap-1 items-start text-[9px] font-bold">
                            <span className={`px-1.5 py-0.5 rounded-sm flex items-center gap-1 ${
                              lead.sheetSynced 
                                ? "bg-emerald-50 text-emerald-800 border border-emerald-200" 
                                : "bg-amber-50 text-amber-800 border border-amber-200"
                            }`}>
                              <span className={`w-1 h-1 rounded-full ${lead.sheetSynced ? "bg-emerald-500" : "bg-amber-500 animate-pulse"}`} />
                              {lead.sheetSynced ? "Sheet Synced" : "Sheet Pending"}
                            </span>
                            <span className={`px-1.5 py-0.5 rounded-sm flex items-center gap-1 ${
                              lead.gmailSent 
                                ? "bg-blue-50 text-blue-800 border border-blue-200" 
                                : "bg-amber-50 text-amber-800 border border-amber-200"
                            }`}>
                              <span className={`w-1 h-1 rounded-full ${lead.gmailSent ? "bg-blue-500" : "bg-amber-500 animate-pulse"}`} />
                              {lead.gmailSent ? "Gmail Alert Sent" : "Gmail Alert Pending"}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
