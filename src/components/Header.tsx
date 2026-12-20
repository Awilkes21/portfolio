import Link from "next/link";
import { profile } from "@/data/profile";
import { OutboundLink } from "./OutboundLink";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="site-header container">
      <nav aria-label="Main navigation">
        <Link href="/#projects">Projects</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#contact">Contact</Link>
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
