import { useState } from 'react';
import './LikeButton.css';

function LikeButton() {
  const [liked, setLiked] = useState(localStorage.getItem('portfolioLiked') === 'true');
  const [burst, setBurst] = useState(false);

  const toggle = () => {
    const next = !liked;
    setLiked(next);
    localStorage.setItem('portfolioLiked', String(next));
    if (next) {
      setBurst(true);
      setTimeout(() => setBurst(false), 600);
    }
  };

  return (
    <button
      type="button"
      className={`like-button ${liked ? 'liked' : ''} ${burst ? 'burst' : ''}`}
      onClick={toggle}
      aria-pressed={liked}
      aria-label={liked ? 'Remove like' : 'Like this portfolio'}
    >
      <svg viewBox="0 0 24 24" className="heart">
        <path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.2 2.9 4.5 6.5 4.5c2 0 3.7 1.1 5.5 3.2 1.8-2.1 3.5-3.2 5.5-3.2 3.6 0 5.7 3.7 4.1 7.3C19.5 16.4 12 21 12 21z" />
      </svg>
      <span className="like-text">{liked ? 'Liked' : 'Like'}</span>
      <span className="like-count">{liked ? 1 : 0}</span>
    </button>
  );
}

export default LikeButton;