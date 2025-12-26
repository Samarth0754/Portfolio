import React from "react";

const GuestFooter = () => {
  return (
    <>
      <style>
        {`
          .footer {
            background: linear-gradient(135deg, #1e293b, #0f172a);
            color: #e5e7eb;
            padding: 50px 20px 20px;
            font-family: "Segoe UI", sans-serif;
          }

          .footer-container {
            max-width: 1200px;
            margin: auto;
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 30px;
          }

          .footer h2,
          .footer h3 {
            color: #38bdf8;
          }

          .footer-about p {
            max-width: 300px;
            line-height: 1.6;
            font-size: 14px;
          }

          .footer-links ul {
            list-style: none;
            padding: 0;
          }

          .footer-links ul li {
            margin: 10px 0;
          }

          .footer-links ul li a {
            color: #e5e7eb;
            text-decoration: none;
            transition: color 0.3s ease;
          }

          .footer-links ul li a:hover {
            color: #38bdf8;
          }

          .footer-social .social-icons a {
            font-size: 22px;
            margin-right: 15px;
            text-decoration: none;
            transition: transform 0.3s ease;
            cursor: pointer;
          }

          .footer-social .social-icons a:hover {
            transform: scale(1.2);
          }

          .footer-bottom {
            border-top: 1px solid #1e293b;
            margin-top: 30px;
            padding-top: 15px;
            text-align: center;
            font-size: 13px;
            color: #94a3b8;
          }

          @media (max-width: 768px) {
            .footer-container {
              flex-direction: column;
              text-align: center;
            }

            .footer-about p {
              margin: auto;
            }
          }
        `}
      </style>

      <footer className="footer">
        <div className="footer-container">

          {/* About */}
          <div className="footer-about">
            <h2>Samarth Kaneri</h2>
            <p>
              Full Stack Developer (MERN) <br />
              Creating modern, responsive and scalable web applications.
            </p>
          </div>

          {/* Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="footer-social">
            <h3>Connect</h3>
            <div className="social-icons">
              <a href="https://github.com" target="_blank" rel="noreferrer">🐱</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">💼</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">🐦</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">📸</a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2025 Samarth Kaneri. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default GuestFooter;