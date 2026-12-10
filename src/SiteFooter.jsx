import { EMAIL, GITHUB_URL, SOCIALS, WRITING_SITE_URL, PHOTOGRAPHY_URL } from "./links";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-copy-1">I built this site from scratch.</p>
        <p className="footer-copy">Just sayin'.</p>
        <a className="footer-email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>

        <div className="footer-socials">
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer">
              {s.name}
            </a>
          ))}
        </div>

        <p className="footer-sister">
          Looking for the novels or the photography?{" "}
          <a href={WRITING_SITE_URL}>Visit my writing site →</a>{" "}
          <span aria-hidden="true">·</span>{" "}
          <a href={PHOTOGRAPHY_URL}>See my photography →</a>
        </p>
      </div>
    </footer>
  );
}
