import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/content";

type PostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

function renderParagraph(text: string) {
  const parts = text.split(/(\[\d+\])/g);

  return (
    <p>
      {parts.map((part, index) => {
        const match = part.match(/^\[(\d+)\]$/);

        if (match) {
          return (
            <sup className="footnote-mark" key={`${part}-${index}`}>
              {match[0]}
            </sup>
          );
        }

        return <span key={`${part}-${index}`}>{part}</span>;
      })}
    </p>
  );
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="stack">
      <nav className="crumbs">
        <Link href="/blog">Blog</Link>
        <span>/</span>
        <span>{post.title}</span>
      </nav>

      <section className="post-layout">
        <article className="card article-card article-prose">
          <div className="article-kicker">
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <h1>{post.title}</h1>
          <p className="lede">{post.dek}</p>

          {post.sections.map((section) => (
            <section className="article-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <div className="prose-block" key={paragraph}>
                  {renderParagraph(paragraph)}
                </div>
              ))}
            </section>
          ))}

          <div className="tag-row">
            {post.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </article>

        <aside className="card reference-card sticky-card">
          <p className="eyebrow">References</p>
          <div className="reference-list">
            {post.notes.map((note) => (
              <div className="reference-item" key={note.label}>
                <span className="reference-badge">{note.label}</span>
                <p>{note.text}</p>
              </div>
            ))}
          </div>
          <div className="sidebar-divider" />
          <p className="eyebrow">Related</p>
          <div className="related-list">
            {posts
              .filter((item) => item.slug !== post.slug)
              .slice(0, 2)
              .map((item) => (
                <Link className="related-link" key={item.slug} href={`/blog/${item.slug}`}>
                  <strong>{item.title}</strong>
                  <span>{item.date}</span>
                </Link>
              ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
