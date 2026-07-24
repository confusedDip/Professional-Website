import { ExternalLink, PageShell } from "../components";
import { service } from "../data";

export const metadata = {
  title: "Service | Souradip Nath",
  description: "Professional service by Souradip Nath.",
};

export default function ServicePage() {
  return (
    <PageShell>
      <section className="subpage-hero">
        {/* <p className="section-label">Service</p> */}
        <h1>Academic Service and Reviewing</h1>
      </section>

      <section className="service-grid">
        {service.map((group) => (
          <article
            className={`service-card${group.group === "External Reviewer" ? " external-reviewer-card" : ""}`}
            key={group.group}
          >
            <h2>{group.group}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.label}>
                  <ExternalLink href={item.href}>{item.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
