import React from "react";
import "../CSS/projects.css";

function Projects() {

  const projectList = [
    {
      number: "01",
      title: "Login Form",
      category: "Full Stack Development",
      year: "2026",
      status: "Completed",
      description:
        "A responsive login application built with React, Node.js, Express and MongoDB, with backend integration and AWS deployment.",
      tech: ["React", "Node.js", "Express", "MongoDB", "AWS"],
      github: "https://github.com/krisha-rav/Loginform-project.git"
    },

    // {
    //   number: "02",
    //   title: "Amazon Clone",
    //   category: "E-commerce Development",
    //   year: "2026",
    //   status: "Completed",
    //   description:
    //     "An Amazon-inspired e-commerce website featuring product listings, search functionality and shopping cart features.",
    //   tech: ["React", "Node.js", "Express", "Database"],
    //   github: ""
    // },

    {
      number: "02",
      title: "ShopSphere",
      category: "E-commerce Development",
      year: "2026",
      status: "Completed",
      description:
        "An e-commerce web application with product categories, shopping features and a MySQL database. Inspired by Amazon",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/krisha-rav/ShopSphere"
    },

    {
      number: "03",
      title: "Netflix UI Clone",
      category: "Frontend Development",
      year: "2026",
      status: "In Progress",
      description:
        "A frontend web development project inspired by Netflix, featuring a movie-streaming platform interface. The project focuses on recreating the visual layout and user experience of a streaming website using modern frontend technologies.",
      tech: ["HTML", "CSS", "JavaScript", "React"],
      github: ""
    },


    {
      number: "04",
      title: "Developer Portfolio",
      category: "Personal Website",
      year: "2026",
      status: "Completed",
      description:
        "A personal developer portfolio showcasing my skills, projects, experience and freelance services.",
      tech: ["React", "CSS", "JavaScript"],
      github: "https://github.com/krisha-rav/Developer-Portfolio"
    }
  ];

  return (
    <section className="projects section" id="projects">

      <div className="container">

        <p className="section-label">MY RECENT WORK</p>

        <h2 className="section-heading">
          Selected <span className="accent-text">Projects</span>
        </h2>

        <p className="section-subtitle">
          A collection of projects I've built while learning
          and exploring web development.
        </p>

        <div className="project-list">

          {projectList.map((project) => (

            <div className="project-item" key={project.number}>

              <div className="project-number">
                {project.number}
              </div>

              <div className="project-info">

                <div className="project-top">

                  <span className="project-category">
                    {project.category}
                  </span>

                  <span className="project-year">
                    {project.year}
                  </span>

                </div>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">

                  {project.tech.map((item, index) => (
                    <span key={index}>{item}</span>
                  ))}

                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View GitHub ↗
                  </a>
                )}

              </div>

              <div className="project-status">
                <span className={
                  project.status === "Completed"
                    ? "completed"
                    : "in-progress"
                }>
                  {project.status}
                </span>
              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
