import { AppProvider, useApp } from "../context/AppContext";
import { Sparkles, Shield, ChevronRight, Layers, Cpu, Zap, Activity, CheckCircle, Database, HelpCircle, ArrowRight } from "lucide-react";

export default function LandingPage() {
  const { setCurrentPage, user } = useApp();

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden select-none">
      
      {/* Background radial and grid flows */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-cyan-950/15 via-indigo-950/5 to-transparent pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-3xl animate-glow-1 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-3xl animate-glow-2 pointer-events-none" />

      {/* Hero Section Container */}
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 md:pt-32 relative z-10 text-center select-none">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/30 text-cyan-400 text-xs font-mono font-medium tracking-wide mb-6 animate-pulse uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          ISO 27001 SECURED • REVOLUTIONIZING ENTERPRISE TRANSFORMS
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white font-sans max-w-5xl mx-auto leading-[1.12]">
          Cognitive AI for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500">Enterprise Architecture</span> & Digital Alignment
        </h1>

        <p className="mt-6 text-slate-400 max-w-3xl mx-auto text-base md:text-lg font-sans leading-relaxed">
          Synthesize TOGAF ADM blueprints, analyze application portfolio capabilities, isolate critical industrial OT perimeters, and guide strategic transformation roadmaps synchronously.
        </p>

        {/* CTA triggers */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={() => setCurrentPage(user ? "assess" : "signup")}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-sans font-semibold text-slate-950 text-sm tracking-wide shadow-lg shadow-cyan-500/25 hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase"
          >
            Launch AI Assessor Engine
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setCurrentPage("pricing")}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-sm font-sans font-medium hover:bg-slate-800 tracking-wide transition-all active:scale-[0.98] cursor-pointer text-slate-300"
          >
            Explore Pricing Licenses
          </button>
        </div>

        {/* Floating graphical preview panel grid */}
        <div className="mt-16 bg-slate-900/40 rounded-3xl border border-slate-800 p-2 md:p-4 backdrop-blur-md max-w-5xl mx-auto shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
          
          {/* Mock dashboard interface inside landing */}
          <div className="rounded-2xl bg-[#090d16] p-6 text-left border border-slate-900">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-4 text-xs font-mono text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="ml-2">EAOT MODEL INTERACTIVE CONSOLE v2.4</span>
              </div>
              <span>TARGET INTEGRATION: ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 font-mono text-xs text-slate-400 space-y-1">
                <span className="text-cyan-400 font-bold uppercase block text-[10px] tracking-widest">Baseline Architecture</span>
                <p>System: Traditional Relational Mainframe</p>
                <p>Maturity Score: &lt;45% (Critical debt)</p>
                <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div className="bg-red-400 h-full w-[45%]" />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 font-mono text-xs text-slate-400 space-y-1">
                <span className="text-yellow-400 font-bold uppercase block text-[10px] tracking-widest">Transition Mapping</span>
                <p>Framework: TOGAF Phase B & C</p>
                <p>Gaps: Identified OPC Broker limits</p>
                <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div className="bg-yellow-400 h-full w-[70%]" />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 font-mono text-xs text-slate-400 space-y-1">
                <span className="text-green-400 font-bold uppercase block text-[10px] tracking-widest">Target Future State</span>
                <p>Deploy Mesh: Decentralized schemas</p>
                <p>Cloud Security: Strict OIDC gateways</p>
                <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div className="bg-green-400 h-full w-[95%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CORE CAPABILITIES GRID SECTIONS */}
      <div className="max-w-7xl mx-auto px-6 py-20 select-none">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl font-sans">
            Built for Modern Transformation Leaders
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-sm font-sans leading-relaxed">
            EAOT aligns conceptual IT systems with complex Operational Technology (OT) hardware, creating unified visibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/20 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/65 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
              <Cpu className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-white font-sans">OT/IT Convergence</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Standardize legacy industrial PLC or SCADA gateway setups around clean OPC-UA schemas, ensuring safe connectivity to modern dashboards.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/20 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/65 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-white font-sans">Zero-Trust Cybersecurity</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Define isolated demilitarized zones and enforce proper OpenID identity standards to prevent external threats on corporate assets.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/20 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/65 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
              <Layers className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-white font-sans">TOGAF Alignment</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Map and align target capabilities natively with TOGAF ADM Phases B, C, D, and governance, accelerating corporate audit approvals.
            </p>
          </div>

        </div>
      </div>

      {/* CORE BENIFITS SECTIONS */}
      <div className="bg-slate-900/20 border-y border-slate-900 py-16 px-6 select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold tracking-tight text-white font-sans">Accelerate Architectural Governance</h3>
            <p className="mt-4 text-xs text-slate-400 leading-relaxed font-sans leading-relaxed">
              Enterprise transformation is regularly bottlenecked by legacy silos, manual schemas, and inconsistent network maps. EAOT platform combines advanced Gemini intelligence models with strict enterprise methodologies to synthesize comprehensive assessments within seconds.
            </p>

            <ul className="space-y-3 mt-6">
              {[
                "Map technical debt lines automatically",
                "Generate printable PDF compliance books",
                "Define precise 30-day quick wins phase roadmaps",
                "Zero-Trust Edge schema blueprints"
              ].map((b, i) => (
                <li key={i} className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="font-sans">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/60 font-mono text-[11px] leading-relaxed text-slate-400 max-w-lg mx-auto w-full">
            <span className="text-xs font-bold text-white uppercase block mb-3 border-b border-slate-900 pb-1 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              COGNITIVE DIAGNOSIS REPORT INFRA
            </span>
            <p className="text-emerald-400 font-bold">// SECURE TRANSACTION PROTOCOL VERIFIED //</p>
            <p className="mt-1">Maturity Score: 85% (Optimal Scale)</p>
            <p>Inquiries sync index: ACTIVE</p>
            <p className="mt-2 text-slate-500">
              $ curl -X POST https://api.eaot-platform.com/assess \<br />
              {"    -H \"Authorization: Bearer secure_uid\" \\"}<br />
              {"    -d '{\"industry\": \"Manufacturing\", \"Cloud\": \"Hybrid\"}'"}
            </p>
            <p className="mt-2 text-cyan-400">Response: &quot;Blueprint generated successfully in 1.48s&quot;</p>
          </div>
        </div>
      </div>

    </div>
  );
}
