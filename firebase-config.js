import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";

import { getFirestore } from
    "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCncCf8ihKAg3IgCXp8XqvU9yIqBZe9lPY",
  authDomain: "rasa-piya.firebaseapp.com",
  projectId: "rasa-piya",
  storageBucket: "rasa-piya.firebasestorage.app",
  messagingSenderId: "183477358428",
  appId: "1:183477358428:web:73d4a73b045ffa893ebb99"
};
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("Rasa Piya Firebase connected!");