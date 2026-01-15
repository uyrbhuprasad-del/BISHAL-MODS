// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAo2V1fHm7zZfgWJ5ps2IrGoGO-Hq2qEKo",
  authDomain: "bisahlmods.firebaseapp.com",
  databaseURL: "https://bisahlmods-default-rtdb.firebaseio.com",
  projectId: "bisahlmods",
  storageBucket: "bisahlmods.firebasestorage.app",
  messagingSenderId: "364214638445",
  appId: "1:364214638445:web:e2866ff18c1342bf36ac64",
  measurementId: "G-LPNC711Y1B
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };