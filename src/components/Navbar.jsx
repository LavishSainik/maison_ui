import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({ theme = "dark" }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isAbout = location.pathname === "/about";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  // Zoharet page has a CREAM hero at the top, so nav text must be dark there
  // until scrolled. About page has a dark hero, so nav stays cream.
  const isZoharetUnscrolled = !isAbout && !scrolled;

  const navBg = scrolled
    ? isAbout
      ? "bg-obsidian/95 backdrop-blur-md border-b border-gold/10"
      : "bg-[#0d0603]/90 backdrop-blur-md border-b border-gold/10"
    : "bg-transparent";

  const textColor = isZoharetUnscrolled ? "text-[#2a1a0a]" : "text-cream";

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${navBg}`}
      >
        <div className="flex items-center justify-between px-6 md:px-10 py-5">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start group">
            <span
              className={`font-cormorant font-light tracking-[0.35em] text-xs uppercase ${textColor} transition-colors duration-300`}
            >
              MAISON
            </span>
            <span
              className={`font-cormorant font-light tracking-[0.35em] text-[0.6rem] uppercase ${textColor} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
            >
              NO. 3
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`nav-link ${textColor} opacity-70 hover:opacity-100`}>
              Zoharet
            </Link>
            <Link to="/about" className={`nav-link ${textColor} opacity-70 hover:opacity-100`}>
              About
            </Link>
            <a href="#contact" className={`nav-link ${textColor} opacity-70 hover:opacity-100`}>
              Contact
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex flex-col gap-[5px] ${textColor} group`}
            aria-label="Menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[1px] bg-current transition-all duration-300"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              className="block w-4 h-[1px] bg-current transition-all duration-300"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[1px] bg-current transition-all duration-300"
            />
          </button>
        </div>
      </motion.nav>

      {/* Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-obsidian flex flex-col items-center justify-center"
          >
            {/* Decorative */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-gold/5 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold/5 pointer-events-none" />

            <div className="flex flex-col items-center gap-10">
              {[
                { label: "Zoharet", href: "/" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "#contact" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
                >
                  <Link
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-cormorant text-5xl md:text-7xl text-cream font-light italic hover:text-gold transition-colors duration-500 tracking-wide"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 font-sans text-cream/30 tracking-[0.3em] text-[0.6rem] uppercase"
            >
              Maison de créativité
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
