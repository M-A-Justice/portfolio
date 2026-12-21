import Image from 'next/image';
import { makerSkills, profile } from '../content';
import { ArrowUpRight, Code2, Hammer, Download } from 'lucide-react';

export default function AboutSection({ isActive }: { isActive: boolean }) {
  return (
    <section className={`about section page-panel ${isActive ? 'is-active' : ''}`} id="about">
      <div className="about-label">
        <span className="eyebrow section-index">02 / THE PERSON BEHIND THE WORK</span>
        <Image
          className="about-portrait"
          src="/images/michael-justice-portrait.webp"
          alt="Michael Justice"
          width={800}
          height={1087}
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
          reliable applications, and workflows that save people time and money. Before my role at
          Den Defenders, I taught web development and mentored students toward technology careers.
        </p>
        <p>
          Outside software, I use Fusion 360, Blender, and 3D printing to take projects from an
          initial sketch to a finished piece. I enjoy working through the details of form,
          materials, and assembly, especially when making something personal for someone. That same
          attention to detail and hands-on approach shape how I solve problems on screen.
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
  );
}
