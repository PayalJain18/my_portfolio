import React, { useRef } from "react";
import { motion } from "framer-motion";
import "../styles/About.css";
import Connect from "./Connect";
import avatar from "../assets/avatar.jpg";

const About = () => {
  const avatarRef = useRef(null);

  const handleMouseMove = (e) => {
    const avatar = avatarRef.current;
    const rect = avatar.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / 20).toFixed(2);
    const rotateY = (x / 20).toFixed(2);

    avatar.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = () => {
    const avatar = avatarRef.current;
    avatar.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <motion.section
      className="about-container"
      id="about"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="about-inner">
        <div
          className="about-avatar-wrap"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src={avatar}
            alt="Payal Jain"
            className="about-avatar"
            ref={avatarRef}
          />
        </div>

        <div className="about-text-wrap">
          <h2 className="section-title">About Me</h2>
          <p className="about-text">
            Hello! I'm <strong>Payal Jain</strong>, a passionate tech enthusiast with expertise in Machine Learning, Blockchain, and a growing command over Deep Learning.

I thrive on exploring emerging technologies and constantly upgrading my skills. My strong problem-solving abilities and love for innovation drive me to build impactful, real-world solutions.

Whether it’s training a neural network or understanding decentralized systems, I enjoy simplifying complexity. I believe in lifelong learning, creative thinking, and meaningful collaboration to grow personally and professionally.
          </p>
      

          <div className="action-btns">

          <div className="about-cta">
            <a href="/resume/payal_resume.pdf" className="btn" download>
              Download Resume
            </a>
          </div>
            <div className="about-cta">
              <Connect />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
