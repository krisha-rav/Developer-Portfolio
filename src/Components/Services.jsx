import React from "react";
import "../CSS/services.css";

function Services() {

  const serviceList = [
    {
      number: "01",
      title: "Website Development",
      description:
        "Building responsive and user-friendly websites for personal and business needs."
    },

    {
      number: "02",
      title: "Frontend Development",
      description:
        "Creating clean and interactive user interfaces using React and modern web technologies."
    },

    {
      number: "03",
      title: "Full Stack Applications",
      description:
        "Developing web applications with frontend, backend and database integration."
    },

    {
      number: "04",
      title: "Website Redesign",
      description:
        "Improving existing website layouts, responsiveness and overall user experience."
    },

    // {
    //   number: "05",
    //   title: "Landing Pages",
    //   description:
    //     "Creating attractive landing pages for products, services and personal brands."
    // }
  ];

  return (
    <section className="services section" id="services">

      <div className="container">

        <p className="section-label">WHAT I CAN DO</p>

        <h2 className="section-heading">
          Services I <span className="accent-text">Offer</span>
        </h2>

        <p className="section-subtitle">
          Helping turn ideas into functional and engaging
          digital experiences.
        </p>

        <div className="services-grid">

          {serviceList.map((service, index) => (

            <div className="service-card" key={index}>

              <span className="service-number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <span className="service-arrow">↗</span>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;