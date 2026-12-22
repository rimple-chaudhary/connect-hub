import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./common.scss";
import RoutesData from "./routes/Routes";

function App() {
  return (
    <>
      <RoutesData />
      <ToastContainer
        theme="colored"
        position="bottom-right"
        autoClose={3000}
        hideProgressBar
        newestOnTop
      />
    </>
  );
}

export default App;
