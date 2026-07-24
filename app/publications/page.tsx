import { Authors, ExternalLink, PageShell } from "../components";
import { profile, publications } from "../data";

export const metadata = {
  title: "Publications | Souradip Nath",
  description: "Publications by Souradip Nath.",
};

export default function PublicationsPage() {
  return (
    <PageShell>
      <section className="subpage-hero">
        {/* <p className="section-label">Publications</p> */}
        <h1>Publications</h1>
        <p>
          A curated list of papers. The complete citation record is also
          available on{" "}
          <ExternalLink href={profile.links[0].href}>Google Scholar</ExternalLink>.
        </p>
      </section>

      <section className="publication-list">
        {publications.map((pub) => (
          <article className="publication-row" key={pub.title}>
            <div className="pub-date">
              <span>{pub.venue}</span>
              <strong>{pub.year}</strong>
            </div>
            <div>
              <h2>{pub.title}</h2>
              <p className="authors"><Authors text={pub.authors} /></p>
              <p>{pub.outlet}</p>
              {pub.note ? <p className="note">{pub.note}</p> : null}
              <div className="tag-row">
                {pub.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="link-row">
                {pub.links.map((link) => (
                  <ExternalLink key={link.label} href={link.href}>
                    {link.label}
                  </ExternalLink>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
