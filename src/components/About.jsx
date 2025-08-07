// src/components/About.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/About.css";
import Connect from "./Connect"; 
import avatar from "../assets/avatar.jpg";

const About = () => {
  return (
    <motion.section
      className="about-container"
      id="about"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="about-inner">
        <div className="about-avatar-wrap">
          <img src={avatar} alt="Payal Jain" className="about-avatar" />
        </div>

        <div className="about-text-wrap">
          <h2 className="section-title">About Me</h2>
          <p className="about-text">
            Hello! I'm <strong>Payal Jain</strong>, a tech enthusiast passionate about ML, Blockchain,
            and Full Stack projects. I love building impactful solutions.
          </p>
          <p className="about-text">
            From resume analyzers to smart contracts, my journey is all about learning and innovating.
          </p>

          <div className="about-cta">
            <a
              href="/resume/payal_resume.pdf"
              className="btn"
              download
            >
              Download Resume
            </a>
            <div className="about-cta">
  <a href="#projects" className="btn">See my projects</a>
  <Connect /> {/* renders the button and modal */}
</div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
