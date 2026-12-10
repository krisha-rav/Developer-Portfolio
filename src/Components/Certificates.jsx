import React from "react";
import "../CSS/certificates.css";

function Certificates() {
  return (
    <section className="certificates section" id="certificates">

      <div className="container">

        <p className="section-label">MY BACKGROUND</p>

        <h2 className="section-heading">
          Education & <span className="accent-text">Training</span>
        </h2>

        <div className="certificate-list">

          <div className="certificate-card">

            <div className="certificate-icon">01</div>

            <div>
              <span>2025 - Present</span>
              <h3>Bachelor of Science in Information Technology</h3>
              <p>CU Shah University</p>
              <small>Currently Pursuing</small>
            </div>

          </div>

          <div className="certificate-card">

            <div className="certificate-icon">02</div>

            <div>
              <span>Professional Training</span>
              <h3>Full Stack Development</h3>
              <p>GRRAS Institute</p>
              <small>Course Completed</small>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Certificates;