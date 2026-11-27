import { useEffect, useRef } from "react";
import gsap from "gsap";
import portfolioData from "../data/portfolioData";

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      timeline
        .from(".hero-eyebrow", {
          y: 40,
          opacity: 0,
          duration: 0.8,
        })
        .from(
          ".hero-title-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
          },
          "-=0.5"
        )
        .from(
          ".hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".hero-actions",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".hero-meta",
          {
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (event) => {
    const hero = heroRef.current;

    if (!hero) return;

    const rect = hero.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(".hero-orb", {
      x: x * 50,
      y: y * 50,
      duration: 1,
      ease: "power3.out",
    });

    gsap.to(".hero-grid", {
      x: x * -20,
      y: y * -20,
      duration: 1.2,
      ease: "power3.out",
    });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero"
      onMouseMove={handleMouseMove}
    >
      <div className="hero-grid" />
      <div className="hero-orb" />

      <div className="hero-content">

        <div className="hero-eyebrow">
          <span className="status-dot" />
          AVAILABLE FOR OPPORTUNITIES
        </div>

        <p className="hero-small-text">
          {portfolioData.hero.eyebrow}
        </p>

        <h1 className="hero-title">
          <span className="hero-title-mask">
            <span className="hero-title-line">
              {portfolioData.hero.title}
            </span>
          </span>

          <span className="hero-title-mask">
            <span className="hero-title-line hero-title-outline">
              {portfolioData.hero.subtitle}
            </span>
          </span>
        </h1>

        <div className="hero-bottom">

          <p className="hero-description">
            {portfolioData.hero.description}
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-button primary magnetic">
              <span>EXPLORE MY WORK</span>
              <span>↗</span>
            </a>

            <a
              href={portfolioData.personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-button secondary magnetic"
            >
              VIEW RESUME
            </a>
          </div>

        </div>

        <div className="hero-meta">
          <span>MUMBAI, INDIA</span>
          <span>PYTHON / DJANGO / JS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </div>
    </section>
  );
}

export default Hero;