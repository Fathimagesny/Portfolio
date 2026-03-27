import "./App.css";
import { useState, useEffect } from "react";

import img1 from "./images/img1.png";
import img2 from "./images/img2.png";
import img3 from "./images/img3.png";
import img4 from "./images/img4.png";
import img5 from "./images/img5.png";
import img6 from "./images/img6.png";

function App() {

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % 3);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>

      {/* Navbar */}
      <nav className="nav">
        <h2 className="logo">Fathima Gesny.</h2>
        <div className="nav-links">
          <a href="#projects">projects</a>
          <a href="#about">about</a>
          <a href="#contact">contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">

        <div className="left fade-left">
          
          <h1 className="name">Fathima Gesny</h1>
        </div>

        <div className="right fade-right">
          <h1>About Me</h1>
          <p>
            Aspiring Computer Science Engineering student passionate about building
            clean and user-friendly interfaces. Skilled in React, JavaScript, and
            full-stack development using MERN stack.
          </p>
          
        </div>

      </section>

      {/* UI Projects */}
      <section id="projects" className="projects fade-up">
        <h2>UI Projects</h2>

        <div className="project-grid">

          {/* FIXED SLIDER CARD */}
          <div className="card">

            <div className="slider">
              <img src={img1} alt="Recipe app screen 1" className={index === 0 ? "slide active" : "slide"} />
              <img src={img2} alt="Recipe app screen 1" className={index === 1 ? "slide active" : "slide"} />
              <img src={img3} alt="Recipe app screen 1" className={index === 2 ? "slide active" : "slide"} />
            </div>

            <h3>Recipe App UI</h3>

  <p>
    A Flutter-based recipe application featuring category-wise browsing,
modern UI components, and visually rich food cards. Focused on clean
design, smooth navigation, and user-friendly mobile experience.

  </p>

          </div>

          {/* SECOND CARD */}
          <div className="card">
            <div className="slider">
              <img src={img4} alt="Recipe app screen 1" className={index === 0 ? "slide active" : "slide"} />
              <img src={img5} alt="Recipe app screen 1" className={index === 1 ? "slide active" : "slide"} />
              <img src={img6} alt="Recipe app screen 1" className={index === 2 ? "slide active" : "slide"} />
            </div>

            <h3>UI Practice project</h3>

  <p>
    Recreated an existing UI design for learning purposes, focusing on layout structuring,
styling, and responsive design to strengthen frontend development skills.


  </p>
          </div>

        </div>
      </section>

      {/* Development Projects */}
      <section className="projects fade-up">
  <h2>Development Projects</h2>

  <div className="project-grid">

    {/* Project 1 */}
    <div className="card">
      <div className="date-badge">
        
        <b>17 Jul, 2025 - Present</b>
      </div>

      <h3>Multimodal Cervical Cancer Detection</h3>
      <p>
        AI-based healthcare system using Vision Transformers and XGBoost.
      </p>
    </div>

    {/* Project 2 */}
    <div className="card">
      <div className="date-badge">
        {/* <span>FEB</span> */}
        <b>17 Jan, 2025 - 07 Apr, 2025</b>
      </div>

      <h3>Alumni Connect</h3>
      <p>
        Platform for student-alumni networking with ML-based suggestions.
      </p>
    </div>

    {/* Project 3 */}
    <div className="card">
      <div className="date-badge">
        {/* <span>MAR</span> */}
        <b>01 Jul, 2024 - 06 Aug, 2024</b>
      </div>

      <h3>Library Management System</h3>
      <p>
        MERN stack application to manage books with CRUD operations.
      </p>
    </div>

  </div>
</section>


      {/* Skills */}
      <section className="projects">
        <h2>Skills</h2>
        <p>HTML, CSS, JavaScript, React, Node.js, Express, MongoDB</p>
      </section>

     {/* Internships */}
<section className="section">

  <h2>Internships</h2>

  <div className="internship-grid">

    <div className="intern-card">
      <h3>MERN Stack Internship</h3>
      <p>Built a full-stack Library Management App using MERN stack.</p>
    </div>

    <div className="intern-card">
      <h3>Flutter Internship</h3>
      <p>Worked on UI design, navigation, and API integration.</p>
    </div>

    <div className="intern-card">
      <h3>E-commerce MERN Internship</h3>
      <p>Developed an e-commerce web app with product management and APIs.</p>
    </div>

  </div>

</section>


{/* Contact */}
<section className="section contact-box">

  <h2>Contact</h2>

  <div className="contact-item">
    <span>📧</span>
    <p>fathimagesny44@gmail.com</p>
  </div>

  <div className="contact-item">
    <span>📞</span>
    <p>+91 8943860645</p>
  </div>

  <div className="contact-item">
    <span>💻</span>
    <p>github.com/Fathimagesny</p>
  </div>

  <div className="contact-item">
    <span>💻</span>
    <p>https://linkedin.com/in/fathima-gesny-617454255</p>
  </div>
</section>


    </div>
  );
}

export default App;
