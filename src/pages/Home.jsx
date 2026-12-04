import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ElectricLogo from '../components/ElectricLogo';
import ScrollExpand from '../components/ScrollExpand';
import TextPressure from '../components/TextPressure';
import LikeButton from '../components/LikeButton';
import '../App.css';

let introPlayed = false;

function Home() {
  const alreadyPlayed = introPlayed;

  const [showSplash, setShowSplash] = useState(!alreadyPlayed);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    if (alreadyPlayed) return undefined;
    const fadeTimer = setTimeout(() => setFade(true), 2500);
    const endTimer = setTimeout(() => {
      setShowSplash(false);
      introPlayed = true;
    }, 3300);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, [alreadyPlayed]);

  if (showSplash) {
    return (
      <ElectricLogo
  src="/logo.png"
  color="#7209b7"
  glowColor="#888888"
  scale={window.innerWidth < 600 ? 0.8 : 0.5}
/>
    );
  }

  return (
    <div className="home">
      <main className="hero">
        <div className="hero-logo">
          <ScrollExpand
            src="/hero.jpeg"
            alt="Adithya"
            duration={10000}
          instant={false}
     
          />
        </div>
        <div className="hover">
        <TextPressure text="Sakthiadithya Selvaraj" />
        <p>web developer</p>
        </div>
<div className="buttons">
  <Link to="/about"><button>About Me</button></Link>
<Link to="/projects"><button>View Projects</button></Link>
<Link to="/contact"><button>Contact</button></Link>
</div>

<div className="like-center">
  <LikeButton />
</div>
      </main>
    </div>
  );
}


export default Home;