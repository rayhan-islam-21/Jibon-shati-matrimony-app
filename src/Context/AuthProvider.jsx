import React, { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from "firebase/auth";
import auth from "../Firebase/FIrebase.config";
import useAxiosSecret from "../Hooks/useAxiosSecret";

const AuthProvider = ({ children }) => {
  const provider = new GoogleAuthProvider();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const axiosSecure = useAxiosSecret();

  // 🔐 Auth Functions
  const createUserwithEmailPass = (email, pass) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, pass);
  };

  const signInWithEmail = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signUpwithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, provider);
  };

  const logOut = () => {
    return signOut(auth);
  };

  const updateUser =(name,url)=>{
    return updateProfile(auth.currentUser,{
      displayName:name,
      photoURL:url
    })
  }

  useEffect(() => {
  const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser);
    setLoading(false);

    if (currentUser) {
      try {
        const res = await axiosSecure.get(`/users/${currentUser.email}`);
        const existingUser = res.data;
        if (!existingUser) {
          const newUser = {
            name: currentUser.displayName,
            email: currentUser.email,
            photo: currentUser.photoURL,
            role: "user",
          };
          await axiosSecure.put(`/users/${currentUser.email}`, newUser);
        }

      } catch (err) {
        console.error("User save check failed:", err.message);
      }
    }
  });

  return () => unSubscribe();
}, [axiosSecure]);


  const userInfo = {
    createUserwithEmailPass,
    signInWithEmail,
    signUpwithGoogle,
    logOut,
    user,
    loading,
    updateUser
  };

  return (
    <AuthContext.Provider value={userInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
