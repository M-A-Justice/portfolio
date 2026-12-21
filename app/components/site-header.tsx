'use client';

import { useRef, useState } from 'react';
import { profile } from '../content';
import { ArrowUpRight, X, Menu, Download } from 'lucide-react';

export default function SiteHeader({ activePage }: { activePage: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <a href="#home" className="wordmark" aria-label="Michael Justice home">
        <span>
          <span className="orange">&lt;</span>Michael Justice<span className="orange">/&gt;</span>
        </span>
      </a>
      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={menuOpen ? 'nav open' : 'nav'}
      >
        {['Work', 'About', 'Experience'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            aria-current={activePage === item.toLowerCase() ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </a>
        ))}
        <a href={profile.resume} download onClick={() => setMenuOpen(false)}>
          Resume <span className="sr-only">(PDF download)</span>
          <Download size={12} />
        </a>
        <a
          className="nav-contact"
          href="#contact"
          aria-current={activePage === 'contact' ? 'location' : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Let’s talk <ArrowUpRight size={14} />
        </a>
      </nav>
      <button
        className="menu-toggle"
        ref={menuButtonRef}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
