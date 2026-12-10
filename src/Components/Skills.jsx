import React from "react";
import "../CSS/skills.css";

function Skills() {

  const skillGroups = [
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "jQuery", "AJAX"]
    },

    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "REST APIs"]
    },

    {
      title: "Database",
      skills: ["MongoDB", "MySQL"]
    },

    {
      title: "Tools & Deployment",
      skills: ["Git", "GitHub", "AWS", "VS Code", "Postman", "XAMPP"]
    }
  ];

  return (
    <section className="skills section" id="skills">

      <div className="container">

        <p className="section-label">MY TECHNICAL EXPERTISE</p>

        <h2 className="section-heading">
          Skills & <span className="accent-text">Technologies</span>
        </h2>

        <p className="section-subtitle">
          Technologies and tools I use while building
          web applications.
        </p>

        <div className="skills-list">

          {skillGroups.map((group, index) => (

            <details className="skill-group" key={index} open={index === 0}>

              <summary>

                <span>{group.title}</span>

                <span className="skill-arrow">+</span>

              </summary>

              <div className="skill-items">

                {group.skills.map((skill, i) => (
                  <span className="skill-tag" key={i}>
                    {skill}
                  </span>
                ))}

              </div>

            </details>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
