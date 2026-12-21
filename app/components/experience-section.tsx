export default function ExperienceSection({ isActive }: { isActive: boolean }) {
  return (
    <section
      className={`experience section page-panel ${isActive ? 'is-active' : ''}`}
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
  );
}
