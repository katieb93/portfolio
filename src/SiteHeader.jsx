import { EMAIL, GITHUB_URL, SOCIALS, WRITING_SITE_URL } from "./links";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-name" href="#top">
          Katie Elizabeth Brown | Web Design &amp; Content
        </a>

        <nav className="nav" aria-label="Main">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#story">Story</a>
          <a href="#about">About</a>
          <a className="nav-sister" href={WRITING_SITE_URL}>
            Writing &amp; Photography ↗
          </a>

          <div className="nav-contact">
            <button className="nav-link" type="button" aria-haspopup="true">
              Contact <span className="nav-caret">▾</span>
            </button>

            <div className="contact-dropdown" aria-label="Contact">
              <a className="contact-github" href={GITHUB_URL} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  className="contact-item"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={s.icon} alt={s.name} />
                </a>
              ))}
              <a className="contact-email" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
