import { PageShell } from "../components";
import {
  awards,
  education,
  experience,
  mentorship,
  projects,
  skills,
  teaching,
} from "../data";

export const metadata = {
  title: "Experience | Souradip Nath",
  description: "Academic experience, education, awards, and projects by Souradip Nath.",
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <section className="subpage-hero">
        {/* <p className="section-label"></p> */}
        <h1>Experience</h1>
      </section>

      <TimelineSection title="Education">
        {education.map((item) => (
          <article className="timeline-item" key={item.degree}>
            <div>
              <time>{item.period}</time>
              <span>{item.location}</span>
            </div>
            <div>
              <h2>{item.degree}</h2>
              <p className="place">{item.institution}</p>
              {/* <ul className="detail-list">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul> */}
            </div>
          </article>
        ))}
      </TimelineSection>

      <TimelineSection title="Research & Industry">
        {experience.map((item) => (
          <article className="timeline-item" key={`${item.role}-${item.place}`}>
            <div>
              <time>{item.period}</time>
              <span>{item.location}</span>
            </div>
            <div>
              <h2>{item.role}</h2>
              <p className="place">{item.place}</p>
              <p>{item.detail}</p>
              <ul className="detail-list">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </TimelineSection>

      <TimelineSection title="Teaching">
        {teaching.map((item) => (
          <article className="timeline-item" key={`${item.role}-${item.period}`}>
            <div>
              <time>{item.period}</time>
              <span>{item.location}</span>
            </div>
            <div>
              <h2>{item.role}</h2>
              <p className="place">{item.place}</p>
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </TimelineSection>

      {/* <section className="section-band">
        <div className="section-heading">
          <div>
            <p className="section-label">Projects</p>
            <h2>Selected research projects</h2>
          </div>
        </div>
        <div className="service-grid">
          {projects.map((project) => (
            <article className="service-card" key={project.title}>
              <p className="section-label">{project.status}</p>
              <h2>{project.title}</h2>
              <p>{project.tools}</p>
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section> */}

      {/* <section className="section-band">
        <div className="section-heading">
          <div>
            <p className="section-label">Honors</p>
            <h2>Awards</h2>
          </div>
        </div>
        <div className="publication-list">
          {awards.map((award) => (
            <article className="timeline-item" key={award.title}>
              <div>
                <time>{award.date}</time>
              </div>
              <div>
                <h2>{award.title}</h2>
                <p className="place">{award.organization}</p>
              </div>
            </article>
          ))}
        </div>
      </section> */}

      <section className="section-band">
        <div className="section-heading">
          <div>
            <p className="section-label">Mentorship</p>
            <h2>Student mentoring</h2>
          </div>
        </div>
        <div className="publication-list">
          {mentorship.map((item) => (
            <article className="timeline-item" key={`${item.name}-${item.period}`}>
              <div>
                <time>{item.period}</time>
              </div>
              <div>
                <h2>{item.name}</h2>
                <p className="place">{item.role}</p>
                <p>{item.topic}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band">
        <div className="section-heading">
          <div>
            {/* <p className="section-label">Skills</p> */}
            <h2>Technical and Research Skills</h2>
          </div>
        </div>
        <div className="service-grid">
          {skills.map((group) => (
            <article className="service-card" key={group.group}>
              <h2>{group.group}</h2>
              <div className="tag-row">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function TimelineSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="timeline">
      <div className="section-heading">
        <div>
          {/* <p className="section-label">CV</p> */}
          <h2>{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}
