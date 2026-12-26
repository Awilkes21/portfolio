import { HomeSectionLink } from "./HomeSectionLink";
import { profile } from "@/data/profile";
import { OutboundLink } from "./OutboundLink";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="site-header container">
      <nav aria-label="Main navigation">
        <HomeSectionLink section="projects">Projects</HomeSectionLink>
        <HomeSectionLink section="experience">Experience</HomeSectionLink>
        <HomeSectionLink section="contact">Contact</HomeSectionLink>
        <OutboundLink
          href={profile.resume}
          event="resume"
          properties={{ location: "header" }}
          aria-label="Résumé (PDF)"
        >
          Résumé <span aria-hidden="true">↗</span>
        </OutboundLink>
      </nav>
      <ThemeToggle />
    </header>
  );
}
