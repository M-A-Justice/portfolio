'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import OrbitalRings from './orbital-rings';
import { makerSkills, profile, projects } from './content';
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
const workCopy = {
  Software: {
    heading: 'Built for real people.',
    subheading: 'Measured by real impact.',
    introduction: ['Four production applications.', 'From interface to infrastructure.'],
    note: 'SELECTED CONTRIBUTIONS AT DEN DEFENDERS',
  },
  'All work': {
    heading: 'Thoughtfully Engineered.',
    subheading: 'Personally Made.',
    introduction: ['Explore the things I build.', 'On screen and beyond.'],
    note: 'SOFTWARE & HANDS-ON BUILDS',
  },
  Making: {
    heading: 'Designed digitally.',
    subheading: 'Made tangible.',
    introduction: [
      'From 3D design to animatronics.',
      'Design, fabrication, electronics, and code.',
    ],
    note: 'FROM THE WORKBENCH',
  },
};
const portfolioPages = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
export default function Home() {
  const [activePage, setActivePage] = useState('home');
  const [filter, setFilter] = useState<Category>('Software');
  const copy = workCopy[filter];
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const projectGallery = selected?.gallery ?? selected?.screenshots;
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visibleProjects = projects.filter(
    (project) => filter === 'All work' || project.category === filter,
  );
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActivePage(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    );
    document.querySelectorAll('.page-panel').forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);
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
    dialogRef.current?.querySelectorAll('video').forEach((video) => video.pause());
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
      <main id="main-content" tabIndex={-1}>
        <section
          id="home"
          className={`hero page-panel ${activePage === 'home' ? 'is-active' : ''}`}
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
        <section
          className={`work section page-panel ${activePage === 'work' ? 'is-active' : ''}`}
          id="work"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow section-index">01 / SELECTED WORK</span>
              <h2>
                {copy.heading}
                <br />
                <span className="muted">{copy.subheading}</span>
              </h2>
            </div>
            <p>
              {copy.introduction[0]}
              <br />
              {copy.introduction[1]}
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
            <span className="toolbar-note">{copy.note}</span>
          </div>
          <p className="sr-only" role="status">
            {visibleProjects.length} projects shown{filter === 'All work' ? '' : ` in ${filter}`}.
          </p>
          <div className="project-grid" id="project-results" data-category={filter}>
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
          {filter === 'Software' && (
            <div className="work-footnote">
              <span>
                <span className="orange">*</span> ACTUAL PROJECT SCREENSHOTS
              </span>
              <span>BUILT TO SOLVE REAL PROBLEMS.</span>
            </div>
          )}
        </section>
        <section
          className={`about section page-panel ${activePage === 'about' ? 'is-active' : ''}`}
          id="about"
        >
          <div className="about-label">
            <span className="eyebrow section-index">02 / THE PERSON BEHIND THE WORK</span>
            <Image
              className="about-portrait"
              src="/images/michael-justice.webp"
              alt="Michael Justice"
              width={640}
              height={640}
              sizes="(max-width: 640px) 120px, 230px"
            />
            <span className="small-note">
              FROM FIRST SKETCH
              <br />
              TO FINAL DETAIL.
            </span>
          </div>
          <div className="about-content">
            <h2>
              Hi, I’m Michael.
              <br />
              An engineer who loves
              <br />
              <span className="serif">bringing ideas to life.</span>
            </h2>
            <p>
              I’m a full stack software engineer with 6+ years of experience designing, building,
              deploying, and maintaining cloud-native web applications. I work across the whole
              lifecycle, from frontend interfaces and backend APIs to database design and cloud
              infrastructure.
            </p>
            <p>
              I care about software that makes a practical difference: intuitive interfaces, more
              reliable applications, and workflows that save people time and money. Before my role
              at Den Defenders, I taught web development and mentored students toward technology
              careers.
            </p>
            <p>
              Outside software, I use Fusion 360, Blender, and 3D printing to take projects from an
              initial sketch to a finished piece. I enjoy working through the details of form,
              materials, and assembly, especially when making something personal for someone. That
              same attention to detail and hands-on approach shape how I solve problems on screen.
            </p>
            <div className="skill-groups">
              <div className="maker-skill-group">
                <span className="eyebrow">
                  <Hammer size={14} /> ON THE WORKBENCH
                </span>
                <p>{makerSkills.join(' · ')}</p>
              </div>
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
        <section
          className={`experience section page-panel ${activePage === 'experience' ? 'is-active' : ''}`}
          id="experience"
        >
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
              <div className="experience-date">2022 — 2026</div>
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
        <section
          className={`contact section page-panel ${activePage === 'contact' ? 'is-active' : ''}`}
          id="contact"
          tabIndex={-1}
        >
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
      <nav className="page-navigation" aria-label="Page navigation">
        {portfolioPages.map((page, index) => (
          <a
            key={page.id}
            href={`#${page.id}`}
            aria-label={`Page ${index + 1}: ${page.label}`}
            aria-current={activePage === page.id ? 'location' : undefined}
          >
            <span className="page-navigation-label" aria-hidden="true">
              {String(index + 1).padStart(2, '0')} / {page.label}
            </span>
            <span className="page-dot" aria-hidden="true" />
          </a>
        ))}
      </nav>
      <footer>
        <a className="wordmark" href="#home">
          <span>
            <span className="orange">&lt;</span>Michael Justice<span className="orange">/&gt;</span>
          </span>
        </a>
        {/* <span>© {new Date().getFullYear()} · Thoughtfully Engineered. Personally Made.</span> */}
        <a href="#home">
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
              className={projectGallery ? 'project-screenshot' : undefined}
              width={selected.imageWidth ?? 1000}
              height={selected.imageHeight ?? 600}
              sizes="(max-width: 720px) 90vw, 640px"
              src={selected.image}
              alt={selected.imageAlt ?? ''}
            />
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <p>{selected.detail}</p>
            {selected.buildDetails && (
              <section className="project-build-details" aria-labelledby="build-details-heading">
                <h3 id="build-details-heading">How it works.</h3>
                <div className="build-details-grid">
                  {selected.buildDetails.map((detail) => (
                    <article key={detail.title}>
                      <h4>{detail.title}</h4>
                      <p>{detail.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}
            <p className="project-outcome">{selected.outcome}</p>
            <div className="dialog-tags">
              {selected.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {selected.documents && (
              <section className="project-documents" aria-labelledby="documents-heading">
                <h3 id="documents-heading">From inspection to deliverable.</h3>
                <p>
                  Sample documents generated from a test job. The previews show the first page; open
                  the PDF to see the complete document.
                </p>
                <div className="project-documents-grid">
                  {selected.documents.map((document) => (
                    <article className="document-card" key={document.src}>
                      <a
                        className="document-preview"
                        href={document.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Preview ${document.title} PDF (opens in a new tab)`}
                      >
                        <Image
                          src={document.preview}
                          width={document.width}
                          height={document.height}
                          alt={`First page of the test-job ${document.title.toLowerCase()}`}
                          loading="lazy"
                          sizes="(max-width: 640px) 80vw, 300px"
                        />
                      </a>
                      <h4>{document.title}</h4>
                      <span className="document-meta">
                        TEST JOB · PDF · {document.pages} {document.pages === 1 ? 'PAGE' : 'PAGES'}{' '}
                        · {Math.round(document.bytes / 1024)} KB
                      </span>
                      <p>{document.description}</p>
                      <div className="document-actions">
                        <a
                          href={document.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${document.title} PDF (opens in a new tab)`}
                        >
                          View PDF <ArrowUpRight size={15} />
                        </a>
                        <a
                          href={document.src}
                          download
                          aria-label={`Download ${document.title} PDF`}
                        >
                          Download <Download size={15} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
            {selected.videos && (
              <section className="project-demos" aria-labelledby="demos-heading">
                <h3 id="demos-heading">See it come to life.</h3>
                <p>
                  {selected.videoDescription ??
                    'Movement, lighting, and assembly tests from the build. These silent clips play on demand.'}
                </p>
                <div className="project-demos-grid">
                  {selected.videos.map((video) => (
                    <figure key={video.src}>
                      <video
                        controls
                        muted
                        playsInline
                        preload="none"
                        poster={video.poster}
                        width={video.width}
                        height={video.height}
                        aria-label={video.caption}
                      >
                        <source src={video.src} type="video/mp4" />
                        Your browser does not support this video.{' '}
                        <a href={video.src}>Open the clip</a>.
                      </video>
                      <figcaption>{video.caption}</figcaption>
                      <a
                        className="demo-full-link"
                        href={video.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${video.caption} video (opens in a new tab)`}
                      >
                        Open video <ArrowUpRight size={14} />
                      </a>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            {projectGallery && (
              <section className="screenshot-section" aria-labelledby="screenshots-heading">
                <h3 id="screenshots-heading">A closer look.</h3>
                <p>
                  {selected.galleryDescription ??
                    'Application screens across desktop, tablet, and mobile. Select an image to view it at full size in a new tab.'}
                </p>
                <a
                  className="screenshot-full-link"
                  href={selected.image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {selected.category === 'Making'
                    ? 'View full-size project photo'
                    : 'View full-size desktop screenshot'}{' '}
                  <ArrowUpRight size={16} />
                </a>
                <div className="screenshot-gallery">
                  {projectGallery.map((screenshot) => (
                    <figure
                      key={screenshot.src}
                      className={screenshot.wide ? 'screenshot-wide' : undefined}
                    >
                      <a
                        href={screenshot.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View full-size image: ${screenshot.caption} (opens in a new tab)`}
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
              {selected.mediaCredit ??
                (selected.screenshots
                  ? `Professional work at Den Defenders. These are actual screenshots of ${selected.name}.`
                  : 'Professional work at Den Defenders. Photography is illustrative, rather than a screenshot of the application.')}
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
