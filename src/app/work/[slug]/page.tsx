import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OutboundLink } from "@/components/OutboundLink";
import { RelayFigure } from "@/components/RelayFigure";
import { projectStudies } from "@/data/projects";

type StudyPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: StudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectStudies.find((entry) => entry.slug === slug);

  if (!project) return {};

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} | Andrew Wilkes`,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }]
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Andrew Wilkes`,
      description: project.summary,
      images: ["/opengraph-image"]
    }
  };
}

export default async function StudyPage({ params }: StudyPageProps) {
  const { slug } = await params;
  const index = projectStudies.findIndex((entry) => entry.slug === slug);
  const project = projectStudies[index];

  if (!project) notFound();

  const nextProject = projectStudies[index + 1];

  return (
    <main className="container study-page" id="main-content" tabIndex={-1}>
      <Link className="plain-link back-link" href="/">
        <span aria-hidden="true">←</span> Andrew Wilkes
      </Link>
      <article>
        <header className="study-header">
          <h1>{project.name}</h1>
          <p className="study-subtitle">{project.title}</p>
          <p className="study-lead">{project.summary}</p>
          <div className="study-meta">
            <p>{project.stack}</p>
            <div className="project-actions">
              <OutboundLink className="plain-link" href={project.source} event="project_source" properties={{ project: project.name }}>
                Source code <span aria-hidden="true">↗</span>
              </OutboundLink>
              {project.demo && (
                <OutboundLink className="plain-link" href={project.demo} event="project_demo" properties={{ project: project.name }}>
                  Live demo <span aria-hidden="true">↗</span>
                </OutboundLink>
              )}
            </div>
          </div>
        </header>

        {slug === "relay" && <RelayFigure />}
        {slug === "axiom" && (
          <figure className="event-figure">
            <figcaption>How a practice invitation reaches the other team</figcaption>
            <ol className="event-sequence">
              <li><strong>Express</strong><span>Receives the invite</span></li>
              <li><strong>PostgreSQL</strong><span>Saves the invitation</span></li>
              <li><strong>WebSocket service</strong><span>Broadcasts the update</span></li>
            </ol>
          </figure>
        )}

        <div className="study-body">
          {project.sections.map((section, sectionIndex) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
              {slug === "leftovers" && sectionIndex === 1 && (
                <div className="match-example">
                  <span>2 of 4 ingredients = 50%</span>
                  <span>2 of 8 ingredients = 25%</span>
                </div>
              )}
              {slug === "relay" && sectionIndex === 0 && (
                <figure className="pitch-mix">
                  <Image
                    src="/projects/relay-pitch-mix.webp"
                    alt="Line chart of four-seam fastball, splitter, and slider usage over the 2025 season"
                    width={674}
                    height={369}
                    sizes="(max-width: 740px) 88vw, 660px"
                  />
                  <figcaption>
                    Kevin Gausman’s 2025 pitch mix in the Pitcher Profile view.{" "}
                    <a href="/projects/relay-pitch-mix.webp">View the full-size chart</a>.
                  </figcaption>
                </figure>
              )}
            </section>
          ))}
        </div>
      </article>
      <nav className="study-nav" aria-label="More work">
        <Link className="plain-link" href="/#projects">
          <span aria-hidden="true">←</span> All projects
        </Link>
        {nextProject && (
          <Link className="plain-link" href={`/work/${nextProject.slug}`}>
            {nextProject.name} <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </main>
  );
}
