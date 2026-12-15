export type ProjectCategory = "mobile" | "desktop" | "rd";

export interface ProjectLink {
  label: string;
  url: string;
  kind: "website" | "play" | "appstore" | "windows" | "macos" | "github";
}

export interface ProjectScreen {
  src: string;
  width: number;
  height: number;
  alt: string;
  group?: "consumer" | "partner";
}

export interface Project {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  accent: string;
  badge?: string;
  released: boolean;
  summary: string;
  bullets: string[];
  architecture: {
    challenge: string;
    solution: string;
    outcome: string;
  };
  tags: string[];
  links: ProjectLink[];
  qrTarget?: {
    label: string;
    url: string;
  };
  screens: ProjectScreen[];
  coverImage?: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const PROFILE = {
  name: "Ajay Piparva",
  alternateName: "Ajay Patel",
  role: "Senior Flutter & Cross-Platform Engineer",
  shortRole: "Flutter · Android · iOS · Desktop",
  location: "Rajkot, Gujarat, India",
  email: "apiparva@gmail.com",
  phone: "+91 6352890145",
  phoneDisplay: "+91 63528 90145",
  linkedin: "https://www.linkedin.com/in/ajay-piparva",
  github: "https://github.com/Ajypatel",
  website: "https://ajypatel.com",
  resumePath: "/ajay-piparva-resume.pdf",
  availability: "Remote roles first · Open to India relocation",
  availableFrom: "Available January 2027",
  headline: "Shipping cross-platform software that lives in 900K+ pockets.",
  subheadline:
    "Self-taught on live products over 4+ years — from 70+ white-label Flutter apps and Rust FFI desktop engines at Kamero to full-stack Supabase mobile platforms.",
  aboutParagraphs: [
    "Self-taught, and the learning happened on software that shipped. Android started with a Tops Technologies Kotlin specialization in May 2022. Flutter, Supabase, desktop engineering, and Rust FFI came after that — on real products already in people's hands.",
    "At Kamero AI Solutions, I built and scaled white-label Flutter apps for 70+ photographer brands reaching 900K+ installs across Google Play and the App Store, alongside the Kamero Admin desktop suite for Windows and macOS powered by Rust FFI, a SQLite concurrent upload queue, and EdDSA-signed OTA updates.",
    "Before Kamero, at Clevero Technology and 1lint, I took Lifesten Health and BookForSport from database schema to both app stores, built live WebSocket tracking for Colleague, and contributed across Flutter, Kotlin, Java, and Swift on Moti (100K+ downloads).",
  ],
  languages: ["English", "Gujarati", "Hindi"],
} as const;

export const PROOF_PILLARS = [
  {
    id: "scale",
    metric: "900K+",
    label: "Total Installs",
    detail: "Across 70+ white-label Flutter apps on Google Play & the App Store from one codebase.",
    accent: "#7c3aed",
  },
  {
    id: "desktop",
    metric: "Rust FFI",
    label: "Desktop Engine",
    detail: "Windows & macOS Flutter desktop suite with native Rust image processing, SQLite queue & EdDSA OTA.",
    accent: "#2563eb",
  },
  {
    id: "ai",
    metric: "99.4%",
    label: "Face-Match Accuracy",
    detail: "Integrated AI facial recognition APIs with the ML team for instant event photo discovery.",
    accent: "#ea580c",
  },
  {
    id: "fullstack",
    metric: "DB → Store",
    label: "End-to-End Ownership",
    detail: "Solo builds spanning Supabase schemas, RBAC web admin panels, CI/CD pipelines & store releases.",
    accent: "#16a34a",
  },
] as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "kamero",
    index: "01",
    role: "Senior Front Developer – Flutter",
    company: "Kamero AI Solutions",
    location: "Ahmedabad",
    period: "September 2024 – January 2027",
    current: true,
    bullets: [
      "Maintain and scale white-label Flutter apps for 70+ photographer brands with 900K+ installs across Google Play and the App Store.",
      "Built the Kamero Admin desktop app for Windows and macOS featuring Rust FFI native image processing, a SQLite concurrent upload queue, and EdDSA-verified OTA updates.",
      "Collaborated with the AI/ML team to integrate facial recognition APIs achieving 99.4% matching accuracy for event photo discovery.",
      "Implemented end-to-end CI/CD automation pipelines so multi-app store releases never depend on manual builds.",
    ],
    tags: ["Flutter", "Dart", "Rust FFI", "SQLite", "EdDSA OTA", "CI/CD", "White-label"],
  },
  {
    id: "clevero",
    index: "02",
    role: "Senior Flutter Developer",
    company: "Clevero Technology",
    location: "Rajkot",
    period: "May 2024 – September 2024",
    bullets: [
      "Engineered Flutter currency and copy-trading applications, including SevenStarFx, with REST API integrations, live market dashboards, and custom animations.",
      "Designed modular, maintainable Flutter architecture so high-frequency trading interfaces stayed responsive under live updates.",
    ],
    tags: ["Flutter", "Dart", "REST", "Riverpod", "BLoC"],
  },
  {
    id: "1lint",
    index: "03",
    role: "Flutter / Mobile Application Developer",
    company: "1lint",
    location: "Rajkot",
    period: "June 2022 – May 2024",
    bullets: [
      "Built and shipped production apps across health, sports booking, ride-hailing, and e-commerce: Lifesten Health, BookForSport, Paisha (Moti), Colleague, and Shyama.",
      "Independently architected full-stack Flutter and Supabase platforms — owning database schemas, auth, real-time sync, and role-based web admin panels.",
      "Worked across Flutter, Kotlin (Jetpack Compose), Java, and Swift, implementing WebSocket tracking and location-based navigation.",
    ],
    tags: ["Flutter", "Supabase", "Kotlin", "Jetpack Compose", "Swift", "Java", "WebSockets", "RBAC"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "kamero",
    index: "01",
    name: "Kamero",
    subtitle: "AI Event Photo Sharing · White-Label Platform",
    category: "mobile",
    accent: "#7c3aed",
    badge: "100K+ Downloads · 4.6★",
    released: true,
    summary:
      "AI-powered event photo discovery and white-label Flutter mobile platform serving 70+ photography brands with 900K+ combined installs across Google Play and the App Store.",
    bullets: [
      "Single white-label Flutter codebase powering 70+ branded photographer apps across iOS and Android.",
      "Face-matching discovery integrated with AI/ML APIs at 99.4% accuracy so guests find their photos instantly via selfie.",
      "Automated multi-brand build and store release CI/CD pipeline; 100K+ downloads and 4.6 rating on flagship Google Play listing.",
    ],
    architecture: {
      challenge:
        "Shipping and maintaining 70+ separately branded iOS & Android apps without duplicating features or bottlenecks during releases.",
      solution:
        "Built flavor-driven white-label theming, dynamic brand config hydration, AI selfie-match flows, and automated CI/CD release pipelines.",
      outcome:
        "900K+ combined installs across white-label apps, 99.4% face-match accuracy, and 4.6★ Google Play rating.",
    },
    tags: ["Flutter", "Dart", "Android", "iOS", "White-label", "CI/CD", "REST"],
    links: [
      { label: "Website", url: "https://kamero.ai", kind: "website" },
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/kamero/id1124101530",
        kind: "appstore",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.happyfall.kamero",
        kind: "play",
      },
    ],
    qrTarget: {
      label: "Scan for Google Play",
      url: "https://play.google.com/store/apps/details?id=com.happyfall.kamero",
    },
    screens: [
      { src: "/projects/kamero/gallery/01.webp", width: 258, height: 560, alt: "Kamero customizable brand profile screen" },
      { src: "/projects/kamero/gallery/02.webp", width: 258, height: 560, alt: "Kamero guest uploads and event feed" },
      { src: "/projects/kamero/gallery/03.webp", width: 258, height: 560, alt: "Kamero custom app notifications" },
      { src: "/projects/kamero/gallery/04.webp", width: 258, height: 560, alt: "Kamero AI face recognition selfie match" },
      { src: "/projects/kamero/gallery/05.webp", width: 258, height: 560, alt: "Kamero event photo selection grid" },
      { src: "/projects/kamero/gallery/06.webp", width: 258, height: 560, alt: "Kamero event media sharing options" },
      { src: "/projects/kamero/gallery/07.webp", width: 315, height: 560, alt: "Kamero photographer portfolio showcase" },
      { src: "/projects/kamero/gallery/08.webp", width: 315, height: 560, alt: "Kamero privacy and access controls" },
    ],
  },
  {
    id: "kamero-admin",
    index: "02",
    name: "Kamero Admin",
    subtitle: "Windows & macOS Desktop Suite · Rust FFI · EdDSA",
    category: "desktop",
    accent: "#6366f1",
    badge: "Windows & macOS Native",
    released: true,
    summary:
      "Cross-platform Flutter desktop suite for photographers to ingest, watermark, and concurrently upload massive event folders with crash-safe SQLite persistence and cryptographically signed updates.",
    bullets: [
      "One-shot folder upload where every nested subfolder automatically maps to an event album and continues uploading in the background.",
      "Local SQLite concurrent upload queue allows pause, resume, and automatic recovery even after closing the desktop app.",
      "Native Rust FFI modules accelerate image processing and dynamic watermarking; OTA update checks are verified with EdDSA signatures.",
    ],
    architecture: {
      challenge:
        "Photographers upload tens of thousands of high-res event photos on unstable venue Wi-Fi while needing fast watermarking and reliable auto-updates.",
      solution:
        "Embedded Rust FFI for native multi-threaded image resizing/watermarking, backed by an ACID SQLite job queue, Riverpod state, and EdDSA-signed OTA releases.",
      outcome:
        "Production desktop releases for Windows (.exe) and macOS (.dmg) supporting bulk folder ingestion, QR sharing, and Kam-Sync.",
    },
    tags: ["Flutter", "Windows", "macOS", "Rust", "Rust FFI", "SQLite", "Riverpod", "EdDSA OTA"],
    links: [
      { label: "Desktop Page", url: "https://kamero.ai/desktop-app", kind: "website" },
      {
        label: "Windows (.exe)",
        url: "https://github.com/kamero-ai/kamero-admin-windows/releases/latest/download/Kamero_Admin.exe",
        kind: "windows",
      },
      {
        label: "macOS (.dmg)",
        url: "https://github.com/kamero-ai/kamero-admin-macos/releases/latest/download/kamero_admin-macos.dmg",
        kind: "macos",
      },
    ],
    qrTarget: {
      label: "Scan Desktop Page",
      url: "https://kamero.ai/desktop-app",
    },
    coverImage: "/projects/kamero-admin/source/kamero-logo.webp",
    screens: [],
  },
  {
    id: "lifesten",
    index: "03",
    name: "Lifesten Health",
    subtitle: "Health & Social Wellness · Flutter + Supabase",
    category: "mobile",
    accent: "#10b981",
    badge: "Mobile + Web Admin",
    released: true,
    summary:
      "Sole full-stack build of the Flutter mobile apps, role-based web admin dashboard, and Supabase backend combining social wellness communities with automated facial health scanning.",
    bullets: [
      "Solely architected and shipped Flutter iOS/Android apps, the role-based web admin panel, and Supabase schema, auth, storage, and real-time sync.",
      "Delivered social community feeds (posts, articles, videos, comments) alongside automated face scanning, wellness assessments, and daily exercise tracking.",
    ],
    architecture: {
      challenge:
        "Delivering a complete health ecosystem — consumer mobile app, community feed, wellness scanning, and admin moderation — as a solo engineer.",
      solution:
        "Unified Flutter codebase targeting mobile and web admin on top of Supabase Postgres, Row-Level Security, Storage, and real-time subscriptions.",
      outcome:
        "Shipped live to both Google Play and the Apple App Store with full community and health assessment workflows.",
    },
    tags: ["Flutter", "Dart", "Web", "Supabase", "RBAC", "REST"],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/lifesten-health/id6447431354",
        kind: "appstore",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=health.lifesten.lifestenhealth",
        kind: "play",
      },
    ],
    qrTarget: {
      label: "Scan for App Store",
      url: "https://apps.apple.com/in/app/lifesten-health/id6447431354",
    },
    screens: [
      { src: "/projects/lifesten/gallery/01.webp", width: 315, height: 560, alt: "Lifesten Health community updates feed" },
      { src: "/projects/lifesten/gallery/02.webp", width: 315, height: 560, alt: "Lifesten Health communities directory" },
      { src: "/projects/lifesten/gallery/03.webp", width: 315, height: 560, alt: "Lifesten Health automatic facial scan and health tests" },
      { src: "/projects/lifesten/gallery/04.webp", width: 315, height: 560, alt: "Lifesten Health guided workout session" },
      { src: "/projects/lifesten/gallery/05.webp", width: 315, height: 560, alt: "Lifesten Health nutrition programmes" },
      { src: "/projects/lifesten/gallery/06.webp", width: 315, height: 560, alt: "Lifesten Health daily progress dashboard" },
      { src: "/projects/lifesten/gallery/07.webp", width: 315, height: 560, alt: "Lifesten Health wellness challenges" },
      { src: "/projects/lifesten/gallery/08.webp", width: 315, height: 560, alt: "Lifesten Health article and video content" },
    ],
  },
  {
    id: "bookforsport",
    index: "04",
    name: "BookForSport",
    subtitle: "Dual-App Sports Venue Platform · Consumer + Partner",
    category: "mobile",
    accent: "#16a34a",
    badge: "4 Store Listings",
    released: true,
    summary:
      "Two-sided sports venue marketplace built end-to-end with Flutter and Supabase: a consumer booking app, a venue-owner Partner app, RBAC permissions, and real-time slot calendars.",
    bullets: [
      "Independently built the Consumer app, Venue Partner app, and Supabase backend handling slot availability, reservations, offers, and dynamic court pricing.",
      "Implemented strict Role-Based Access Control (players, venue owners, admins) alongside live booking analytics and slot management.",
    ],
    architecture: {
      challenge:
        "Preventing double-bookings across concurrent users and venue owners editing schedules in real time across separate apps.",
      solution:
        "Built transactional Supabase slot reservation logic with real-time stream sync, RBAC policies, and dedicated Consumer & Partner Flutter apps.",
      outcome:
        "4 live store listings across Google Play and the App Store covering both consumer discovery and partner operations.",
    },
    tags: ["Flutter", "Dart", "Android", "iOS", "Supabase", "RBAC"],
    links: [
      {
        label: "Consumer (Play)",
        url: "https://play.google.com/store/apps/details?id=com.bookforsport",
        kind: "play",
      },
      {
        label: "Partner (Play)",
        url: "https://play.google.com/store/apps/details?id=com.bookforsport.partner",
        kind: "play",
      },
      {
        label: "Consumer (iOS)",
        url: "https://apps.apple.com/in/app/bookforsport/id6479744382",
        kind: "appstore",
      },
      {
        label: "Partner (iOS)",
        url: "https://apps.apple.com/in/app/bookforsport-partner/id6479747795",
        kind: "appstore",
      },
    ],
    qrTarget: {
      label: "Scan Consumer App",
      url: "https://play.google.com/store/apps/details?id=com.bookforsport",
    },
    screens: [
      { src: "/projects/bookforsport/gallery/01.webp", width: 315, height: 560, alt: "BookForSport nearby venue discovery", group: "consumer" },
      { src: "/projects/bookforsport/gallery/02.webp", width: 315, height: 560, alt: "BookForSport venue details and reviews", group: "consumer" },
      { src: "/projects/bookforsport/gallery/03.webp", width: 315, height: 560, alt: "BookForSport slot confirmation and payment breakdown", group: "consumer" },
      { src: "/projects/bookforsport/gallery/04.webp", width: 315, height: 560, alt: "BookForSport credits and group bookings", group: "consumer" },
      { src: "/projects/bookforsport/gallery/05.webp", width: 315, height: 560, alt: "BookForSport live court availability", group: "consumer" },
      { src: "/projects/bookforsport/gallery/06.webp", width: 259, height: 560, alt: "BookForSport sport filter selection", group: "consumer" },
      { src: "/projects/bookforsport/gallery/07.webp", width: 259, height: 560, alt: "BookForSport booking history", group: "consumer" },
      { src: "/projects/bookforsport/gallery/p01.webp", width: 315, height: 560, alt: "BookForSport Partner slot calendar", group: "partner" },
      { src: "/projects/bookforsport/gallery/p02.webp", width: 315, height: 560, alt: "BookForSport Partner slot management", group: "partner" },
      { src: "/projects/bookforsport/gallery/p03.webp", width: 315, height: 560, alt: "BookForSport Partner revenue analytics", group: "partner" },
      { src: "/projects/bookforsport/gallery/p04.webp", width: 315, height: 560, alt: "BookForSport Partner court configuration", group: "partner" },
      { src: "/projects/bookforsport/gallery/p05.webp", width: 315, height: 560, alt: "BookForSport Partner offline walk-in booking", group: "partner" },
      { src: "/projects/bookforsport/gallery/p06.webp", width: 315, height: 560, alt: "BookForSport Partner payout summary", group: "partner" },
    ],
  },
  {
    id: "moti",
    index: "05",
    name: "Moti (formerly Paisha)",
    subtitle: "Super-App · Rides, Food, Groceries & Delivery",
    category: "mobile",
    accent: "#ea580c",
    badge: "100K+ Downloads",
    released: true,
    summary:
      "Multi-service ride-hailing and on-demand delivery super-app spanning Flutter, native Java (Android), and Swift (iOS) with live GPS tracking and route navigation.",
    bullets: [
      "Contributed across Flutter, Java, and Swift codebases to deliver real-time location tracking, route navigation, and multi-vertical delivery flows.",
      "Scaled in production to 100K+ downloads on Google Play across rides, food, groceries, and parcel delivery.",
    ],
    architecture: {
      challenge:
        "Keeping background location telemetry, map routing, and order state rock-solid across hybrid Flutter + native Java/Swift layers.",
      solution:
        "Integrated native Android (Java) and iOS (Swift) location/navigation modules directly with Flutter UI flows.",
      outcome:
        "Live multi-service super-app on iOS and Android exceeding 100K+ downloads on Google Play.",
    },
    tags: ["Flutter", "Java", "Swift", "Android", "iOS"],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/moti-rides-food-shop-and-pay/id1597049322",
        kind: "appstore",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.paisha.app",
        kind: "play",
      },
    ],
    qrTarget: {
      label: "Scan for Google Play",
      url: "https://play.google.com/store/apps/details?id=com.paisha.app",
    },
    screens: [
      { src: "/projects/moti/gallery/01.webp", width: 315, height: 560, alt: "Moti multi-service home screen" },
      { src: "/projects/moti/gallery/02.webp", width: 315, height: 560, alt: "Moti live ride map and captain arrival" },
      { src: "/projects/moti/gallery/03.webp", width: 315, height: 560, alt: "Moti food delivery marketplace" },
      { src: "/projects/moti/gallery/04.webp", width: 315, height: 560, alt: "Moti grocery ordering flow" },
      { src: "/projects/moti/gallery/05.webp", width: 315, height: 560, alt: "Moti ride pickup selection" },
      { src: "/projects/moti/gallery/06.webp", width: 315, height: 560, alt: "Moti checkout and payments" },
      { src: "/projects/moti/gallery/07.webp", width: 315, height: 560, alt: "Moti restaurant details" },
      { src: "/projects/moti/gallery/08.webp", width: 315, height: 560, alt: "Moti order tracking" },
    ],
  },
  {
    id: "lookoff",
    index: "06",
    name: "LookOff",
    subtitle: "Native macOS Menu-Bar Break Reminder · Swift 6",
    category: "desktop",
    accent: "#0ea5e9",
    badge: "Open Source · Swift 6",
    released: true,
    summary:
      "Lightweight native macOS menu-bar utility written in Swift 6 that protects eye health with smart short/long break intervals, automatic meeting/video pause detection, and a daily screen score.",
    bullets: [
      "Built natively in Swift 6 as a zero-clutter macOS menu-bar resident utility.",
      "Tracks short & long break cycles, auto-pauses during calls or video playback, and computes a daily screen wellness score.",
    ],
    architecture: {
      challenge:
        "Making break reminders genuinely helpful for developers without interrupting video calls or fullscreen media.",
      solution:
        "Leveraged native macOS system state detection in Swift 6 to pause timers cleanly during active meetings and media playback.",
      outcome:
        "Open-sourced cleanly on GitHub with native Apple Silicon/macOS ergonomics.",
    },
    tags: ["Swift", "macOS", "Git"],
    links: [
      { label: "GitHub Source", url: "https://github.com/Ajypatel/lookoff", kind: "github" },
    ],
    qrTarget: {
      label: "Scan GitHub Repo",
      url: "https://github.com/Ajypatel/lookoff",
    },
    screens: [],
  },
  {
    id: "sevenstarfx",
    index: "07",
    name: "SevenStarFx",
    subtitle: "Currency & Copy-Trading · Clevero Technology",
    category: "rd",
    accent: "#eab308",
    badge: "Private Release",
    released: false,
    summary:
      "High-frequency currency and copy-trading Flutter application engineered with modular state architecture, REST integrations, live market dashboards, and custom animations.",
    bullets: [
      "Built responsive trading dashboards, copy-trading account management, and market data visualizations powered by REST APIs.",
      "Designed custom 60fps animations on screens updating continuously with live market price ticks.",
    ],
    architecture: {
      challenge:
        "Preventing frame drops when live market quotes and chart overlays animate simultaneously.",
      solution:
        "Isolated tick-stream state updates into granular widgets with modular Flutter architecture.",
      outcome:
        "Delivered responsive trading and copy-trading client screens for Clevero Technology.",
    },
    tags: ["Flutter", "Dart", "REST", "BLoC"],
    links: [],
    screens: [],
  },
  {
    id: "colleague",
    index: "08",
    name: "Colleague",
    subtitle: "SaaS Ride-Hailing · WebSockets & AR Navigation",
    category: "rd",
    accent: "#ec4899",
    badge: "Private Release",
    released: false,
    summary:
      "Real-time rider and driver booking platform built with Flutter and persistent WebSocket streams, including contributions to AR-assisted pickup navigation.",
    bullets: [
      "Developed live rider booking, driver dispatch, and real-time vehicle telemetry tracking over WebSockets.",
      "Contributed to augmented-reality (AR) based navigation features guiding riders and drivers at pickup points.",
    ],
    architecture: {
      challenge:
        "Synchronizing sub-second driver location updates and ride state transitions reliably on mobile networks.",
      solution:
        "Implemented resilient WebSocket event streams with reconnect backoff and AR directional overlays.",
      outcome:
        "Shipped complete rider/driver booking & AR-assisted navigation modules at 1lint.",
    },
    tags: ["Flutter", "Dart", "WebSockets", "Android", "iOS"],
    links: [],
    screens: [],
  },
  {
    id: "shyama",
    index: "09",
    name: "Shyama",
    subtitle: "Native Android E-Commerce · Kotlin & Jetpack Compose",
    category: "rd",
    accent: "#8b5cf6",
    badge: "Private Release",
    released: false,
    summary:
      "Native Android e-commerce UI system built with Kotlin, Jetpack Compose, and Material Design tokens wired directly to backend commerce APIs.",
    bullets: [
      "Built a reusable Material Design component library and responsive commerce flows in Jetpack Compose.",
      "Integrated catalog browsing, cart state, and order checkout flows with backend e-commerce REST services.",
    ],
    architecture: {
      challenge:
        "Creating a scalable native Android commerce UI kit with consistent Material Design theming and fast list rendering.",
      solution:
        "Authored composable, reusable UI primitives in Kotlin + Jetpack Compose connected to backend REST services.",
      outcome:
        "Delivered a clean, modular native Android storefront architecture at 1lint.",
    },
    tags: ["Kotlin", "Jetpack Compose", "Material Design", "Android", "REST"],
    links: [],
    screens: [],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "platforms",
    title: "Platforms & UI",
    items: ["Flutter", "Android", "iOS", "Windows", "macOS", "Web", "Jetpack Compose", "Material Design"],
  },
  {
    id: "languages",
    title: "Languages",
    items: ["Dart", "Kotlin", "TypeScript", "Swift", "Rust", "Java"],
  },
  {
    id: "state",
    title: "State Management",
    items: ["Riverpod", "BLoC", "Provider", "GetX"],
  },
  {
    id: "backend",
    title: "Backend & Data",
    items: ["Supabase", "Firebase", "SQLite", "REST", "WebSockets"],
  },
  {
    id: "architecture",
    title: "Architecture & DevOps",
    items: ["White-label", "CI/CD", "Rust FFI", "EdDSA OTA", "RBAC", "Git"],
  },
  {
    id: "spoken",
    title: "Spoken Languages",
    items: ["English", "Gujarati", "Hindi"],
  },
];

export const EDUCATION = [
  {
    title: "Android Development Course (Kotlin Specialization)",
    issuer: "Tops Technologies, Rajkot",
    date: "May 2022",
  },
  {
    title: "Android Developer Certificate",
    issuer: "National Skill Development Corporation (N.S.D.C.) · via Tops Technologies",
    date: "2022",
  },
  {
    title: "Certified Android Developer",
    issuer: "Tops Technologies",
    date: "2022",
  },
] as const;
