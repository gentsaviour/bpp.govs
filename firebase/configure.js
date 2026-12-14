import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAHlR6rYhVx8Gdxa6YJo54toJQxEaqlxt8",
  authDomain: "federal-90c3a.firebaseapp.com",
  projectId: "federal-90c3a",
  storageBucket: "federal-90c3a.firebasestorage.app",
  messagingSenderId: "549729528874",
  appId: "1:549729528874:web:2ce6ff1ea99295497da753",
  measurementId: "G-95Z94E2Y4S"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
