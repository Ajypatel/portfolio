import Link from "next/link";

export default function NotFound() {
  return (
    <main className="directory">
      <p className="kicker">404</p>
      <h1>This page is not on the site.</h1>
      <p>
        <Link href="/">Back to the home screen</Link>
      </p>
    </main>
  );
}
