import Link from "next/link";
import { posts } from "@/lib/content";

export default function BlogIndexPage() {
  const [featured, ...rest] = posts;

  return (
    <main className="stack">
      <section className="card blog-hero">
        <div className="blog-hero-copy">
          <p className="eyebrow">Blog page</p>
          <h1>Writing about design, structure, and the web.</h1>
          <p className="lede">
            This space is built for long-form posts, with a main reading column and a side
            panel for references, notes, and related context.
          </p>
        </div>
      </section>

      <section className="blog-index-grid">
        <article className="card article-card">
          <div className="article-kicker">
            <span>{featured.date}</span>
            <span>{featured.readTime}</span>
          </div>
          <h2>{featured.title}</h2>
          <p className="lede">{featured.dek}</p>
          <p>{featured.summary}</p>
          <div className="tag-row">
            {featured.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <Link className="text-link" href={`/blog/${featured.slug}`}>
            Open the full article
          </Link>
        </article>

        <aside className="card reference-card">
          <p className="eyebrow">Sidebar notes</p>
          <div className="reference-list">
            {featured.notes.map((note) => (
              <div className="reference-item" key={note.label}>
                <span className="reference-badge">{note.label}</span>
                <p>{note.text}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="card section-card">
        <p className="eyebrow">More posts</p>
        <div className="post-list">
          {rest.map((post) => (
            <article className="post-row" key={post.slug}>
              <div>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
              </div>
              <div className="post-row-meta">
                <span>{post.date}</span>
                <Link className="text-link" href={`/blog/${post.slug}`}>
                  Read
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
