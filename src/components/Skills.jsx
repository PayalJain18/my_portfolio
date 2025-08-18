// src/components/Skills.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/Skills.css";
import ganache from "../assets/icons/ganache.jpg";
import truffle from "../assets/icons/truffle.png";
import ethereum from "../assets/icons/ethereum.png";
import hyperledger from "../assets/icons/hyperledger.png";
import dl from "../assets/icons/deep.png";



const skillCategories = [
  {
    category: "Programming Languages",
    skills: [
      { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" }
    ]
  },
  {
    category: "Data Science & Analytics",
    skills: [
      { name: "DSA", icon: "https://img.icons8.com/color/48/artificial-intelligence.png" },
      { name: "DBMS", icon: "https://img.icons8.com/color/48/database.png" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
      { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
      { name: "Seaborn", icon: "https://img.icons8.com/ios/50/combo-chart--v1.png" }
    ]
  },
  {
    category: "Blockchain & Web Development",
    skills: [
      { name: "Blockchain", icon: "https://img.icons8.com/fluency/48/blockchain-technology.png" },
      { name: "Solidity", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg" },
      { name: "Smart Contracts", icon: "https://img.icons8.com/fluency/48/contract.png" },
      { name: "DApps", icon: "https://img.icons8.com/ios-filled/50/cloud-network.png" },
      { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "React JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }
    ]
  },
 {
  category: "Cloud & Tools",
  skills: [
    { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
    { name: "Ganache", icon: ganache },
    { name: "Truffle", icon: truffle },
    { name: "Hardhat", icon: "https://hardhat.org/_next/static/media/hardhat-logo.5c5f687b.svg" },
    { name: "Ethereum", icon: ethereum },
    { name: "Consensus", icon: "https://img.icons8.com/color/48/approval.png" },
    { name: "Hyperledger", icon: hyperledger }
  ]
},
{
  category: "Machine Learning & Deep Learning",
  skills: [
    { name: "Machine Learning", icon: "https://img.icons8.com/fluency/96/artificial-intelligence.png" },
    { name: "Deep Learning", icon: dl }
  ]
}

];

const Skills = () => {
  return (
    <motion.div
      className="skills-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="skills-title">My Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((category, i) => (
          <div key={i} className="skill-category">
            <h3>{category.category}</h3>
            <div className="skill-items">
              {category.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="skill-card"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 150 }}
                >
                  <img src={skill.icon} alt={skill.name} />
                  <p>{skill.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Skills;
