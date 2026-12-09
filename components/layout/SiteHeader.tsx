'use client';
import { useEffect, useState } from 'react';
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return (
    <>
      <header className="header">
        <a className="wordmark" href="#home" aria-label="Mustafa Saied home">
          ms<span>✳︎</span>
        </a>
        <span className="header-caption">
          FRONT-END ENGINEER
          <br />
          WITH AN ARTIST’S INSTINCT
        </span>
        <nav className="nav" aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#about">The person</a>
          <a href="#contact">
            Say hello <span>✳︎</span>
          </a>
        </nav>
        <div className="nav-tools">
          <button
            className="motion-switch"
            aria-label="Turn motion off"
            aria-pressed="true"
          >
            <span aria-hidden="true">◌</span>
            <span className="motion-text">Motion on</span>
          </button>
          <button
            className="menu-toggle"
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
      </header>
      <nav
        id="mobile-nav"
        className="mobile-nav"
        hidden={!open}
        aria-label="Mobile navigation"
        onClick={() => setOpen(false)}
      >
        <a href="#work">Selected work</a>
        <a href="#about">The person</a>
        <a href="#contact">Say hello</a>
      </nav>
    </>
  );
}
