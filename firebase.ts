import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
  apiKey: "AIzaSy...", // BURAYA KENDİ FIREBASE API KEYİNİZİ GİRİNİZ
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};

// Check if the config is still using placeholders
export const isFirebaseConfigured = firebaseConfig.apiKey !== "AIzaSy..." && firebaseConfig.projectId !== "YOUR_PROJECT_ID";

let app;
let auth: any;
let db: any;

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
} else {
  console.warn("⚠️ Firebase keys not configured. Running in Demo Mode with local storage.");
}

export { auth, db };
export default app;
