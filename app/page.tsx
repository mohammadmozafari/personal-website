import Link from "next/link";
import { profile } from "@/lib/content";

export default function HomePage() {
  return (
    <main className="stack">
      <section className="hero card">
        <div className="hero-copy">
          <p className="eyebrow">Personal page</p>
          <h1>{profile.name}</h1>
          <p className="subhead">{profile.title}</p>
          <div className="prose">
            <p>{profile.about}</p>
            <p>{profile.current}</p>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href="/blog">
              Read the blog
            </Link>
            <a className="button button-secondary" href={`mailto:${profile.links.email}`}>
              Get in touch
            </a>
          </div>
        </div>
      </section>

      <section className="content-grid">
        <article className="card section-card about-card">
          <p className="eyebrow">About</p>
          <h2>Past affiliations and current focus</h2>
          <div className="prose prose-small">
            <p>{profile.affiliations}</p>
            <p>{profile.currentAffiliations}</p>
          </div>
        </article>

        <section className="card section-card info-card">
          <p className="eyebrow">Info</p>
          <div className="info-layout">
            <div className="photo-frame" aria-label="Personal photo placeholder">
              <span className="photo-initials">{profile.initials}</span>
              <span className="photo-caption">Personal photo</span>
            </div>

            <ul className="contact-list">
              <li>
                <span>Email</span>
                <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={profile.links.github} target="_blank" rel="noreferrer">
                  {profile.links.githubLabel}
                </a>
              </li>
              <li>
                <span>CV (PDF)</span>
                <a href={profile.links.cv} target="_blank" rel="noreferrer">
                  Download
                </a>
              </li>
              <li>
                <span>Location</span>
                <span className="contact-value">{profile.location}</span>
              </li>
            </ul>
          </div>
        </section>
      </section>
    </main>
  );
}
