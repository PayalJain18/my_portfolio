// src/components/Contact.jsx

import React from "react";
import "../styles/Contact.css";

import linkedin from "../assets/icons/linkedin.svg";
import instagram from "../assets/icons/instagram.svg";
import emailIcon from "../assets/icons/email.svg";
import github from "../assets/icons/github.svg";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <h2 className="contact-title">Get in touch</h2>

      <p className="contact-sub">
        You can reach out to me on any of these platforms.
      </p>

      <div className="contact-grid">
        {/* Social icons */}
        <nav
          className="contact-icons"
          role="navigation"
          aria-label="social links"
        >
          <a
            href="mailto:payall1844@gmail.com"
            className="icon-link"
            aria-label="Email Payal"
            title="Email"
            target="_self"
          >
            <img src={emailIcon} alt="email icon" className="icon-img" />
          </a>

          <a
            href="https://www.linkedin.com/in/heypayal"
            className="icon-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <img src={linkedin} alt="linkedin icon" className="icon-img" />
          </a>

          <a
            href="https://www.instagram.com/perspective_musing"
            className="icon-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram profile"
            title="Instagram"
          >
            <img src={instagram} alt="instagram icon" className="icon-img" />
          </a>

          <a
            href="https://github.com/payaljain18"
            className="icon-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <img src={github} alt="github icon" className="icon-img" />
          </a>
        </nav>
      </div>
    </section>
  );
}
