import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Route, Routes } from "react-router-dom";
import DashBoard from "../components/dashBoard/DashBoard";
import SignIn from "../components/signIn/SignIn";
import SignUp from "../components/signUp/SignUp";
import { selectCurrentUserEmail } from "../redux/slice/AuthSlice";

function RoutesData() {
  const isSignedIn = Boolean(useSelector(selectCurrentUserEmail));

  return (
    <Routes>
      <Route path="/" element={isSignedIn ? <DashBoard /> : <Navigate to="/signin" replace />} />
      <Route path="/signin" element={isSignedIn ? <Navigate to="/" replace /> : <SignIn />} />
      <Route path="/signup" element={isSignedIn ? <Navigate to="/" replace /> : <SignUp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default RoutesData;
