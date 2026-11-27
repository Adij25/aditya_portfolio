import portfolioData from "../data/portfolioData";
import "./Contact.css";

function Contact() {
  return (
    <main className="contact-page">

      {/* =========================================
          TOP BAR
      ========================================= */}
      <div className="contact-page-top">
        <a href="/" className="contact-logo">
          AJ.
        </a>

        <span>CONTACT / 2026</span>
      </div>


      {/* =========================================
          CONTACT CONTENT
      ========================================= */}
      <div className="contact-page-content">

        <span className="contact-page-eyebrow">
          LET'S CREATE SOMETHING
        </span>

        <h1>
          LET'S
          <br />
          <span>CONNECT.</span>
        </h1>

        <p>
          I'm currently open to opportunities, collaborations,
          and interesting web development projects. If you have
          an idea, opportunity, or project you'd like to discuss,
          feel free to reach out.
        </p>


        {/* =========================================
            EMAIL
        ========================================= */}
        <a
          href={`mailto:${portfolioData.personal.email}`}
          className="contact-page-email"
        >
          <span className="contact-email-text">
            {portfolioData.personal.email}
          </span>

          <span className="contact-email-arrow">
            ↗
          </span>
        </a>


        {/* =========================================
            SOCIAL / PROFESSIONAL LINKS
        ========================================= */}
        <div className="contact-page-links">

          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN ↗
          </a>

          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB ↗
          </a>

          <a
            href={portfolioData.personal.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            RESUME ↗
          </a>

        </div>

      </div>


      {/* =========================================
          FOOTER
      ========================================= */}
      <footer className="contact-page-footer">

        <span>
          ADITYA JAGADALE © 2026
        </span>

        <span>
          WEB DEVELOPER
        </span>

        <a href="/">
          BACK TO PORTFOLIO ↗
        </a>

      </footer>

    </main>
  );
}

export default Contact;