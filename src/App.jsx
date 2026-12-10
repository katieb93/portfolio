import { useCallback, useEffect, useRef, useState } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ProjectModal from "./ProjectModal";
import {
  SERVICES,
  PROCESS,
  CLIENT_WORK,
  PROJECTS,
  JOURNEY,
  SKILLS,
  TECH_SKILLS,
  EXPERIENCE,
  EDUCATION,
} from "./content";
import { EMAIL, WRITING_SITE_URL, PHOTOGRAPHY_URL } from "./links";
import heroPhoto from "./assets/hero-selfie.jpg";

const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

function StatusPill({ status }) {
  return (
    <span className={`status status-${status === "Live" ? "live" : "dev"}`}>{status}</span>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="card reveal">
      <div className="card-top">
        <h3 className="card-title">{project.title}</h3>
        <div className="pill-divider">
          <StatusPill status={project.status} />
        </div>
      </div>

      <p className="card-tagline">{project.tagline}</p>

      <ul className="stack" aria-label="Built with">
        {project.stack.slice(0, 4).map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      {project.liveUrl && (
        <a className="card-live" href={project.liveUrl} target="_blank" rel="noreferrer">
          Play it live ↗
        </a>
      )}

      <button className="card-open" type="button" onClick={() => onOpen(project)}>
        Read more →
      </button>
    </article>
  );
}

export default function App() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);
  const heroRef = useRef(null);
  const photoRef = useRef(null);

  // Header shadow + gentle hero drift on scroll (same feel as the writing site)
  useEffect(() => {
    const header = document.querySelector(".site-header");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        header?.classList.toggle("is-scrolled", y > 10);
        if (!reduce && photoRef.current) {
          photoRef.current.style.transform = `translate3d(0, ${y * 0.07}px, 0) scale(1.08)`;
        }
        if (!reduce && heroRef.current) {
          heroRef.current.style.transform = `translate3d(0, ${y * -0.04}px, 0)`;
        }
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fade-up reveal for cards and scenes
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SiteHeader />

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero" aria-label="Introduction">
          <div ref={heroRef} className="hero-inner">
            <figure className="hero-figure">
              <div className="hero-arch">
                <img
                  ref={photoRef}
                  className="hero-photo"
                  src={heroPhoto}
                  alt="Katie taking a photo of her reflection with a 35mm camera"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="hero-caption">Self-portrait on 35mm · Austin, Texas</figcaption>
            </figure>

            <div className="hero-lockup">
              <p className="hero-kicker">Web design &amp; content</p>
              <h1 className="hero-name">
                <span className="hero-first">Katie</span>
                <span className="hero-middle">Elizabeth</span>
              </h1>

              <span className="hero-rule" aria-hidden="true" />

              <p className="hero-tagline">
                Websites and words for small businesses, creatives and anyone with a story to
                tell. Designed, written and built by one person, start to finish.
              </p>

              <div className="hero-actions">
                <a className="btn btn-solid" href="#contact">
                  Let’s work together
                </a>
                <a className="btn btn-ghost" href="#work">
                  See my work
                </a>
              </div>
              <p className="hero-recent">
                Most recently: web content for Austin’s Paramount &amp; State Theatres.
              </p>
              <a className="hero-scenic" href="#story">
                …or scroll on down for the scenic route ↓
              </a>
            </div>

          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="block">
          <div className="block-head">
            <h2 className="block-title">How I Can Help</h2>
            <p className="block-sub">
              Whether you’re starting from scratch or giving an old site a glow-up, I can take
              care of the look, the words and the build.
            </p>
          </div>

          <div className="services">
            {SERVICES.map((s, i) => (
              <article key={s.title} className="service reveal">
                <span className="service-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-text">{s.text}</p>
              </article>
            ))}
          </div>

          <div className="process">
            <h3 className="process-title">How it works</h3>
            <ol className="process-steps">
              {PROCESS.map((step) => (
                <li key={step.title} className="reveal">
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Featured client work ---------- */}
        <section id="work" className="block block-tint">
          <div className="block-head">
            <h2 className="block-title">Featured Work</h2>
            <p className="block-sub">Real pages, real brand, real deadlines.</p>
          </div>

          <article className="client reveal">
            <header className="client-head">
              <p className="client-place">{CLIENT_WORK.place}</p>
              <h3 className="client-name">{CLIENT_WORK.client}</h3>
              <p className="client-role">
                {CLIENT_WORK.role} · {CLIENT_WORK.dates}
              </p>
            </header>

            <div className="client-body">
              <div>
                <p className="client-intro">{CLIENT_WORK.intro}</p>
                <ul className="stack client-tags" aria-label="Tools and skills">
                  {CLIENT_WORK.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="client-label">What I did</h4>
                <ul className="client-list">
                  {CLIENT_WORK.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="client-links">
              {CLIENT_WORK.examples
                .filter((e) => e.url)
                .map((e) => (
                  <a key={e.label} href={e.url} target="_blank" rel="noreferrer">
                    {e.label} ↗
                  </a>
                ))}
            </div>
          </article>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="block">
          <div className="block-head">
            <h2 className="block-title">Projects</h2>
            <p className="block-sub">
              My own web apps. Every one, this site included, is entirely my own work: the
              writing, the design and the build.
            </p>
          </div>

          <div className="card-grid">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={setActive} />
            ))}
          </div>
        </section>

        {/* ---------- Story ---------- */}
        <section id="story" className="block block-tint">
          <div className="block-head">
            <h2 className="block-title">The Scenic Route</h2>
            <p className="block-sub">How a screenwriter ended up building websites, in six scenes.</p>
          </div>

          <ol className="scenes">
            {JOURNEY.map((scene, i) => {
              const project = scene.project && byId[scene.project];
              return (
                <li key={scene.slug} className="scene reveal">
                  <div className="scene-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="scene-body">
                    <p className="scene-slug">{scene.slug}</p>
                    <h3 className="scene-title">{scene.title}</h3>
                    {scene.body.map((p) => (
                      <p key={p} className="scene-text">
                        {p}
                      </p>
                    ))}

                    {scene.chips && (
                      <ul className="chips" aria-label="Companies">
                        {scene.chips.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    )}

                    {project && (
                      <button
                        type="button"
                        className="scene-project"
                        onClick={() => setActive(project)}
                      >
                        <span className="scene-project-label">Which led to →</span>
                        <span className="scene-project-title">{project.title}</span>
                        <span className="scene-project-text">
                          {scene.projectIntro ?? project.origin}
                        </span>
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ---------- Experience ---------- */}
        <section id="experience" className="block">
          <div className="block-head">
            <h2 className="block-title">Experience</h2>
            <p className="block-sub">Brands I’ve written, designed and built for.</p>
          </div>

          <div className="resume">
            <div className="resume-group">
              <h3 className="resume-label">What I’m good at</h3>
              <ul className="chips chips-lg">
                {SKILLS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="resume-group">
              <h3 className="resume-label">Technical skills &amp; languages</h3>
              <ul className="chips chips-lg">
                {TECH_SKILLS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="resume-group">
              <h3 className="resume-label">Where I’ve worked</h3>
              {EXPERIENCE.map((job) => (
                <article key={job.company} className="job">
                  <header className="job-head">
                    <div>
                      <h4 className="job-company">{job.company}</h4>
                      <p className="job-role">{job.role}</p>
                    </div>
                    <p className="job-meta">
                      {job.dates}
                      <br />
                      {job.place}
                    </p>
                  </header>
                  <ul className="job-bullets">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="resume-group">
              <h3 className="resume-label">Education</h3>
              <ul className="edu">
                {EDUCATION.map((e) => (
                  <li key={e.school}>
                    <span className="edu-year">{e.year}</span>
                    <span>
                      <strong>{e.school}</strong>
                      <br />
                      {e.degree}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="block block-tint">
          <div className="about">
            <h2 className="block-title">About Me</h2>
            <p className="about-lede">
              Hello! I’m Katie, a writer, designer and web builder with a passion for storytelling
              and creativity.
            </p>
            <h3 className="about-head">My journey</h3>
            <p className="about-text">
              I graduated in 2016 from the University of Texas at Austin with a B.S. in
              Radio-Television-Film and a certificate in creative writing. My love for storytelling
              led me to write several novels and screenplays, even winning an award with Austin’s
              chapter of SCBWI. After undergrad, I moved to Los Angeles to pursue an MFA in Writing
              and Producing for Television at Loyola Marymount University. There, I honed my skills
              in film and television development, produced a short film, and immersed myself in
              writing. I also taught myself Adobe’s entire suite of tools, diving deep into editing
              and music curation.
            </p>

            <h3 className="about-head">The pivot to tech</h3>
            <p className="about-text">
              As I worked in UX and copywriting, crafting knowledge bases, social media campaigns,
              and UI/UX copy for website overhauls, I found myself increasingly curious about the
              technical side of things. That curiosity led me to take a leap in 2023, enrolling at
              Springboard to expand my skill set. Most recently, I put it all to work building web
              pages and content for Austin’s Paramount and State Theatres.
            </p>

            <h3 className="about-head">Where I am now</h3>
            <p className="about-text">
              Today, I’m fluent in Python, JavaScript, ReactJS and much more. I’ve combined my
              background in writing and film with my passion for building to create websites and web
              apps that make the world a more beautiful and creative place. For the same reasons I
              fell in love with cinema, I’ve fallen in love with coding: it gives me a chance to
              innovate, tell a story, and share my mind with the world.
            </p>

            <h3 className="about-head">My projects</h3>
            <ul className="about-projects">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => setActive(p)}>
                    {p.title}
                  </button>
                  : {p.tagline}
                </li>
              ))}
            </ul>

            <h3 className="about-head">More about me</h3>
            <p className="about-text">
              A fourth-generation Austinite raised across various counties in Texas, I’ve always
              dreamed of community coffee shops, quick-witted friends and a constantly stimulated
              imagination. I found all three on the East Side of Austin, where my characters were
              born from the artists, musicians, novelists and poets I met.
            </p>
            <p className="about-text">
              I write and speak at a dizzying WPM (thanks, Lorelai Gilmore and Joshua Lyman!), often
              with LCD Soundsystem or R.E.M. as my soundtrack. I’m excited to bring my blend of
              creativity and technical skill to your project.
            </p>
            <p className="about-text about-strong">Let’s build something amazing together.</p>
            <p className="about-text">
              I also write novels and shoot 35mm film.{" "}
              <a href={WRITING_SITE_URL}>Read the manuscripts →</a>{" "}
              <span aria-hidden="true">·</span>{" "}
              <a href={PHOTOGRAPHY_URL}>See the photography →</a>
            </p>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="cta">
          <h2 className="cta-title">Have a project in mind?</h2>
          <p className="cta-text">
            A brand-new website, a refresh, or just the right words: I’d love to hear about it.
            Tell me a little about what you need and I’ll get back to you.
          </p>
          <a className="btn btn-solid btn-lg" href={`mailto:${EMAIL}?subject=Project%20inquiry`}>
            Email me
          </a>
          <p className="cta-email">{EMAIL}</p>
        </section>

        <SiteFooter />
      </main>

      {active && <ProjectModal key={active.id} project={active} onClose={close} />}
    </>
  );
}
