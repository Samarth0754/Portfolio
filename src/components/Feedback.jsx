import React, { useState } from "react";
import emailjs from "emailjs-com";

const Feedback = () => {
  const [feedback, setFeedback] = useState("");

  const sendFeedback = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_gzaio5h",
        "template_3gca8ne",
        { message: feedback },
        "YdZjbE84v0N81EVfu"
      )
      .then(() => {
        alert("Feedback यशस्वीरीत्या पाठवला ✅");
        setFeedback("");
      })
      .catch(() => {
        alert("Feedback पाठवताना त्रुटी ❌");
      });
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Poppins", sans-serif;
        }

        body {
          margin: 0;
        }

        .feedback-bg {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(-45deg, #020617, #1e3a8a, #0f172a, #020617);
          background-size: 400% 400%;
          animation: gradientFlow 10s ease infinite;
        }

        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .feedback-card {
          width: 100%;
          max-width: 480px;
          padding: 45px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
          animation: fadeUp 1s ease;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .feedback-card h2 {
          text-align: center;
          color: #ffffff;
          font-size: 32px;
          margin-bottom: 30px;
          letter-spacing: 1px;
        }

        .feedback-card textarea {
          width: 100%;
          height: 160px;
          padding: 16px;
          background: transparent;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.4);
          color: #ffffff;
          font-size: 16px;
          resize: none;
          outline: none;
          transition: all 0.3s ease;
        }

        .feedback-card textarea::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .feedback-card textarea:focus {
          border-color: #60a5fa;
          box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.35);
        }

        .feedback-card button {
          width: 100%;
          margin-top: 25px;
          padding: 15px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
          font-size: 18px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .feedback-card button:hover {
          transform: translateY(-3px);
          box-shadow: 0 18px 35px rgba(59, 130, 246, 0.6);
        }

        .feedback-card button:active {
          transform: scale(0.97);
        }
      `}</style>

      <div className="feedback-bg">
        <div className="feedback-card">
          <h2>Feedback</h2>

          <form onSubmit={sendFeedback}>
            <textarea
              placeholder="तुमचा मौल्यवान Feedback लिहा..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            />

            <button type="submit">Send Feedback 💙</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Feedback;