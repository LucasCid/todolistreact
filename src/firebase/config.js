import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
 apiKey: "AIzaSyBIqvQ4WckI0pfP5tTj1_T54YiJ2Tal674",
  authDomain: "web-app-e3897.firebaseapp.com",
  projectId: "web-app-e3897",
  storageBucket: "web-app-e3897.firebasestorage.app",
  messagingSenderId: "554155369597",
  appId: "1:554155369597:web:9f6458e8f79a86c3edfd14",
  measurementId: "G-V3EH7RM29R"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;