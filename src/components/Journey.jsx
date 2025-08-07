// Journey component code

// src/components/Journey.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/Journey.css";

const journeySteps = [
  {
    year: "Stage 1",
    title: "Pen & Diary → Fingers & Laptop Keys",
    description:
      "Started as a girl who loved to write everything in a diary, dreaming of owning a website without knowing how things worked.",
    icon: "✏️",
  },
  {
    year: "Stage 2",
    title: "First Step into Programming",
    description:
      "Began learning C language & PHP, side by side exploring how the web works.",
    icon: "💻",
  },
  {
    year: "Stage 3",
    title: "Diving into Development",
    description:
      "Learned C++, CSS, JS, React, and Python. Built small projects to practice skills.",
    icon: "🚀",
  },
  {
    year: "Stage 4",
    title: "Exploring Blockchain & Deep Learning",
    description:
      "Found blockchain fascinating, explored smart contracts, DApps, and deep learning models.",
    icon: "🔗",
  },
  {
    year: "Stage 5",
    title: "Focusing on AI",
    description:
      "Now combining ML, Blockchain, and AI into impactful projects.",
    icon: "🤖",
  },
];

const Journey = () => {
  return (
    <motion.div
      className="journey-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="journey-title">My Journey</h2>
      <div className="timeline">
        {journeySteps.map((step, index) => (
          <motion.div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            <div className="timeline-icon">{step.icon}</div>
            <div className="timeline-content">
              <h3>{step.year}</h3>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Journey;
