import React from "react";

const AboutUs = () => {
  return (
    <>
      {/* ================= INTERNAL CSS ================= */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        body {
          background: #020617;
          color: white;
        }

        /* PAGE CONTAINER */
        .about-page {
          min-height: 100vh;
          padding: 80px 40px;
          background: linear-gradient(180deg, #020617, #0f172a);
        }

        .about-header {
          text-align: center;
          margin-bottom: 60px;
          animation: fadeDown 1.2s ease forwards;
        }

        .about-header h1 {
          font-size: 42px;
          background: linear-gradient(90deg, #38bdf8, #a78bfa);
          -webkit-background-clip: text;
          color: transparent;
        }

        .about-header p {
          color: #cbd5f5;
          margin-top: 10px;
          font-size: 16px;
        }

        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ABOUT GRID */
        .about-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 50px;
        }

        /* BIO CARD */
        .bio-card {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(14px);
          padding: 40px;
          border-radius: 30px;
          animation: slideLeft 1.3s ease forwards;
        }

        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .bio-card h2 {
          color: #38bdf8;
          margin-bottom: 20px;
        }

        .bio-card p {
          color: #e5e7eb;
          line-height: 1.9;
          margin-bottom: 15px;
        }

        .highlight {
          color: #38bdf8;
          font-weight: 600;
        }

        /* TIMELINE */
        .timeline {
          animation: slideRight 1.3s ease forwards;
        }

        @keyframes slideRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .timeline-item {
          position: relative;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(14px);
          padding: 25px 30px;
          border-radius: 20px;
          margin-bottom: 25px;
          transition: all 0.3s ease;
        }

        .timeline-item:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 40px rgba(56,189,248,0.4);
        }

        .timeline-item::before {
          content: "";
          position: absolute;
          left: -10px;
          top: 30px;
          width: 10px;
          height: 10px;
          background: #38bdf8;
          border-radius: 50%;
        }

        .timeline-item h4 {
          color: #38bdf8;
          margin-bottom: 8px;
        }

        .timeline-item span {
          font-size: 14px;
          color: #a5b4fc;
        }

        .timeline-item p {
          margin-top: 10px;
          color: #e5e7eb;
          font-size: 15px;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* ABOUT PAGE */}
      <div className="about-page">
        <div className="about-header">
          <h1>About Me</h1>
          <p>Who I am & what I do</p>
        </div>

        <div className="about-grid">

          {/* BIO */}
          <div className="bio-card">
            <h2>Hello, I'm Samarth 👋</h2>

            <p>
              My name is <span className="highlight">Samarth Santosh Kaneri</span>,
              a passionate software developer with a strong academic background
              in Computer Science.
            </p>

            <p>
              I have completed my <span className="highlight">Bachelor of Computer Science</span>
              and <span className="highlight">Master of Computer Science</span>,
              where I developed a solid foundation in programming and software development.
            </p>

            <p>
              I have successfully built <span className="highlight">4 projects in .NET</span>
              and <span className="highlight">6 projects using MERN stack</span>.
              I am comfortable working across the full development lifecycle.
            </p>

            <p>
              I also completed a <span className="highlight">6-month internship in MERN technology</span>,
              which helped me gain hands-on industry experience.
            </p>
          </div>

          {/* TIMELINE */}
          <div className="timeline">

            <div className="timeline-item">
              <h4>Bachelor of Computer Science</h4>
              <span>Foundation in Programming</span>
              <p>Strong fundamentals in C, C++, Java and problem solving.</p>
            </div>

            <div className="timeline-item">
              <h4>Master of Computer Science</h4>
              <span>Advanced Software Development</span>
              <p>Specialized in MERN stack with real-world academic projects.</p>
            </div>

            <div className="timeline-item">
              <h4>.NET Projects</h4>
              <span>4 Academic Projects</span>
              <p>Developed enterprise-style applications using C# and ASP.NET.</p>
            </div>

            <div className="timeline-item">
              <h4>MERN Internship</h4>
              <span>6 Months Industry Experience</span>
              <p>Worked on full-stack applications using MongoDB, Express, React and Node.</p>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;