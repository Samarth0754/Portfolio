import React, { useState } from "react";
import emailjs from "emailjs-com";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_gzaio5h",
        "template_3gca8ne",
        formData,
        "YdZjbE84v0N81EVfu"
      )
      .then(() => {
        alert("Message यशस्वीरीत्या पाठवला ✅");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        alert("Message पाठवताना त्रुटी ❌");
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

        .contact-bg {
          min-height: 100vh;
          background: linear-gradient(-45deg, #0f172a, #1e3a8a, #020617, #1e293b);
          background-size: 400% 400%;
          animation: gradientMove 12s ease infinite;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .glass-card {
          width: 100%;
          max-width: 480px;
          padding: 45px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.45);
          animation: slideUp 1s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .glass-card h2 {
          text-align: center;
          color: #ffffff;
          font-size: 32px;
          margin-bottom: 35px;
          letter-spacing: 1px;
        }

        .field {
          position: relative;
          margin-bottom: 25px;
        }

        .field input,
        .field textarea {
          width: 100%;
          padding: 16px 15px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 12px;
          font-size: 16px;
          color: #ffffff;
          outline: none;
          transition: all 0.3s ease;
        }

        .field textarea {
          height: 120px;
          resize: none;
        }

        .field label {
          position: absolute;
          top: 50%;
          left: 15px;
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
          transform: translateY(-50%);
          pointer-events: none;
          transition: 0.3s ease;
          background: transparent;
          padding: 0 6px;
        }

        .field input:focus + label,
        .field input:not(:placeholder-shown) + label,
        .field textarea:focus + label,
        .field textarea:not(:placeholder-shown) + label {
          top: -8px;
          background: rgba(15, 23, 42, 0.9);
          font-size: 12px;
          color: #93c5fd;
        }

        .field input:focus,
        .field textarea:focus {
          border-color: #60a5fa;
          box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.3);
        }

        .glass-card button {
          width: 100%;
          padding: 15px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
          font-size: 18px;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 10px;
        }

        .glass-card button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(59, 130, 246, 0.6);
        }

        .glass-card button:active {
          transform: scale(0.97);
        }

      `}</style>

      <div className="contact-bg">
        <div className="glass-card">
          <h2>Contact Me</h2>

          <form onSubmit={sendEmail}>
            <div className="field">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder=" "
              />
              <label>तुमचं नाव</label>
            </div>

            <div className="field">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder=" "
              />
              <label>Email Address</label>
            </div>

            <div className="field">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder=" "
              ></textarea>
              <label>तुमचा मेसेज</label>
            </div>

            <button type="submit">Send Message 🚀</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactUs;