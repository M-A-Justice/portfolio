'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { profile, projects } from './content';
import type { Project } from './content';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Hammer,
  X,
  Menu,
  Plus,
  Check,
  Copy,
  Download,
} from 'lucide-react';

type Category = 'All work' | 'Software' | 'Making';
export default function Home() {
  const [filter, setFilter] = useState<Category>('All work');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visibleProjects = projects.filter(
    (project) => filter === 'All work' || project.category === filter,
  );
  useEffect(() => {
    if (selected) {
      dialogRef.current?.showModal();
      dialogRef.current?.scrollTo(0, 0);
      document.getElementById('project-title')?.focus();
    } else dialogRef.current?.close();
  }, [selected]);
  useEffect(
    () => () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    },
    [],
  );
  function closeProject() {
    dialogRef.current?.close();
    setSelected(null);
  }
  async function copyEmail() {
    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    copyTimeoutRef.current = setTimeout(() => setCopyStatus('idle'), 5000);
  }
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header
        className="header"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuButtonRef.current?.focus();
          }
        }}
      >
        <a href="#" className="wordmark" aria-label="Michael Justice home">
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
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <a href={profile.resume} download onClick={() => setMenuOpen(false)}>
            Resume <span className="sr-only">(PDF download)</span>
            <Download size={12} />
          </a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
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
      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          {/* <div className="hero-top">
            <span className="eyebrow">
              <span className="status-dot" /> MICHAEL JUSTICE / FULL STACK SOFTWARE ENGINEER
            </span>
            <span className="edition">CODE, CRAFT & CURIOSITY</span>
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
            <div className="orbital" aria-hidden="true">
              <div />
              <span>+</span>
            </div>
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
        <section className="work section" id="work">
          <div className="section-heading">
            <div>
              <span className="eyebrow section-index">01 / SELECTED WORK</span>
              <h2>
                Built for real people.
                <br />
                <span className="muted">Measured by real impact.</span>
              </h2>
            </div>
            <p>
              Four production applications.
              <br />
              From interface to infrastructure.
            </p>
          </div>
          <div className="work-toolbar">
            <div className="filters" role="group" aria-label="Filter projects">
              {(['All work', 'Software', 'Making'] as Category[]).map((category) => (
                <button
                  key={category}
                  aria-pressed={filter === category}
                  aria-controls="project-results"
                  className={filter === category ? 'active' : ''}
                  onClick={() => setFilter(category)}
                >
                  {category}
                  <span aria-hidden="true">
                    {String(
                      projects.filter(
                        (project) => category === 'All work' || project.category === category,
                      ).length,
                    ).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>
            <span className="toolbar-note">SELECTED CONTRIBUTIONS AT DEN DEFENDERS ↙</span>
          </div>
          <p className="sr-only" role="status">
            {visibleProjects.length} projects shown{filter === 'All work' ? '' : ` in ${filter}`}.
          </p>
          <div className="project-grid" id="project-results">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className={`project-image ${project.className}`}>
                  <Image
                    fill
                    sizes="(max-width: 640px) 88vw, (max-width: 1440px) 43vw, 620px"
                    src={project.image}
                    alt={project.imageAlt ?? ''}
                    loading="lazy"
                  />
                  <div className="image-top" aria-hidden="true">
                    <span>
                      {project.category === 'Software' ? <Code2 size={12} /> : <Hammer size={12} />}{' '}
                      {project.category.toUpperCase()}
                    </span>
                    <span>{project.context}</span>
                  </div>
                  <div className="image-caption">{project.title}</div>
                  <span className="project-arrow" aria-hidden="true">
                    <ArrowUpRight size={24} />
                  </span>
                </div>
                <div className="project-info">
                  <span className="project-number">{project.id}</span>
                  <div>
                    <h3>
                      <button
                        className="project-open"
                        aria-haspopup="dialog"
                        onClick={() => setSelected(project)}
                      >
                        {project.name}
                      </button>
                    </h3>
                    <p>{project.tags.join(' / ')}</p>
                  </div>
                  <Plus size={16} aria-hidden="true" />
                </div>
              </article>
            ))}
          </div>
          {filter === 'Making' && (
            <div className="maker-note" role="status">
              <Hammer size={28} />
              <h3>Beyond the screen.</h3>
              <p>
                Making is part of how I approach building things. This collection currently focuses
                on my professional software work; hands-on projects will have a home here too.
              </p>
            </div>
          )}
          <div className="work-footnote">
            <span>
              <span className="orange">*</span> DOOR CONFIGURATOR: ACTUAL SCREENSHOTS / OTHER
              IMAGES: ILLUSTRATIVE
            </span>
            <span>BUILT TO SOLVE REAL PROBLEMS.</span>
          </div>
        </section>
        <section className="about section" id="about">
          <div className="about-label">
            <span className="eyebrow section-index">02 / THE PERSON BEHIND THE WORK</span>
            <div className="about-symbol" aria-hidden="true">
              <Code2 />
              <span>×</span>
              <Hammer />
            </div>
            <span className="small-note">
              ONE MIND.
              <br />
              MANY WAYS TO MAKE.
            </span>
          </div>
          <div className="about-content">
            <h2>
              Hi, I’m Michael.
              <br />
              An engineer with
              <br />a <span className="serif">maker’s mindset.</span>
            </h2>
            <p>
              I’m a full stack software engineer with 6+ years of experience designing, building,
              deploying, and maintaining cloud-native web applications. I work across the whole
              lifecycle, from frontend interfaces and backend APIs to database design and cloud
              infrastructure.
            </p>
            <p>
              I care about software that makes a practical difference: faster queries, more reliable
              applications, and workflows that save people time and money. Before my role at Den
              Defenders, I taught web development and mentored students toward technology careers.
            </p>
            <p>
              Outside software, I’m a maker. That same curiosity and hands-on approach shape how I
              solve problems on screen.
            </p>
            <div className="skill-groups">
              <div>
                <span className="eyebrow">
                  <Code2 size={14} /> FRONTEND & BACKEND
                </span>
                <p>
                  JavaScript · React · Redux · Next.js
                  <br />
                  HTML · CSS · Styled Components
                  <br />
                  Node.js · Express · REST APIs
                </p>
              </div>
              <div>
                <span className="eyebrow">
                  <Code2 size={14} /> DATA & DELIVERY
                </span>
                <p>
                  MongoDB · PostgreSQL · AWS
                  <br />
                  Docker · GitHub · CircleCI
                  <br />
                  Jest · Enzyme · Sentry
                </p>
              </div>
            </div>
            <div className="profile-links">
              <a href={profile.resume} download>
                Download resume <span className="sr-only">(PDF)</span>
                <Download size={15} />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={15} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
        <section className="experience section" id="experience">
          <div className="section-heading">
            <div>
              <span className="eyebrow section-index">03 / EXPERIENCE & EDUCATION</span>
              <h2>Building. Teaching. Learning.</h2>
            </div>
            <span className="process-note">A CAREER GROUNDED IN PRACTICE.</span>
          </div>
          <div className="impact-grid">
            <div>
              <strong>95%</strong>
              <span>
                Reduction in backend data retrieval time
                <br />
                Bear Hands Pro
              </span>
            </div>
            <div>
              <strong>98%</strong>
              <span>
                Crash-free production sessions
                <br />
                Bear Hands Pro
              </span>
            </div>
            <div>
              <strong>~$3,500</strong>
              <span>
                Monthly costs eliminated
                <br />
                Video Interview Platform
              </span>
            </div>
          </div>
          <div className="experience-list">
            <article className="experience-row">
              <div className="experience-date">2022 — Present</div>
              <div>
                <h3>Full Stack Software Engineer</h3>
                <p className="experience-company">Den Defenders · Sacramento, CA</p>
                <p>
                  Led full-stack development of four production web applications supporting
                  customer-facing products, internal operations, and business automation. Primary
                  engineering resource for performance, reliability, and production troubleshooting.
                </p>
              </div>
            </article>
            <article className="experience-row">
              <div className="experience-date">2020 — 2022</div>
              <div>
                <h3>Computer Science Pre-Apprenticeship Instructor</h3>
                <p className="experience-company">Computing For All · Seattle, WA</p>
                <p>
                  Designed and taught HTML, CSS, JavaScript, and computer science curriculum while
                  mentoring students toward industry certifications and careers in technology.
                </p>
              </div>
            </article>
            <article className="experience-row">
              <div className="experience-date">2020</div>
              <div>
                <h3>Advanced Software Engineering Immersive</h3>
                <p className="experience-company">Hack Reactor · Seattle, WA</p>
              </div>
            </article>
          </div>
        </section>
        <section className="contact section" id="contact" tabIndex={-1}>
          <span className="eyebrow section-index">04 / WHAT’S NEXT?</span>
          <div className="contact-main">
            <h2>
              Have a good idea?
              <br />
              Let’s <span className="serif">make it real.</span>
              <span className="orange">↗</span>
            </h2>
            <a
              className="contact-circle"
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
            >
              <ArrowUpRight size={38} />
            </a>
          </div>
          <div className="contact-bottom">
            <div>
              <a href={`mailto:${profile.email}`} className="email">
                {profile.email}
              </a>
              <button className="copy-button" onClick={copyEmail} aria-label="Copy email address">
                {copyStatus === 'copied' ? <Check size={16} /> : <Copy size={16} />}
              </button>
              <span className="copy-feedback" role="status">
                {copyStatus === 'copied'
                  ? 'Copied!'
                  : copyStatus === 'error'
                    ? 'Copy unavailable. Select the email address to copy it.'
                    : ''}
              </span>
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={13} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <a className="wordmark" href="#">
          <span>
            <span className="orange">&lt;</span>Michael Justice<span className="orange">/&gt;</span>
          </span>
        </a>
        <span>© {new Date().getFullYear()} · CODE, CRAFT & CURIOSITY</span>
        <a href="#">
          BACK TO TOP <ArrowUpRight size={13} />
        </a>
      </footer>
      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-title"
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href]',
          );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeProject();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < bounds.left ||
              event.clientX > bounds.right ||
              event.clientY < bounds.top ||
              event.clientY > bounds.bottom
            )
              closeProject();
          }
        }}
      >
        {selected && (
          <>
            <button className="dialog-close" onClick={closeProject} aria-label="Close project">
              <X />
            </button>
            <span className="eyebrow orange">
              {selected.category} / {selected.context}
            </span>
            <h2 id="project-title" tabIndex={-1}>
              {selected.name}
            </h2>
            <Image
              className={selected.screenshots ? 'project-screenshot' : undefined}
              width={selected.imageWidth ?? 1000}
              height={selected.imageHeight ?? 600}
              sizes="(max-width: 720px) 90vw, 640px"
              src={selected.image}
              alt={selected.imageAlt ?? ''}
            />
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <p>{selected.detail}</p>
            <p className="project-outcome">{selected.outcome}</p>
            <div className="dialog-tags">
              {selected.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {selected.screenshots && (
              <section className="screenshot-section" aria-labelledby="screenshots-heading">
                <h3 id="screenshots-heading">Across screen sizes.</h3>
                <p>
                  Desktop, tablet, and mobile views of the configurator. Select an image to view it
                  at full size in a new tab.
                </p>
                <a
                  className="screenshot-full-link"
                  href={selected.image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View full-size desktop screenshot <ArrowUpRight size={16} />
                </a>
                <div className="screenshot-gallery">
                  {selected.screenshots.map((screenshot) => (
                    <figure
                      key={screenshot.src}
                      className={screenshot.wide ? 'screenshot-wide' : undefined}
                    >
                      <a
                        href={screenshot.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View full-size screenshot: ${screenshot.caption} (opens in a new tab)`}
                      >
                        <Image
                          src={screenshot.src}
                          width={screenshot.width}
                          height={screenshot.height}
                          alt={screenshot.alt}
                          loading="lazy"
                          sizes={
                            screenshot.wide
                              ? '(max-width: 720px) 85vw, 640px'
                              : '(max-width: 420px) 80vw, (max-width: 720px) 40vw, 308px'
                          }
                        />
                      </a>
                      <figcaption>{screenshot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            <p className="sample-note">
              {selected.screenshots
                ? 'Professional work at Den Defenders. These are actual screenshots of the security door configurator.'
                : 'Professional work at Den Defenders. Photography is illustrative, rather than a screenshot of the application.'}
            </p>
            {selected.url && (
              <a
                href={selected.url}
                className="dialog-contact"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit project website <ArrowUpRight size={16} />
              </a>
            )}
            <a href="#contact" onClick={closeProject} className="dialog-contact">
              Talk about a project <ArrowRight size={16} />
            </a>
          </>
        )}
      </dialog>
    </>
  );
}
