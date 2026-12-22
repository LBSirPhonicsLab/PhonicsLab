// Firebase Web App Configuration — lbsirphonicslab
// (Client-side Firebase Web config is safe to include in frontend code;
//  real security is enforced server-side by firestore.rules + Firebase Auth.)
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBrFsuoRFGUq2-K6Q-yA3zkJ9VMqCkyIu8",
  authDomain: "lbsirphonicslab.firebaseapp.com",
  projectId: "lbsirphonicslab",
  storageBucket: "lbsirphonicslab.firebasestorage.app",
  messagingSenderId: "787702782306",
  appId: "1:787702782306:web:95506fe8723055dd84743b",
  measurementId: "G-P2PMDH4PJN"
};

export const BOOTSTRAP_SUPER_ADMIN_EMAIL = "phonics.scert2026@gmail.com";

export const AVAILABLE_MODULES = [
  { id: "phonetics", label: "English Phonics Lab" },
  { id: "biodiversity", label: "Biodiversity India Hub" },
  { id: "udgam", label: "UDGAM Dashboard" }
];
