import React from "react";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Skills from "./Components/Skills";
import Services from "./Components/Services";
import Certificates from "./Components/Certificates";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

import "./App.css";

function App() {
  return (
    <div className="App">

      <Navbar />

      <Hero />

      <About />

      <Projects />

      <Skills />

      <Services />

      <Certificates />

      <Contact />

      <Footer />

    </div>
  );
}

export default App;
