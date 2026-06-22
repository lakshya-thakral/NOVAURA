import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up
  async function signup(email, password, name) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update profile display name
    await updateProfile(user, { displayName: name });

    // Create a firestore document for user profile
    const userDocRef = doc(db, "users", user.uid);
    const initialProfile = {
      uid: user.uid,
      name: name,
      email: email,
      phone: "",
      address: {
        street: "",
        city: "",
        postalCode: "",
        country: ""
      },
      createdAt: new Date().toISOString()
    };
    await setDoc(userDocRef, initialProfile);
    setUserProfile(initialProfile);
    return userCredential;
  }

  // Log in
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // Log out
  function logout() {
    setUserProfile(null);
    return signOut(auth);
  }

  // Update user profile details
  async function updateProfileDetails(details) {
    if (!currentUser) return;
    const userDocRef = doc(db, "users", currentUser.uid);
    await updateDoc(userDocRef, details);
    
    // Refresh local user profile state
    const docSnap = await getDoc(userDocRef);
    if (docSnap.exists()) {
      setUserProfile(docSnap.data());
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch firestore profile
        const userDocRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          setUserProfile(docSnap.data());
        } else {
          // If profile doc doesn't exist for some reason, create it
          const profile = {
            uid: user.uid,
            name: user.displayName || "User",
            email: user.email,
            phone: "",
            address: {
              street: "",
              city: "",
              postalCode: "",
              country: ""
            },
            createdAt: new Date().toISOString()
          };
          await setDoc(userDocRef, profile);
          setUserProfile(profile);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout,
    updateProfileDetails,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
