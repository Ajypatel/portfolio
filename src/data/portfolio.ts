export type ProjectCategory = "mobile" | "desktop" | "rd";

export type IndustryId =
  | "ai-events"
  | "health-wellness"
  | "sports-tech"
  | "mobility-delivery"
  | "fintech"
  | "commerce-productivity";

export interface IndustryMeta {
  id: IndustryId;
  label: string;
  shortLabel: string;
  accent: string;
  summary: string;
}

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

export interface ProjectFeature {
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  tagline: string;
  subtitle: string;
  industry: IndustryId;
  industryLabel: string;
  companyContext: string;
  platforms: string[];
  categories: ProjectCategory[];
  accent: string;
  accentSecondary: string;
  badge?: string;
  released: boolean;
  summary: string;
  productFeatures: ProjectFeature[];
  highlights: string[];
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
  companyType: string;
  location: string;
  period: string;
  current?: boolean;
  productImpact: string;
  ownershipScope: string[];
  shippedProjectIds: string[];
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const INDUSTRIES: IndustryMeta[] = [
  {
    id: "ai-events",
    label: "AI & Event Tech",
    shortLabel: "AI & Events",
    accent: "#7c3aed",
    summary: "White-label AI photo discovery, studio desktop/mobile suites & on-device video invites.",
  },
  {
    id: "health-wellness",
    label: "Health & Wellness",
    shortLabel: "HealthTech",
    accent: "#10b981",
    summary: "Native Kotlin & Swift SDK integration in Flutter, optical wellness scanning & community care.",
  },
  {
    id: "sports-tech",
    label: "Sports & Venue Booking",
    shortLabel: "SportsTech",
    accent: "#16a34a",
    summary: "Two-sided turf/court booking marketplace with smart wallets & partner analytics.",
  },
  {
    id: "mobility-delivery",
    label: "Mobility & On-Demand",
    shortLabel: "Mobility",
    accent: "#ea580c",
    summary: "100K+ super-app for rides & delivery plus WebSocket tracking & AR navigation.",
  },
  {
    id: "fintech",
    label: "Fintech & Trading",
    shortLabel: "Fintech",
    accent: "#eab308",
    summary: "High-frequency currency dashboards & copy-trading mobile interfaces.",
  },
  {
    id: "commerce-productivity",
    label: "Commerce & Productivity",
    shortLabel: "Commerce & Tools",
    accent: "#0ea5e9",
    summary: "Jetpack Compose retail UI systems & native Swift 6 macOS screen-health tools.",
  },
];

export const PROFILE = {
  name: "Ajay Piparva",
  alternateName: "Ajay Patel",
  role: "Flutter & Cross-Platform Product Developer",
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
    "4+ years of product-based engineering across 6 industries. Self-learned, deeply motivated, and ready to build whatever the product requires across Flutter, Kotlin/Swift SDK bridges, Rust FFI, desktop, and Supabase.",
  mindset: {
    eyebrow: "01 — Why Hire Ajay",
    title: "Self-learned. Versatile. Product-driven.",
    lead: "Built entirely inside product teams shipping real software — stepping into any stack required.",
    pillars: [
      {
        id: "self-taught",
        title: "Self-Learned & Motivated",
        detail:
          "Started Android in May 2022, then mastered Flutter, Supabase, Rust FFI, and native video encoders directly on live releases.",
      },
      {
        id: "versatile",
        title: "Ready for Anything Required",
        detail:
          "Fluent across Dart, Swift, Kotlin, Java, Rust, and SQL — owning mobile UI, native Kotlin & Swift SDK bridges, desktop queues, or backend RBAC.",
      },
      {
        id: "product-depth",
        title: "4+ Yrs Product Experience",
        detail:
          "End-to-end commercial ownership across 10 products in 6 industries, scaling from 0→1 schemas to 900K+ store installs.",
      },
    ],
  },
  languages: ["English", "Gujarati", "Hindi"],
} as const;

export const PROOF_PILLARS = [
  {
    id: "scale",
    metric: "900K+",
    label: "Total Installs",
    detail: "70+ white-label Flutter product apps on Play Store & App Store.",
    accent: "#7c3aed",
  },
  {
    id: "industries",
    metric: "6 Industries",
    label: "10 Real Products",
    detail: "AI & Events, HealthTech, SportsTech, Mobility, Fintech, Commerce.",
    accent: "#10b981",
  },
  {
    id: "desktop",
    metric: "4 Surfaces",
    label: "One Codebase",
    detail: "Windows, macOS, Android & iOS with Rust FFI & iOS Live Activity.",
    accent: "#6366f1",
  },
  {
    id: "ai",
    metric: "99.4%",
    label: "Face-Match AI",
    detail: "ML photo matching, DB → Store ownership & multi-app CI/CD.",
    accent: "#ea580c",
  },
] as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "kamero",
    index: "01",
    role: "Application / Flutter Developer",
    company: "Kamero",
    companyType: "Product Company · AI & Event SaaS",
    location: "Ahmedabad",
    period: "September 2024 – Present",
    current: true,
    productImpact:
      "Core cross-platform product engineer across Kamero's 3-product suite (900K+ installs, 70+ white-label brand apps, Windows/macOS/iOS/Android).",
    ownershipScope: ["70+ White-Label Apps", "Desktop + Mobile Suite", "On-Device Video Engine", "AI Face-Match & CI/CD"],
    shippedProjectIds: ["kamero", "kamero-invites", "kamero-admin"],
    highlights: [
      "Scaled 70+ white-label photographer apps (900K+ installs) with 99.4% AI face-match discovery and automated CI/CD releases.",
      "Built Kamero Admin & Kamero Studio across Windows, macOS, Android & iOS from one Flutter codebase (Rust FFI, SQLite/R2 chunked uploads, iOS Live Activity, EdDSA OTA).",
      "Shipped Kamero Invites with frame-exact on-device 1080p video rendering (PixelCopy / WKWebView + MediaCodec & AVAssetWriter).",
    ],
    tags: ["Flutter", "Dart", "Rust FFI", "SQLite", "EdDSA OTA", "CI/CD", "White-label", "Riverpod", "GetX"],
  },
  {
    id: "clevero",
    index: "02",
    role: "Senior Flutter Developer",
    company: "Clevero Technology",
    companyType: "Product Engineering · Fintech",
    location: "Rajkot",
    period: "May 2024 – September 2024",
    productImpact:
      "Architected responsive high-frequency currency & copy-trading product interfaces.",
    ownershipScope: ["Trading Dashboards", "Live REST Feeds", "60fps Animations", "Modular Architecture"],
    shippedProjectIds: ["sevenstarfx"],
    highlights: [
      "Built currency and copy-trading Flutter apps (SevenStarFx) with live market dashboards, REST feeds, and custom 60fps animations.",
      "Structured modular state layers so rapid price-tick screens remained smooth under continuous updates.",
    ],
    tags: ["Flutter", "Dart", "REST", "Riverpod", "BLoC"],
  },
  {
    id: "1lint",
    index: "03",
    role: "Flutter / Mobile Application Developer",
    company: "1lint",
    companyType: "0→1 Product Builds · Multi-Industry",
    location: "Rajkot",
    period: "June 2022 – May 2024",
    productImpact:
      "Took 5 products across HealthTech, SportsTech, Mobility, and Commerce from Postgres schema and native Kotlin/Swift SDK bridges to live app stores.",
    ownershipScope: ["0→1 Supabase Schemas", "Native Kotlin & Swift SDKs", "Dual Marketplace Apps", "Web Admin Panels"],
    shippedProjectIds: ["lifesten", "bookforsport", "moti", "colleague", "shyama"],
    highlights: [
      "Independently shipped Lifesten Health and BookForSport end-to-end: Supabase schemas, RBAC auth, real-time sync, mobile apps & web admins.",
      "Handled native Kotlin (Android) and Swift (iOS) SDK integration inside Lifesten Health's Flutter app alongside 30s optical face scans — wiring platform-channel lifecycles, permissions, and callbacks into Dart.",
      "Contributed across Flutter, Kotlin (Jetpack Compose), Java, and Swift on Moti (100K+ downloads), Colleague WebSocket/AR tracking, and Shyama.",
    ],
    tags: ["Flutter", "Supabase", "Kotlin", "Swift", "Native SDKs", "Jetpack Compose", "Java", "WebSockets", "RBAC"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "kamero",
    index: "01",
    name: "Kamero",
    tagline: "AI event photo sharing across 70+ white-label photographer apps & 900K+ installs.",
    subtitle: "AI Event Photo Sharing · White-Label Platform",
    industry: "ai-events",
    industryLabel: "AI & Event Tech",
    companyContext: "Kamero · Ahmedabad · Sep 2024 – Present",
    platforms: ["Android", "iOS", "Web Galleries"],
    categories: ["mobile"],
    accent: "#7c3aed",
    accentSecondary: "#f59e0b",
    badge: "100K+ Downloads · 4.6★",
    released: true,
    summary:
      "AI-powered event photo discovery and white-label Flutter platform used by photography studios globally — combining selfie-based face matching (99.4% accuracy), instant QR web/app galleries, and custom-branded studio apps.",
    productFeatures: [
      {
        title: "Selfie Face-Recognition Discovery",
        detail: "Guests snap a quick selfie and AI matches every photo they appear in across thousands of event shots.",
      },
      {
        title: "70+ White-Label Branded Apps",
        detail: "Studios launch their own branded Play Store & App Store apps with logos, portfolios, and push notifications.",
      },
      {
        title: "Multi-Level Privacy & Guest Uploads",
        detail: "Supports PIN protection, face-only privacy mode, invite-only links, download limits, and guest photo contributions.",
      },
      {
        title: "Kam-Sync & Studio Portfolios",
        detail: "Connects with live camera-to-cloud workflows and custom studio portfolio sites (yourstudio.kamero.ai).",
      },
    ],
    highlights: [
      "Single white-label Flutter codebase powering 70+ branded photographer apps across iOS and Android (900K+ combined installs).",
      "Face-matching discovery integrated with AI/ML APIs at 99.4% accuracy for instant guest photo retrieval.",
      "Automated CI/CD store release pipeline; 100K+ downloads and 4.6 rating on the flagship Google Play listing.",
    ],
    architecture: {
      challenge:
        "Shipping and maintaining 70+ separately branded iOS & Android apps without duplicating features or creating manual release bottlenecks.",
      solution:
        "Built flavor-driven white-label theming, dynamic brand config hydration, AI selfie-match flows, and automated CI/CD multi-app release pipelines.",
      outcome:
        "900K+ combined installs across white-label apps, 99.4% face-match accuracy, and 4.6★ Google Play rating.",
    },
    tags: ["Flutter", "Dart", "Android", "iOS", "White-label", "CI/CD", "REST"],
    links: [
      { label: "Website", url: "https://kamero.ai", kind: "website" },
      { label: "App Store", url: "https://apps.apple.com/in/app/kamero/id1124101530", kind: "appstore" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.happyfall.kamero", kind: "play" },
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
    tagline: "Offline e-invite maker rendering 25 animated React templates into 1080p video on-device.",
    subtitle: "Animated E-Invite Maker · Android, iOS & iPad",
    industry: "ai-events",
    industryLabel: "AI & Event Tech",
    companyContext: "Kamero · Ahmedabad · Sep 2024 – Present",
    platforms: ["Android", "iOS", "iPadOS"],
    categories: ["mobile"],
    accent: "#9333ea",
    accentSecondary: "#fbbf24",
    badge: "25 Designs · 1080p On-Device",
    released: true,
    summary:
      "Flutter (GetX) invitation studio for Android, iOS, and adaptive iPad layouts that turns 25 animated designs shared with invites.kamero.ai into Square or 9:16 Story SD/HD 1080p videos directly on the phone — zero server rendering and zero login required.",
    productFeatures: [
      {
        title: "25 Curated Animated Templates",
        detail: "Searchable wedding, engagement & event categories with Free and one-time IAP Premium unlocks + restore.",
      },
      {
        title: "Live WYSIWYG Editor & Photo Frames",
        detail: "Edit names, dates, and venues with instant live preview plus drag-and-pinch custom photo framing.",
      },
      {
        title: "Frame-Exact Virtual Render Clock",
        detail: "Captures deterministic frames via Android PixelCopy and iOS WKWebView snapshots so slower phones never drop frames.",
      },
      {
        title: "Custom Native Video Encoder Plugin",
        detail: "Encodes Square & 9:16 Story 1080p MP4s natively using MediaCodec/MediaMuxer (Android) and AVAssetWriter (iOS).",
      },
    ],
    highlights: [
      "Web React designs serve as a single source bundled into the mobile app via automated build script.",
      "Zero-server, zero-login architecture with My Invites local draft management and one-time in-app purchases.",
      "Scripted CI releases to Google Play and Apple TestFlight.",
    ],
    architecture: {
      challenge:
        "Rendering complex animated web/React invitations smoothly into 1080p MP4 videos offline on mobile devices without dropped frames or backend GPU costs.",
      solution:
        "Built a deterministic virtual render clock driving bundled React templates, capturing exact frames with PixelCopy (Android) and WKWebView snapshots (iOS) into native MediaCodec/AVAssetWriter video encoders.",
      outcome:
        "Shipped live on Google Play and iOS/iPadOS with 25 interactive designs, offline Square/9:16 exports, and zero server compute cost.",
    },
    tags: ["Flutter", "Dart", "GetX", "Android", "iOS", "Kotlin", "Swift", "CI/CD"],
    links: [
      { label: "Website", url: "https://invites.kamero.ai", kind: "website" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=ai.kamero.invites", kind: "play" },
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
    tagline: "One Flutter codebase shipping Windows, macOS, Android & iOS studio command centers.",
    subtitle: "Desktop Suite + Kamero Studio: Photographers Mobile App",
    industry: "ai-events",
    industryLabel: "AI & Event Tech",
    companyContext: "Kamero · Ahmedabad · Sep 2024 – Present",
    platforms: ["Windows", "macOS", "Android", "iOS"],
    categories: ["desktop", "mobile"],
    accent: "#6366f1",
    accentSecondary: "#a78bfa",
    badge: "4 Platforms · Rust FFI",
    released: true,
    summary:
      "Cross-platform studio control center shipping both Windows/macOS desktop installers and the Kamero Studio: Photographers mobile app from a single Flutter codebase — powering bulk uploads, background queues, live progress, branding, and Rust-accelerated image processing.",
    productFeatures: [
      {
        title: "Desktop Folder Ingest + Mobile Bulk Upload",
        detail: "Pick a desktop folder (nested subfolders become albums) or bulk upload directly from phone & iOS Files.",
      },
      {
        title: "Resilient Background Queue & Live Activity",
        detail: "SQLite asset-id queue with pause/resume, R2 multipart chunked uploads (>20 MB), Android foreground service & iOS Dynamic Island.",
      },
      {
        title: "Rust FFI Image Pipeline & EdDSA OTA",
        detail: "Native Rust processing via flutter_rust_bridge for watermarks and EXIF, plus cryptographically signed desktop OTA updates.",
      },
      {
        title: "Studio Commerce, Analytics & Custom Domains",
        detail: "QR/app/web link sharing, sell-photos pricing, gallery analytics CSV export, enquiries, and white-label app controls.",
      },
    ],
    highlights: [
      "Unified Riverpod, go_router, Dio, and freezed architecture backed by 42 automated test files.",
      "Ships natively on Windows (.exe), macOS (.dmg), Google Play, and Apple App Store.",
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
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=ai.kamero.admin", kind: "play" },
      { label: "App Store", url: "https://apps.apple.com/in/app/kamero-studio-photographers/id6822292582", kind: "appstore" },
      { label: "Windows (.exe)", url: "https://github.com/kamero-ai/kamero-admin-windows/releases/latest/download/Kamero_Admin.exe", kind: "windows" },
      { label: "macOS (.dmg)", url: "https://github.com/kamero-ai/kamero-admin-macos/releases/latest/download/kamero_admin-macos.dmg", kind: "macos" },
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
    tagline: "Native Kotlin & Swift SDK integration in Flutter, optical face scanning, social communities & Supabase web admin.",
    subtitle: "Health & Social Wellness · Flutter + Native Kotlin/Swift SDKs + Supabase",
    industry: "health-wellness",
    industryLabel: "Health & Wellness",
    companyContext: "1lint · Kigali, Rwanda Client · Jun 2022 – May 2024",
    platforms: ["Android", "iOS", "Web Admin"],
    categories: ["mobile"],
    accent: "#10b981",
    accentSecondary: "#f97316",
    badge: "Mobile + Web Admin",
    released: true,
    summary:
      "Sole full-stack build of Lifesten Health's Flutter mobile apps, role-based web admin dashboard, and Supabase backend — handling native Kotlin (Android) and Swift (iOS) SDK integrations via Flutter platform channels alongside 30-second transdermal optical facial wellness scans, holistic tracking, and wellness communities.",
    productFeatures: [
      {
        title: "Native Kotlin & Swift SDK Integration",
        detail: "Engineered Android (Kotlin) and iOS (Swift) platform-channel SDK bridges in Flutter — managing initialization, permissions, lifecycle hooks, and async callbacks into Dart.",
      },
      {
        title: "30-Second Optical Face Scanning",
        detail: "Camera2-optimized facial blood-flow analysis orchestrated through the Flutter-to-native SDK layer for rapid heart, stress & vitality insights.",
      },
      {
        title: "Gamified Wellness, Challenges & Communities",
        detail: "Daily challenges across fitness, nutrition, and mental health with partner vouchers alongside real-time posts, workout videos, and articles.",
      },
      {
        title: "Sole Full-Stack Supabase & Web Admin",
        detail: "Designed Postgres schema, Row-Level Security, storage buckets, and a Flutter web moderation dashboard.",
      },
    ],
    highlights: [
      "Handled native Kotlin (Android) and Swift (iOS) SDK integration inside the Lifesten Health Flutter app across platform channels.",
      "Solely owned database schema, auth, storage, real-time sync, mobile apps, and role-based web admin panel.",
      "Shipped globally to both Google Play and the Apple App Store.",
    ],
    architecture: {
      challenge:
        "Integrating native Android (Kotlin) and iOS (Swift) SDK lifecycles reliably into one Flutter codebase while solely delivering optical wellness scanning, community feeds, and an admin portal.",
      solution:
        "Built custom Kotlin and Swift platform-channel wrappers bridging native SDK permissions, sessions, and callbacks into Dart — backed by Supabase Postgres, RLS, Storage, and a unified Flutter Web admin.",
      outcome:
        "Shipped production Lifesten Health apps live to both Google Play and the Apple App Store with reliable cross-OS native SDK execution.",
    },
    tags: ["Flutter", "Native SDKs", "Kotlin", "Swift", "Supabase", "Web", "RBAC", "Dart"],
    links: [
      { label: "App Store", url: "https://apps.apple.com/in/app/lifesten-health/id6447431354", kind: "appstore" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=health.lifesten.lifestenhealth", kind: "play" },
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
    tagline: "Dual-sided sports turf & court marketplace with smart split-payments & partner command center.",
    subtitle: "Dual-App Sports Venue Platform · Consumer + Partner",
    industry: "sports-tech",
    industryLabel: "Sports & Venue Booking",
    companyContext: "1lint · Rajkot · Jun 2022 – May 2024",
    platforms: ["Android (x2)", "iOS (x2)", "Supabase"],
    categories: ["mobile"],
    accent: "#16a34a",
    accentSecondary: "#84cc16",
    badge: "4 Store Listings",
    released: true,
    summary:
      "Two-sided sports facility booking marketplace built end-to-end with Flutter and Supabase — pairing a player discovery & group-play app with a zero-commission Partner command center for box cricket, football, pickleball, badminton, tennis, and padel venues.",
    productFeatures: [
      {
        title: "Real-Time Court Discovery & Waitlists",
        detail: "Instant slot availability, multi-sport filtering, and peak-hour waitlists across nearby turfs and arenas.",
      },
      {
        title: "Group Play & Smart Split Wallet",
        detail: "Players host open or private matches, split fees transparently in-wallet, and receive automated refunds on cancellations.",
      },
      {
        title: "Partner App Command Center",
        detail: "Venue owners manage multi-branch calendars, walk-in bookings, promotional offers, and monthly revenue analytics.",
      },
      {
        title: "Role-Based Access Control (RBAC)",
        detail: "Granular permissions separating players, venue owners, branch staff, and platform admins inside Supabase.",
      },
    ],
    highlights: [
      "Independently built Consumer app, Venue Partner app, and transactional Supabase backend.",
      "4 live store listings across Google Play and the Apple App Store.",
    ],
    architecture: {
      challenge:
        "Preventing double-bookings across concurrent players and venue staff editing court schedules in real time across separate apps.",
      solution:
        "Built transactional Supabase slot reservation logic with real-time stream sync, RBAC policies, and dedicated Consumer & Partner Flutter apps.",
      outcome:
        "4 live store listings across Google Play and the App Store covering both consumer discovery and partner operations.",
    },
    tags: ["Flutter", "Dart", "Android", "iOS", "Supabase", "RBAC"],
    links: [
      { label: "Consumer (Play)", url: "https://play.google.com/store/apps/details?id=com.bookforsport", kind: "play" },
      { label: "Partner (Play)", url: "https://play.google.com/store/apps/details?id=com.bookforsport.partner", kind: "play" },
      { label: "Consumer (iOS)", url: "https://apps.apple.com/in/app/bookforsport/id6479744382", kind: "appstore" },
      { label: "Partner (iOS)", url: "https://apps.apple.com/in/app/bookforsport-partner/id6479747795", kind: "appstore" },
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
    tagline: "100K+ download East African super-app for rides, food, groceries & parcel delivery.",
    subtitle: "Super-App · Rides, Food, Groceries & Delivery",
    industry: "mobility-delivery",
    industryLabel: "Mobility & On-Demand",
    companyContext: "1lint · Tanzania Market · Jun 2022 – May 2024",
    platforms: ["Android", "iOS"],
    categories: ["mobile"],
    accent: "#ea580c",
    accentSecondary: "#fb7185",
    badge: "100K+ Downloads",
    released: true,
    summary:
      "All-in-one super-app serving major Tanzanian cities (Dar es Salaam, Mwanza, Dodoma, Arusha) across ride-hailing, food delivery, groceries, pharmacy, and courier dispatch — built across Flutter, native Java, and Swift.",
    productFeatures: [
      {
        title: "Multi-Vehicle Ride Hailing",
        detail: "Supports booking cars, Bajajis, and Bodabodas with live driver arrival and map routing.",
      },
      {
        title: "Food, Groceries & Pharmacy Commerce",
        detail: "Browse local restaurants, supermarkets, pharmacies, and electronics stores in one unified cart experience.",
      },
      {
        title: "Courier & Parcel Dispatch",
        detail: "On-demand point-to-point parcel delivery with live GPS tracking and route navigation.",
      },
      {
        title: "Hybrid Flutter + Native Java/Swift",
        detail: "Contributed directly across Flutter UI, Android Java location services, and iOS Swift modules.",
      },
    ],
    highlights: [
      "Contributed across Flutter, Java, and Swift codebases for live location tracking, route navigation, and delivery flows.",
      "Scaled in production to 100K+ downloads on Google Play.",
    ],
    architecture: {
      challenge:
        "Keeping background location telemetry, map routing, and multi-vertical order state rock-solid across hybrid Flutter + native Java/Swift layers.",
      solution:
        "Integrated native Android (Java) and iOS (Swift) location/navigation modules directly with Flutter UI flows.",
      outcome:
        "Live multi-service super-app on iOS and Android exceeding 100K+ downloads on Google Play.",
    },
    tags: ["Flutter", "Java", "Swift", "Android", "iOS"],
    links: [
      { label: "App Store", url: "https://apps.apple.com/in/app/moti-rides-food-shop-and-pay/id1597049322", kind: "appstore" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.paisha.app", kind: "play" },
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
    tagline: "Native Swift 6 macOS menu-bar break reminder with liquid-glass UI & smart meeting pause.",
    subtitle: "Native macOS Menu-Bar Break Reminder · Swift 6",
    industry: "commerce-productivity",
    industryLabel: "Commerce & Productivity",
    companyContext: "Open Source · macOS 14+ · Swift 6",
    platforms: ["macOS"],
    categories: ["desktop"],
    accent: "#0ea5e9",
    accentSecondary: "#34d399",
    badge: "Open Source · Swift 6",
    released: true,
    summary:
      "Open-source native macOS menu-bar utility written in Swift 6 that protects eye health with smart short/long break overlays, automatic pause during calls/video/Focus filters, posture & blink liquid-glass orbs, AppleScript automation, and a daily Screen Score.",
    productFeatures: [
      {
        title: "Smart Auto-Pause Contexts",
        detail: "Automatically pauses break timers during active meetings, video playback, HID idle time, office hours, or Focus filters.",
      },
      {
        title: "Liquid-Glass Orbs & Overlays",
        detail: "Full-screen break overlays with heads-up warnings, optional lock, and subtle posture & blink nudges.",
      },
      {
        title: "Daily Screen Score & Stats",
        detail: "Tracks screen time, breaks taken vs. skipped, per-app usage, and daily Screen Score from the menu bar.",
      },
      {
        title: "AppleScript & Zero Launch TCC",
        detail: "Ships LookOff.sdef scripting dictionary and works out-of-the-box without requiring invasive permissions.",
      },
    ],
    highlights: [
      "Built natively in Swift 6 for macOS 14+ with zero Dock clutter.",
      "Open-source repository on GitHub with Make build & release workflow.",
    ],
    architecture: {
      challenge:
        "Making break reminders genuinely helpful for developers without interrupting video calls or requesting intrusive permissions at launch.",
      solution:
        "Leveraged native macOS HID idle and media/Focus signals in Swift 6 with an optional AppleScript dictionary (LookOff.sdef).",
      outcome:
        "Clean open-source native macOS utility available on GitHub.",
    },
    tags: ["Swift", "macOS", "Git"],
    links: [{ label: "GitHub Source", url: "https://github.com/Ajypatel/lookoff", kind: "github" }],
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
    tagline: "High-frequency Flutter currency & copy-trading dashboards with custom animations.",
    subtitle: "Currency & Copy-Trading · Clevero Technology",
    industry: "fintech",
    industryLabel: "Fintech & Trading",
    companyContext: "Clevero Technology · Rajkot · May 2024 – Sep 2024",
    platforms: ["Android", "iOS"],
    categories: ["rd"],
    accent: "#eab308",
    accentSecondary: "#f97316",
    badge: "Private Release",
    released: false,
    summary:
      "Currency and copy-trading mobile application built at Clevero Technology with modular Flutter architecture, live market REST integrations, account management flows, and 60fps animations on rapid price updates.",
    productFeatures: [
      {
        title: "Live Market Dashboards",
        detail: "Real-time currency pair watchlists and market visualizations integrated with trading REST APIs.",
      },
      {
        title: "Copy-Trading & Account Flows",
        detail: "Trader leaderboards, position allocation, and portfolio tracking workflows.",
      },
      {
        title: "60fps Tick Animations",
        detail: "Isolated widget rebuilds and custom transitions keep charts smooth under rapid price ticks.",
      },
    ],
    highlights: [
      "Engineered responsive trading dashboards and copy-trading account flows.",
      "Designed modular architecture for high-frequency financial screens.",
    ],
    architecture: {
      challenge:
        "Preventing UI jank when live market quotes and chart overlays animate simultaneously.",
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
    tagline: "SaaS ride-hailing platform with WebSocket live tracking & AR-assisted pickup navigation.",
    subtitle: "SaaS Ride-Hailing · WebSockets & AR Navigation",
    industry: "mobility-delivery",
    industryLabel: "Mobility & On-Demand",
    companyContext: "1lint · Rajkot · Jun 2022 – May 2024",
    platforms: ["Android", "iOS"],
    categories: ["rd"],
    accent: "#ec4899",
    accentSecondary: "#f43f5e",
    badge: "Private Release",
    released: false,
    summary:
      "Real-time rider and driver booking platform built with Flutter and persistent WebSocket telemetry streams, including contributions to augmented-reality (AR) pickup navigation.",
    productFeatures: [
      {
        title: "Rider & Driver Dispatch Flows",
        detail: "End-to-end ride requests, driver acceptance, trip lifecycle states, and fare calculation.",
      },
      {
        title: "WebSocket Live Vehicle Telemetry",
        detail: "Sub-second coordinate streaming and resilient reconnect handling over persistent WebSockets.",
      },
      {
        title: "AR Pickup Navigation",
        detail: "Contributed to camera-based AR directional overlays helping riders locate vehicles at busy pickups.",
      },
    ],
    highlights: [
      "Developed rider/driver booking and live tracking flows over WebSockets.",
      "Contributed to AR-based navigation features inside the same product.",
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
    tagline: "Native Android e-commerce UI kit & commerce flows in Kotlin and Jetpack Compose.",
    subtitle: "Native Android E-Commerce · Kotlin & Jetpack Compose",
    industry: "commerce-productivity",
    industryLabel: "Commerce & Productivity",
    companyContext: "1lint · Rajkot · Jun 2022 – May 2024",
    platforms: ["Android (Native)"],
    categories: ["rd"],
    accent: "#8b5cf6",
    accentSecondary: "#ec4899",
    badge: "Private Release",
    released: false,
    summary:
      "Native Android e-commerce storefront built with Kotlin, Jetpack Compose, and Material Design tokens wired cleanly to backend commerce REST APIs.",
    productFeatures: [
      {
        title: "Reusable Compose Design System",
        detail: "Modular Material Design product cards, filters, and checkout primitives authored in Jetpack Compose.",
      },
      {
        title: "Catalog, Cart & Order Integration",
        detail: "Connected storefront screens directly to backend inventory, cart, and order REST services.",
      },
    ],
    highlights: [
      "Built reusable Material Design Android screens in Kotlin and Jetpack Compose.",
      "Wired UI architecture cleanly to e-commerce backend services.",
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
    items: ["Native SDKs", "White-label", "CI/CD", "Rust FFI", "EdDSA OTA", "RBAC", "Git"],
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
