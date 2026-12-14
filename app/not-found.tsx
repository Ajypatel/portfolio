import Link from "next/link";
import { Frame } from "@/components/frame";

export default function NotFound() {
  return (
    <Frame>
      <div className="wrap missing">
        <p className="section-index">404</p>
        <h1 id="content" tabIndex={-1}>
          This page is not on the site.
        </h1>
        <p>
          <Link href="/">Back to the index</Link>
        </p>
      </div>
    </Frame>
  );
}
