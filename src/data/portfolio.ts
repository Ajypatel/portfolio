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
  group?: "consumer" | "partner" | "app" | "store";
}

export interface Project {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  categories: ProjectCategory[];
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
  role: "Flutter & Cross-Platform Developer",
  shortRole: "Flutter · Android · iOS · Desktop",
  location: "Rajkot, Gujarat, India",
  email: "apiparva@gmail.com",
  phone: "+91 6352890145",
  phoneDisplay: "+91 63528 90145",
  linkedin: "https://www.linkedin.com/in/ajay-piparva-838532200",
  github: "https://github.com/Ajypatel",
  website: "https://ajypatel.com",
  resumePath: "/ajay-piparva-resume.pdf",
  availability: "Remote roles first · Open to product-company roles & India relocation",
  availableFrom: "Available January 2027",
  headline: "Self-taught builder shipping products that live in 900K+ pockets.",
  subheadline:
    "Highly motivated, product-first engineer with 4+ years shipping real software end to end — comfortable picking up whatever the product demands across Flutter, native Swift/Kotlin, Rust FFI, desktop, and Supabase.",
  mindset: {
    eyebrow: "01 — Product Mindset & Proof",
    title: "Self-learned. Versatile. Passionate about shipping products.",
    lead: "I didn't learn from toy tutorials — I learned by owning live products in users' hands. Whenever a product needed a missing piece, I dove in and built it.",
    pillars: [
      {
        id: "self-taught",
        title: "Self-Learned on Live Software",
        detail:
          "Started with an Android Kotlin course in May 2022, then taught myself Flutter, Supabase, Rust FFI, on-device video encoders, and CI/CD directly on production releases.",
      },
      {
        id: "versatile",
        title: "Ready to Work on Anything Required",
        detail:
          "Passionate about solving the whole problem — jumping fluently across Dart, Swift, Kotlin, Java, Rust, TypeScript, and database schemas whenever the product calls for it.",
      },
      {
        id: "product-depth",
        title: "4+ Years of Product Ownership",
        detail:
          "Major experience across commercial mobile, desktop, and web products — scaling 70+ white-label apps, dual-sided marketplaces, AI photo discovery, and 100K+ download apps.",
      },
    ],
  },
  aboutParagraphs: [
    "Self-taught and intrinsically motivated, my growth happened directly inside shipping product teams. After starting Android in May 2022, I kept picking up whatever stack or system the next product problem required — from mobile UI and state architecture to backend databases, desktop pipelines, and native bridges.",
    "At Kamero, I scaled white-label Flutter apps for 70+ photographer brands (900K+ installs across Google Play and the App Store), built Kamero Admin across Windows, macOS, and Kamero Studio: Photographers (Android & iOS) from one Flutter codebase, and shipped Kamero Invites with frame-exact on-device video encoding.",
    "Across Clevero Technology and 1lint, I took products like Lifesten Health and BookForSport from Postgres schema to both app stores, built live WebSocket tracking for Colleague, engineered responsive trading interfaces for SevenStarFx, and contributed across Flutter, Kotlin, Java, and Swift on Moti (100K+ downloads).",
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
    metric: "4 Surfaces",
    label: "One Codebase",
    detail: "Kamero Admin & Kamero Studio ship Windows, macOS, Android & iOS with Rust FFI & Live Activity.",
    accent: "#6366f1",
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
    detail: "Solo Supabase + Flutter builds, custom MediaCodec/AVAssetWriter encoders, CI/CD & store releases.",
    accent: "#16a34a",
  },
] as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "kamero",
    index: "01",
    role: "Application / Flutter Developer",
    company: "Kamero",
    location: "Ahmedabad",
    period: "September 2024 – Present",
    current: true,
    bullets: [
      "Maintained and scaled white-label Flutter apps for 70+ photographer brands with 900K+ installs across Google Play and the App Store.",
      "Built Kamero Admin across Windows, macOS, and Kamero Studio: Photographers (Android & iOS) from one Flutter codebase — featuring Rust FFI image processing, SQLite/R2 chunked uploads, iOS Live Activity, and EdDSA OTA updates.",
      "Shipped Kamero Invites for Android, iOS, and iPad with on-device frame-exact video rendering (PixelCopy / WKWebView + native MediaCodec & AVAssetWriter encoders).",
      "Collaborated with AI/ML teams to integrate facial recognition APIs (99.4% match accuracy) and implemented CI/CD for multi-app store releases.",
    ],
    tags: ["Flutter", "Dart", "Rust FFI", "SQLite", "EdDSA OTA", "CI/CD", "White-label", "GetX", "Riverpod"],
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
    categories: ["mobile"],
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
    id: "kamero-invites",
    index: "02",
    name: "Kamero Invites",
    subtitle: "Animated E-Invite Maker · Android, iOS & iPad · On-Device Video",
    categories: ["mobile"],
    accent: "#a855f7",
    badge: "25 Animated Designs · 1080p Export",
    released: true,
    summary:
      "Flutter (GetX) e-invite maker for Android, iOS, and adaptive iPad layouts that renders 25 animated invitation designs (shared with invites.kamero.ai) into Square or 9:16 Story SD/HD 1080p videos entirely on the device — no server and no login.",
    bullets: [
      "Frame-exact on-device rendering driven by a virtual render clock so slower phones never drop frames — capturing frames via Android PixelCopy and iOS WKWebView snapshots.",
      "Custom native video encoder plugin using MediaCodec & MediaMuxer on Android and AVAssetWriter on iOS, plus drag-and-pinch photo frames and live text previews.",
      "Web app React designs serve as a single source bundled into the mobile app via build script; includes one-time IAP with restore, My Invites drafts, and scripted Play/TestFlight releases.",
    ],
    architecture: {
      challenge:
        "Rendering complex web/React animated invitations smoothly into 1080p MP4 videos offline on mobile devices without dropped frames or backend rendering costs.",
      solution:
        "Built a deterministic virtual render clock driving bundled React templates, capturing exact frames with PixelCopy (Android) and WKWebView snapshots (iOS) into native MediaCodec/AVAssetWriter video encoders.",
      outcome:
        "Shipped live on Google Play and iOS/iPadOS with 25 interactive designs, offline Square/9:16 video & still exports, and zero server compute cost.",
    },
    tags: ["Flutter", "Dart", "GetX", "Android", "iOS", "Kotlin", "Swift", "CI/CD"],
    links: [
      { label: "Website", url: "https://invites.kamero.ai", kind: "website" },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=ai.kamero.invites",
        kind: "play",
      },
    ],
    qrTarget: {
      label: "Scan for Google Play",
      url: "https://play.google.com/store/apps/details?id=ai.kamero.invites",
    },
    screens: [
      { src: "/projects/kamero-invites/raw/01.webp", width: 780, height: 1691, alt: "Kamero Invites Discover screen with search, categories, and Free or Premium filter", group: "app" },
      { src: "/projects/kamero-invites/raw/02.webp", width: 780, height: 1691, alt: "Kamero Invites Discover screen filtered to Premium wedding designs", group: "app" },
      { src: "/projects/kamero-invites/raw/03.webp", width: 780, height: 1691, alt: "Kamero Invites live preview while editing names, date, and venue", group: "app" },
      { src: "/projects/kamero-invites/raw/04.webp", width: 780, height: 1691, alt: "Kamero Invites editor for invitation text and photo frame", group: "app" },
      { src: "/projects/kamero-invites/raw/05.webp", width: 780, height: 1691, alt: "Kamero Invites editor with text fields expanded", group: "app" },
      { src: "/projects/kamero-invites/raw/06.webp", width: 780, height: 1691, alt: "Kamero Invites export choices: video or still, square or 9:16 Story", group: "app" },
      { src: "/projects/kamero-invites/raw/07.webp", width: 780, height: 1691, alt: "Kamero Invites exported still image preview", group: "app" },
      { src: "/projects/kamero-invites/raw/08.webp", width: 780, height: 1691, alt: "Kamero Invites My Invites saved drafts screen", group: "app" },
      { src: "/projects/kamero-invites/gallery/01.webp", width: 780, height: 1387, alt: "Kamero Invites store screenshot: Discover 25 animated designs", group: "store" },
      { src: "/projects/kamero-invites/gallery/02.webp", width: 780, height: 1387, alt: "Kamero Invites store screenshot: Wedding designs filtered to Premium", group: "store" },
      { src: "/projects/kamero-invites/gallery/03.webp", width: 780, height: 1387, alt: "Kamero Invites store screenshot: Live preview while editing", group: "store" },
      { src: "/projects/kamero-invites/gallery/04.webp", width: 780, height: 1387, alt: "Kamero Invites store screenshot: Export as video or still", group: "store" },
      { src: "/projects/kamero-invites/gallery/05.webp", width: 780, height: 1387, alt: "Kamero Invites store screenshot: My Invites saved drafts", group: "store" },
    ],
  },
  {
    id: "kamero-admin",
    index: "03",
    name: "Kamero Admin & Kamero Studio",
    subtitle: "One Flutter Codebase · Desktop (Windows/macOS) + Mobile (Android/iOS)",
    categories: ["desktop", "mobile"],
    accent: "#6366f1",
    badge: "Desktop + Mobile Apps",
    released: true,
    summary:
      "One Flutter codebase ships Windows and macOS desktop installers plus the mobile app Kamero Studio: Photographers on Google Play and the App Store — handling bulk uploads, background queues, live progress, branding, and Rust-accelerated image pipelines.",
    bullets: [
      "Desktop & Mobile from one codebase: SQLite asset-id queue with pause/resume, R2 multipart chunked uploads (>20 MB), Android foreground service, and iOS Live Activity + Dynamic Island upload progress.",
      "Manage events and albums, bulk upload from folders or iOS Files, share via QR/app/web links, configure studio branding, watermarks, sell-photos pricing, gallery analytics CSV export, and custom domains.",
      "Desktop builds run a Rust image pipeline via flutter_rust_bridge (watermarks & EXIF) plus EdDSA-signed OTA updates, backed by Riverpod, go_router, Dio, freezed, and 42 test files.",
    ],
    architecture: {
      challenge:
        "Photographers upload massive event galleries from both studio desktops and phones at venues on flaky Wi-Fi while needing instant background resilience and consistent branding tools.",
      solution:
        "Unified one Flutter codebase (Riverpod, go_router, Dio, freezed) targeting desktop and mobile — pairing SQLite/R2 multipart chunked queues, Android foreground services, iOS Live Activity, Rust FFI via flutter_rust_bridge, and EdDSA OTA.",
      outcome:
        "Live across Windows (.exe), macOS (.dmg), Google Play, and App Store (Kamero Studio: Photographers) with 42 test files.",
    },
    tags: ["Flutter", "Windows", "macOS", "Android", "iOS", "Rust", "Rust FFI", "SQLite", "Riverpod", "EdDSA OTA"],
    links: [
      { label: "Website", url: "https://kamero.ai/desktop-app", kind: "website" },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=ai.kamero.admin",
        kind: "play",
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/kamero-studio-photographers/id6822292582",
        kind: "appstore",
      },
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
      label: "Scan Kamero Studio (Play)",
      url: "https://play.google.com/store/apps/details?id=ai.kamero.admin",
    },
    coverImage: "/projects/kamero-admin/source/kamero-logo.webp",
    screens: [
      { src: "/projects/kamero-admin/gallery/01.webp", width: 780, height: 1696, alt: "Kamero Studio: manage all your events in one place" },
      { src: "/projects/kamero-admin/gallery/02.webp", width: 780, height: 1696, alt: "Kamero Studio: albums inside an event" },
      { src: "/projects/kamero-admin/gallery/03.webp", width: 780, height: 1696, alt: "Kamero Studio: browse and upload event photos in bulk" },
      { src: "/projects/kamero-admin/gallery/04.webp", width: 780, height: 1696, alt: "Kamero Studio: share an event by QR code, app link, or web link" },
      { src: "/projects/kamero-admin/gallery/05.webp", width: 780, height: 1696, alt: "Kamero Studio: studio profile and branding" },
      { src: "/projects/kamero-admin/gallery/06.webp", width: 780, height: 1696, alt: "Kamero Studio: event details, category, and status" },
      { src: "/projects/kamero-admin/gallery/07.webp", width: 780, height: 1696, alt: "Kamero Studio: studio menu and background upload queue" },
    ],
  },
  {
    id: "lifesten",
    index: "04",
    name: "Lifesten Health",
    subtitle: "Health & Social Wellness · Flutter + Supabase",
    categories: ["mobile"],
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
    index: "05",
    name: "BookForSport",
    subtitle: "Dual-App Sports Venue Platform · Consumer + Partner",
    categories: ["mobile"],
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
    index: "06",
    name: "Moti (formerly Paisha)",
    subtitle: "Super-App · Rides, Food, Groceries & Delivery",
    categories: ["mobile"],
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
    index: "07",
    name: "LookOff",
    subtitle: "Native macOS Menu-Bar Break Reminder · Swift 6",
    categories: ["desktop"],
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
    index: "08",
    name: "SevenStarFx",
    subtitle: "Currency & Copy-Trading · Clevero Technology",
    categories: ["rd"],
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
    index: "09",
    name: "Colleague",
    subtitle: "SaaS Ride-Hailing · WebSockets & AR Navigation",
    categories: ["rd"],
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
    index: "10",
    name: "Shyama",
    subtitle: "Native Android E-Commerce · Kotlin & Jetpack Compose",
    categories: ["rd"],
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
