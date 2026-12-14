export const site = {
  name: "Ajay Piparva",
  title: "Flutter & Cross-Platform Developer",
  headline: "Flutter & cross-platform developer — built end to end.",
  pitch:
    "Android, iOS, Windows, and macOS apps from a single Flutter codebase.",
  summary:
    "Flutter and cross-platform application developer with 4+ years of experience delivering scalable mobile (Android, iOS) and desktop (Windows, macOS) applications. Proven track record shipping 70+ white-label apps from a single codebase, integrating Rust FFI and AI facial recognition APIs for Flutter apps with 900K+ installs across Google Play and the App Store.",
  url: "https://ajypatel.com",
  email: "apiparva@gmail.com",
  phone: "+91 6352890145",
  phoneHref: "tel:+916352890145",
  location: "Rajkot, Gujarat, India",
  placeLabel: "Rajkot — Portfolio 2022–2027",
  linkedin: "https://www.linkedin.com/in/ajay-piparva-838532200",
  github: "https://github.com/Ajypatel",
  resume: "/ajay-piparva-resume.pdf",
  availability: "Open to work, remote, from Jan 2027",
  availabilityDetail:
    "Open to remote and product-company roles from January 2027.",
  description:
    "Ajay Piparva is a Flutter and cross-platform developer in Rajkot. 4+ years, 70+ white-label apps, and 900K+ installs. Open to remote roles from January 2027.",
} as const;

export const disciplines = [
  "Android",
  "iOS",
  "Windows",
  "macOS",
  "Web",
] as const;

export const stats = [
  { value: "4+", label: "Years" },
  { value: "70+", label: "White-label apps" },
  { value: "900K+", label: "Store installs" },
  { value: "99.4%", label: "Face-match accuracy" },
] as const;

export const nav = [
  { href: "/#work", label: "Work", n: "01" },
  { href: "/#experience", label: "Experience", n: "02" },
  { href: "/#skills", label: "Skills", n: "03" },
  { href: "/#contact", label: "Contact", n: "04" },
] as const;

export type Shot = {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  group?: string;
};

export type LinkItem = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  context: string;
  bullets: string[];
  links: LinkItem[];
  shots: Shot[];
  cover?: Shot;
  coverCaption?: string;
  note?: string;
};

export type Role = {
  title: string;
  org: string;
  place: string;
  dates: string;
  bullets: string[];
};

type Pair = {
  gallery: string;
  galleryWidth: number;
  screen: string;
  screenWidth: number;
};

function phoneShots(
  base: string,
  screenDir: string,
  name: string,
  pairs: Pair[],
  group?: string,
): Shot[] {
  const total = pairs.length;
  return pairs.map((pair, index) => {
    const n = index + 1;
    const label = group ? `${name} ${group.toLowerCase()} screenshot` : `${name} store screenshot`;
    return {
      src: `${base}/gallery/${pair.gallery}`,
      srcSet: `${base}/gallery/${pair.gallery} ${pair.galleryWidth}w, ${base}/${screenDir}/${pair.screen} ${pair.screenWidth}w`,
      width: pair.galleryWidth,
      height: 560,
      alt: `${label} ${n} of ${total}.`,
      group,
    };
  });
}

function zip(galleryWidths: number[], screenWidths: number[], screenNames: string[]): Pair[] {
  return galleryWidths.map((galleryWidth, index) => ({
    gallery: screenNames[index],
    galleryWidth,
    screen: screenNames[index].replace(/\.webp$/, ".jpg"),
    screenWidth: screenWidths[index],
  }));
}

const numbered = (count: number, prefix = "") =>
  Array.from({ length: count }, (_, index) => `${prefix}${String(index + 1).padStart(2, "0")}.webp`);

const kameroShots = phoneShots(
  "/projects/kamero",
  "screens/app",
  "Kamero",
  zip(
    [258, 258, 258, 258, 258, 258, 315, 315],
    [553, 553, 553, 553, 553, 553, 675, 675],
    numbered(8),
  ),
);

const lifestenShots = phoneShots(
  "/projects/lifesten",
  "screens/app",
  "Lifesten Health",
  zip(Array(8).fill(315), Array(8).fill(675), numbered(8)),
);

const bookApp = phoneShots(
  "/projects/bookforsport",
  "screens/app",
  "BookForSport",
  zip(
    [315, 315, 315, 315, 315, 259, 259],
    [675, 675, 675, 675, 675, 554, 554],
    numbered(7),
  ),
  "App",
);

