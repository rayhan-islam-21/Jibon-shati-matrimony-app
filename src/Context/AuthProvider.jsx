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
import axios from "axios";

const AuthProvider = ({ children }) => {
  const provider = new GoogleAuthProvider();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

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
    if(currentUser?.email){
      const userData = {email : currentUser.email};
      axios.post('http://localhost:3000/jwt',userData,{
        withCredentials:true
      }
      )
      .then(res=>{
        console.log(res.data)
      })
      .catch(err=>console.log(err))
    }
  });

  return () => unSubscribe();
}, []);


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
