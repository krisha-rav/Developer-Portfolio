import React from "react";
import "../CSS/contact.css";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">

        <p className="contact-label">GET IN TOUCH</p>

        <h2 className="contact-title">
          Say <span>Hello.</span>
        </h2>

        <h3>Have a project in mind?</h3>

        <p className="contact-description">
          I'm a Full Stack Developer passionate about
          creating clean, functional, and user-friendly
          web experiences. I'm always open to learning,
          collaborating, and exploring new opportunities.
        </p>

        <p className="contact-message">
          Let's connect and build something great together.
        </p>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=krisharaval06@gmail.com"
          className="contact-email"
        >
          krisharaval06@gmail.com ↗
        </a>

        <div className="contact-links">
          <a
            href="https://github.com/krisha-rav"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="www.linkedin.com/in/krisha-raval-b332b2416"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;
