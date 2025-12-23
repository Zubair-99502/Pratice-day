import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";
import profile from "./assets/profile.jpg";
// Sahi path yahan hai
// import baber from "./assets/baber.png";

import baber from "./assets/baber.png";

function App() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("darkMode") === "true" || false;
  });
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    localStorage.setItem("darkMode", dark);
  }, [dark]);

  const handleNavClick = () => {
    setMenu(false);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      {/* Navbar */}
      <header className="navbar">
        {/* Yahan baber image logo ban kar show hogi */}
        <img src={baber} alt="Logo" className="logo-image" style={{ width: "50px", height: "auto" }} />

        <nav className={menu ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={handleNavClick}>
            Home
          </a>
          <a href="#about" onClick={handleNavClick}>
            About
          </a>
          <a href="#contact" onClick={handleNavClick}>
            Contact
          </a>
        </nav>

        <div className="nav-actions">
          <button
            className="toggle"
            aria-label="Toggle dark mode"
            onClick={() => setDark(!dark)}
          >
            {dark ? "☀️" : "🌙"}
          </button>
          <button
            className="hamburger"
            aria-label="Toggle menu"
            onClick={() => setMenu(!menu)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Muhammad Zubair</h1>
          <p>Frontend Developer | React</p>

          <div className="info">
            <span>📞 03030535615</span>
            <span>📧 Zubairhaneef482@gmail.com</span>
          </div>
        </motion.div>

        <motion.img
          src={profile}
          alt="Zubair"
          className="profile"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <p>
          I build modern, responsive web interfaces using React and Vite.
          This portfolio shows clean UI, animations, and mobile-friendly layouts.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">© 2025 Zubair.dev</footer>
    </div>
  );
}

export default App;