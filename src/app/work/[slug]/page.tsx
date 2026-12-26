import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeSectionLink } from "@/components/HomeSectionLink";
import { OutboundLink } from "@/components/OutboundLink";
import { EngineDiagram, Gameplay } from "@/components/ChainReaction";
import { BotResults } from "@/components/BotResults";
import { ProjectFigure } from "@/components/ProjectFigure";
import { QueueResults } from "@/components/QueueResults";
import { parseBotResults } from "@/lib/bot-results";
import { projectStudies, type EngineeringSection } from "@/data/projects";

type StudyPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: StudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectStudies.find((entry) => entry.slug === slug);

  if (!project) return {};

  const title = `${project.name} · ${project.title}`;
  return {
    title,
    description: project.preview,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description: project.preview,
      url: `/work/${project.slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.preview,
      images: ["/opengraph-image"]
    }
  };
}

function StudyFigure({ figure }: { figure: EngineeringSection["figure"] }) {
  switch (figure) {
    case undefined:
      return null;
    case "engine":
      return <EngineDiagram />;
    case "queue-results":
      return <QueueResults />;
    case "bot-results": {
      const csv = readFileSync(join(process.cwd(), "public/projects/chain-reaction/results.csv"), "utf8");
      return <BotResults study={parseBotResults(csv)} />;
    }
    default:
      return <ProjectFigure image={figure} />;
  }
}

export default async function StudyPage({ params }: StudyPageProps) {
  const { slug } = await params;
  const index = projectStudies.findIndex((entry) => entry.slug === slug);
  const project = projectStudies[index];

  if (!project) notFound();

  const nextProject = projectStudies[index + 1];

  return (
    <main className="container study-page" id="main-content" tabIndex={-1}>
      <HomeSectionLink className="plain-link back-link" section="projects">
        <span aria-hidden="true">←</span> Projects
      </HomeSectionLink>
      <article>
        <header className="study-header">
          <h1>{project.name}</h1>
          <div className="study-intro">
            <p className="study-subtitle">{project.title}</p>
            <p className="study-lead">{project.summary}</p>
          </div>
          <p className="stack">{project.stack}</p>
          {(project.source || project.download || project.demo) && (
            <div className="project-actions">
              {project.source && (
                <OutboundLink className="plain-link" href={project.source} event="project_source" properties={{ project: project.name }}>
                  {project.sourceLabel ?? "View on GitHub"} <span aria-hidden="true">↗</span>
                </OutboundLink>
              )}
              {project.download && (
                <a className="plain-link" href={project.download} download>
                  Download for Windows · 75 MB <span aria-hidden="true">↓</span>
                </a>
              )}
              {project.demo && (
                <OutboundLink className="plain-link" href={project.demo.url} event="project_demo" properties={{ project: project.name }}>
                  {project.demo.label} <span aria-hidden="true">↗</span>
                </OutboundLink>
              )}
            </div>
          )}
        </header>

        {project.cover === "gameplay" ? <Gameplay /> : project.cover && (
          <ProjectFigure image={project.cover} lead />
        )}

        <div className="study-body">
          {project.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>
                {section.body}
                {section.evidence && (
                  <>
                    {" "}
                    <OutboundLink href={section.evidence.url} event="project_source" properties={{ project: project.name }}>
                      {section.evidence.label} <span aria-hidden="true">↗</span>
                    </OutboundLink>
                  </>
                )}
              </p>
              <StudyFigure figure={section.figure} />
            </section>
          ))}
        </div>
      </article>
      <nav className="study-nav" aria-label="Project navigation">
        <HomeSectionLink className="plain-link" section="projects">
          <span aria-hidden="true">←</span> Projects
        </HomeSectionLink>
        {nextProject && (
          <Link className="plain-link" href={`/work/${nextProject.slug}`}>
            {nextProject.name} <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </main>
  );
}
