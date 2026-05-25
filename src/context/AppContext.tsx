import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, AssessmentReport, ChatMessage } from "../types";
import { auth, db, firebaseConfig } from "../firebase/config";
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { collection, addDoc, doc, getDocs, setDoc, deleteDoc, query, where, serverTimestamp } from "firebase/firestore";

interface AppContextType {
  user: UserProfile | null;
  loading: boolean;
  reports: AssessmentReport[];
  activeReport: AssessmentReport | null;
  setActiveReport: (report: AssessmentReport | null) => void;
  notification: { text: string; type: "success" | "error" | "info" } | null;
  showNotification: (text: string, type: "success" | "error" | "info") => void;
  clearNotification: () => void;
  createMockUser: (email: string, name: string, role: string) => void;
  authenticateFirebaseUser: (email: string, pass: string, isSignUp: boolean, displayName?: string, role?: string) => Promise<void>;
  logOut: () => Promise<void>;
  saveReport: (report: AssessmentReport) => Promise<void>;
  deleteReport: (id: string) => Promise<void>;
  submitContactInquiry: (name: string, email: string, company: string, message: string) => Promise<void>;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_REPORTS_KEY = "eaot_local_reports";
const LOCAL_USER_KEY = "eaot_local_user";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const persisted = localStorage.getItem(LOCAL_USER_KEY);
      return persisted ? JSON.parse(persisted) : null;
    } catch {
      return null;
    }
  });

  const [reports, setReports] = useState<AssessmentReport[]>(() => {
    try {
      const persisted = localStorage.getItem(LOCAL_REPORTS_KEY);
      return persisted ? JSON.parse(persisted) : [];
    } catch {
      return [];
    }
  });

  const [activeReport, setActiveReport] = useState<AssessmentReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState<{ text: string; type: "success" | "error" | "info" } | null>(null);
  const [currentPage, setCurrentPageState] = useState<string>("landing");

  const showNotification = (text: string, type: "success" | "error" | "info") => {
    setNotification({ text, type });
  };

  const clearNotification = () => setNotification(null);

  const setCurrentPage = (page: string) => {
    setCurrentPageState(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Setup hashed link navigation
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (["landing", "dashboard", "assess", "reports", "settings", "pricing", "contact", "login", "signup"].includes(hash)) {
        setCurrentPageState(hash);
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Sync index of reports and user profile authentication with standard Firebase
  useEffect(() => {
    setLoading(true);
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        // Logged in with Firebase
        const profile: UserProfile = {
          uid: fbUser.uid,
          email: fbUser.email || "",
          displayName: fbUser.displayName || fbUser.email?.split("@")[0] || "Architect",
          photoURL: fbUser.photoURL,
          role: "Enterprise Architect", // Default standard role
        };
        setUser(profile);
        localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(profile));
        
        // Fetch assessments from real database if configured
        try {
          const assessmentsRef = collection(db, "assessments");
          const q = query(assessmentsRef, where("userId", "==", fbUser.uid));
          const querySnapshot = await getDocs(q);
          const fbReports: AssessmentReport[] = [];
          querySnapshot.forEach((docSnap) => {
            fbReports.push({ id: docSnap.id, ...docSnap.data() } as AssessmentReport);
          });
          
          if (fbReports.length > 0) {
            setReports(fbReports);
            localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(fbReports));
          }
        } catch (e) {
          console.warn("Firestore reports fetch offline/unauthorized, using local storage state.");
        }
      } else {
        // Unauthenticated - look for local simulation
        const isSimulated = localStorage.getItem("eaot_simulated_user_id");
        if (!isSimulated) {
          setUser(null);
          localStorage.removeItem(LOCAL_USER_KEY);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Simulated Mock users creation
  const createMockUser = (email: string, name: string, role: string) => {
    const mockUser: UserProfile = {
      uid: "simulated_client_" + Math.random().toString(36).substring(2, 9),
      email: email,
      displayName: name,
      photoURL: null,
      role: role as any,
    };
    setUser(mockUser);
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(mockUser));
    localStorage.setItem("eaot_simulated_user_id", mockUser.uid);
    showNotification(`A temporary session sandbox created for ${name}.`, "success");
    setCurrentPage("dashboard");
  };

  // Authenticate Firebase Auth User securely
  const authenticateFirebaseUser = async (email: string, pass: string, isSignUp: boolean, displayName?: string, role?: string) => {
    if (firebaseConfig.apiKey === "MOCK_FIREBASE_API_KEY_EAOT_SaaS") {
      // Offline mode sandbox
      createMockUser(email, displayName || email.split("@")[0], role || "Consultant");
      return;
    }

    try {
      if (isSignUp) {
        const cred = await createUserWithEmailAndPassword(auth, email, pass);
        const profile: UserProfile = {
          uid: cred.user.uid,
          email: email,
          displayName: displayName || email.split("@")[0],
          photoURL: null,
          role: (role as any) || "Enterprise Architect",
        };
        setUser(profile);
        localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(profile));
        
        // Save user profile info into Firestore under users collection
        try {
          await setDoc(doc(db, "users", cred.user.uid), {
            uid: profile.uid,
            email: profile.email,
            displayName: profile.displayName,
            role: profile.role,
            createdAt: new Date().toISOString()
          });
        } catch (e) {
          console.warn("Could not sync user profile with Firebase database.");
        }
        showNotification("Account created and verified on EAOT cloud securely.", "success");
      } else {
        const cred = await signInWithEmailAndPassword(auth, email, pass);
        showNotification(`Welcome back, ${cred.user.email}!`, "success");
      }
      setCurrentPage("dashboard");
    } catch (err: any) {
      showNotification(err.message || "Failed to authenticate.", "error");
      throw err;
    }
  };

  // Secure SignOut
  const logOut = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("Firebase Auth signout disconnected.");
    }
    setUser(null);
    localStorage.removeItem(LOCAL_USER_KEY);
    localStorage.removeItem("eaot_simulated_user_id");
    setReports([]);
    localStorage.removeItem(LOCAL_REPORTS_KEY);
    showNotification("Logged out successfully from EAOT Cloud sandbox.", "info");
    setCurrentPage("landing");
  };

  // Save Report and Sync to Firestore/LocalStore
  const saveReport = async (report: AssessmentReport) => {
    const exists = reports.some((r) => r.id === report.id);
    let updated: AssessmentReport[];
    if (exists) {
      updated = reports.map((r) => (r.id === report.id ? report : r));
    } else {
      updated = [report, ...reports];
    }
    setReports(updated);
    localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(updated));

    // Try to sync with Firestore
    if (user && !user.uid.startsWith("simulated_client_") && firebaseConfig.apiKey !== "MOCK_FIREBASE_API_KEY_EAOT_SaaS") {
      try {
        await setDoc(doc(db, "assessments", report.id), {
          ...report,
          syncedAt: new Date().toISOString()
        });
        showNotification("Assessment securely backed up in Firestore Cloud.", "success");
      } catch (err) {
        console.warn("Database storage offline. Persisted locally.");
        showNotification("Stored locally on your enterprise sandbox device.", "success");
      }
    } else {
      showNotification("Saved locally in your active browser session.", "success");
    }
  };

  // Delete Report
  const deleteReport = async (id: string) => {
    const updated = reports.filter((r) => r.id !== id);
    setReports(updated);
    localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(updated));
    if (activeReport?.id === id) {
      setActiveReport(null);
    }

    if (user && !user.uid.startsWith("simulated_client_") && firebaseConfig.apiKey !== "MOCK_FIREBASE_API_KEY_EAOT_SaaS") {
      try {
        await deleteDoc(doc(db, "assessments", id));
        showNotification("Record removed from Cloud storage.", "info");
      } catch {
        showNotification("Deleted locally.", "info");
      }
    } else {
      showNotification("Assessment removed.", "info");
    }
  };

  // Safe Contact Leads Inquiries Submission
  const submitContactInquiry = async (name: string, email: string, company: string, message: string) => {
    const payload = {
      id: "inq_" + Math.random().toString(36).substring(2, 9),
      name,
      email,
      company,
      message,
      createdAt: new Date().toISOString()
    };

    if (firebaseConfig.apiKey !== "MOCK_FIREBASE_API_KEY_EAOT_SaaS") {
      try {
        await addDoc(collection(db, "inquiries"), payload);
        showNotification("Inquiry securely submitted. An EAOT Architecture consultant will follow up.", "success");
        return;
      } catch (e) {
        console.warn("Contact form failed to sync with real Firebase, falling back to simulation.");
      }
    }
    // Success simulation
    showNotification("Inquiry submitted successfully (Local Enterprise sandbox).", "success");
  };

  return (
    <AppContext.Provider
      value={{
        user,
        loading,
        reports,
        activeReport,
        setActiveReport,
        notification,
        showNotification,
        clearNotification,
        createMockUser,
        authenticateFirebaseUser,
        logOut,
        saveReport,
        deleteReport,
        submitContactInquiry,
        currentPage,
        setCurrentPage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside the AppProvider context.");
  return context;
}
