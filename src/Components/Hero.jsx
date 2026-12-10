import React from "react";
import "../CSS/hero.css";

function Hero() {
  return (
    <section className="hero section" id="home">

      <div className="container hero-content">

        <p className="hero-small">
          HELLO, WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Krisha Raval.</span>
        </h1>

        <h2>
          Full Stack Developer
        </h2>

        <p className="hero-description">
          I enjoy designing and building digital experiences
          with clean interfaces and functional web applications.
          I love turning ideas into real projects through code.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            View My Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Get In Touch
          </a>

        </div>

        <div className="hero-availability">
          <span className="availability-dot"></span>
          Open to freelance opportunities
        </div>

      </div>

    </section>
  );
}

export default Hero;
