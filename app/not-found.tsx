import Link from "next/link";

export default function NotFound() {
  return (
    <main className="card not-found">
      <p className="eyebrow">Not found</p>
      <h1>This page does not exist.</h1>
      <p>The link may be outdated, or the article has not been published yet.</p>
      <Link className="button button-primary" href="/">
        Return home
      </Link>
    </main>
  );
}
