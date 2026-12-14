import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from "./Page/LandingPage/Landing";
import Signup from "./Components/Signup";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="" />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
