import type { Project, Shot } from "@/lib/content";

export type StageKind = "phones" | "devices" | "desk";

function frame(base: string, file: string, width: number, height: number, alt: string): Shot {
  return {
    src: `${base}/${file}.webp`,
    srcSet: `${base}/${file}-sm.webp 280w, ${base}/${file}.webp ${width}w`,
    avif: `${base}/${file}.avif`,
    avifSet: `${base}/${file}-sm.avif 280w, ${base}/${file}.avif ${width}w`,
    width,
    height,
    alt,
  };
}

function fromProject(project: Project, indexes: number[], group?: string): Shot[] {
  const pool = group ? project.shots.filter((shot) => shot.group === group) : project.shots;
  return indexes.map((index) => pool[index]).filter((shot): shot is Shot => Boolean(shot));
}

export function cardStage(project: Project): { kind: StageKind; shots: Shot[] } | null {
  if (project.slug === "kamero") {
    return {
      kind: "devices",
      shots: [1, 3, 5].map((n) =>
        frame("/projects/kamero/phones", String(n).padStart(2, "0"), 197, 401, `${project.name} phone screen`),
      ),
    };
  }
  if (project.slug === "kamero-invites") {
    return { kind: "phones", shots: fromProject(project, [0, 2, 5], "App") };
  }
  if (project.slug === "kamero-admin") {
    return {
      kind: "desk",
      shots: [
        frame("/projects/kamero-admin/phones", "window", 520, 1141, "Kamero Studio events screen"),
        frame("/projects/kamero-admin/phones", "03", 520, 1073, "Kamero Studio phone"),
        frame("/projects/kamero-admin/phones", "05", 520, 1073, "Kamero Studio phone"),
      ],
    };
  }
  if (project.slug === "lifesten") {
    return { kind: "phones", shots: fromProject(project, [0, 2, 4]) };
  }
  if (project.slug === "bookforsport") {
    return {
      kind: "devices",
      shots: [
        frame("/projects/bookforsport/phones", "a04", 232, 404, "BookForSport venue screen"),
        frame("/projects/bookforsport/phones", "a07", 259, 404, "BookForSport venue list"),
      ],
    };
  }
  if (project.slug === "moti") {
    return {
      kind: "devices",
      shots: [2, 3, 6].map((n) =>
        frame("/projects/moti/phones", String(n).padStart(2, "0"), 182, 385, "Moti phone screen"),
      ),
    };
  }
  if (project.slug === "colleague") {
    return { kind: "phones", shots: fromProject(project, [0, 1, 3]) };
  }
  return null;
}

export function caseShowcaseShots(project: Project): Shot[] {
  if (project.slug === "kamero-invites") {
    return fromProject(project, [0, 1, 2, 3, 5, 7], "App");
  }
  if (project.slug === "bookforsport") {
    return [
      ...fromProject(project, [1, 2, 3, 4], "App"),
      ...fromProject(project, [0, 2], "Partner app"),
    ];
  }
  if (project.slug === "colleague") {
    return project.shots;
  }
  return project.shots.slice(0, 6);
}
