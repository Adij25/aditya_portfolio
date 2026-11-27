import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";

import portfolioData from "./data/portfolioData";

import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const appRef = useRef(null);

  useEffect(() => {
    if (loading) return;

    // Respect users who ask for less motion: leave everything visible
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Reveal sections
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 80,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
            },
          }
        );
      });

      // Section numbers
      gsap.utils.toArray(".section-number").forEach((element) => {
        gsap.fromTo(
          element,
          {
            x: -40,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
            },
          }
        );
      });

      // Project cards
      gsap.utils.toArray(".project-card").forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 120,
            opacity: 0,
            scale: 0.94,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });

      // Experience timeline
      gsap.fromTo(
        ".timeline-line",
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: ".experience-section",
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );

      // Skill cards
      gsap.utils.toArray(".skill-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            y: 60,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.05,
            scrollTrigger: {
              trigger: ".skills-grid",
              start: "top 80%",
            },
          }
        );
      });

      // Large project typography parallax
      gsap.utils.toArray(".project-watermark").forEach((text) => {
        gsap.to(text, {
          xPercent: -15,
          scrollTrigger: {
            trigger: text,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // Footer reveal
      gsap.fromTo(
        ".contact-title",
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 70%",
          },
        }
      );
    }, appRef);

    // Web-font swap changes text height; re-measure trigger positions
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [loading]);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className="portfolio" ref={appRef}>
          <CustomCursor />
          <Navbar />

          <main>

          {/* =========================================
              HERO
          ========================================= */}
          <section id="home" className="hero-section">
            <div className="hero-noise" aria-hidden="true" />
            <div className="hero-grid" aria-hidden="true" />
            <div className="hero-glow hero-glow-one" aria-hidden="true" />
            <div className="hero-glow hero-glow-two" aria-hidden="true" />

            <div className="hero-container">
              <div className="hero-status">
                <span className="status-dot" />
                OPEN TO OPPORTUNITIES
              </div>

              <div className="hero-label">
                {portfolioData.hero.eyebrow}
              </div>

              <h1 className="hero-heading">
                <span>{portfolioData.hero.title}</span>
                <span className="outline-text">
                  {portfolioData.hero.titleAccent}
                </span>
                <span>{portfolioData.hero.titleEnd}</span>
              </h1>

              <div className="hero-lower">
                <p className="hero-description">
                  {portfolioData.hero.description}
                </p>

                <div className="hero-actions">
                  <a
                    href="#projects"
                    className="pill-button pill-primary magnetic"
                  >
                    <span>EXPLORE WORK</span>
                    <span>↗</span>
                  </a>

                  <a
                    href={portfolioData.personal.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-button pill-secondary magnetic"
                  >
                    VIEW RESUME 
                  </a>
                  
                </div>
              </div>

              <div className="hero-footer">
                <span>MUMBAI / INDIA</span>
                <span>PYTHON × DJANGO × JAVASCRIPT</span>
                <a href="#about">SCROLL ↓</a>
              </div>
            </div>
          </section>

          {/* =========================================
              ABOUT
          ========================================= */}
          <section id="about" className="about-section section-dark">
            <div className="section-container">
              <div className="section-top">
                <span className="section-number">01</span>
                <span className="section-label">ABOUT ME</span>
              </div>

              <div className="about-layout">
                <h2 className="section-title reveal">
                  I BUILD
                  <br />
                  <span>WITH PURPOSE.</span>
                </h2>

                <div className="about-copy reveal">
                  <p className="about-intro">
                    {portfolioData.about.intro}
                  </p>

                  <p>{portfolioData.about.description}</p>

                  <a
                    href="#experience"
                    className="text-link magnetic"
                  >
                    DISCOVER MY EXPERIENCE <span>↘</span>
                  </a>
                </div>
              </div>

              <div className="stats-grid">
                {portfolioData.stats.map((stat) => (
                  <div className="stat reveal" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================
              SKILLS
          ========================================= */}
          <section id="skills" className="skills-section section-black">
            <div className="section-container">
              <div className="section-top">
                <span className="section-number">02</span>
                <span className="section-label">
                  TECHNOLOGY / TOOLKIT
                </span>
              </div>

              <div className="skills-heading">
                <h2 className="section-title reveal">
                  TOOLS
                  <br />
                  <span>OF THE TRADE.</span>
                </h2>

                <p className="section-side-copy reveal">
                  A practical stack built around frontend experiences,
                  Python/Django backend development, APIs, relational
                  databases and AI-powered applications.
                </p>
              </div>

              <div className="skills-grid">
                {portfolioData.skills.map((skill, index) => (
                  <div className="skill-card" key={skill.category}>
                    <div className="skill-index">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <h3>{skill.category}</h3>

                    <div className="skill-tags">
                      {skill.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================
              EXPERIENCE
          ========================================= */}
          <section
            id="experience"
            className="experience-section section-dark"
          >
            <div className="section-container">
              <div className="section-top">
                <span className="section-number">03</span>
                <span className="section-label">
                  PROFESSIONAL EXPERIENCE
                </span>
              </div>

              <div className="experience-header reveal">
                <span className="experience-date">
                  {portfolioData.experience.duration}
                </span>

                <h2>
                  {portfolioData.experience.company}
                  <span>.</span>
                </h2>

                <div className="experience-role">
                  {portfolioData.experience.role}
                  <span>
                    / {portfolioData.experience.location}
                  </span>
                </div>
              </div>

              <div className="experience-body">
                <div className="timeline">
                  <div className="timeline-line" aria-hidden="true" />

                  {portfolioData.experience.responsibilities.map(
                    (item, index) => (
                      <div
                        className="timeline-item reveal"
                        key={index}
                      >
                        <div className="timeline-dot" aria-hidden="true" />

                        <span className="timeline-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <p>{item}</p>
                      </div>
                    )
                  )}
                </div>

                <div className="experience-project reveal">
                  <span>PROJECT</span>
                  <strong>
                    {portfolioData.experience.project}
                  </strong>
                  <small>WEB DEVELOPMENT</small>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================
    PROJECTS
========================================= */}
<section id="projects" className="projects-section section-black">
  <div className="section-container">

    <div className="section-top">
      <span className="section-number">04</span>
      <span className="section-label">
        SELECTED PROJECTS
      </span>
    </div>

    <div className="projects-intro">
      <h2 className="section-title reveal">
        THINGS
        <br />
        <span>I'VE BUILT.</span>
      </h2>

      <p className="section-side-copy reveal">
        A collection of full-stack applications, automation tools,
        frontend experiences and real-world development projects
        built using Python, Django, JavaScript and modern web
        technologies.
      </p>
    </div>

    <div className="projects-list">

      {portfolioData.projects.map((project) => (
        <article
          className={`project-card ${
            project.featured ? "project-featured" : ""
          }`}
          key={project.number}
        >

          {/* Large Background Number */}
          <div className="project-watermark" aria-hidden="true">
            {project.number}
          </div>

          {/* Project Top */}
          <div className="project-top">
            <span>{project.number}</span>

            <span>
              {project.category}
            </span>

            <span>
              {project.duration}
            </span>
          </div>

          {/* Project Content */}
          <div className="project-content">

            {project.featured && (
              <div className="project-featured-label">
                FEATURED PROJECT
              </div>
            )}

            <h3>
              {project.title}
              <br />
              <span>{project.titleAccent}</span>
            </h3>

            <p>
              {project.description}
            </p>

            {/* Highlights */}
            <div className="project-highlights">
              {project.highlights?.map((highlight) => (
                <span key={highlight}>
                  {highlight}
                </span>
              ))}
            </div>

          </div>

          {/* Bottom */}
          <div className="project-bottom">

            <div className="project-tech">
              {project.technologies?.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            {/* Project Links */}
            <div className="project-links">

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  LIVE ↗
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  GITHUB ↗
                </a>
              )}

            </div>

          </div>

        </article>
      ))}

    </div>

    {/* GitHub CTA */}
    <div className="projects-github reveal">

      <div>
        <span className="projects-github-label">
          MORE PROJECTS
        </span>

        <h3>
          EXPLORE MY
          <br />
          <span>GITHUB.</span>
        </h3>
      </div>

      <a
        href={portfolioData.personal.github}
        target="_blank"
        rel="noopener noreferrer"
        className="pill-button pill-primary magnetic"
      >
        <span>VIEW GITHUB</span>
        <span>↗</span>
      </a>

    </div>

  </div>
</section>

          {/* =========================================
              ENGINEERING APPROACH
          ========================================= */}
          <section className="approach-section section-purple">
            <div className="section-container">
              <div className="section-top">
                <span className="section-number">05</span>
                <span className="section-label">
                  HOW I WORK
                </span>
              </div>

              <div className="approach-heading">
                <h2 className="section-title reveal">
                  FROM IDEA
                  <br />
                  <span>TO EXECUTION.</span>
                </h2>
              </div>

              <div className="approach-grid">
                {portfolioData.engineering.map((item) => (
                  <div className="approach-card reveal" key={item.number}>
                    <span>{item.number}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================
              AWARDS
          ========================================= */}
          <section className="awards-section section-dark">
            <div className="section-container">
              <div className="section-top">
                <span className="section-number">06</span>
                <span className="section-label">
                  RECOGNITION
                </span>
              </div>

              <h2 className="section-title reveal">
                PROGRESS
                <br />
                <span>MATTERS.</span>
              </h2>

              <div className="awards-list">
                {portfolioData.awards.map((award) => (
                  <div className="award-row reveal" key={award.number}>
                    <span className="award-number">
                      {award.number}
                    </span>

                    <h3>{award.title}</h3>

                    <p>{award.description}</p>

                    <span className="award-arrow">↗</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================
              CERTIFICATION
          ========================================= */}
          <section className="certification-section section-black">
            <div className="section-container">
              <div className="section-top">
                <span className="section-number">07</span>
                <span className="section-label">
                  CERTIFICATIONS
                </span>
              </div>

              <div className="certificates-list">
                {portfolioData.certifications.map((cert, index) => (
                  <div
                    className="certificate-card reveal"
                    key={cert.title}
                  >
                    <div className="certificate-mark">AJ.</div>

                    <div className="certificate-content">
                      <span>PROFESSIONAL DEVELOPMENT</span>

                      <h2>
                        {cert.title}
                        <br />
                        <em>{cert.accent}</em>
                      </h2>

                      {(cert.institute || cert.duration) && (
                        <div className="certificate-meta">
                          {cert.institute && (
                            <strong>{cert.institute}</strong>
                          )}
                          {cert.duration && (
                            <span>{cert.duration}</span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="certificate-number">
                      CERT / {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================
              EDUCATION
          ========================================= */}
          <section className="education-section section-dark">
            <div className="section-container">
              <div className="section-top">
                <span className="section-number">08</span>
                <span className="section-label">
                  EDUCATION
                </span>
              </div>

              <div className="education-layout">
                <div className="education-main reveal">
                  <span>
                    {portfolioData.education.duration}
                  </span>

                  <h2>
                    {portfolioData.education.degree}
                  </h2>

                  <p>
                    {portfolioData.education.college}
                    <br />
                    {portfolioData.education.university}
                  </p>
                </div>

                <div className="cgpa-block reveal">
                  <span>ACADEMIC PERFORMANCE</span>
                  <strong>{portfolioData.education.cgpa}</strong>
                  <small>CGPA</small>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================
              CONTACT
          ========================================= */}
          <section
            id="contact"
            className="contact-section section-black"
          >
            <div className="contact-glow" aria-hidden="true" />

            <div className="section-container">
              <div className="section-top">
                <span className="section-number">09</span>
                <span className="section-label">
                  CONTACT
                </span>
              </div>

              <div className="contact-content">
                <span className="contact-eyebrow">
                  HAVE A PROJECT / OPPORTUNITY?
                </span>

                <h2 className="contact-title">
                  LET'S
                  <br />
                  <span>BUILD.</span>
                </h2>

                <p className="contact-description reveal">
                  Looking for opportunities where I can contribute
                  to meaningful web products, backend systems and
                  customer-focused digital experiences.
                </p>

                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="contact-button magnetic"
                >
                  <span>SAY HELLO</span>
                  <span>↗</span>
                </a>

                <div className="contact-details">
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                  >
                    {portfolioData.personal.email}
                  </a>

                  <a href={`tel:${portfolioData.personal.phone}`}>
                    {portfolioData.personal.phone}
                  </a>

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
                </div>
              </div>

              <footer className="site-footer">
                <span>ADITYA JAGADALE © 2026</span>
                <span>WEB DEVELOPER</span>
                <a href="#home">BACK TO TOP ↑</a>
              </footer>
            </div>
          </section>

          </main>
        </div>
      )}
    </>
  );
}

export default App;