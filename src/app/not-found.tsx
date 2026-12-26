import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="container not-found" id="main-content" tabIndex={-1}>
      <h1>Page not found</h1>
      <Link className="plain-link" href="/">
        <span aria-hidden="true">←</span> Back to the homepage
      </Link>
    </main>
  );
}
