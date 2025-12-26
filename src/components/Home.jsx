import React from "react";

const Home = () => {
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
          background: #0f172a;
        }

        /* HERO SECTION */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          background: radial-gradient(circle at top, #1e293b, #020617);
        }

        .hero-wrapper {
          max-width: 1200px;
          width: 100%;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .hero-title {
          font-size: 54px;
          font-weight: 700;
          background: linear-gradient(90deg, #38bdf8, #a78bfa, #22d3ee);
          -webkit-background-clip: text;
          color: transparent;
          animation: glow 4s infinite linear;
        }

        @keyframes glow {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }

        .hero-subtitle {
          font-size: 24px;
          margin: 15px 0;
          color: #e5e7eb;
        }

        .hero-desc {
          color: #cbd5f5;
          line-height: 1.9;
          font-size: 16px;
          margin-bottom: 30px;
        }

        .btn-group {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .btn {
          padding: 14px 32px;
          border-radius: 40px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 15px;
        }

        .btn-primary {
          background: linear-gradient(135deg, #38bdf8, #6366f1);
          color: #020617;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(99,102,241,0.4);
        }

        .btn-outline {
          background: transparent;
          color: #38bdf8;
          border: 2px solid #38bdf8;
        }

        .btn-outline:hover {
          background: #38bdf8;
          color: #020617;
        }

        /* PROFILE CARD */
        .profile-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          border-radius: 30px;
          padding: 40px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.5);
        }

        .profile-card h3 {
          font-size: 24px;
          margin-bottom: 20px;
          color: #38bdf8;
        }

        .profile-card ul {
          list-style: none;
        }

        .profile-card li {
          margin-bottom: 12px;
          color: #e5e7eb;
          font-size: 15px;
        }

        /* SKILLS SECTION */
        .skills {
          padding: 80px 40px;
          background: linear-gradient(180deg, #020617, #0f172a);
          text-align: center;
        }

        .skills h2 {
          font-size: 36px;
          margin-bottom: 40px;
          color: #38bdf8;
        }

        .skills-grid {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 25px;
        }

        .skill-card {
          background: rgba(255,255,255,0.08);
          padding: 25px;
          border-radius: 20px;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .skill-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(56,189,248,0.3);
        }

        .skill-card h4 {
          color: #a78bfa;
          margin-bottom: 10px;
        }

        .skill-card p {
          font-size: 14px;
          color: #cbd5f5;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .hero-wrapper {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="hero">
        <div className="hero-wrapper">

          <div>
            <h1 className="hero-title">Samarth Santosh Kaneri</h1>
            <h2 className="hero-subtitle">Full Stack MERN Developer</h2>

            <p className="hero-desc">
              A passionate software developer with a strong academic background in
              Computer Science. Completed Bachelor's and Master's degrees, built
              10+ projects using <b>MERN</b> and <b>.NET</b> technologies, and
              gained industry experience through a 6-month MERN internship.
            </p>

            <div className="btn-group">
              <button className="btn btn-primary">View Projects</button>
              <button className="btn btn-outline">Download Resume</button>
            </div>
          </div>

          <div className="profile-card">
            <h3>Quick Profile</h3>
            <ul>
              <li>🎓 BSc & MSc Computer Science</li>
              <li>💻 MERN Stack Developer</li>
              <li>📂 10+ Academic Projects</li>
              <li>🧠 C, C++, Java, Python, C#, JavaScript</li>
              <li>🏢 6-Month MERN Internship</li>
              <li>📍 Sangli, Maharashtra</li>
            </ul>
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section className="skills">
        <h2>My Technical Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h4>MERN Stack</h4>
            <p>MongoDB, Express.js, React.js, Node.js</p>
          </div>

          <div className="skill-card">
            <h4>.NET</h4>
            <p>C#, ASP.NET, MVC, SQL Server</p>
          </div>

          <div className="skill-card">
            <h4>Programming</h4>
            <p>C, C++, Java, Python, JavaScript</p>
          </div>

          <div className="skill-card">
            <h4>Tools</h4>
            <p>Git, GitHub, VS Code, Postman</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;