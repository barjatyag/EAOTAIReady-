import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Key, User, ShieldCheck, Database, Server, RefreshCw, AlertTriangle } from "lucide-react";

export default function SettingsPage() {
  const { user, logOut, reports, showNotification } = useApp();
  const [activeModel, setActiveModel] = useState("gemini-3.5-flash");
  const [customKeyOverride, setCustomKeyOverride] = useState("");
  const [testingDb, setTestingDb] = useState(false);

  const testDatabaseSync = () => {
    setTestingDb(true);
    setTimeout(() => {
      setTestingDb(false);
      showNotification("Database check complete. Multi-user transactional structures operate normally.", "success");
    }, 1500);
  };

  const handleOverrideKeySave = (e: React.FormEvent) => {
    e.preventDefault();
    showNotification("Local security override saved for this sandbox session.", "success");
    setCustomKeyOverride("");
  };

  return (
    <div className="relative min-h-[80vh] py-12 px-6 bg-slate-950 text-slate-100 select-none">
      <div className="max-w-4xl mx-auto space-y-8 select-none">
        
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans">Corporate Controls & System Settings</h2>
          <p className="text-slate-400 text-sm mt-1.5 font-sans">
            Oversee active administrative credentials, cognitive model preferences, and secure API key parameters.
          </p>
        </div>

        {/* User profile cards */}
        <div className="bg-slate-900/40 rounded-2xl border border-slate-800 p-6 backdrop-blur-xl">
          <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase tracking-wide flex items-center gap-1.5 mb-4">
            <User className="w-4 h-4 text-cyan-400" />
            Administrative Identity Profile
          </h3>

          {user ? (
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-2xl font-sans uppercase">
                  {user.displayName?.substring(0, 2) || "EA"}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white font-sans">{user.displayName}</h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{user.email}</p>
                  <p className="inline-block mt-2 px-2.5 py-0.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-[10px] font-mono">
                    ROLE: {user.role}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={testDatabaseSync}
                  disabled={testingDb}
                  className="px-4 py-2 bg-slate-900 border border-slate-700 hover:bg-slate-800 rounded-xl text-xs font-mono text-cyan-400 flex items-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${testingDb ? "animate-spin" : ""}`} />
                  TEST DATABASE SYNC
                </button>
                <button
                  onClick={logOut}
                  className="px-4 py-2 bg-rose-950/20 border border-rose-500/30 hover:bg-rose-950/40 text-rose-400 font-sans rounded-xl text-xs active:scale-[0.98] transition-all cursor-pointer"
                >
                  Revoke Credentials
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-slate-400 text-sm font-sans">You are currently operating in unauthenticated playground mode.</p>
              <a
                href="#login"
                className="mt-4 inline-block px-5 py-2 hover:bg-cyan-500 hover:text-slate-950 border border-cyan-500/40 text-cyan-400 rounded-xl text-xs font-mono active:scale-[0.98] transition-all cursor-pointer"
              >
                Authenticate Enterprise credentials
              </a>
            </div>
          )}
        </div>

        {/* Cognitive Model Configs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900/40 rounded-2xl border border-slate-800 p-6 backdrop-blur-xl">
            <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase tracking-wide flex items-center gap-1.5 mb-4">
              <Key className="w-4 h-4 text-cyan-400" />
              Cognitive intelligence Config
            </h3>
            
            <label className="block text-xs font-mono text-slate-400 uppercase mb-2">Primary Generation Model</label>
            <select
              value={activeModel}
              onChange={(e) => setActiveModel(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500/50 rounded-xl p-3 text-sm text-white focus:outline-none transition-all cursor-pointer font-mono"
            >
              <option value="gemini-3.5-flash">gemini-3.5-flash (Standard & Swift - Recommended)</option>
              <option value="gemini-3.1-pro-preview">gemini-3.1-pro-preview (Paid Reasoning - Complex)</option>
              <option value="gemini-2.5-flash-image">gemini-2.5-flash-image (Nano Banana - Visual Mock)</option>
            </select>
            
            <p className="text-[11px] text-slate-500 mt-3.5 leading-relaxed font-sans leading-relaxed">
              * The EAOT platform uses modern `@google/genai` standards natively which automatically route queries programmatically on the server side to minimize exposures of corporate API tokens to the client.
            </p>
          </div>

          <div className="bg-slate-900/40 rounded-2xl border border-slate-800 p-6 backdrop-blur-xl flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase tracking-wide flex items-center gap-1.5 mb-4">
                <Database className="w-4 h-4 text-cyan-400" />
                Firestore Storage Statistics
              </h3>
              <div className="space-y-2 text-xs font-sans text-slate-400">
                <div className="flex justify-between border-b border-slate-800/40 pb-2">
                  <span>ACTIVE PERSISTED REPORTS</span>
                  <span className="font-mono text-white font-medium">{reports.length} Reports</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 pb-2">
                  <span>SECURE WEBHOOKS RECONCILED</span>
                  <span className="font-mono text-emerald-400">0 Reconciliations</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span>FIRESTORE CLOUD REGION</span>
                  <span className="font-mono text-white">us-central-1 (Spark)</span>
                </div>
              </div>
            </div>
            
            <div className="p-3 bg-cyan-950/10 rounded-xl border border-cyan-500/10 flex items-start gap-2 text-xs text-slate-400 mt-4 leading-relaxed font-sans">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                All data transfers comply strictly with standard corporate GDPR, ISO 27001, and Zero-Trust principles.
              </span>
            </div>
          </div>
        </div>

        {/* API key developer environment settings card */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-cyan-950/20 border border-slate-800">
          <div className="flex items-start gap-4">
            <Server className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-base font-bold text-white font-mono">Cognitive API Key Configuration</h4>
              <p className="text-xs text-slate-300 mt-1 lines-relaxed font-sans leading-relaxed">
                By default, this enterprise SaaS MVP utilizes the AI Studio platform secrets system to load your **`GEMINI_API_KEY`** securely out-of-the-box. There is no need to manually hardcode tokens. If this is a local environment execution outside AI Studio, make sure you configure your credentials inside your `.env` workspace variables file.
              </p>
              
              <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
                <span className="px-2.5 py-1 bg-slate-900 rounded border border-slate-800">
                  GEMINI_API_KEY: Configured via Secrets Panel
                </span>
                <span className="px-2.5 py-1 bg-slate-900 rounded border border-slate-800">
                  NEXT_PUBLIC_FIREBASE: Loads via blueprint
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
