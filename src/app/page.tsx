import Image from "next/image";
import Link from "next/link";
import { OutboundLink } from "@/components/OutboundLink";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { capstone, featuredProjects } from "@/data/projects";

export default function Home() {
  return (
    <main className="container portfolio" id="main-content" tabIndex={-1}>
      <section className="intro" id="home" aria-labelledby="name">
        <h1 id="name">{profile.name}</h1>
        <p className="profession">Software Engineer</p>
        <p className="bio">
          I build web applications and APIs for simulation engineers.{" "}
          <span>Outside work, I analyze baseball data and design games.</span>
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
          <h2 id="projects-heading">Projects</h2>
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
                <p className="stack">{project.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <div>
            {experiences.map((experience) => (
              <article className="job" key={experience.period}>
                <div className="employer">
                  <h3>{experience.company}</h3>
                  <p className="role">{experience.role}</p>
                </div>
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
            <p className="role">B.S. in Computer Science · May&nbsp;2024</p>
            <p className="description">Specialization in Artificial Intelligence</p>
            <p className="description">
              Senior capstone · <Link href={`/work/${capstone.slug}`}>{capstone.name} <span aria-hidden="true">→</span></Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
