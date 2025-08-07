// Blogs component code

// src/components/Blogs.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import "../styles/Blogs.css";

const blogs = [
  {
    title: "Writing: My Escape, My Anchor, My Mirror",
    description:
      "Writing is my therapy — my escape, my anchor, and my mirror. It’s where my thoughts breathe freely.",
    content: `For me, writing is not just putting words on paper — it’s therapy. It’s the way I talk to myself when the world is too loud. It’s the anchor that keeps me grounded and the mirror that shows me the truest version of myself. When I write, I don’t pretend. I don’t wear masks. I just exist — raw, flawed, and honest.`,
    avatarSeed: "writing",
  },
  {
    title: "The Version of Me You'll Only Meet in My Words",
    description:
      "The raw, real, and more honest version of me lives quietly between the lines I write.",
    content: `There’s a version of me you’ll never meet in person — the one that lives in my words. She’s softer, braver, and sometimes more broken than I let on in real life. She speaks the truth my lips are afraid to utter and dreams in ways my reality doesn’t allow. If you’ve read my words, you’ve met her.`,
    avatarSeed: "version",
  },
  {
    title: "A Letter to Myself",
    description:
      "A heartfelt letter to remind myself of my resilience, growth, and quiet victories.",
    content: `Dear Me,  
I know you’ve been trying — even when no one’s watching. I know there are days you feel unseen, unheard, and unappreciated. But I see you. I see your quiet battles, your silent victories, and your endless strength. Please don’t be too hard on yourself. Growth isn’t loud. Sometimes, it’s just the tiny decision to keep going. And you’ve been doing exactly that.`,
    avatarSeed: "letter",
  },
  {
    title: "Why Growing Up is Bittersweet (But Beautiful Anyway)",
    description:
      "Growing up teaches us closure doesn’t always come — but there’s beauty in change.",
    content: `Growing up is realizing that some questions will never be answered, some people will never apologize, and some chapters will end without closure. It’s learning to be okay with that. It’s finding beauty in the mess, laughter in the chaos, and peace in letting go. It’s not easy, but it’s worth it.`,
    avatarSeed: "growing",
  },
  {
    title: "From State Ranker to Self-Taught ML Engineer",
    description:
      "My journey from a state-level academic achiever to a self-taught ML engineer.",
    content: `I’ve been celebrated for my academic achievements — being a state ranker, winning awards, and topping exams. But my proudest achievement? Teaching myself Machine Learning from scratch. No formal classes, no expensive courses — just curiosity, discipline, and a lot of Google searches. Today, I build AI models that solve real problems, and it all started with a willingness to learn.`,
    avatarSeed: "ml",
  },
  {
    title: "Free Roadmap for Blockchain Enthusiasts",
    description:
      "Step-by-step roadmap for blockchain learners, from Solidity to advanced concepts.",
    content: `Blockchain isn’t just the future — it’s the now.  
If you want to start your blockchain journey:  
1. Learn Solidity (for smart contracts)  
2. Explore Ganache & Hardhat for testing  
3. Understand Truffle framework  
4. Dive into Web3.js and Ethers.js for DApp integration  
If you want my curated resource list with free links, email me at: **payall1844@gmail.com** and I’ll send it over.`,
    avatarSeed: "blockchain",
  },
];

const Blogs = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleBlog = (index) => {
    setExpandedIndex(index === expandedIndex ? null : index);
  };

  return (
    <motion.div
      className="blogs-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="blogs-title">My Blogs</h2>
      <div className="blogs-grid">
        {blogs.map((blog, i) => (
          <motion.div
            key={i}
            className="blog-card"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 150 }}
          >
            <img
              src={`https://api.dicebear.com/7.x/fun-emoji/svg?seed=${blog.avatarSeed}`}
              alt="avatar"
              className="blog-avatar"
            />
            <h3>{blog.title}</h3>
            <p>{blog.description}</p>
            {expandedIndex === i && (
              <div className="blog-full-content">
                <p>{blog.content}</p>
              </div>
            )}
            <button
              className="read-btn"
              onClick={() => toggleBlog(i)}
            >
              {expandedIndex === i ? "Hide Blog" : "Read Full Blog"}
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Blogs;
