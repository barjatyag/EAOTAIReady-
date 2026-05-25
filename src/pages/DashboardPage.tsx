import { useState } from "react";
import { useApp } from "../context/AppContext";
import ChatWorkspace from "../components/ChatWorkspace";
import { 
  Building2, Sparkles, LayoutDashboard, FileText, Settings, Key, HelpCircle, 
  Briefcase, ArrowRight, ShieldAlert, Cpu, Layers, AlertCircle, BarChart3, 
  CheckCircle, PlusCircle, ArrowUpRight, Zap 
} from "lucide-react";

export default function DashboardPage() {
  const { user, reports, setCurrentPage, setActiveReport, deleteReport, showNotification } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<"overview" | "chat" | "capabilities" | "risks">("overview");

  // Get recently generated reports
  const recentReports = reports.slice(0, 3);
  
  // Calculate aggregate metrics out of existing saved reports, or use standard baseline defaults
  const latestReport = reports[0] || null;
  const activeMaturity = latestReport ? latestReport.score : 42;
  const activeCloudReady = latestReport ? latestReport.metrics?.cloudReadiness : 30;
  const activeSecurity = latestReport ? latestReport.metrics?.securityPosture : 35;
  const activeOTIT = latestReport ? latestReport.metrics?.otItAlignment : 25;

  const handleQuickAssess = () => {
    setCurrentPage("assess");
  };

  const openSavedReport = (report: any) => {
    setActiveReport(report);
    setCurrentPage("reports");
  };

  return (
    <div className="min-h-[85vh] bg-slate-950 text-slate-100 flex flex-col lg:flex-row select-none">
      
      {/* 1. Sidemenu controls sub-bar */}
      <div className="w-full lg:w-64 bg-slate-900/35 border-b lg:border-b-0 lg:border-r border-slate-900 p-5 flex flex-col justify-between select-none">
        
        {/* User profile capsule */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-2xl border border-slate-850 select-all">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-sm font-sans">
              {user?.displayName?.substring(0,2) || "EA"}
            </div>
            <div className="truncate max-w-36">
              <h4 className="text-xs font-bold text-white font-sans truncate">{user?.displayName || "Director Demo"}</h4>
              <p className="text-[9px] font-mono text-slate-500 mt-0.5 truncate">{user?.email || "consultant@eaot-demo.com"}</p>
            </div>
          </div>

          {/* Sub menu tabs selections */}
          <div className="space-y-1">
            {[
              { id: "overview", label: "Architecture Desk", icon: LayoutDashboard },
              { id: "chat", label: "Interactive Copilot", icon: Sparkles },
              { id: "capabilities", label: "Capability Models", icon: Layers },
              { id: "risks", label: "Technology Risks", icon: ShieldAlert }
            ].map((subTab) => {
              const Icon = subTab.icon;
              return (
                <button
                  key={subTab.id}
                  onClick={() => setActiveSubTab(subTab.id as any)}
                  className={`w-full py-2.5 px-3.5 rounded-xl text-left text-xs font-medium transition-all flex items-center gap-2.5 cursor-pointer ${
                    activeSubTab === subTab.id
                      ? "bg-cyan-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {subTab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom context specs */}
        <div className="mt-8 pt-5 border-t border-slate-900 hidden lg:block select-all">
          <span className="text-[10px] font-mono text-slate-500 block uppercase">Operational Status</span>
          <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-400 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span>Telemetry online</span>
          </div>
          <p className="text-[9px] font-mono text-slate-600 mt-2">© 2026 EAOT SaaS Platform</p>
        </div>
      </div>

      {/* 2. Main working board pane */}
      <div className="flex-1 p-6 md:p-8 space-y-8 select-none">
        
        {activeSubTab === "overview" && (
          <>
            {/* Top overview greeting / quick stats */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-white font-sans">Enterprise Architecture Desk</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-sans">
                  Configure corporate maturity milestones and generate assessments.
                </p>
              </div>

              <button
                onClick={handleQuickAssess}
                className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-sans font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-cyan-500/10"
              >
                <PlusCircle className="w-4 h-4" />
                NEW ARCHITECTURE ASSESSMENT
              </button>
            </div>

            {/* BENTO DASHBOARD WIDGETS DISPLAY */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              {/* Architecture maturity widget */}
              <div className="p-5 bg-slate-900/35 border border-slate-900 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Maturity Score</h4>
                  <p className="text-3xl font-extrabold text-white mt-1.5 font-sans">{activeMaturity}%</p>
                </div>
                <div className="mt-5 select-all">
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full transition-all" style={{ width: `${activeMaturity}%` }} />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 mt-2 block">STAGE: {activeMaturity > 75 ? "Cognitive Autonomous" : activeMaturity > 50 ? "SaaS Unified" : "Core Relational"}</span>
                </div>
              </div>

              {/* Cloud readiness widget */}
              <div className="p-5 bg-slate-900/35 border border-slate-900 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Cloud Readiness</h4>
                  <p className="text-3xl font-extrabold text-white mt-1.5 font-sans">{activeCloudReady}%</p>
                </div>
                <div className="mt-5 select-all">
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full transition-all" style={{ width: `${activeCloudReady}%` }} />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 mt-2 block">STRATEGY: Microservices Containerized</span>
                </div>
              </div>

              {/* Security Posture Index */}
              <div className="p-5 bg-slate-900/35 border border-slate-900 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Security Posture</h4>
                  <p className="text-3xl font-extrabold text-white mt-1.5 font-sans">{activeSecurity}%</p>
                </div>
                <div className="mt-5 select-all">
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-yellow-500 h-full transition-all" style={{ width: `${activeSecurity}%` }} />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 mt-2 block">STATUS: NIST SP 800-82 Standard</span>
                </div>
              </div>

              {/* OT/IT Alignment Index */}
              <div className="p-5 bg-slate-900/35 border border-slate-900 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">OT/IT Alignment</h4>
                  <p className="text-3xl font-extrabold text-white mt-1.5 font-sans">{activeOTIT}%</p>
                </div>
                <div className="mt-5 select-all">
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full transition-all" style={{ width: `${activeOTIT}%` }} />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 mt-2 block">INTEGRATION: OPC Brokerages</span>
                </div>
              </div>

            </div>

            {/* LOWER CONTENT ROW - SAVED RECENT BLOCKS & INSIGHTS WIDGET */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 select-all">
              
              {/* Recent Assessments list (3 of 5 cols) */}
              <div className="lg:col-span-3 bg-slate-900/15 border border-slate-900 p-6 rounded-2xl">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide mb-4 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  Recent Assessments Blueprints
                </h4>

                {reports.length === 0 ? (
                  <div className="p-8 text-center bg-slate-950/40 rounded-xl border border-dashed border-slate-850">
                    <AlertCircle className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                    <p className="text-xs text-slate-500 font-sans">No assessments in active database. Launch assessor above.</p>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {recentReports.map((r) => (
                      <div
                        key={r.id}
                        onClick={() => openSavedReport(r)}
                        className="p-4 rounded-xl border border-slate-850 hover:border-slate-800 bg-slate-950/50 flex justify-between items-center group cursor-pointer hover:scale-[1.01] transition-all select-all"
                      >
                        <div className="truncate max-w-[70vw] lg:max-w-96">
                          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-mono text-cyan-400 uppercase tracking-wider">{r.industry}</span>
                          <h4 className="text-sm font-bold text-white mt-1.5 truncate group-hover:text-cyan-400 transition-colors font-sans">{r.title}</h4>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-mono text-slate-500">{new Date(r.createdAt).toLocaleDateString()}</span>
                          <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* AI Insights and protocol widgets (2 of 5 cols) */}
              <div className="lg:col-span-2 bg-slate-900/15 border border-slate-900 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide mb-4 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Active Cognitive Insights
                  </h4>
                  
                  {latestReport ? (
                    <div className="space-y-3 prose select-all text-xs text-slate-400 leading-relaxed font-sans mt-2">
                      <p>Currently reviewing operational parameters for <strong>{latestReport.title}</strong>.</p>
                      
                      <div className="p-3 bg-cyan-950/20 rounded-lg border border-cyan-500/15 text-[11px] text-cyan-400 font-mono">
                        💡 <strong>Quick Remediation Tip:</strong> Consider establishing an OPC-UA messaging broker at the DMZ to protect PLC networks from IT database load spikes.
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      Once you generate an Enterprise Architecture assessment using Gemini, custom cognitive quick-wins and recommendations alerts will synchronize in this panel automatically.
                    </p>
                  )}
                </div>

                <div className="mt-8 border-t border-slate-850 pt-4 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>MODEL ROUTE: 3.5-FLASH</span>
                  <span>GOVERNANCE: TOGAF baselines</span>
                </div>
              </div>

            </div>
          </>
        )}

        {/* Dynamic Inner tabs elements */}
        {activeSubTab === "chat" && (
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-white font-sans flex items-center gap-2">
                Co-Pilot Cognitive Workspace
              </h3>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">
                Interactively query recommendations or outline specific phase implementation details.
              </p>
            </div>
            
            <ChatWorkspace />
          </div>
        )}

        {activeSubTab === "capabilities" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-white font-sans">Business Capability Maps</h3>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">
                A dynamic visual heatmap representation of functional business capabilities, color-coded by maturity stages.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 select-all">
              {[
                { name: "SCADA Telemetry Ingestion", score: "88%", level: "Optimal", color: "border-emerald-500/30 bg-emerald-950/10 text-emerald-400" },
                { name: "Field Force Task Dispatching", score: "72%", level: "Stable", color: "border-cyan-500/30 bg-cyan-950/10 text-cyan-400" },
                { name: "Automated Outage Dispatching", score: "45%", level: "Caution", color: "border-yellow-500/30 bg-yellow-950/15 text-yellow-400" },
                { name: "Cognitive Fleet Optimization", score: "15%", level: "Deficit", color: "border-rose-500/30 bg-rose-950/15 text-rose-400" },
                { name: "Financial Ledger Auditing", score: "92%", level: "Optimal", color: "border-emerald-500/30 bg-emerald-950/10 text-emerald-400" },
                { name: "OPC Schema Translations", score: "30%", level: "Deficit", color: "border-rose-500/30 bg-rose-950/15 text-rose-400" },
                { name: "Cloud-Native API Gateways", score: "65%", level: "Stable", color: "border-cyan-500/30 bg-cyan-950/10 text-cyan-400" },
                { name: "Customer Portal Self-Service", score: "78%", level: "Optimal", color: "border-emerald-500/30 bg-emerald-950/10 text-emerald-400" }
              ].map((cap, i) => (
                <div key={i} className={`p-4 rounded-xl border flex flex-col justify-between h-28 ${cap.color}`}>
                  <span className="text-xs font-bold leading-snug">{cap.name}</span>
                  <div className="flex justify-between items-center font-mono text-[10px] mt-2">
                    <span className="opacity-80">Score: {cap.score}</span>
                    <span className="uppercase font-bold tracking-wider">[{cap.level}]</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSubTab === "risks" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-white font-sans">Technology Risk Assessments</h3>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">
                Review security and operational structural risks evaluated against the STRIDE cyber-threat baseline.
              </p>
            </div>

            <div className="space-y-4 select-all">
              {[
                { name: "PLC Edge Controller Hijack Risk", threat: "High", protocol: "IEC 62443 Demilitarized boundary", desc: "Absence of secure edge broker systems exposes physical equipment loops to possible business network intrusion loops." },
                { name: "Relational Registry Resource Exhaustion", threat: "Medium", protocol: "API Gateway rate configurations", desc: "Massive sensory telemetry streams can saturate on-premises relational pools during outage burst cycles." },
                { name: "Vendor Incompatibility Lock-In", threat: "Medium", protocol: "OPC-UA schema alignment", desc: "Proprietary telemetry schemas limit multi-cloud portability of analytical layers, forcing vendor compliance fees." }
              ].map((risk, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850 flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-mono uppercase font-bold tracking-wide ${
                      risk.threat === "High" ? "bg-rose-500/20 text-rose-400 border border-rose-500/20" : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/20"
                    }`}>
                      {risk.threat} Risk Target
                    </span>
                    <h4 className="text-base font-bold text-white mt-1.5 font-sans">{risk.name}</h4>
                    <p className="text-xs text-slate-400 max-w-2xl font-sans leading-relaxed">{risk.desc}</p>
                  </div>
                  <div className="text-xs font-mono font-medium text-cyan-400 bg-cyan-900/10 border border-cyan-500/10 p-2.5 rounded-xl self-stretch flex items-center shrink-0">
                    Remediation: {risk.protocol}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
