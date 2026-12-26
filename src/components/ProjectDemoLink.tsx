import type { ProjectStudy } from "@/data/projects";
import { OutboundLink } from "./OutboundLink";

export function ProjectDemoLink({ project }: { project: ProjectStudy }) {
  if (!project.demo) return null;

  return (
    <OutboundLink
      className="demo-link"
      href={project.demo.url}
      event="project_demo"
      properties={{ project: project.name }}
      aria-label={`${project.demo.label} (${project.name})`}
    >
      {project.demo.label} <span aria-hidden="true">↗</span>
    </OutboundLink>
  );
}