const bookPartner = phoneShots(
  "/projects/bookforsport",
  "screens/partner",
  "BookForSport",
  zip(
    Array(6).fill(315),
    Array(6).fill(675),
    numbered(6, "p"),
  ).map((pair, index) => ({
    ...pair,
    screen: `${String(index + 1).padStart(2, "0")}.jpg`,
  })),
  "Partner app",
);

const motiShots = phoneShots(
  "/projects/moti",
  "screens/app",
  "Moti",
  zip(Array(8).fill(315), Array(8).fill(675), numbered(8)),
);

export const projects: Project[] = [
  {
    slug: "kamero",
    name: "Kamero",
    summary: "AI event photo sharing for photographer brands.",
    stack: ["Flutter", "Android", "iOS", "Facial recognition APIs", "CI/CD"],
    context: "Kamero · Ahmedabad · September 2024 – Present",
    bullets: [
      "Scaled the Flutter apps for 70+ photographer brands with 900K+ installs across Google Play and the App Store, from one codebase.",
      "Integrated AI facial recognition APIs (99.4% accuracy) for event photo matching, sharing, and secure media delivery.",
    ],
    links: [
      { label: "Website", href: "https://kamero.ai" },
      { label: "App Store", href: "https://apps.apple.com/in/app/kamero/id1124101530" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.happyfall.kamero",
      },
    ],
    shots: kameroShots,
  },
  {
    slug: "kamero-admin",
    name: "Kamero Admin",
    summary: "Desktop event management for Windows and macOS.",
    stack: ["Flutter desktop", "Rust FFI", "SQLite", "Riverpod", "EdDSA"],
    context: "Kamero · Ahmedabad · September 2024 – Present",
    bullets: [
      "Built a cross-platform desktop admin suite integrating Rust FFI modules for fast native image processing and dynamic watermarking.",
      "Engineered a SQLite-backed concurrent upload queue for high-volume event media and secure OTA updates with EdDSA signature verification.",
    ],
    links: [
      { label: "Website", href: "https://kamero.ai/desktop-app" },
      {
        label: "Windows",
        href: "https://github.com/kamero-ai/kamero-admin-windows/releases/latest/download/Kamero_Admin.exe",
      },
      {
        label: "macOS",
        href: "https://github.com/kamero-ai/kamero-admin-macos/releases/latest/download/kamero_admin-macos.dmg",
      },
    ],
    shots: [],
    cover: {
      src: "/projects/kamero-admin/hero.webp",
      width: 1400,
      height: 780,
      alt: "Kamero logo with the name Kamero Admin. Kamero has not published a screenshot of the desktop app.",
    },
    coverCaption:
      "Kamero has not published a screenshot of the desktop app. This cover uses the official Kamero logo.",
  },
  {
    slug: "lifesten",
    name: "Lifesten Health",
    summary: "Health and social wellness, on mobile and a web admin.",
    stack: ["Flutter", "Web admin", "Supabase", "Face scanning"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    bullets: [
      "Solely developed the Flutter mobile apps, role-based web admin dashboard, and Supabase backend: schema, authentication, storage, and real-time sync.",
      "Delivered social community features (posts, articles, videos, comments) alongside automated face scanning, wellness assessments, and daily exercise tracking.",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/lifesten-health/id6447431354",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=health.lifesten.lifestenhealth",
      },
    ],
    shots: lifestenShots,
  },
  {
    slug: "bookforsport",
    name: "BookForSport",
    summary: "Sports venue booking for players and venue owners.",
    stack: ["Flutter", "Supabase", "RBAC", "Real-time sync"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    bullets: [
      "Independently built the consumer app, venue-owner app, and Supabase backend handling slot availability, reservations, and facility pricing.",
      "Implemented role-based access control for users, owners, and admins, and analytics dashboards for venue bookings and performance.",
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.bookforsport",
      },
      {
        label: "Partner on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.bookforsport.partner",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/bookforsport/id6479744382",
      },
      {
        label: "Partner on the App Store",
        href: "https://apps.apple.com/in/app/bookforsport-partner/id6479747795",
      },
    ],
    shots: [...bookApp, ...bookPartner],
  },
  {
    slug: "sevenstarfx",
    name: "SevenStarFx",
    summary: "Currency and copy-trading.",
    stack: ["Flutter", "REST APIs", "Custom animations"],
    context: "Clevero Technology · Rajkot · May 2024 – September 2024",
    bullets: [
      "Built responsive Flutter trading dashboards, account management flows, and market data visualizations integrated with REST APIs.",
    ],
    links: [],
    shots: [],
    note: "No public store listing.",
  },
  {
    slug: "moti",
    name: "Moti",
    summary: "Rides and deliveries. Formerly Paisha.",
    stack: ["Flutter", "Java", "Swift"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    bullets: [
      "Contributed across Flutter, Java, and Swift codebases to enhance real-time location tracking, route navigation, and delivery workflows.",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/moti-rides-food-shop-and-pay/id1597049322",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.paisha.app",
      },
    ],
    shots: motiShots,
  },
  {
    slug: "colleague",
    name: "Colleague",
    summary: "Rider and driver booking with live tracking.",
    stack: ["Flutter", "WebSockets", "AR navigation"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    bullets: [
      "Developed rider and driver booking and live tracking flows using WebSockets, and contributed to AR-based navigation.",
    ],
    links: [],
    shots: [],
    note: "No public store listing.",
  },
  {
    slug: "shyama",
    name: "Shyama",
    summary: "E-commerce Android UI.",
    stack: ["Kotlin", "Jetpack Compose", "Material Design"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    bullets: [
      "Built reusable Material Design Android screens in Jetpack Compose and integrated them with the e-commerce services behind them.",
    ],
    links: [],
    shots: [],
    note: "No public store listing.",
  },
];

export const roles: Role[] = [
  {
    title: "Application / Flutter Developer",
    org: "Kamero",
    place: "Ahmedabad",
    dates: "September 2024 – Present",
    bullets: [
      "Maintained and scaled the Flutter apps for 70+ photographer brands with 900K+ installs across Google Play and the App Store.",
      "Built the cross-platform Kamero Admin desktop app for Windows and macOS: Rust FFI native image processing, a SQLite concurrent upload queue, and EdDSA-verified OTA updates.",
      "Collaborated with AI/ML teams to integrate facial recognition APIs, reaching 99.4% matching accuracy for automated event photo discovery.",
      "Implemented CI/CD pipelines for builds and multi-app store releases.",
    ],
  },
  {
    title: "Senior Flutter Developer",
    org: "Clevero Technology",
    place: "Rajkot",
    dates: "May 2024 – September 2024",
    bullets: [
      "Engineered Flutter currency and copy-trading applications, including SevenStarFx, with REST API integrations, live market dashboards, and responsive animations.",
      "Designed a modular Flutter architecture for high-frequency trading interfaces.",
    ],
  },
  {
    title: "Flutter / Mobile Application Developer",
    org: "1lint",
    place: "Rajkot",
    dates: "June 2022 – May 2024",
    bullets: [
      "Built and shipped production apps across health, sports booking, ride-hailing, and e-commerce: Lifesten Health, BookForSport, Paisha, Colleague, and Shyama.",
      "Architected full-stack Flutter and Supabase platforms: database schemas, authentication, real-time synchronization, and role-based web admin panels.",
      "Contributed across Flutter, Kotlin (Jetpack Compose), Java, and Swift, including WebSocket tracking and location-based navigation.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Frameworks & platforms",
    items: [
      "Flutter (Android, iOS, Windows, macOS, Web)",
      "Jetpack Compose",
      "Material Design",
    ],
  },
  {
    title: "Languages",
    items: ["Dart", "Kotlin", "TypeScript", "Swift", "Rust", "Java"],
  },
  {
    title: "State management",
    items: ["Riverpod", "BLoC", "Provider", "GetX"],
  },
  {
    title: "Backend & databases",
    items: ["Supabase", "Firebase", "SQLite", "REST APIs", "WebSockets"],
  },
  {
    title: "Architecture & DevOps",
    items: [
      "White-label architecture",
      "CI/CD pipelines",
      "Rust FFI",
      "EdDSA / secure OTA updates",
      "Role-based access control",
      "Git",
    ],
  },
] as const;

export const certifications = [
  "Android Development Course (Kotlin specialization) — Tops Technologies, Rajkot (May 2022)",
  "Android Developer Certificate — National Skill Development Corporation, issued by Tops Technologies",
  "Certified Android Developer — Tops Technologies",
] as const;

export const spoken = ["English", "Gujarati", "Hindi"] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectIndex(slug: string) {
  return projects.findIndex((project) => project.slug === slug);
}
