import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ZoharetPage from "./pages/ZoharetPage";
import MaisonAboutPage from "./pages/MaisonAboutPage";
import "./index.css";

// Custom cursor
function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [follower, setFollower] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setTimeout(() => setFollower({ x: e.clientX, y: e.clientY }), 80);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      <div
        className="custom-cursor hidden md:block"
        style={{ left: pos.x - 4, top: pos.y - 4 }}
      />
      <div
        className="cursor-follower hidden md:block"
        style={{ left: follower.x - 16, top: follower.y - 16 }}
      />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="grain-overlay">
        <CustomCursor />
        <Routes>
          <Route path="/" element={<ZoharetPage />} />
          <Route path="/about" element={<MaisonAboutPage />} />
        </Routes>
      </div>
    </Router>
  );
}
