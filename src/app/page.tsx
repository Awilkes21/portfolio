import Image from "next/image";
import Link from "next/link";
import { OutboundLink } from "@/components/OutboundLink";
import { ProjectDemoLink } from "@/components/ProjectDemoLink";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { capstone, featuredProjects } from "@/data/projects";

export default function Home() {
  return (
    <main className="container portfolio" id="main-content" tabIndex={-1}>
      <section className="intro" id="home" aria-labelledby="name">
        <h1 id="name">{profile.name}</h1>
        <p className="profession">{profile.role}</p>
        <p className="bio">
          At Radiance Technologies, I build web applications and APIs that help
          engineers compare simulation results and move data between tools.
        </p>
        <div className="intro-links">
          <OutboundLink href={`mailto:${profile.email}`} event="contact" properties={{ location: "intro" }}>
            Email me <span aria-hidden="true">↗</span>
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
          <h2 id="projects-heading">Personal projects</h2>
          <div className="project-list">
            {featuredProjects.map((project, index) => (
              <article className="project" key={project.slug}>
                <Image
                  src={`/projects/${project.slug}-preview.webp`}
                  alt=""
                  width={960}
                  height={400}
                  unoptimized
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <h3>
                  <Link href={`/work/${project.slug}`}>
                    {project.name} <span aria-hidden="true">→</span>
                  </Link>
                </h3>
                <p>{project.preview}</p>
                <div className="project-details">
                  <p className="stack">{project.stack}</p>
                  <ProjectDemoLink project={project} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <div id="skills">
            {experiences.map((experience) => (
              <article className="job" key={experience.period}>
                <div className="employer">
                  <h3>{experience.company}</h3>
                  <p className="role">{experience.role}</p>
                </div>
                <p className="period">{experience.period}</p>
                <div className="description">
                  {experience.details.map((detail) => <p key={detail}>{detail}</p>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="spread" id="about" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <div>
            <h3>The Ohio State University</h3>
            <p className="role">B.S. in Computer Science · May&nbsp;2024</p>
            <p className="description">Specialization in Artificial Intelligence</p>
            <p className="description">
              Team capstone · <Link href={`/work/${capstone.slug}`}>{capstone.name} <span aria-hidden="true">→</span></Link>
            </p>
            <p className="description">{capstone.preview}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
