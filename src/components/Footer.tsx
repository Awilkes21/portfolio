import { profile } from "@/data/profile";
import { OutboundLink } from "./OutboundLink";

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-main">
          <div>
            <h2>Contact</h2>
            <p>I’m open to full-stack and backend software engineering roles.</p>
          </div>
          <div>
            <OutboundLink className="footer-email" href={`mailto:${profile.email}`} event="contact">
              {profile.email}
            </OutboundLink>
            <nav aria-label="Profile links">
              <OutboundLink href={profile.github} event="contact" properties={{ label: "GitHub" }}>
                GitHub <span aria-hidden="true">↗</span>
              </OutboundLink>
              <OutboundLink href={profile.linkedIn} event="contact" properties={{ label: "LinkedIn" }}>
                LinkedIn <span aria-hidden="true">↗</span>
              </OutboundLink>
              <OutboundLink
                href={profile.resume}
                event="resume"
                properties={{ location: "footer" }}
                aria-label="Résumé (PDF)"
              >
                Résumé <span aria-hidden="true">↗</span>
              </OutboundLink>
            </nav>
          </div>
        </div>
        <div className="footer-credit">
          <small>© {new Date().getFullYear()} {profile.name}</small>
          <OutboundLink href={profile.source} event="footer_source">
            Portfolio on GitHub <span aria-hidden="true">↗</span>
          </OutboundLink>
        </div>
      </div>
    </footer>
  );
}
