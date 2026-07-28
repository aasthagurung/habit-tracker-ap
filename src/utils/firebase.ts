import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClcmd7ejsTBaoDbl-fDU1ab_YOiKMKgIw",
  authDomain: "habittracker-5bae4.firebaseapp.com",
  projectId: "habittracker-5bae4",
  storageBucket: "habittracker-5bae4.firebasestorage.app",
  messagingSenderId: "651543715830",
  appId: "1:651543715830:web:b886a093b91036b2c031d7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);