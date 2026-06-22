import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCyFsLL9C-q5YE3kuOvxNMj5xSSFAZ7SHY",
  authDomain: "ecom-app-23dh.firebaseapp.com",
  projectId: "ecom-app-23dh",
  storageBucket: "ecom-app-23dh.firebasestorage.app",
  messagingSenderId: "906271328161",
  appId: "1:906271328161:web:52f86929ed5e8b7e732de0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
