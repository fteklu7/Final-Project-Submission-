import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import "./App.css";

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Orthodox from "./pages/Orthodox";
import Stories from "./pages/Stories";
import Contact from "./pages/Contact";
import NoPage from "./pages/NoPage";

// App holds all the routes. Layout wraps every page so the
// Navbar and Footer show up no matter which route is active.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="orthodox" element={<Orthodox />} />
          <Route path="stories" element={<Stories />} />
          <Route path="contact" element={<Contact />} />
          {/* anything else goes to the 404 page */}
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
