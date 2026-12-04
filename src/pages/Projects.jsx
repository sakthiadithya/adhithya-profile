import { Link } from 'react-router-dom';
import './Projects.css';

const projects = [
  { title: 'Portfolio Website', text: 'React portfolio with an electric logo intro.' },
  { title: 'Weather App', text: 'Live weather using a public API.' },
  { title: 'Todo Manager', text: 'Add, edit and finish daily tasks.' },
  { title: 'E-Commerce UI', text: 'Product grid, cart and checkout screens.' },
  { title: 'Chat Interface', text: 'Clean messaging layout with animations.' },
  { title: 'Quiz Game', text: 'Timed questions with score tracking.' },
  { title: 'Blog Platform', text: 'Posts, tags and a reading mode.' },
  { title: 'Recipe Finder', text: 'Search meals and save favourites.' },
  { title: 'Dashboard', text: 'Charts and stats in a dark layout.' },
  { title: 'Landing Page', text: 'Animated one page product site.' },
];

function Projects() {
  const loop = [...projects, ...projects];

  return (
    <div className="projects-page">
      <h1 className="projects-title">My Projects</h1>

      <div className="loop-wrapper">
        <div className="loop-track">
          {loop.map((project, index) => (
            <div className="electric-card" key={index}>
              <div className="electric-inner">
                <span className="card-number">
                  {String((index % projects.length) + 1).padStart(2, '0')}
                </span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="projects-buttons">
        <Link to="/" className="page-button">Home</Link>
        <Link to="/about" className="page-button">About Me</Link>
        <Link to="/contact" className="page-button">Contact</Link>
      </div>
    </div>
  );
}

export default Projects;