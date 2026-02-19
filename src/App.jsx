import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AboutUs from "./components/AboutUs";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes
          path="/"
          element={
            <>
              <Home />
           
              <AboutUs />
              <Products/>
              <Services />
              <Contact />
            </>
          }
        />
    </Router>
  );
}

export default App;
