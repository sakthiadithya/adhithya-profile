import { Link } from 'react-router-dom';
import './Contact.css';

const contacts = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/sakthi._.str/?hl=en',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sakthiadithya-selvaraj-4a642a326/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <line x1="8" y1="10" x2="8" y2="16" />
        <circle cx="8" cy="7.5" r="0.8" fill="currentColor" />
        <path d="M12 16v-6m0 3c0-2 1.5-3 3-3s2.5 1 2.5 3v3" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/sakthiadithya',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    ),
  },
  {
    name: 'Email',
    href: 'mailto:sakthiadithya47@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

function Contact() {
  return (
    <div className="contact-page">
      <h1 className="contact-title">Contact Me</h1>

      <div className="orbit">
        <div className="orbit-ring" />

        <div className="orbit-center-wrap">
  <div className="orbit-center-inner">
    <img src="/logo.png" alt="Adithya" />
  </div>
</div>
        {contacts.map((item, index) => (
          <div
            className="orbit-arm"
            key={item.name}
            style={{ '--start': `${(360 / contacts.length) * index}deg` }}
          >
            <a
              className="orbit-icon"
              href={item.href}
              target={item.name === 'Email' ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={item.name}
              title={item.name}
              style={{ '--start': `${(360 / contacts.length) * index}deg` }}
            >
              {item.icon}
            </a>
          </div>
        ))}
      </div>

      <div className="contact-buttons">
        <Link to="/" className="page-button">Home</Link>
        <Link to="/about" className="page-button">About Me</Link>
        <Link to="/projects" className="page-button">View Projects</Link>
      </div>
    </div>
  );
}

export default Contact;