import { AppProvider, useApp } from "./context/AppContext";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import AssessmentGenerator from "./pages/AssessmentGenerator";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import PricingPage from "./pages/PricingPage";
import ContactPage from "./pages/ContactPage";
import WhatsAppButton from "./components/WhatsAppButton";
import { 
  Building2, Sparkles, LayoutDashboard, FileText, Settings, Key, 
  HelpCircle, LogOut, ShieldCheck, Mail, AlertTriangle, Menu, X, UserCheck 
} from "lucide-react";
import { useState, useEffect } from "react";

function AppContent() {
  const { user, currentPage, setCurrentPage, notification, clearNotification } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-dismiss notifications banner safely after 6 seconds
  useEffect(() => {
    if (notification) {
      const t = setTimeout(() => {
        clearNotification();
      }, 6000);
      return () => clearTimeout(t);
    }
  }, [notification]);

  const navLinks = [
    { id: "landing", label: "Overview" },
    { id: "dashboard", label: "Dashboard", protected: true },
    { id: "assess", label: "AI Assessor", protected: true },
    { id: "reports", label: "Saved Blueprints", protected: true },
    { id: "pricing", label: "Licensing" },
    { id: "contact", label: "Contact Consultant" },
    { id: "settings", label: "System Config", protected: true }
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 relative">
      
      {/* Dynamic Header Navbar */}
      <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 select-none">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo Branding Icon */}
          <div 
            onClick={() => handleNavClick("landing")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-base font-sans shadow shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              EA
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-widest text-white block uppercase font-sans">
                EAOT <span className="text-cyan-400">AI</span>
              </span>
              <span className="text-[9px] font-mono text-slate-500 tracking-wider">ENTERPRISE PLATFORM</span>
            </div>
          </div>

          {/* Nav Items Desktop panel */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              // Hide protected tabs if unauthenticated
              if (link.protected && !user) return null;
              
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer ${
                    active 
                      ? "bg-slate-900 text-cyan-400 font-semibold border-b border-cyan-500/40" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* User action capsules */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div 
                onClick={() => handleNavClick("settings")}
                className="flex items-center gap-2 p-1.5 px-3 bg-slate-900/40 hover:bg-slate-900 rounded-xl border border-slate-850 cursor-pointer text-xs font-mono text-cyan-400 font-medium active:scale-[0.98] transition-all"
                title="Manage Admin Profile"
              >
                <UserCheck className="w-4 h-4 text-cyan-400" />
                <span>ACTIVE: {user.displayName}</span>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => handleNavClick("login")}
                  className="px-4 py-1.5 border border-slate-800 hover:border-slate-700 rounded-xl text-xs font-mono text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  LOG IN
                </button>
                <button
                  onClick={() => handleNavClick("signup")}
                  className="px-4 py-1.5 bg-cyan-500 hover:bg-cyan-400 rounded-xl text-xs font-mono text-slate-950 font-bold active:scale-[0.98] transition-all cursor-pointer shadow-md shadow-cyan-500/10"
                >
                  SIGN UP
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburguer trigger */}
          <button
            title="Toggle Menu Options"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 lg:hidden text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu collapsible */}
        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-[#090d16] border-b border-slate-900 shadow-2xl z-50 p-6 flex flex-col gap-4">
            {navLinks.map((link) => {
              if (link.protected && !user) return null;
              
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`py-2 text-sm text-left font-medium rounded transition-all cursor-pointer ${
                    active ? "text-cyan-400 font-bold pl-2 border-l-2 border-cyan-400" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            <div className="absolute left-6 right-6 h-[1px] bg-slate-800 my-2" />

            {user ? (
              <div className="flex justify-between items-center text-xs text-slate-400 pt-2 font-mono">
                <span>Logged as: <strong>{user.displayName}</strong></span>
                <button
                  onClick={() => handleNavClick("settings")}
                  className="text-cyan-400 hover:underline"
                >
                  System Config
                </button>
              </div>
            ) : (
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => handleNavClick("login")}
                  className="flex-1 py-2 border border-slate-800 text-xs font-mono text-slate-400 rounded-lg text-center cursor-pointer"
                >
                  LOG IN
                </button>
                <button
                  onClick={() => handleNavClick("signup")}
                  className="flex-1 py-2 bg-cyan-500 text-slate-950 font-mono font-bold text-xs rounded-lg text-center cursor-pointer"
                >
                  SIGN UP
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Floating notifications banner overlay */}
      {notification && (
        <div 
          className="fixed top-20 right-6 z-50 flex items-start gap-3 max-w-sm p-4 rounded-xl shadow-2xl select-none animate-bounce border text-xs"
          style={{
            background: notification.type === "success" ? "rgba(6, 78, 59, 0.95)" : notification.type === "error" ? "rgba(153, 27, 27, 0.95)" : "rgba(30, 41, 59, 0.95)",
            border: notification.type === "success" ? "1px solid rgba(16, 185, 129, 0.3)" : notification.type === "error" ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid rgba(148, 163, 184, 0.3)",
            color: notification.type === "success" ? "#a7f3d0" : notification.type === "error" ? "#fecaca" : "#f1f5f9"
          }}
        >
          <div className="flex-1 font-sans leading-relaxed select-all">
            {notification.text}
          </div>
          <button 
            onClick={clearNotification}
            className="p-0.5 hover:bg-slate-950/20 rounded cursor-pointer"
            title="Dismiss Message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Router Main content body switch (protected route guards built in) */}
      <main className="flex-1">
        
        {currentPage === "landing" && <LandingPage />}
        
        {currentPage === "login" && <AuthPage isSignUpDefault={false} />}
        {currentPage === "signup" && <AuthPage isSignUpDefault={true} />}
        
        {currentPage === "dashboard" && (
          user ? <DashboardPage /> : <LoginPagePrompt />
        )}
        
        {currentPage === "assess" && (
          user ? <AssessmentGenerator /> : <LoginPagePrompt />
        )}
        
        {currentPage === "reports" && (
          user ? <ReportsPage /> : <LoginPagePrompt />
        )}
        
        {currentPage === "settings" && (
          user ? <SettingsPage /> : <LoginPagePrompt />
        )}

        {currentPage === "pricing" && <PricingPage />}
        
        {currentPage === "contact" && <ContactPage />}

      </main>

      {/* Floating specialized WhatsApp consultation widget */}
      <WhatsAppButton />

      {/* Standard Enterprise footer */}
      <footer className="bg-slate-950 border-t border-slate-900 select-none">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-xs font-sans">
              EA
            </div>
            <span className="text-xs font-bold text-white uppercase font-sans">
              EAOT AI Platform
            </span>
          </div>

          <p className="text-[11px] font-mono text-slate-600 text-center md:text-left select-all">
            ISO/IEC 27001 SECURED • NIST COMPLIANT COMPLIANCE COGNITIVE CHIELD • © 2026 EAOT SAAS
          </p>

          <div className="flex gap-4 text-[10px] font-mono text-slate-500">
            <a href="#pricing" className="hover:text-cyan-400 transition-colors">LICENSES</a>
            <span>•</span>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">CONTACT CONSULTANT</a>
            <span>•</span>
            <a href="#settings" className="hover:text-cyan-400 transition-colors">METRICS CONFIG</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

// Security guard prompt if user tries to enter a restricted state without registering
function LoginPagePrompt() {
  const { setCurrentPage } = useApp();
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-slate-950 select-none">
      <div className="max-w-md w-full bg-slate-900/40 border border-slate-850 p-8 rounded-2xl text-center backdrop-blur-md">
        <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4 animate-bounce" />
        <h3 className="text-xl font-bold text-white font-sans">Secure Authorization Boundary</h3>
        <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans max-w-sm mx-auto">
          The requested system pane is restricted to authenticated transformation officers. Create or bypass credentials securely.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            onClick={() => setCurrentPage("signup")}
            className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 rounded-xl text-slate-950 text-xs font-mono font-bold tracking-wide active:scale-[0.98] transition-all cursor-pointer"
          >
            CREATE CLOUD ARCHITECT ACCOUNT
          </button>
          
          <button
            onClick={() => setCurrentPage("login")}
            className="w-full py-2.5 border border-slate-700 hover:bg-slate-800 text-xs font-mono text-slate-300 rounded-xl active:scale-[0.98] transition-all cursor-pointer"
          >
            AUTHENTICATE SANDBOX PLAYGROUND
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
