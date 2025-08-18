// src/components/Connect.jsx
import React, { useState } from "react";
import "../styles/Connect.css";

export default function Connect() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ ok: false, msg: "Please fill all fields." });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://my-portfolio-pls8.onrender.com/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus({ ok: true, msg: "Message sent — thank you! 🙏" });
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setOpen(false), 1200);
      } else {
        setStatus({ ok: false, msg: data.error || "Failed to send message." });
      }
    } catch (err) {
      setStatus({
        ok: false,
        msg: "Unable to reach server. Try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className="connect-btn"
        onClick={() => {
          setStatus(null);
          setOpen(true);
        }}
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

            <form className="connect-form" action="https://formsubmit.co/937317f7ea16bafdf0120122978981a2" method="POST">
              <label>
                Name
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={onChange}
                  required
                />
              </label>

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  required
                />
              </label>

              <label>
                Message
                <textarea
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={onChange}
                  required
                />
              </label>

              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value={`${process.env.REACT_APP_EMAILJS_PUBLIC_KEY}/thanks`} />

              <div className="form-actions">
                <button type="submit" disabled={loading}>
                  {loading ? "Sending..." : "Send message"}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </button>
              </div>

              {status && (
                <p className={`form-status ${status.ok ? "ok" : "err"}`}>
                  {status.msg}
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
