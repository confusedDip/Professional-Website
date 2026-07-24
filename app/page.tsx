import { Authors, ExternalLink, PageShell } from "./components";
import ContactForm from "./contact-form";
import { awards, news, profile, publications, researchThemes } from "./data";

export default function Home() {
  const featured = publications.slice(0, 5);
  const selectedAwards = awards.slice(0, 3);

  return (
    <PageShell>
      <section className="profile-overview">
        <aside className="profile-card" aria-label="Profile summary">
          <img
            src={profile.portrait}
            alt="Souradip Nath"
            width={360}
            height={360}
          />
          <div>
            <h1>{profile.name}</h1>
            <p>{profile.role}</p>
            <a href={profile.affiliationUrl}>{profile.affiliation}</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>{profile.location}</span>
          </div>
          <div className="profile-links" aria-label="Profile links">
            {profile.links.map((link) => (
              <ExternalLink
                key={link.label}
                className="social-icon-link"
                href={link.href}
              >
                <i className={link.iconClass} aria-hidden="true" />
                <span className="sr-only">{link.label}</span>
              </ExternalLink>
            ))}
          </div>
        </aside>

        <div className="intro-panel">
          <p className="eyebrow">Security and Privacy · Human Factors · AI</p>
          <h2>Human-centered Security for AI and Collaborative Infrastructure.</h2>
          <div className="bio-stack">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <a className="scroll-cue" href="#research">
            <span>Scroll for more</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="section-band" id="research">
        <div className="section-heading">
          <div>
            <p className="section-label">Research</p>
            <h2>Current directions</h2>
          </div>
        </div>
        <div className="research-grid">
          {researchThemes.map((theme) => (
            <article className="research-card" key={theme.title}>
              <h3>{theme.title}</h3>
              <p>{theme.description}</p>
              <div className="mini-link-row">
                {theme.related.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section news-section">
        <div>
          <p className="section-label">News</p>
          <h2>Recent updates</h2>
        </div>
        <ol className="news-list">
          {news.slice(0, 5).map((item) => (
            <li key={`${item.date}-${item.text}`}>
              <time>{item.date}</time>
              <span>{item.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-band" id="publications">
        <div className="section-heading">
          <div>
            <p className="section-label">Publications</p>
            <h2>Selected papers</h2>
          </div>
          <a className="text-link" href="/publications">
            Full publication list
          </a>
        </div>
        <div className="compact-list">
          {featured.map((pub) => (
            <article className="compact-item" key={pub.title}>
              <div className="pub-date">
                <span>{pub.venue}</span>
                <strong>{pub.year}</strong>
              </div>
              <div>
                <h3>{pub.title}</h3>
                <p><Authors text={pub.authors} /></p>
                {pub.note ? <p className="note">{pub.note}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div>
          <p className="section-label">Contact</p>
          <h2>For research conversations, collaborations, or questions, email is best.</h2>
        </div>
        <ContactForm />
      </section>
    </PageShell>
  );
}
