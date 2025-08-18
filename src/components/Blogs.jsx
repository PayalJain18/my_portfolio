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
    content: `For me, writing is not a task — it’s therapy. It’s the place I run to when the world feels loud and my heart feels heavy. Every time I pick up a pen or open a blank page, it feels like pressing pause on life and letting my thoughts finally breathe.

Writing is my anchor. When I can’t explain my feelings to anyone, my words speak for me. They’ve said what I could never say aloud, reaching places my voice couldn’t.

And writing is also my mirror. Whenever I read something I wrote years ago, I see an old version of myself — my doubts, my dreams, my growth. It shows me who I was, who I am, and who I’m becoming.

The best part? When my words touch someone else, when they smile or tear up, I realize words are not just mine — they’re gifts.

Writing isn’t a hobby for me. It’s my escape. My anchor. My mirror.`,
    avatarSeed: "writing",
  },
  {
    title: "The Version of Me You'll Only Meet in My Words",
    description:
      "The raw, real, and more honest version of me lives quietly between the lines I write.",
    content: `There’s a version of me you won’t find in photos or crowded conversations.
She lives quietly in my words — raw, unfiltered, and a little more real than the girl the world usually sees.

In writing, I don’t hesitate. I don’t smile when I don’t feel like it.
I cry in metaphors, laugh in punctuation, and sometimes… bleed through full stops.
My words don’t dress up for the world — they simply exist, carrying my chaos, my calm, my hope, and my healing.

So if you ever wish to know me beyond what I say out loud,
meet me where my words begin — because that’s where I’ve always been.

Some people know me by face, few know me by words — only one version is real. 💭`,
    avatarSeed: "version",
  },
  {
    title: "A Letter to Myself",
    description:
      "A heartfelt letter to remind myself of my resilience, growth, and quiet victories.",
    content: `Dear Me,  
I know you’ve been trying — quietly, without applause.
Smiling outside, crying in silence. Carrying pain, yet moving forward.
Your pillow has held your tears, your heart has held your storms.
Still, you showed up. Still, you loved. Still, you wrote.

I’m proud of you — not for being “strong,” but for surviving nights you thought you couldn’t.
For waking up swollen-eyed, yet hopeful.
For loving after breaking. For growing, even in silence.

You’ve changed — the carefree girl became a thoughtful woman.
Both are you. Both are beautiful.

Healing isn’t loud. Growth isn’t perfect.
You’re allowed to rest, to cry, to not have it all figured out.

One day, someone will read your story and feel less alone.
Until then — hold on.

Love,
The you who never gave up.`,
    avatarSeed: "letter",
  },
  {
    title: "Why Growing Up is Bittersweet (But Beautiful Anyway)",
    description:
      "Growing up teaches us closure doesn’t always come — but there’s beauty in change.",
    content: `Growing up isn’t just about birthdays or being called “mature.”
It’s about realizing that goodbyes are often silent, friendships fade, and time never waits.

One day you’re laughing with people who feel like home,
the next, you’re staring at old chats wondering how “forever” turned into “used to be.”

You stop needing permission, but start missing a mother’s “text me when you reach.”
You don’t need homework checked, but wish someone noticed your tired eyes.

Growing up means closure doesn’t always come —
and sometimes, you give yourself the apology you needed.

Yet, there’s beauty too —
in choosing peace over proving a point,
in finding strength in softness,
in becoming your own home.

Yes, it’s bittersweet.
You lose versions of yourself, but meet gentler, wiser ones too.
And somewhere between “then” and “now,”
you learn to hold both the ache and the light.

Here’s to growing up —
messy, magical, painful, healing.
Beautiful, anyway.`,
    avatarSeed: "growing",
  },
  {
    title: "From State Ranker to Self-Taught ML Engineer",
    description:
      "My journey from a state-level academic achiever to a self-taught ML engineer.",
    content: `I was once celebrated for ranks and report cards — the “state ranker” everyone remembered.
But I soon realized success isn’t just numbers. It’s about building, failing, and growing when no one’s clapping.

After school, I had no Tier-1 college, no roadmap. What I had was curiosity.
Late-night YouTube videos, free courses, shaky first projects — that’s how I met Machine Learning.
From logistic regression basics to apps like a Resume Analyzer and Breast Cancer Classifier, I taught myself to build, break, and rebuild.

Yes, I was a ranker.
But I’m prouder of the girl who opened TensorFlow without fear, read docs without guidance, and believed when no one else did.

For every girl who thinks she’s just a number —
you’re not. Start building. You’ll find yourself in the process. 💻🌻`,
    avatarSeed: "ml",
  },
  {
    title: "Free Roadmap for Blockchain Enthusiasts",
    description:
      "Step-by-step roadmap for blockchain learners, from Solidity to advanced concepts.",
    content: `Blockchain is not just a technology, it’s a future revolution.
If you want to build a career in Web3, DeFi, or NFTs, this roadmap is for you.

1️⃣ Basics & Solidity

Understand blockchain fundamentals (consensus, decentralization).

Learn Solidity and write your first smart contract.

2️⃣ Developer Tools

Practice with tools like Ganache, Truffle, and Hardhat to test and deploy.

3️⃣ Interaction with Blockchain

Use web3.js and ethers.js to build decentralized applications (DApps).

4️⃣ Backend & Storage

Use Node.js & Express.js for backend.

Explore decentralized storage with IPFS.

5️⃣ Advanced Concepts

Dive deeper into Cryptography, DeFi, Chainlink, Layer 2, and CBDCs.

6️⃣ Explore New Dimensions

Explore NFTs, Hyperledger, Cairo, and Metaverse innovations.

💡 Tip: Blockchain is a fast-changing field. Whatever you learn, implement it by building projects.

📩 Want guidance or collaboration? Contact me — let’s build the future together!`,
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
