import React from "react";
import "../CSS/about.css";

function About() {
  return (
    <section className="about section" id="about">

      <div className="container">

        <p className="section-label">GET TO KNOW ME</p>

        <h2 className="section-heading">
          About <span className="accent-text">Me</span>
        </h2>

        <div className="about-content">

          <div className="about-text">

            <h3>
              A developer who enjoys creating things for the web.
            </h3>

            <p>
              I'm Krisha, a BSc IT student and aspiring Full Stack
              Developer with an interest in web development and
              creative design.
            </p>

            <p>
              I enjoy working with frontend technologies and
              building responsive, user-friendly websites.
              I'm continuously learning new technologies and
              improving my development skills through practical
              projects.
            </p>

            <p>
              My goal is to create meaningful digital experiences
              while growing as a developer.
            </p>

          </div>

          <div className="about-details">

            <div className="detail-card">
              <span>Education</span>
              <h4>BSc Information Technology</h4>
              <p>Currently Pursuing</p>
            </div>

            <div className="detail-card">
              <span>Specialization</span>
              <h4>Full Stack Development</h4>
              <p>MERN Stack & Web Technologies</p>
            </div>

            <div className="detail-card">
              <span>Location</span>
              <h4>Gujarat, India</h4>
              <p>Open to Remote Opportunities</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
