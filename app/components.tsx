import { Fragment, type ReactNode } from "react";
import { profile } from "./data";

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/">
        <span className="brand-mark">SN</span>
        <span>{profile.name}</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="/publications">Publications</a>
        <a href="/service">Service</a>
        <a href="/experience">Experience</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <span>{profile.name}</span>
      <span>{profile.email}</span>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="page-shell">
      <Header />
      {children}
      <Footer />
    </main>
  );
}

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export function Authors({ text }: { text: string }) {
  return (
    <>
      {text.split("Souradip Nath").map((part, index, parts) => (
        <Fragment key={`${part}-${index}`}>
          {part}
          {index < parts.length - 1 ? <strong>Souradip Nath</strong> : null}
        </Fragment>
      ))}
    </>
  );
}
