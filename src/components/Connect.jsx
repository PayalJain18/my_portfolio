// src/components/Connect.jsx
import React, { useState } from "react";
import "../styles/Connect.css";

export default function Connect() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="connect-btn"
        onClick={() => setOpen(true)}
      >
        Contact me
      </button>

      {open && (
        <div
          className="connect-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div
            className="connect-modal"
            onClick={(e) => e.stopPropagation()}
            tabIndex={-1}
          >
            <button
              className="modal-close"
              aria-label="Close contact form"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>

            <h3>Send me a message</h3>

            {/* FormSubmit form */}
            <form
              className="connect-form"
              action="https://formsubmit.co/937317f7ea16bafdf0120122978981a2"
              method="POST"
            >
              <label>
                Name
                <input name="name" type="text" required />
              </label>

              <label>
                Email
                <input name="email" type="email" required />
              </label>

              <label>
                Message
                <textarea name="message" rows="5" required />
              </label>

              {/* Disable captcha and set redirect to /thanks */}
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value="https://my-portfolio-zs4r.vercel.app/thanks"
              />

              <div className="form-actions">
                <button type="submit">
                  Send message
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
