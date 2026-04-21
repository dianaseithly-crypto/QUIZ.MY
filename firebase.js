// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// 🔴 REPLACE WITH YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_ID",
  appId: "YOUR_APP_ID"
};

// Init
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Export functions
export async function saveScore(data) {
  try {
    await addDoc(collection(db, "leaderboard"), data);
  } catch (e) {
    console.error("Error saving score:", e);
  }
}

export async function getLeaderboard() {
  let result = [];
  const querySnapshot = await getDocs(collection(db, "leaderboard"));
  querySnapshot.forEach(doc => {
    result.push(doc.data());
  });
  return result;
}