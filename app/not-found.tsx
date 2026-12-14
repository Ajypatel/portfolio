import Link from "next/link";

export default function NotFound() {
  return (
    <main className="directory missing">
      <h1>This page is not on the device.</h1>
      <p>
        <Link href="/">Back to the home screen</Link>
      </p>
    </main>
  );
}
