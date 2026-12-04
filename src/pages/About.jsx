import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="about-main">
        <div className="about-text">
          <h1>About Me</h1>
          <p>
            Hi, I am Sakthiadithya Selvaraj, a web developer who loves building
            interactive websites with React, HTML, CSS and JavaScript. 
          </p>
        </div>
        <div className="about-image">
          <img src="/about.jpeg" alt="Adithya" />
        </div>
      </div>

      <div className="about-buttons">
        <Link to="/" className="page-button">Home</Link>
        <Link to="/projects" className="page-button">View Projects</Link>
        <Link to="/contact" className="page-button">Contact</Link>
      </div>
    </div>
  );
}

export default About;