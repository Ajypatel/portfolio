import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CasePanel } from "@/components/case-panel";
import { getProject, projectIndex, projects, site } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = `${project.summary} ${project.stack.join(", ")}.`;
  const image = project.shots[0]?.src ?? project.cover?.src ?? "/og.png";
  return {
    title: project.name,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${site.name}`,
      description,
      url: `/work/${project.slug}`,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projectIndex(slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: `${site.url}/work/${project.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <main className="case-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="case-back">
        <Link href="/">Home screen</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/#work">All work</Link>
      </p>
      <div className="case-window">
        <CasePanel project={project} titleId="content" />
      </div>
      <nav className="case-pager" aria-label="Projects">
        <Link href={`/work/${previous.slug}`}>Previous · {previous.name}</Link>
        <Link href={`/work/${next.slug}`}>Next · {next.name}</Link>
      </nav>
    </main>
  );
}
