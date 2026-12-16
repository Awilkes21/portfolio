import Link from "next/link";
import { OutboundLink } from "@/components/OutboundLink";
import { RelayFigure } from "@/components/RelayFigure";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { earlierProjects, projectStudies, relay } from "@/data/projects";

export default function Home() {
  const currentRole = experiences[0];

  return (
    <main className="container" id="main-content" tabIndex={-1}>
      <section className="intro" id="home" aria-labelledby="name">
        <div className="intro-main">
          <p className="kicker">Software engineer</p>
          <h1 id="name">{profile.name}</h1>
          <p className="intro-lead">
            I build web apps for exploring simulation data and automate the steps around that work.
          </p>
          <div className="intro-links">
            <OutboundLink href={`mailto:${profile.email}`} event="contact" properties={{ location: "intro" }}>
              Email <span aria-hidden="true">↗</span>
            </OutboundLink>
            <OutboundLink href={profile.github} event="contact" properties={{ location: "intro", label: "GitHub" }}>
              GitHub <span aria-hidden="true">↗</span>
            </OutboundLink>
            <OutboundLink href={profile.linkedIn} event="contact" properties={{ location: "intro", label: "LinkedIn" }}>
              LinkedIn <span aria-hidden="true">↗</span>
            </OutboundLink>
          </div>
        </div>
        <aside className="intro-current" aria-label="Current work">
          <p className="kicker">Current role</p>
          <p className="current-company">{currentRole.company}</p>
          <p className="current-role">{currentRole.role}</p>
          <a className="plain-link" href="#experience">
            Employment history <span aria-hidden="true">↓</span>
          </a>
        </aside>
      </section>

      <section className="home-section work-section" id="projects" aria-labelledby="work-heading">
        <h2 className="section-heading" id="work-heading">Selected work</h2>
        <article className="feature">
          <div className="feature-copy">
            <h3>{relay.name}</h3>
            <p className="project-title">{relay.title}</p>
            <p className="project-summary">{relay.summary}</p>
            <div className="project-actions">
              <Link className="solid-link" href="/work/relay">
                Read case study <span aria-hidden="true">→</span>
              </Link>
              {relay.demo && (
                <OutboundLink className="plain-link" href={relay.demo} event="project_demo" properties={{ project: relay.name }}>
                  Live demo <span aria-hidden="true">↗</span>
                </OutboundLink>
              )}
            </div>
          </div>
          <RelayFigure />
        </article>
        <div className="project-list">
          {projectStudies.slice(1).map((project) => (
            <article className="project-row" key={project.slug}>
              <h3>{project.name}</h3>
              <div>
                <p className="project-title">{project.title}</p>
                <p className="project-summary">{project.summary}</p>
              </div>
              <Link className="plain-link row-link" href={`/work/${project.slug}`} aria-label={`${project.name} case study`}>
                Case study <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <section className="earlier-work" aria-labelledby="earlier-heading">
          <h3 id="earlier-heading">Earlier projects</h3>
          <ul>
            {earlierProjects.map((project) => (
              <li key={project.name}>
                <OutboundLink className="plain-link" href={project.source} event="project_source" properties={{ project: project.name }}>
                  {project.name} <span aria-hidden="true">↗</span>
                </OutboundLink>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section className="home-section split-section" id="experience" aria-labelledby="experience-heading">
        <h2 className="section-heading" id="experience-heading">Experience</h2>
        <div className="employment">
          {experiences.map((experience) => (
            <article className="job" key={experience.period}>
              <div className="job-heading">
                <h3>{experience.company}</h3>
                <p className="job-period">{experience.period}</p>
              </div>
              <p className="job-role">{experience.role}</p>
              <p className="job-description">{experience.description}</p>
              {experience.technologies && (
                <p className="job-technologies" id="skills">{experience.technologies}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="home-section split-section about-section" id="about" aria-labelledby="about-heading">
        <h2 className="section-heading" id="about-heading">About</h2>
        <div>
          <p>
            I have a B.S. in Computer Science from The Ohio State University. I like working on both
            sides of a data tool, from deciding what to keep in the dataset to building the screens
            people use to explore it.
          </p>
          <p>
            <OutboundLink className="plain-link" href={profile.resume} event="resume" properties={{ location: "about" }}>
              View résumé (PDF) <span aria-hidden="true">↗</span>
            </OutboundLink>
          </p>
        </div>
      </section>
    </main>
  );
}
