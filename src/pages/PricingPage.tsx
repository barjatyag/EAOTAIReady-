import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Check, ShieldCheck, Zap, Server, Terminal, AlertTriangle, Cpu } from "lucide-react";

export default function PricingPage() {
  const { user, showNotification } = useApp();
  const [selectedPeriod, setSelectedPeriod] = useState<"monthly" | "annually">("annually");
  const [activeCheckoutPlan, setActiveCheckoutPlan] = useState<string | null>(null);

  const plans = [
    {
      id: "professional",
      name: "Strategy Consultant",
      price: selectedPeriod === "monthly" ? "129" : "99",
      description: "Ideal for individual enterprise consultants and automation advisors.",
      features: [
        "Unrestricted AI Architecture Assistant queries",
        "Generate up to 15 TOGAF metrics reports monthly",
        "Business Capability Heatmap mappings",
        "OT/IT protocol recommendations",
        "Standard Export to PDF & Markdown",
        "Online cloud backup secure sandbox"
      ],
      tagline: "Unleash AI architecture insights",
      popular: false
    },
    {
      id: "corporate",
      name: "Enterprise Platform",
      price: selectedPeriod === "monthly" ? "499" : "399",
      description: "Tailored for digital transformation teams and mid-sized enterprises.",
      features: [
        "Everything in Strategy Consultant tier",
        "Infinite Architecture Assessment reports",
        "Collaborative multi-user team dashboard",
        "Real-time Enterprise Architecture Co-pilot",
        "Custom compliance framework alignment (DoDAF, FEAF)",
        "Priority 2.5-Flash model custom context allocation",
        "24/7 dedicated advisory SLA priority",
        "Stripe / Razorpay corporate auto-invoicing"
      ],
      tagline: "Optimized for collaborative transformation",
      popular: true
    },
    {
      id: "unlimited",
      name: "Global Sovereign",
      price: "Custom",
      description: "For digital transformations across global manufacturing or sovereign critical infrastructure.",
      features: [
        "Dedicated isolated private model nodes",
        "On-prem private cloud virtual network installation",
        "Active directory & corporate SAML SSO integration",
        "Custom trained model layers on physical blueprints",
        "Zero-Trust industrial OT safety audits",
        "Sovereign data hosting options locally"
      ],
      tagline: "Total sovereign data assurance",
      popular: false
    }
  ];

  const handleCheckoutMock = (planId: string, planName: string) => {
    setActiveCheckoutPlan(planId);
    showNotification(`Initializing secure checkout portal for ${planName} Plan...`, "info");
    
    // Simulate payment gateways loading
    setTimeout(() => {
      showNotification(`Simulation: Upgraded successfully to ${planName}! (Stripe/Razorpay hooks ready)`, "success");
      setActiveCheckoutPlan(null);
    }, 2000);
  };

  return (
    <div className="relative min-h-[80vh] py-16 px-6 bg-slate-950 text-slate-100 select-none">
      {/* Glow shapes */}
      <div className="absolute top-[20%] left-[10%] w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-mono font-medium mb-3 uppercase tracking-wider">
            <Cpu className="w-3 h-3 text-cyan-400 animate-spin" />
            EAOT SUBSCRIPTION PROTOCOLS
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl font-sans">
            Transparent, Enterprise-Scale Pricing
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-base font-sans">
            Build target architectures, align global OT environments, and generate comprehensive compliance reports securely. Cancel or alter plans at any cycle.
          </p>

          {/* Monthly/Annually Slider */}
          <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800 mt-8">
            <button
              onClick={() => setSelectedPeriod("monthly")}
              className={`px-4 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer ${
                selectedPeriod === "monthly" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
              }`}
            >
              BILL MONTHLY
            </button>
            <button
              onClick={() => setSelectedPeriod("annually")}
              className={`px-4 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                selectedPeriod === "annually" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
              }`}
            >
              BILL ANNUALLY
              <span className="bg-slate-950 text-cyan-400 text-[9px] font-mono px-1.5 py-0.5 rounded border border-cyan-400/20">SAVE 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 backdrop-blur-xl border flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? "bg-slate-900/60 border-cyan-500 shadow-2xl shadow-cyan-500/10 scale-102"
                  : "bg-slate-900/30 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-500 text-slate-950 font-mono text-[9px] font-bold tracking-widest uppercase shadow shadow-cyan-500/30">
                  RECOMMENDED TIER
                </span>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white font-sans">{plan.name}</h3>
                  {plan.id === "corporate" ? (
                    <Zap className="w-5 h-5 text-cyan-400" />
                  ) : plan.id === "unlimited" ? (
                    <Server className="w-5 h-5 text-blue-400" />
                  ) : null}
                </div>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed min-h-12 font-sans">{plan.description}</p>

                {/* Price Display */}
                <div className="mt-6 flex items-baseline gap-1 select-all">
                  {plan.price !== "Custom" ? (
                    <>
                      <span className="text-4xl font-extrabold text-white font-sans">${plan.price}</span>
                      <span className="text-slate-500 font-mono text-xs">/ {selectedPeriod === "monthly" ? "MO" : "YR"}</span>
                    </>
                  ) : (
                    <span className="text-4xl font-extrabold text-white font-sans">Enterprise</span>
                  )}
                </div>
                <p className="text-[10px] text-cyan-400 font-mono mt-2 mt-1 uppercase tracking-wide">{plan.tagline}</p>

                <div className="absolute left-6 right-6 h-[1px] bg-slate-800/80 my-5" />

                {/* Features list */}
                <ul className="mt-12 space-y-3">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="font-sans leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action checkout button */}
              <div className="mt-8">
                {plan.price !== "Custom" ? (
                  <button
                    disabled={activeCheckoutPlan !== null}
                    onClick={() => handleCheckoutMock(plan.id, plan.name)}
                    className={`w-full py-3 rounded-xl font-sans font-medium text-center text-xs transition-all cursor-pointer ${
                      plan.popular
                        ? "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25 active:scale-[0.98]"
                        : "bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 active:scale-[0.98]"
                    }`}
                  >
                    {activeUuidLoader(activeCheckoutPlan, plan.id, "Activate Subscription")}
                  </button>
                ) : (
                  <a
                    href="#contact"
                    className="w-full block py-3 rounded-xl font-sans font-medium text-center text-xs bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Contact Enterprise Advisory
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Integration Architecture notes block */}
        <div className="mt-16 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 max-w-4xl mx-auto">
          <div className="flex items-start gap-3">
            <Terminal className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-white font-mono flex items-center gap-1.5">
                Stripe & Razorpay Integration Schemas Ready
              </h4>
              <p className="text-xs text-slate-400 mt-1 lines-relaxed font-sans leading-relaxed">
                EAOT Enterprise comes pre-architected with safe interface endpoints to mount your online payment loops instantly. Dynamic billing status and licensing models check customer records securely against secure Firestore configurations, maintaining strict transactional isolation by default.
              </p>
              <div className="mt-3 flex items-center gap-4 text-[10px] font-mono text-slate-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  STRIPE API WEBHOOK SECURED
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                  RAZORPAY ORDER VERIFICATION
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline helper to render loader if targeted
function activeUuidLoader(activeId: string | null, targetId: string, label: string) {
  if (activeId === targetId) {
    return (
      <div className="flex items-center justify-center gap-1.5">
        <span className="w-3 h-3 rounded-full border border-slate-300 border-t-cyan-500 animate-spin" />
        SECURE INGRESS LOADING...
      </div>
    );
  }
  return label;
}
