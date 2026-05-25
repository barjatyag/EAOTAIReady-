import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Mail, Phone, MapPin, Building, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const { submitContactInquiry } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitting(true);
    try {
      await submitContactInquiry(name, email, company, message);
      setSubmitted(true);
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-[80vh] py-16 px-6 bg-slate-950 text-slate-100">
      {/* Dynamic Background decor */}
      <div className="absolute top-1/4 right-[2%] w-80 h-80 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-[2%] w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 select-none">
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1 font-mono text-xs font-semibold text-cyan-400 bg-cyan-950/30 border border-cyan-500/20 rounded-full mb-3 uppercase tracking-wide">
            ENTERPRISE CONSULTATIONS
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl font-sans">
            Connect with EAOT Specialist
          </h2>
          <p className="mt-4 text-base text-slate-400 max-w-2xl mx-auto font-sans">
            Ready to scale up architectural governance or request specific OT/IT alignment modeling workshops? Our transformation leaders are ready to orchestrate your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mt-12 bg-slate-900/40 rounded-3xl border border-slate-800 p-8 lg:p-12 backdrop-blur-xl">
          {/* Info Panels columns (2 of 5) */}
          <div className="lg:col-span-2 space-y-8 lg:pr-8 lg:border-r lg:border-slate-800">
            <div>
              <h3 className="text-xl font-bold text-white font-sans">Corporate Headquarters</h3>
              <p className="mt-2 text-sm text-slate-400 font-sans leading-relaxed">
                Connect with our advisory divisions regarding tailored model configurations, enterprise license parameters, or private clouds.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800/40">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase">Architecture Desk</h4>
                  <p className="text-sm text-slate-200 mt-0.5 font-mono">architecture@eaot-platform.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800/40">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase">Advisory Call Desk</h4>
                  <p className="text-sm text-slate-200 mt-0.5 font-sans">+1 (555) 392-ARCH (2724)</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800/40">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase">Innovation Hub</h4>
                  <p className="text-sm text-slate-200 mt-0.5 font-sans">
                    Sector 4, Infinite Loop Way<br />
                    Cloud City, SF 94103
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-cyan-500/10 bg-gradient-to-br from-cyan-950/20 to-slate-900/40">
              <h4 className="text-xs font-mono text-white flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-cyan-400" />
                PARTNER SUBSIDIARIES
              </h4>
              <p className="text-slate-400 text-xs mt-1.5 leading-relaxed font-sans">
                Registered consulting firms can apply to our Certified Partner network to orchestrate TOGAF alignment reports for clients.
              </p>
            </div>
          </div>

          {/* Form Columns (3 of 5) */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-cyan-950/20 border border-cyan-500/20 rounded-2xl">
                <CheckCircle2 className="w-16 h-16 text-cyan-400 mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-white font-sans">Strategic Lead Generated</h3>
                <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto font-sans leading-relaxed">
                  We have committed your inquiry parameters to our client advisory database. A lead Enterprise Architect will verify your operational specifics and connect shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 rounded-xl text-xs font-mono text-cyan-400 border border-slate-700 transition-all cursor-pointer"
                >
                  Submit Secondary Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Enterprise Contact Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all font-sans"
                      placeholder="e.g. Helena Vance"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Business Email Address *</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all font-sans"
                      placeholder="helena.vance@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Organization Name</label>
                  <input
                    type="text"
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all font-sans"
                    placeholder="e.g. Sterling Industrial Group"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Operational Inefficiencies & Message *</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all font-sans leading-relaxed resize-none"
                    placeholder="Describe your current technological challenges, operational concerns, frameworks of interest, or advisory demands..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full relative overflow-hidden py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-sans font-medium text-white flex items-center justify-center gap-1.5 hover:opacity-95 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-cyan-500/10"
                >
                  {submitting ? (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 border-t-cyan-500 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Dispatch Advisor Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
