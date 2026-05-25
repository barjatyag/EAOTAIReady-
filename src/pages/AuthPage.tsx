import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { ShieldAlert, Server, Mail, Lock, User, Briefcase, ChevronRight, CornerDownRight } from "lucide-react";

export default function AuthPage({ isSignUpDefault = false }: { isSignUpDefault?: boolean }) {
  const { authenticateFirebaseUser, createMockUser } = useApp();
  const [isSignUp, setIsSignUp] = useState(isSignUpDefault);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState("Enterprise Architect");
  const [authLoading, setAuthLoading] = useState(false);
  const [errorText, setErrorText] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");
    if (!email || !password) {
      setErrorText("Please fill in all standard credential parameters.");
      return;
    }
    if (isSignUp && !displayName) {
      setErrorText("Please enter your display name.");
      return;
    }

    setAuthLoading(true);
    try {
      await authenticateFirebaseUser(email, password, isSignUp, displayName, role);
    } catch (err: any) {
      setErrorText(err.message || "Failed to authenticate. Try offline demo below.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleDemoSignIn = () => {
    createMockUser(
      email || "architect@enterprise-corp.com",
      displayName || "Enterprise Director",
      role || "CIO"
    );
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center p-6 select-none bg-slate-950 overflow-hidden">
      {/* Background neon elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl animate-glow-1 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl animate-glow-2 pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Title logo branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-mono font-medium tracking-wide mb-3">
            <Server className="w-3.5 h-3.5 animate-pulse" />
            EAOT SECURE COGNITIVE SHIELD
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white font-sans">
            {isSignUp ? "Join EAOT Enterprise" : "Sign In to EAOT Platform"}
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            AI-Powered Enterprise Architecture & Strategic Intelligence
          </p>
        </div>

        {/* Auth Glass Card */}
        <div className="glass-panel p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
          {errorText && (
            <div className="mb-5 flex items-start gap-2.5 p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-300 text-xs font-mono">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorText}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <>
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-10 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all font-sans"
                      placeholder="e.g. Marcus Aurelius"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Professional Role</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                    <select
                      className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-10 py-2.5 text-sm text-white outline-none transition-all appearance-none cursor-pointer"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    >
                      <option value="Enterprise Architect">Enterprise Architect</option>
                      <option value="CIO">CIO / Tech Director</option>
                      <option value="Digital Transformation Leader">Digital Transformation Lead</option>
                      <option value="Consultant">Enterprise Strategy Consultant</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Business Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-10 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all font-sans"
                  placeholder="name@enterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Account Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500/50 rounded-xl px-10 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all font-mono"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full mt-2 relative overflow-hidden group py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-sans font-medium text-white flex items-center justify-center gap-1.5 hover:opacity-95 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/25"
            >
              {authLoading ? (
                <div className="w-4 h-4 rounded-full border-2 border-slate-300 border-t-cyan-500 animate-spin" />
              ) : isSignUp ? (
                "Create Strategic Account"
              ) : (
                "Sign In securely"
              )}
              {!authLoading && <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />}
            </button>
          </form>

          {/* Toggle mode */}
          <div className="mt-5 text-center">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorText("");
              }}
              className="text-xs text-slate-400 hover:text-cyan-400 transition-colors font-mono"
            >
              {isSignUp
                ? "Already have an account? Sign in indeed."
                : "Need cloud credentials? Request enterprise signup."}
            </button>
          </div>

          <div className="relative my-6 text-center select-none font-mono text-[10px] text-slate-600">
            <span className="relative z-10 px-3 bg-[#0d111c]">OR SANDBOX PLAYGROUND</span>
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-800/60" />
          </div>

          {/* Fallback local client credentials sandbox bypass */}
          <div className="p-4 rounded-xl border border-dashed border-cyan-500/20 bg-cyan-950/10">
            <p className="text-[11px] text-slate-400 leading-relaxed mb-3 font-sans">
              No cloud configuration? Launch in standalone workspace mode. No registration needed. All assessments will save dynamically in your offline local sandbox.
            </p>
            <button
              onClick={handleDemoSignIn}
              className="w-full py-2 border border-cyan-500/30 hover:bg-cyan-950/30 text-xs font-mono text-cyan-400 rounded-lg flex items-center justify-center gap-1.5 active:scale-[0.99] transition-all cursor-pointer"
            >
              <CornerDownRight className="w-3.5 h-3.5 animate-bounce" />
              Bypass with Sandbox Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
