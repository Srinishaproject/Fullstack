import React from "react";
import "./Portfolio.css";

function Portfolio() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="portfolio-nav">
        <h2>Srinisha R.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="hero-section">

        <div className="hero-text">
          <p className="welcome">Welcome to my portfolio</p>

          <h1>Hi, I'm <span>Srinisha R.</span></h1>

          <h3>Computer Science Student</h3>

          <p>
            Aspiring Data Analyst | AI Enthusiast |
            Creative Developer
          </p>

          <a href="#projects" className="portfolio-btn">
            View Projects
          </a>
        </div>

        <img
          src="/profile.webp.png"
          alt="Srinisha"
          className="profile-photo"
        />

      </section>

      {/* About Section */}
      <section id="about" className="portfolio-section">
        <h2>About Me</h2>

        <p>
          I am a third-year B.Sc. Computer Science student
          at PSGR Krishnammal College for Women.
          I am creative, curious and interested in
          Data Analytics, Artificial Intelligence
          and emerging technologies.
        </p>

        <p>
          I enjoy digital art, designing, building AI
          applications and learning new technologies.
        </p>

        <div className="info-card">
          <p><strong>Degree:</strong> B.Sc. Computer Science</p>
          <p><strong>CGPA:</strong> 8.1</p>
          <p><strong>Career Goal:</strong> Data Analyst</p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="portfolio-section">
        <h2>My Skills</h2>

        <div className="skills-grid">
          <div className="skill">Python</div>
          <div className="skill">HTML</div>
          <div className="skill">Power BI</div>
          <div className="skill">Artificial Intelligence</div>
          <div className="skill">Data Analytics</div>
          <div className="skill">Blender</div>
          <div className="skill">React JS</div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="portfolio-section">
        <h2>My Projects</h2>

        <div className="project-grid">

          <div className="project-card">
            <h3>Kaori AI</h3>
            <p>
              An AI-powered virtual assistant
              with voice interaction.
            </p>
          </div>

          <div className="project-card">
            <h3>TB-Insight-AI</h3>
            <p>
              An AI-based tuberculosis detection
              project using chest X-ray images.
            </p>
          </div>

          <div className="project-card">
            <h3>CampusCare</h3>
            <p>
              A campus management application
              with DevOps integration.
            </p>
          </div>

          <div className="project-card">
            <h3>LegalBridge</h3>
            <p>
              A digital platform for accessible
              legal information.
            </p>
          </div>

          <div className="project-card">
            <h3>AR/VR Neurological Case Study</h3>
            <p>
              A research project exploring AR and VR
              applications in neurological healthcare.
            </p>
          </div>

        </div>
      </section>

      {/* Achievements Section */}
      <section className="portfolio-section">
        <h2>Achievements</h2>

        <div className="info-card">
          <ul>
            <li>National Conference Presentation</li>
            <li>AI Engineer Internship</li>
            <li>Virtual Lab Representation</li>
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="portfolio-section">
        <h2>Contact Me</h2>

        <p>Let's connect and collaborate!</p>

        <div className="contact-links">

          <a
            href="https://github.com/Srinishaproject"
            target="_blank"
            rel="noreferrer"
            className="portfolio-btn"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/srinisha-r-416770357"
            target="_blank"
            rel="noreferrer"
            className="portfolio-btn"
          >
            LinkedIn
          </a>

        </div>
      </section>

      <footer className="portfolio-footer">
        <p>© 2026 Srinisha R. | My Portfolio</p>
      </footer>

    </div>
  );
}

export default Portfolio;