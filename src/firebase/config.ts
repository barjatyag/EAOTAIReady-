import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDocFromServer } from "firebase/firestore";
export { firebaseConfig };
import firebaseConfig from "../firebase-applet-config.json";

// Initialize Firebase Core Safely
const isMockConfig = firebaseConfig.apiKey === "MOCK_FIREBASE_API_KEY_EAOT_SaaS";

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || "(default)");
export const auth = getAuth(app);

// Test Firestore database connection on boot as mandated
async function testConnection() {
  if (isMockConfig) {
    console.warn("[EAOT Firebase] Operating under Local Dev Mode with fallback mock simulation.");
    return;
  }
  try {
    await getDocFromServer(doc(db, "test", "connection"));
    console.log("[EAOT Firebase] Securely connected to Firestore successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("[EAOT Firebase] offline detected. Verify network and configuration.");
    }
  }
}

testConnection();

// ==========================================
// MANDATED FIRESTORE ERROR HANDLING STANDARD
// ==========================================
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error("Firestore Core Error Triggered: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
