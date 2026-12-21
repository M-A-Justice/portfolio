import OrbitalRings from '../orbital-rings';
import { ArrowDown } from 'lucide-react';

export default function HeroSection({ isActive }: { isActive: boolean }) {
  return (
    <section
      id="home"
      className={`hero page-panel ${isActive ? 'is-active' : ''}`}
      aria-labelledby="hero-title"
    >
      {/* <div className="hero-top">
            <span className="eyebrow">
              <span className="status-dot" /> MICHAEL JUSTICE / FULL STACK SOFTWARE ENGINEER
            </span>
            <span className="edition">Thoughtfully Engineered. Personally Made.</span>
          </div> */}
      <div className="hero-title-wrap">
        <h1 id="hero-title">
          <span className="sr-only">Michael Justice — </span>
          Engineer<span className="ampersand">&</span>
          <br />
          <span className="maker-line">
            Maker<span className="orange">.</span>
          </span>
        </h1>
        <div className="hero-aside">
          <div className="coordinate">[ IDEAS → PRODUCTION ]</div>
          <p>
            6+ years building for the web.
            <br />
            From React interfaces
            <br />
            to APIs and cloud infrastructure.
            <br />
            <span>A maker at heart.</span>
          </p>
        </div>
        <OrbitalRings />
      </div>
      <div className="hero-bottom">
        <span>
          FULL STACK ENGINEERING <span className="orange">/</span> A HANDS-ON APPROACH
        </span>
        <a href="#work" className="scroll-explore">
          SCROLL TO EXPLORE
          <span className="round-link" aria-hidden="true">
            <ArrowDown size={22} />
          </span>
        </a>
      </div>
    </section>
  );
}
