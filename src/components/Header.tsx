import Link from "next/link";
import { profile } from "@/data/profile";
import { OutboundLink } from "./OutboundLink";

export function Header() {
  return (
    <header className="site-header container">
      <Link className="wordmark" href="/" aria-label="Andrew Wilkes, home">
        Andrew Wilkes<span aria-hidden="true">.</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#projects">Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#about">About</Link>
        <OutboundLink
          className="resume-link"
          href={profile.resume}
          event="resume"
          properties={{ location: "header" }}
          aria-label="Résumé (PDF)"
        >
          Résumé <span aria-hidden="true">↗</span>
        </OutboundLink>
      </nav>
    </header>
  );
}
