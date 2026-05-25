import { useState } from "react";
import { useApp } from "../context/AppContext";
import { AssessmentReport } from "../types";
import { Search, FileText, Calendar, Trash2, ChevronRight, Eye, ArrowLeft, Download, Share2, Printer, MapPin, Sparkles, Code } from "lucide-react";

export default function ReportsPage() {
  const { reports, activeReport, setActiveReport, deleteReport, showNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("exec");

  const filteredReports = reports.filter((r) =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.industry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleShare = (report: AssessmentReport) => {
    const shareUrl = `${window.location.origin}/#reports?id=${report.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      showNotification("Secure shareable URL copied to clipboard!", "success");
    });
  };

  const handleDownloadJson = (report: AssessmentReport) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const dlAnchor = document.createElement("a");
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `EAOT-Report-${report.title.replace(/\s+/g, "-")}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
    showNotification("JSON Report download initiated.", "success");
  };

  const handleDownloadMd = (report: AssessmentReport) => {
    let md = `# ${report.title}\n\n`;
    md += `**Industry:** ${report.industry}\n`;
    md += `**Strategic Objectives:** ${report.businessObjective}\n`;
    md += `**Architecture Maturity Score:** ${report.score}%\n`;
    md += `**Framework Alignments:** ${report.architectureFramework}\n\n`;
    md += `## 1. Executive Summary\n\n${report.sections.executiveSummary}\n\n`;
    md += `## 2. Business Architecture\n\n${report.sections.businessArchitecture}\n\n`;
    md += `## 3. Application Architecture\n\n${report.sections.applicationArchitecture}\n\n`;
    md += `## 4. Technology Architecture\n\n${report.sections.technologyArchitecture}\n\n`;
    md += `## 5. Security Architecture\n\n${report.sections.securityArchitecture}\n\n`;
    md += `## 6. OT/IT Integration\n\n${report.sections.otItIntegration}\n\n`;
    md += `## 7. Recommendations\n\n${report.sections.recommendations}\n\n`;

    const dataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(md);
    const dlAnchor = document.createElement("a");
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `EAOT-Report-${report.title.replace(/\s+/g, "-")}.md`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
    showNotification("Markdown report download initiated.", "success");
  };

  const handlePrint = () => {
    window.print();
  };

  if (activeReport) {
    const r = activeReport;
    return (
      <div className="relative min-h-[90vh] py-8 px-6 bg-slate-950 text-slate-100">
        <div className="max-w-6xl mx-auto space-y-6">
          
          {/* Header Action Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-5">
            <button
              onClick={() => setActiveReport(null)}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-850 text-xs font-mono text-cyan-400 flex items-center gap-1.5 hover:bg-slate-800 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              BACK TO ASSESSMENTS LIST
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleShare(r)}
                className="p-2 px-3.5 bg-slate-900 hover:bg-slate-800 rounded-xl text-xs font-mono text-slate-300 flex items-center gap-1.5 transition-all cursor-pointer border border-slate-800"
                title="Share Report"
              >
                <Share2 className="w-3.5 h-3.5" />
                SHARE LINK
              </button>
              <button
                onClick={() => handleDownloadJson(r)}
                className="p-2 px-3.5 bg-slate-900 hover:bg-slate-800 rounded-xl text-xs font-mono text-slate-300 flex items-center gap-1.5 transition-all cursor-pointer border border-slate-800"
                title="Download JSON Schema"
              >
                <Code className="w-3.5 h-3.5" />
                JSON
              </button>
              <button
                onClick={() => handleDownloadMd(r)}
                className="p-2 px-3.5 bg-slate-900 hover:bg-slate-800 rounded-xl text-xs font-mono text-slate-300 flex items-center gap-1.5 transition-all cursor-pointer border border-slate-800"
                title="Download Markdown Plaintext"
              >
                <Download className="w-3.5 h-3.5" />
                MARKDOWN (.MD)
              </button>
              <button
                onClick={handlePrint}
                className="p-2 px-3.5 bg-cyan-500 hover:bg-cyan-400 rounded-xl text-xs font-mono text-slate-950 font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                title="Generate PDF Printout"
              >
                <Printer className="w-3.5 h-3.5" />
                EXPORT PDF
              </button>
            </div>
          </div>

          {/* Printable Report card */}
          <div id="print-area-eaot" className="glass-panel rounded-2xl p-8 border border-slate-800 bg-slate-900/30">
            <div className="flex flex-col md:flex-row justify-between md:items-start border-b border-slate-800/80 pb-6 gap-6">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-[10px] font-mono select-all">
                  PROJECT ID: {r.id}
                </span>
                <h1 className="text-2xl mt-2 md:text-3xl font-bold tracking-tight text-white font-sans">{r.title}</h1>
                <p className="text-slate-400 text-sm mt-1 font-sans">
                  Enterprise-Grade Architectural Transformation Assessment Blueprint
                </p>

                <div className="flex flex-wrap gap-4 mt-4 text-[11px] font-mono text-slate-400 select-all">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    DATE: {new Date(r.createdAt || Date.now()).toLocaleDateString()}
                  </span>
                  <span>•</span>
                  <span>INDUSTRY: {r.industry}</span>
                  <span>•</span>
                  <span>FRAMEWORK: {r.architectureFramework}</span>
                </div>
              </div>

              {/* Maturity dial */}
              <div className="flex items-center gap-4 bg-slate-950/50 p-4 rounded-xl border border-slate-800 select-all">
                <div className="relative w-12 h-12 flex items-center justify-center rounded-full border-2 border-cyan-500/20">
                  <span className="text-sm font-extrabold text-cyan-400 font-sans">{r.score}%</span>
                </div>
                <div>
                  <h4 className="text-[10px] font-mono text-slate-400 uppercase">Architecture Score</h4>
                  <p className="text-xs text-white font-sans font-medium">Stage {r.score > 75 ? "IV Cognitive" : r.score > 50 ? "III Unified" : "II Core"} Maturity</p>
                </div>
              </div>
            </div>

            {/* Input criteria summary collapsible panel */}
            <div className="bg-slate-950/45 border border-slate-850 p-5 rounded-xl my-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
              <div>
                <h4 className="font-mono text-slate-400 font-medium mb-1.5 uppercase">Core Strategic Objective</h4>
                <p className="font-sans leading-relaxed text-slate-300 select-all">{r.businessObjective}</p>
              </div>
              <div>
                <h4 className="font-mono text-slate-400 font-medium mb-1.5 uppercase">On-Prem Edge Environment</h4>
                <p className="font-sans leading-relaxed text-slate-300 select-all">{r.otItEnvironment}</p>
              </div>
            </div>

            {/* Reports interactive Section Tabs */}
            <div className="flex flex-wrap gap-1 border-b border-indigo-950/20 pb-2 mb-6">
              {[
                { id: "exec", label: "Executive Summary" },
                { id: "business", label: "Business Arch" },
                { id: "app", label: "App Portfolio" },
                { id: "tech", label: "Technology Arch" },
                { id: "data", label: "Data Mesh" },
                { id: "sec", label: "Zero-Trust Security" },
                { id: "otit", label: "OT/IT Integration" },
                { id: "gaps", label: "Gap Analysis & Current State" },
                { id: "roadmap", label: "Transformation Phase Roadmap" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-cyan-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Selected Tab content pane (with Markdown formatting parsed elegantly) */}
            <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4 min-h-48 pt-2 font-sans">
              
              {activeTab === "exec" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-sans flex items-center gap-1.5">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    Strategic Assessment & Executive Summary
                  </h3>
                  <p className="whitespace-pre-wrap select-all">{r.sections.executiveSummary}</p>
                  <p className="whitespace-pre-wrap select-all">{r.sections.futureStateArchitecture}</p>
                </div>
              )}

              {activeTab === "business" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-sans">Strategic Business Architecture Map</h3>
                  <p className="whitespace-pre-wrap select-all">{r.sections.businessArchitecture}</p>
                  
                  <div className="mt-6 border border-slate-800 p-4 rounded-xl bg-slate-950/40">
                    <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wide mb-2">Mapped Target Capabilities</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                      {r.topCapabilities?.map((c, i) => (
                        <li key={i} className="flex items-center gap-2 p-2 rounded bg-slate-900/60 border border-slate-800 select-all">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === "app" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-sans">Application Portfolio Analysis</h3>
                  <p className="whitespace-pre-wrap select-all">{r.sections.applicationArchitecture}</p>
                </div>
              )}

              {activeTab === "tech" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-sans flex items-center gap-1">
                    Technology Architecture
                  </h3>
                  <p className="whitespace-pre-wrap select-all">{r.sections.technologyArchitecture}</p>
                </div>
              )}

              {activeTab === "data" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-sans">Enterprise Data Architecture (Data Mesh Blueprint)</h3>
                  <p className="whitespace-pre-wrap select-all">{r.sections.dataArchitecture}</p>
                </div>
              )}

              {activeTab === "sec" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-sans">Zero-Trust Enterprise Security Design</h3>
                  <p className="whitespace-pre-wrap select-all">{r.sections.securityArchitecture}</p>
                </div>
              )}

              {activeTab === "otit" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-sans">Sovereign OT/IT convergence</h3>
                  <p className="whitespace-pre-wrap select-all">{r.sections.otItIntegration}</p>
                </div>
              )}

              {activeTab === "gaps" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-sans">Current State Assessment & Gap Analysis</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 select-all">
                    <div>
                      <h4 className="text-xs font-mono text-rose-400 uppercase mb-2">Current State (Tech Debt Log)</h4>
                      <p className="whitespace-pre-wrap text-slate-300">{r.sections.currentStateAssessment}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-cyan-400 uppercase mb-2">Transition Gap analysis</h4>
                      <p className="whitespace-pre-wrap text-slate-300">{r.sections.gapAnalysis}</p>
                    </div>
                  </div>

                  <div className="mt-4 border border-slate-800 p-4 rounded-xl bg-slate-950/40 select-all">
                    <h4 className="text-xs font-mono text-rose-400 uppercase mb-2">Core Transition Gaps Identified</h4>
                    <ol className="space-y-2 text-xs">
                      {r.gapsIdentified?.map((g, idx) => (
                        <li key={idx} className="flex gap-2 items-start text-slate-300">
                          <span className="text-rose-400 font-mono shrink-0">[{idx+1}]</span>
                          <span>{g}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {activeTab === "roadmap" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white font-sans">Strategic Phased Roadmap initiatives</h3>
                    <p className="whitespace-pre-wrap mt-1 text-slate-300 select-all">{r.sections.transformationRoadmap}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 select-all">
                    {r.roadmapPhases?.map((p, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-850">
                        <div className="flex justify-between items-center border-b border-slate-800/80 pb-2 mb-3">
                          <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase truncate max-w-40">{p.phase}</h4>
                          <span className="text-[10px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full">{p.timeline}</span>
                        </div>
                        <ul className="space-y-2 text-xs">
                          {p.tasks?.map((t, idx2) => (
                            <li key={idx2} className="flex items-start gap-1.5 text-slate-300">
                              <span className="text-cyan-400 font-mono shrink-0">◇</span>
                              <span className="leading-relaxed">{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[80vh] py-12 px-6 bg-slate-950 text-slate-100">
      <div className="max-w-6xl mx-auto space-y-8 select-none">
        
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-slate-800 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans">Saved Digital Assessments</h2>
            <p className="text-slate-400 text-sm mt-1 font-sans">
              Retrieve compliance records, download Markdown blueprint outlines, or secure shareable enterprise URLs.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by title or industry..."
              className="w-full bg-slate-900/60 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-10 py-2.5 text-xs text-white placeholder-slate-500 outline-none transition-all font-sans"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Listing of assessments */}
        {filteredReports.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-dashed border-slate-850">
            <FileText className="w-12 h-12 text-slate-600 mb-3" />
            <h4 className="text-sm font-semibold text-slate-400 font-mono uppercase tracking-wide">No Saved Assessments</h4>
            <p className="text-xs text-slate-500 mt-2 max-w-sm font-sans mx-auto">
              Ready to generate your first TOGAF ADM blueprint? Launch our cognitive AI Assessor engine to map your capabilities immediately.
            </p>
            <a
              href="#assess"
              className="mt-4 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-mono font-bold active:scale-[0.98] transition-all cursor-pointer"
            >
              LAUNCH AI ASSESSOR
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((r) => (
              <div
                key={r.id}
                className="glass-panel rounded-2xl p-6 border border-slate-800 hover:border-slate-700 bg-slate-900/30 flex flex-col justify-between hover:scale-102 transition-all duration-300 shadow group"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-indigo-950/20 pb-3 mb-4">
                    <span className="px-2.5 py-0.5 rounded bg-slate-950 inline-block border border-slate-800 text-[10px] font-mono text-cyan-400 uppercase tracking-wider truncate max-w-36">
                      {r.industry}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(r.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white min-h-12 group-hover:text-cyan-400 transition-colors font-sans line-clamp-2">
                    {r.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-3 select-all">
                    <div className="w-7 h-7 rounded-full border border-cyan-500/20 flex items-center justify-center bg-cyan-950/20 text-[10px] text-cyan-400 font-mono">
                      {r.score}%
                    </div>
                    <span className="text-[11px] text-slate-400 font-sans">Architecture Maturity Index</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between gap-2">
                  <button
                    onClick={() => deleteReport(r.id)}
                    className="p-2 text-slate-500 hover:text-rose-400 bg-slate-950/40 rounded-lg hover:bg-slate-900 border border-slate-850 transition-all cursor-pointer"
                    title="Remove Assessment"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setActiveReport(r)}
                    className="flex-1 py-1.5 bg-slate-900 text-xs font-mono text-cyan-400 rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-1 cursor-pointer border border-slate-850"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    REVIEW BLUEPRINT
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
