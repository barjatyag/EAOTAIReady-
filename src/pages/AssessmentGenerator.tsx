import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { AssessmentReport } from "../types";
import { Sparkles, Terminal, ShieldAlert, Cpu, Layers, HelpCircle, ChevronRight, Bookmark } from "lucide-react";

export default function AssessmentGenerator() {
  const { saveReport, showNotification, setCurrentPage, setActiveReport } = useApp();
  
  // States of inputs
  const [industry, setIndustry] = useState("Energy & Utilities");
  const [businessObjective, setBusinessObjective] = useState("Transition to a high-capacity smart grid ecosystem with real-time solar feed integrations and microgrid resilience.");
  const [problems, setProblems] = useState("Legacy SCADA setups failing concurrent telemetry streams, redundant synchronous API queries triggers timeout, high on-premises server hosting expenditure.");
  const [existingTech, setExistingTech] = useState("Legacy IBM mainframe registries, private local MySQL databases, disjointed REST aggregators.");
  const [cloudStrategy, setCloudStrategy] = useState("Hybrid cloud deployment using AWS Redshift and EKS container segments.");
  const [otItEnvironment, setOtItEnvironment] = useState("OPC-DA legacy field aggregators, isolated Honeywell SCADA networks, PLCs on physical ethernet loops.");
  const [securityConcerns, setSecurityConcerns] = useState("NIST SP 800-82 critical infrastructure posture, ISO 27001, end-to-end edge-to-cloud security barriers.");
  const [transformationGoals, setTransformationGoals] = useState("Mitigate infrastructure debt by 50%, align OT telemetry schemas, deploy real-time forecasting alerts.");
  const [architectureFramework, setArchitectureFramework] = useState("TOGAF ADM Framework");
  const [desiredOutput, setDesiredOutput] = useState("Complete phased roadmap outlining industrial edge secure buffers.");

  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [errorText, setErrorText] = useState("");

  const prefillSampleTemplate = () => {
    setIndustry("High-Tech Manufacturing");
    setBusinessObjective("Integrate computer-vision defect inspection loops directly into physical robotic assembly lines to target Zero Defect Manufacturing (ZDM).");
    setProblems("Local edge servers cannot keep up with high-framerate image ingestion, manual QA checks slows line speed, inconsistent tracking of telemetry indices.");
    setExistingTech("On-prem high-spec GPU workstations, legacy inventory client software, standard Modbus RTU telemetry.");
    setCloudStrategy("Azure IoT Edge with cloud-native data warehousing for long-term intelligence training.");
    setOtItEnvironment("IP cameras, Fanuc robotic controllers, Modbus TCP gateways.");
    setSecurityConcerns("Securing local edge devices, blocking external camera hijack risks, IEC 62443 cyber-safety protocols.");
    setTransformationGoals("Enable real-time defect alerts under 80ms, clean edge data pipelines, support remote firmware configuration.");
    setArchitectureFramework("TOGAF ADM ADAPTED");
    setDesiredOutput("Design secure edge ingestion pipelines & phased rollout roadmaps.");
    showNotification("Pre-filled assessment parameters with High-Tech Manufacturing sample.", "info");
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");
    setLoading(true);
    setActiveStep(1);

    const loaderPhrases = [
      "Initalizing Cognitive Architecture Core...",
      "Analyzing Current State Pain Points & Tech Debt...",
      "Establishing TOGAF ADM Baseline Reference alignments...",
      "Modeling Microservices Integration Matrix Gaps...",
      "Synthesizing Future State System Architectures...",
      "Formatting Enterprise Architecture Artifact Report..."
    ];

    // Stagger step animations
    const stepInterval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < loaderPhrases.length) return prev + 1;
        clearInterval(stepInterval);
        return prev;
      });
    }, 1800);

    try {
      const response = await fetch("/api/generate-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry,
          businessObjective,
          problems,
          existingTech,
          cloudStrategy,
          otItEnvironment,
          securityConcerns,
          transformationGoals,
          architectureFramework,
          desiredOutput,
        }),
      });

      if (!response.ok) {
        throw new Error("Enterprise model returned non-200. Check console or secrets settings.");
      }

      const reportData = await response.json();
      
      const newReport: AssessmentReport = {
        id: "eaot_rep_" + Math.random().toString(36).substring(2, 9),
        userId: "simulated_client_user", // Fallbacks if auth is missing
        title: reportData.title || `Transformation Blueprint - ${industry}`,
        industry,
        businessObjective,
        problems,
        existingTech,
        cloudStrategy,
        otItEnvironment,
        securityConcerns,
        transformationGoals,
        architectureFramework,
        desiredOutput,
        score: reportData.score || 72,
        riskLevel: reportData.riskLevel || "Medium",
        topCapabilities: reportData.topCapabilities || ["Telemetry Data Brokerage", "Zero-Trust Ingress Verification"],
        gapsIdentified: reportData.gapsIdentified || ["Incompatible legacy server setups failing concurrent analytics."],
        sections: reportData.sections,
        roadmapPhases: reportData.roadmapPhases,
        metrics: reportData.metrics || { maturityScore: 65, cloudReadiness: 70, securityPosture: 50, otItAlignment: 45 },
        createdAt: new Date().toISOString(),
      };

      await saveReport(newReport);
      clearInterval(stepInterval);
      setActiveReport(newReport);
      setCurrentPage("reports");
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "Cognitive server returned an execution failure. Verify variables.");
      clearInterval(stepInterval);
    } finally {
      setLoading(false);
      setActiveStep(0);
    }
  };

  return (
    <div className="relative min-h-[85vh] py-12 px-6 bg-slate-950 text-slate-100 select-none">
      <div className="max-w-4xl mx-auto relative z-10 select-none">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans flex items-center gap-2">
              <Sparkles className="w-7 h-7 text-cyan-400 animate-pulse" />
              Cognitive AI Assessment Generator
            </h2>
            <p className="text-slate-400 text-sm mt-1 font-sans">
              Enter strategic parameters to synthesize comprehensive compliance models and TOGAF layouts immediately.
            </p>
          </div>

          <button
            onClick={prefillSampleTemplate}
            disabled={loading}
            className="px-4 py-2 border border-cyan-500/30 hover:bg-cyan-950/20 text-cyan-400 rounded-xl text-xs font-mono active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
          >
            <Bookmark className="w-3.5 h-3.5" />
            LOAD PRESET TEMPLATE
          </button>
        </div>

        {/* Floating status loader window during AI thinking */}
        {loading && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-6 select-none">
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/30 animate-spin" />
                  <Cpu className="w-7 h-7 text-cyan-400 animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-white mt-4 font-sans">Synthesizing TOGAF Assessment Blueprint</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto font-sans leading-relaxed">
                  Analyzing architectural parameters through Gemini 3.5-Flash to outline structured transition mappings.
                </p>
              </div>

              {/* Progress Steps loader tracker */}
              <div className="space-y-3 font-mono text-[11px] bg-slate-950/80 p-4 rounded-xl border border-slate-850">
                {[
                  "Initialize Cognitive Core Analysis",
                  "Identify Current Gaps & Tech Debt",
                  "Formulate Zero-Trust Data Mesh models",
                  "Synthesize Phased Transformation Roadmaps",
                  "Render Report Layout Fields securely"
                ].map((step, idx) => {
                  const done = activeStep > idx;
                  const active = activeStep === idx;
                  return (
                    <div key={idx} className="flex items-center justify-between text-slate-300">
                      <span className={`${done ? "text-cyan-400 font-bold" : active ? "text-white list-decimal font-bold animate-pulse" : "text-slate-500"}`}>
                        [{idx + 1}] {step}
                      </span>
                      <span>
                        {done ? "COMPLETED" : active ? "WORKING..." : "PENDING"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {errorText && (
          <div className="mb-6 flex items-start gap-2.5 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs font-mono leading-relaxed">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">ASSESSMENT GENERATION ERROR:</span>
              <p className="text-slate-400 mt-1">{errorText}</p>
            </div>
          </div>
        )}

        {/* Input Form layout */}
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/40 p-8 rounded-2xl border border-slate-800 backdrop-blur-xl">
          
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Business Vertical/Industry</label>
            <input
              type="text"
              required
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans"
              placeholder="e.g. Energy, High-Tech Manufacturing, Banking"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Architectural Framework</label>
            <input
              type="text"
              required
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans"
              placeholder="e.g. TOGAF ADM, DoDAF, FEAF"
              value={architectureFramework}
              onChange={(e) => setArchitectureFramework(e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Core Strategic Business Objective *</label>
            <textarea
              required
              rows={2}
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans leading-relaxed resize-none"
              placeholder="What are the main target outcomes the leadership wants to establish?"
              value={businessObjective}
              onChange={(e) => setBusinessObjective(e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Current State Pain Points & Technical Debt *</label>
            <textarea
              required
              rows={2}
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans leading-relaxed resize-none"
              placeholder="What legay constraints, integration blockages, or high operating failures exist?"
              value={problems}
              onChange={(e) => setProblems(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Active application/tech registries</label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans"
              placeholder="e.g. Oracle dB, Salesforce CRM, custom SOAP endpoints"
              value={existingTech}
              onChange={(e) => setExistingTech(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Target Cloud Hosting Model</label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans"
              placeholder="e.g. Azure Hybrid cloud, private Redhat OpenShift"
              value={cloudStrategy}
              onChange={(e) => setCloudStrategy(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">OT & Edge Field Infrastructure</label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans"
              placeholder="e.g. local SCADA gateway protocols, Modbus, OPC-UA"
              value={otItEnvironment}
              onChange={(e) => setOtItEnvironment(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Compliance & Cyber-Security constraints</label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans"
              placeholder="e.g. NIST, HIPAA, ISO 27001, critical safety zone isolations"
              value={securityConcerns}
              onChange={(e) => setSecurityConcerns(e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Corporate Digital Transformation Goals</label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans"
              placeholder="e.g. migrate 80% of registries to containers, real-time telemetry indexing"
              value={transformationGoals}
              onChange={(e) => setTransformationGoals(e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Scope of desired output deliverable</label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none transition-all font-sans"
              placeholder="e.g. complete target data-mesh architectures with phased migration roadmap"
              value={desiredOutput}
              onChange={(e) => setDesiredOutput(e.target.value)}
            />
          </div>

          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full relative overflow-hidden group py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-sans font-semibold text-slate-950 uppercase tracking-wider flex items-center justify-center gap-1.5 hover:opacity-95 active:scale-[0.99] transition-all disabled:opacity-40 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <Sparkles className="w-4 h-4" />
              Synthesize EAOT Cognitive Assessment
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
