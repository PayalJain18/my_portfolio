// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";
import Thanks from "./components/Thanks"; 
import Connect from "./components/Connect";

import "./styles/About.css";
import "./styles/Journey.css";
import "./styles/Skills.css";
import "./styles/Projects.css";
import "./styles/Blogs.css";
import "./styles/Contact.css";
import "./styles/Chatbot.css";
import "./styles/Connect.css";
import "./styles/Thanks.css"; // NEW

function Portfolio() {
  return (
    <div className="App">
      {/* About Section */}
      <section id="about">
        <About />
      </section>

      {/* Journey Section */}
      <section id="journey">
        <Journey />
      </section>

      {/* Skills Section */}
      <section id="skills">
        <Skills />
      </section>

      {/* Projects Section */}
      <section id="projects">
        <Projects />
      </section>

      {/* Blogs Section */}
      <section id="blogs">
        <Blogs />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>

      {/* Floating AI Chatbot */}
      <Chatbot />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/thanks" element={<ThanksRedirect />} />
      </Routes>
    </Router>
  );
}

// 🎯 Redirect component to auto-scroll to #about after 2 seconds
function ThanksRedirect() {
  const location = useLocation();

  React.useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = "/#about"; // Go back to homepage section
    }, 2000);
    return () => clearTimeout(timer);
  }, [location]);

  return <Thanks />;
}