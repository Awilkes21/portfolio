import type { ReactNode } from "react";

type HomeSectionProps = {
  section: "projects" | "experience" | "contact";
  className?: string;
  children: ReactNode;
};

// Native fragment navigation replaces the old hash even after a reload on /#main-content.
export function HomeSectionLink({ section, className, children }: HomeSectionProps) {
  return <a className={className} href={`/#${section}`}>{children}</a>;
}
