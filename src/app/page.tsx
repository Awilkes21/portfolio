import Link from "next/link";
import { OutboundLink } from "@/components/OutboundLink";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projectStudies } from "@/data/projects";

export default function Home() {
  return (
    <main className="container portfolio" id="main-content" tabIndex={-1}>
      <section className="intro" id="home" aria-labelledby="name">
        <h1 id="name">{profile.name}</h1>
        <p className="profession">Software Engineer</p>
        <p className="bio">
          I build web apps and APIs with React, Node.js, and Python.{" "}
          <span>At {experiences[0].company}, I automate data transfers between tools.</span>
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
      </section>

      <div className="history">
        <section className="projects" id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Selected projects</h2>
          <div className="project-list">
            {projectStudies.map((project) => (
              <article className="project" key={project.slug}>
                <h3>
                  <Link href={`/work/${project.slug}`}>
                    {project.name} <span aria-hidden="true">→</span>
                  </Link>
                </h3>
                <p>{project.preview}</p>
                <p className="stack">{project.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="spread" id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <div>
            {experiences.map((experience) => (
              <article className="job" key={experience.period}>
                <h3>{experience.company}</h3>
                <p className="role">{experience.role}</p>
                <p className="period">{experience.period}</p>
                <p className="description">{experience.description}</p>
                {experience.technologies && <p className="stack" id="skills">{experience.technologies}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="spread" id="about" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <div>
            <h3>The Ohio State University</h3>
            <p className="role">B.S. in Computer Science</p>
          </div>
        </section>
      </div>
    </main>
  );
}
