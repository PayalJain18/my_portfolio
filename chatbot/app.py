from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import traceback
import time

app = Flask(__name__)
CORS(app)

CONTACT_EMAIL = "payall1844@gmail.com"
LINKEDIN = "https://www.linkedin.com/in/heypayal"
GITHUB = "https://github.com/payaljain18"
INSTAGRAM = "https://www.instagram.com/perspective_musing"

LOCAL_FALLBACK = {
    "hello": "Hi! I'm Payal's AI assistant. I can tell you about her skills, projects, blogs, and experience. How can I help?",
    "hi": "Hi! I'm Payal's AI assistant. Ask me about her projects, skills, blogs, or how to contact her.",
    "projects": (
        "Payal's notable projects:\n"
        "- Twitter Sentiment Analysis (NLP, Logistic Regression, Streamlit)\n"
        "- Breast Cancer Classification (Logistic Regression, React frontend)\n"
        "- Plant Disease Detection (CNN with TensorFlow/Keras)\n"
        "- ResTrack (Resume analyzer & ATS scoring)\n"
        "- NFT-based Metaverse DApp (Solidity, React, Three.js)\n"
        "- YouTube Video Player (React + YouTube Data API)\n"
        "If you want details for any specific project, ask me its name."
    ),
    "skills": (
        "Payal's skills include:\n"
        "- Programming: C, C++, Python\n"
        "- ML/DL: sklearn, TensorFlow/Keras, CNNs, NLP\n"
        "- Blockchain: Solidity, Smart Contracts, DApps\n"
        "- Web Dev: HTML, CSS, JS, React\n"
        "- Tools/Cloud: Azure, Truffle, Ganache, Hardhat"
    ),
    "machine learning": "Payal builds ML models (classification, NLP, CNNs) using sklearn, TensorFlow/Keras.",
    "deep learning": "She uses CNNs for tasks like plant disease detection using Keras & TensorFlow.",
    "blockchain": (
        "Payal has built smart contracts and DApps using Solidity, Hardhat, Truffle, and local testnets like Ganache."
    ),
    "blogs": "Payal writes tech and personal blogs. Ask me for titles or contact her directly to access them.",
    "journey": (
        "Payal started with C/PHP → C++ → Frontend → Python → Blockchain → ML/AI. Now exploring AI-integrated apps."
    ),
    "contact": f"You can contact Payal at {CONTACT_EMAIL} or LinkedIn: {LINKEDIN}.",
    "resume": "You can download Payal's resume from the About section, or email her directly.",
    "portfolio": "This portfolio shows Payal's work, projects, blogs, and contact options.",
    "default_fallback": (
        f"I can't answer that. For project or skill info, ask directly. Else, contact Payal at {CONTACT_EMAIL} or LinkedIn: {LINKEDIN}."
    ),
}

def find_fallback_reply(user_message: str) -> str:
    msg = user_message.lower().strip()
    for key in LOCAL_FALLBACK.keys():
        if key in msg:
            return LOCAL_FALLBACK[key]
    return LOCAL_FALLBACK["default_fallback"]

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(force=True)
    user_message = data.get("message", "").strip()
    if not user_message:
        return jsonify({"reply": "Please send a message."}), 400

    OPENAI_KEY = os.environ.get("OPENAI_API_KEY") or os.environ.get("OPENAI_API_KEY".lower())
    if OPENAI_KEY:
        try:
            from openai import OpenAI
            client = OpenAI(api_key=OPENAI_KEY)
            messages = [
                {"role": "system", "content": "You are Payal's personal assistant. Only answer about Payal."},
                {"role": "user", "content": user_message}
            ]
            resp = client.chat.completions.create(model="gpt-3.5-turbo", messages=messages, max_tokens=200)
            return jsonify({"reply": resp.choices[0].message["content"].strip()})
        except Exception as e:
            print("OpenAI call failed:", e)
            traceback.print_exc()
            time.sleep(0.3)

    reply = find_fallback_reply(user_message)
    return jsonify({"reply": reply})

if __name__ == "__main__":
    print("Server running... (AI fallback active)")
    app.run(host="127.0.0.1", port=5000, debug=True)
