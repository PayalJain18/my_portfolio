// src/components/Projects.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/Projects.css";

// import images (make sure filenames match exactly)
import twitterImg from "../assets/projects/twitter.jpg";
import breastImg from "../assets/projects/breast_cancer.jpg";
import plantImg from "../assets/projects/plant_disease.jpg";
import restrackImg from "../assets/projects/restrack.jpg";
import metaverseImg from "../assets/projects/metaverse.jpg";
import youtubeImg from "../assets/projects/youtube_player.jpg";

const projects = [
  {
    id: "twitter-sentiment",
    title: "EchoMinds",
    short:
      "Logistic regression-based NLP pipeline to classify tweets as positive or negative.",
    description:
      "This project preprocesses tweet text (cleaning, stopwords, TF-IDF) and trains a logistic regression classifier. Includes a Streamlit UI for running instant sentiment checks and visualizing performance metrics (confusion matrix, accuracy).",
    tech: ["Python", "NLP", "scikit-learn", "Streamlit", "pandas", "nltk"],
    github: "https://github.com/PayalJain18/Twitter_Sentiment_Analysis",
    live: "https://twittersentimentanalysis-gqbpetzuyyakmsssbl3xcc.streamlit.app/",
    image: twitterImg,
  },
  {
    id: "breast-cancer",
    title: "OncoCheck",
    short:
      "Binary classifier (LogisticRegression) to predict benign vs malignant tumors with React frontend.",
    description:
      "Trained logistic regression on the Breast Cancer Wisconsin dataset with scaling and evaluation metrics. A React frontend lets users input features and get predictions; backend served via Flask.",
    tech: ["Python", "sklearn", "React", "Flask", "Railway (deployed)"],
    github: "https://github.com/PayalJain18/Breast_Cancer_Project-",
    live: "https://github.com/PayalJain18/Breast_Cancer_Project-",
    image: breastImg,
  },
  {
    id: "plant-disease",
    title: "GreenGuard",
    short:
      "CNN-based image classifier to detect plant leaf diseases (multi-class).",
    description:
      "Custom CNN (TensorFlow / Keras) trained on Kaggle plant disease dataset. Includes preprocessing, augmentation, and evaluation charts. Suitable for extension to mobile or web deployment.",
    tech: ["TensorFlow", "Keras", "OpenCV", "Python"],
    github: "https://github.com/PayalJain18/Plant-Disease-Detection-System",
    live: "https://github.com/PayalJain18/Plant-Disease-Detection-System",
    image: plantImg,
  },
  {
    id: "restrack",
    title: "ResTrack",
    short:
      "AI-assisted resume analyzer: ATS score, cover letter generation and role detection.",
    description:
      "ResTrack parses resume files (PDF/DOCX), extracts text, computes ATS compatibility with job descriptions, and can generate tailored cover letters. Built with React frontend and Flask backend. Video demo included.",
    tech: ["React", "Flask", "scikit-learn", "PyPDF2"],
    github: "https://github.com/PayalJain18/ResTrack",
    live: "https://drive.google.com/file/d/1l3lmU5TsieDe3cGbOjKJjBgueOxYLHIu/view?usp=drivesdk",
    image: restrackImg,
  },
  {
    id: "metaverse",
    title: "NextVerse",
    short:
      "Decentralized NFT metaverse with minting and 3D viewing of assets.",
    description:
      "Users can mint NFTs, interact with a 3D environment (Three.js / A-Frame), and manage ownership via smart contracts (Solidity / Hardhat). Integrates MetaMask and uses ERC-721 standard.",
    tech: ["Solidity", "React", "Three.js", "Hardhat", "Ethers.js"],
    github: "https://github.com/PayalJain18/metaverse",
    live: "https://github.com/PayalJain18/metaverse",
    image: metaverseImg,
  },
  {
    id: "youtube-player",
    title: "StreamSphere",
    short:
      "React-based YouTube search and embedded video player using YouTube Data API.",
    description:
      "Searches YouTube videos, shows thumbnails and metadata, and plays videos inline. Demonstrates API usage, state management and responsive UI.",
    tech: ["React", "YouTube Data API", "Axios"],
    github: "https://github.com/PayalJain18/Youtube-Video-Player",
    live: "https://github.com/PayalJain18/Youtube-Video-Player",
    image: youtubeImg,
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="projects-section">
      <h2 className="projects-title">Projects</h2>

      <div className="projects-grid">
        {projects.map((p) => (
          <motion.article
            key={p.id}
            className="project-card"
            whileHover={{ scale: 1.03 }}
            onClick={() => setSelected(p)}
            layout
          >
            <div className="project-image-wrap">
              <img src={p.image} alt={p.title} className="project-image" />
            </div>

            <div className="project-body">
              <h3 className="project-title">{p.title}</h3>
              <p className="project-short">{p.short}</p>

              <div className="project-tech">
                {p.tech.map((t, i) => (
                  <span key={i} className="tech-pill">
                    {t}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link-btn"
                  >
                    GitHub
                  </a>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="link-btn outline"
                  >
                    Live
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="project-modal"
              initial={{ scale: 0.9, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelected(null)}>
                ✕
              </button>

              <div className="modal-top">
                <img src={selected.image} alt={selected.title} />
                <div>
                  <h3>{selected.title}</h3>
                  <div className="project-tech">
                    {selected.tech.map((t, i) => (
                      <span key={i} className="tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-body">
                <p>{selected.description}</p>

                <div className="modal-links">
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link-btn"
                  >
                    GitHub Repo
                  </a>
                  {selected.live && (
                    <a
                      href={selected.live}
                      target="_blank"
                      rel="noreferrer"
                      className="link-btn outline"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
