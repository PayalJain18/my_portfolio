// src/components/Journey.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/Journey.css";

const journeySteps = [
  {
    year: "Stage 1",
    title: "From Pen & Diary to Digital Curiosity",
    description:
      "I started as a girl who loved to write everything in her diary—thoughts, ideas, and random dreams. One day, I thought: 'What if I could create a website that belongs to me?' That curiosity planted the first seed of my journey. At that time, I had no idea how websites worked, but I had the determination to find out.",
    icon: "✏️",
  },
  {
    year: "Stage 2",
    title: "First Steps into Programming",
    description:
      "My first interaction with programming was with C language, which gave me the foundation of logic building. Alongside, I explored PHP to understand how dynamic websites are made. This was the real moment when I realized that coding is not just about typing lines of code—it’s about creating something meaningful.",
    icon: "💻",
  },
  {
    year: "Stage 3",
    title: "Building Blocks of a Developer",
    description:
      "After the basics, I moved on to C++, which sharpened my problem-solving ability. Then, I dived into CSS, JavaScript, and React, which opened the doors to web development. To make my skillset more versatile, I also explored Python, which became one of my favorite languages for both development and data-related work. I started building small projects, each one making me more confident.",
    icon: "🚀",
  },
  {
    year: "Stage 4",
    title: "Exploring Blockchain & Deep Learning",
    description:
      "While exploring new technologies, I came across Blockchain, and it instantly fascinated me. The concept of decentralization, smart contracts, and DApps felt revolutionary. At the same time, I started exploring Deep Learning, learning how machines can recognize patterns and make predictions. This stage was like opening a treasure box—every day brought new knowledge and excitement.",
    icon: "🔗",
  },
  {
    year: "Stage 5",
    title: "Making Projects Smarter with ML",
    description:
      "The more I learned, the more I realized that Machine Learning (ML) could add life to my projects. I started experimenting with ML algorithms and built projects where data could actually make decisions. From simple models to more advanced ones, ML became a must-have part of my journey. I couldn’t imagine creating a project without adding some intelligence to it.",
    icon: "📊",
  },
  {
    year: "Stage 6",
    title: "Blending AI, ML & Blockchain for Impact",
    description:
      "Now, I am focusing on Artificial Intelligence (AI), combining it with ML and Blockchain to build impactful solutions. I am in a stage where curiosity has transformed into creativity, and creativity into innovation. My journey is no longer just about learning—it's about solving problems and creating meaningful projects that connect technology with real-world impact.",
    icon: "🤖",
  },
];

const Journey = () => {
  const [showJourney, setShowJourney] = useState(false);

  return (
    <motion.div
      className="journey-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="journey-title">My Journey</h2>

      {/* Toggle Button */}
      <motion.button
        className="journey-button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowJourney(!showJourney)}
      >
        {showJourney ? "Hide My Journey ❌" : "Want to know my Journey? 🚀"}
      </motion.button>

      {/* Timeline Section */}
      <AnimatePresence>
        {showJourney && (
          <motion.div
            className="timeline"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6 }}
          >
            {journeySteps.map((step, index) => (
              <motion.div
                key={index}
                className={`timeline-item ${
                  index % 2 === 0 ? "left" : "right"
                }`}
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
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Journey;
