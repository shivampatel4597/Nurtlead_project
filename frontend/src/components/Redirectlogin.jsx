import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const Redirectlogin = ({ children }) => {
  const { user } = useSelector((state) => state.auth);

  if (user) {
    // console.log("user found finally")
    // already logged in → redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }
  console.log("not logged in", user)
  return children;
};

export default Redirectlogin
