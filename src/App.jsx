import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

// ✅ Correct import of ThemeProvider (named import)
import { ThemeProvider } from "./components/context/ThemeContext";

// Components
import Navbar from "./components/Navbar";
import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";
import Thanks from "./components/Thanks";
import Connect from "./components/Connect";
import Footer from "./components/Footer";

// 🎯 Inner portfolio layout
function Portfolio() {
  return (
    <>
      <Navbar />
      <div className="App">
        <section id="about">
          <About />
        </section>

        <section id="journey">
          <Journey />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="blogs">
          <Blogs />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <Chatbot />
      </div>

      <Footer />
    </>
  );
}

// 🎯 Auto redirect after 2 seconds from /thanks using useNavigate
function ThanksRedirect() {
  const navigate = useNavigate();

  React.useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/#about"); // SPA style, no reload
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return <Thanks />;
}

// 🎯 App wrapped with ThemeProvider
export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/thanks" element={<ThanksRedirect />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
