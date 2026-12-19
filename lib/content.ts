export const site = {
  name: "Ajay Piparva",
  title: "Flutter & Cross-Platform Developer",
  headline: "Flutter & cross-platform developer — built end to end.",
  pitch:
    "Self-taught product engineer shipping scalable Android, iOS, Windows, macOS, and Supabase apps — adapting to whatever the product needs.",
  summary:
    "Flutter and cross-platform application developer with 4+ years of experience delivering scalable mobile (Android, iOS) and desktop (Windows, macOS) applications. Proven track record shipping 70+ white-label apps from a single codebase, integrating native Kotlin & Swift SDKs, Rust FFI pipelines, and AI facial recognition APIs for Flutter apps with 900K+ installs across Google Play and the App Store.",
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
  avif?: string;
  avifSet?: string;
  width: number;
  height: number;
  alt: string;
  group?: string;
};

export type LinkItem = {
  label: string;
  href: string;
};

export type FeatureItem = {
  title: string;
  detail: string;
};

export type ArchitectureBreakdown = {
  challenge: string;
  solution: string;
  outcome: string;
};

export type Project = {
  slug: string;
  name: string;
  industry: string;
  metric?: string;
  surfaces: string[];
  summary: string;
  overview: string;
  stack: string[];
  context: string;
  features: FeatureItem[];
  architecture: ArchitectureBreakdown;
  bullets: string[];
  links: LinkItem[];
  shots: Shot[];
  galleryNote?: string;
  cover?: Shot;
  coverCaption?: string;
};

export type Role = {
  title: string;
  org: string;
  place: string;
  dates: string;
  focus: string;
  shippedSlugs: string[];
  bullets: string[];
};

export type ProductPillar = {
  kicker: string;
  title: string;
  detail: string;
};

export type IndustryMeta = {
  name: string;
  tagline: string;
};

export const industries: IndustryMeta[] = [
  {
    name: "AI & Event Tech",
    tagline: "White-label mobile platforms, on-device video rendering, Rust FFI pipelines & 900K+ installs.",
  },
  {
    name: "Mobility & On-Demand",
    tagline: "Real-time WebSocket dispatch, AR pickup navigation & multi-service super-app flows (100K+ downloads).",
  },
  {
    name: "Health & Wellness",
    tagline:
      "Native Kotlin & Swift SDK integration in Flutter, optical face-scan assessments, gamified habit loops & Supabase role-based admins.",
  },
  {
    name: "Sports & Venue Booking",
    tagline: "Two-sided marketplace syncing consumer bookings, split wallets & venue partner calendars in real time.",
  },
  {
    name: "Fintech & Trading",
    tagline: "High-frequency MT5/REST market watchlists, Master Trader copy-trading & PAMM allocation UIs.",
  },
  {
    name: "E-Commerce",
    tagline: "Reusable native Android Jetpack Compose Material 3 storefront & cart UI architecture.",
  },
];

export const productPillars: ProductPillar[] = [
  {
    kicker: "9 Shipped Products",
    title: "Built inside product teams, start to store",
    detail:
      "Most of my 4+ years have been spent owning long-lived products end to end — from Postgres schemas, Rust FFI, and design systems through App Store, Play Store, Windows, and macOS releases.",
  },
  {
    kicker: "Multi-Industry",
    title: "Proven across 6 production domains",
    detail:
      "Delivered consumer and B2B platforms across AI event photography, fintech copy-trading, telehealth wellness, sports marketplaces, ride-hailing super-apps, and e-commerce.",
  },
  {
    kicker: "Self-Taught & Versatile",
    title: "Whatever the product requires",
    detail:
      "Started with self-driven Android roots and scaled rapidly across Flutter mobile & desktop, native Kotlin & Swift SDK integrations, Rust FFI, Jetpack Compose, Supabase RBAC, WebSockets, and automated CI/CD.",
  },
];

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
    const gallery = `${base}/gallery/${pair.gallery}`;
    return {
      src: gallery,
      srcSet: `${gallery} ${pair.galleryWidth}w, ${base}/${screenDir}/${pair.screen} ${pair.screenWidth}w`,
      avif: gallery.replace(/\.webp$/, ".avif"),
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

function storeShots(
  base: string,
  width: number,
  height: number,
  items: { file: string; alt: string }[],
): Shot[] {
  return items.map((item) => ({
    src: `${base}/gallery/${item.file}.webp`,
    srcSet: `${base}/gallery/${item.file}-sm.webp 420w, ${base}/gallery/${item.file}.webp ${width}w`,
    avif: `${base}/gallery/${item.file}.avif`,
    avifSet: `${base}/gallery/${item.file}-sm.avif 420w, ${base}/gallery/${item.file}.avif ${width}w`,
    width,
    height,
    alt: item.alt,
  }));
}

function rawShots(
  base: string,
  width: number,
  height: number,
  items: { file: string; alt: string }[],
  group?: string,
): Shot[] {
  return items.map((item) => ({
    src: `${base}/${item.file}.webp`,
    srcSet: `${base}/${item.file}-sm.webp 420w, ${base}/${item.file}.webp ${width}w`,
    avif: `${base}/${item.file}.avif`,
    avifSet: `${base}/${item.file}-sm.avif 420w, ${base}/${item.file}.avif ${width}w`,
    width,
    height,
    alt: item.alt,
    group,
  }));
}

const adminShots = storeShots("/projects/kamero-admin", 780, 1696, [
  { file: "01", alt: "Kamero Studio store screenshot: the events list, manage all your events in one place." },
  { file: "02", alt: "Kamero Studio store screenshot: albums inside an event." },
  { file: "03", alt: "Kamero Studio store screenshot: browse and upload event photos in bulk." },
  { file: "04", alt: "Kamero Studio store screenshot: share an event by QR code, app link, or web link." },
  { file: "05", alt: "Kamero Studio store screenshot: studio profile and branding." },
  { file: "06", alt: "Kamero Studio store screenshot: event details, category, and status." },
  { file: "07", alt: "Kamero Studio store screenshot: studio menu, including the background upload queue." },
]);

const invitesApp = rawShots(
  "/projects/kamero-invites/raw",
  780,
  1691,
  [
    { file: "01", alt: "Kamero Invites Discover screen, with search, categories, and a Free or Premium filter." },
    { file: "02", alt: "Kamero Invites Discover screen filtered to Premium wedding designs." },
    { file: "03", alt: "Kamero Invites live preview while editing names, date, and venue." },
    { file: "04", alt: "Kamero Invites editor for the invitation text and photo frame." },
    { file: "05", alt: "Kamero Invites editor with the text fields expanded." },
    { file: "06", alt: "Kamero Invites export choices: video or still, square or 9:16 Story." },
    { file: "07", alt: "Kamero Invites exported still image." },
    { file: "08", alt: "Kamero Invites My Invites, with a saved draft." },
  ],
  "App",
);

const invitesStore = storeShots("/projects/kamero-invites", 780, 1387, [
  { file: "01", alt: "Kamero Invites store screenshot: Discover, with search, categories, and a Free or Premium filter." },
  { file: "02", alt: "Kamero Invites store screenshot: wedding designs filtered to Premium." },
  { file: "03", alt: "Kamero Invites store screenshot: live preview while editing names, date, and venue." },
  { file: "04", alt: "Kamero Invites store screenshot: export as video or still, square or 9:16 Story." },
  { file: "05", alt: "Kamero Invites store screenshot: My Invites, with a saved draft." },
]).map((shot) => ({ ...shot, group: "Store" }));

const invitesShots = [...invitesApp, ...invitesStore];

const motiShots = phoneShots(
  "/projects/moti",
  "screens/app",
  "Moti",
  zip(Array(8).fill(315), Array(8).fill(675), numbered(8)),
);

const colleagueShots: Shot[] = [
  {
    src: "/projects/colleague/gallery/01.jpg",
    width: 738,
    height: 1600,
    alt: "Rider app live map with current location pin and pickup/drop-off selection.",
    group: "Rider app",
  },
  {
    src: "/projects/colleague/gallery/02.jpg",
    width: 738,
    height: 1600,
    alt: "Rider app vehicle category selector with fares, ETAs, and Confirm Your Ride CTA.",
    group: "Rider app",
  },
  {
    src: "/projects/colleague/gallery/03.jpg",
    width: 738,
    height: 1600,
    alt: "Rider app ride confirmation modal showing driver ETA and route summary.",
    group: "Rider app",
  },
  {
    src: "/projects/colleague/gallery/04.jpg",
    width: 738,
    height: 1600,
    alt: "Driver app live dispatch screen at pickup location with Verify PIN action.",
    group: "Driver app",
  },
  {
    src: "/projects/colleague/gallery/05.jpg",
    width: 738,
    height: 1600,
    alt: "Driver app verified ride state ready to start trip.",
    group: "Driver app",
  },
];

export const projects: Project[] = [
  {
    slug: "kamero",
    name: "Kamero",
    industry: "AI & Event Tech",
    metric: "900K+ installs · 70+ brands",
    surfaces: ["Android", "iOS", "QR Web Galleries"],
    summary: "AI event photo sharing for photographer brands.",
    overview:
      "Kamero is an AI-powered event photo delivery platform built for photographers, studios, and event organizers. Guests snap a quick selfie to pull up every photo they appear in across thousands of event shots, browse QR-accessible web or native apps, contribute guest uploads, and explore custom-branded studio portfolios (yourstudio.kamero.ai).",
    stack: ["Flutter", "Android", "iOS", "Facial recognition APIs", "CI/CD"],
    context: "Kamero · Ahmedabad · September 2024 – Present",
    features: [
      {
        title: "Selfie Face-Recognition Discovery",
        detail: "Guests take a selfie in-app and AI matches their face at 99.4% accuracy in seconds instead of scrolling huge event albums.",
      },
      {
        title: "70+ White-Label Branded Apps",
        detail: "Single Flutter codebase compiles branded Play Store & App Store listings with studio logos, portfolios, watermarks, and push notifications.",
      },
      {
        title: "Kam-Sync & Multi-Level Privacy",
        detail: "Supports live camera-to-cloud syncing, PIN protection, face-only privacy mode, invite-only access, and collaborative guest uploads.",
      },
      {
        title: "AI Photo Enhancement & Web Links",
        detail: "Instant QR web galleries for guests who prefer zero-install access alongside native iOS and Android experiences.",
      },
    ],
    architecture: {
      challenge:
        "Maintaining feature parity and release velocity across 70+ separately branded iOS and Android apps without duplicating code.",
      solution:
        "Built flavor-driven white-label theming, dynamic brand config hydration, AI face-match discovery flows, and automated CI/CD multi-app release pipelines.",
      outcome:
        "Scaled to 900K+ combined installs across Google Play and the App Store with 99.4% face-match accuracy and a 4.6★ Google Play rating.",
    },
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
    slug: "kamero-invites",
    name: "Kamero Invites",
    industry: "AI & Event Tech",
    metric: "25 animated templates · 1080p",
    surfaces: ["Android", "iOS", "iPadOS"],
    summary: "E-invite maker. 25 animated designs, rendered to video on the phone.",
    overview:
      "Kamero Invites is an offline-first digital invitation studio sharing 25 animated templates with invites.kamero.ai. Users customize wedding, engagement, and birthday invites with drag-and-pinch photo frames and render Square or 9:16 Story SD/HD 1080p MP4 videos right on their device — with zero server rendering and zero login required.",
    stack: ["Flutter", "GetX", "Android", "iOS", "iPad", "On-device video"],
    context: "Kamero · Ahmedabad · September 2024 – Present",
    features: [
      {
        title: "25 Shared React-Powered Templates",
        detail: "Searchable catalog by event category with Free & Premium filters (₹299 one-time IAP unlock + restore, no account needed).",
      },
      {
        title: "Live WYSIWYG Editor & Photo Frames",
        detail: "Real-time preview while editing names, dates, and venues, with multi-touch drag and pinch photo framing.",
      },
      {
        title: "Virtual Render Clock & Frame Capture",
        detail: "Deterministic virtual clock guarantees zero dropped frames even on slower phones using Android PixelCopy and iOS WKWebView snapshots.",
      },
      {
        title: "Custom Native Video Encoder Plugin",
        detail: "Encodes crisp Square & 9:16 Story 1080p videos natively via MediaCodec/MediaMuxer on Android and AVAssetWriter on iOS.",
      },
    ],
    architecture: {
      challenge:
        "Exporting complex animated React web invitations into smooth 1080p MP4 videos directly on mobile hardware without frame drops or backend GPU costs.",
      solution:
        "Engineered a single-source template bundler driving a virtual render clock, capturing deterministic frames into custom MediaCodec and AVAssetWriter native encoders.",
      outcome:
        "Shipped live to Google Play and iOS/iPadOS with scripted TestFlight/Play releases, My Invites draft storage, and zero server render cost.",
    },
    bullets: [
      "Flutter app for Android and iOS, with adaptive iPad layouts. It turns 25 animated invitation designs, shared with invites.kamero.ai, into videos rendered entirely on the device. No server and no login.",
      "Discover has search, categories, and a Free or Premium filter. The editor covers names, date, and venue, with a live preview and photo frames you can drag and pinch.",
      "Export is Square or 9:16 Story, as SD or HD 1080p video, plus still images. Each premium design is a one-time in-app purchase, with restore, and still no login. My Invites keeps drafts and exports.",
      "The web app's React designs are the single source. A build script bundles them into the app and generates the catalog and store products.",
      "Rendering is frame-exact on the device with a virtual render clock, so a slow phone does not drop frames. Frame capture uses Android PixelCopy and iOS WKWebView snapshots.",
      "A custom native video encoder plugin uses MediaCodec and MediaMuxer on Android, and AVAssetWriter on iOS. Releases are scripted to Play and TestFlight.",
    ],
    links: [
      { label: "Website", href: "https://invites.kamero.ai" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=ai.kamero.invites",
      },
    ],
    shots: invitesShots,
  },
  {
    slug: "kamero-admin",
    name: "Kamero Admin",
    industry: "AI & Event Tech",
    metric: "4 platforms · Rust FFI",
    surfaces: ["Windows", "macOS", "Android", "iOS"],
    summary: "One Flutter codebase for desktop and Kamero Studio on Android and iOS.",
    overview:
      "Kamero Admin (shipping on mobile as Kamero Studio: Photographers) is the studio operations hub built from one Flutter codebase across Windows, macOS, Android, and iOS. Photographers create events, bulk-upload from desktop folders or iOS Files, track background progress on Dynamic Island, configure watermarks and print/photo pricing, and view gallery analytics.",
    stack: ["Flutter", "Riverpod", "go_router", "Dio", "freezed", "Rust"],
    context: "Kamero · Ahmedabad · September 2024 – Present",
    features: [
      {
        title: "Desktop Folder Ingest & Mobile Bulk Upload",
        detail: "Desktop picks one root folder and maps subfolders to albums; mobile uploads in bulk from phone galleries or iOS Files.",
      },
      {
        title: "Resilient SQLite + R2 Multipart Queue",
        detail: "Persistent asset-id queue supports pause/resume, Android foreground service, iOS Live Activity & Dynamic Island, and R2 chunked uploads (>20 MB).",
      },
      {
        title: "Rust FFI Image Pipeline & EdDSA OTA",
        detail: "Desktop builds run native Rust watermarks and EXIF processing via flutter_rust_bridge plus cryptographically verified OTA updates.",
      },
      {
        title: "Studio Branding, Analytics & Custom Domains",
        detail: "Share events via QR/app/web links, manage sell-photos pricing, export gallery analytics CSVs, and customize studio websites.",
      },
    ],
    architecture: {
      challenge:
        "Photographers upload thousands of high-resolution venue photos over unreliable Wi-Fi from both studio laptops and mobile devices.",
      solution:
        "Unified Riverpod, go_router, Dio, and freezed across desktop and mobile — pairing just-in-time file prep, R2 multipart queues, native OS background progress, and Rust FFI.",
      outcome:
        "Production releases across Windows (.exe), macOS (.dmg), Google Play, and App Store backed by 42 automated test files.",
    },
    bullets: [
      "One Flutter codebase ships Windows and macOS, and the mobile app Kamero Studio: Photographers, for photographers, studios, and admins who create and manage events. The platform picks the desktop or mobile entry.",
      "On mobile: events and albums, bulk photo upload from the phone or iOS Files, and a background upload queue with pause and resume, an Android foreground service, and iOS Live Activity and Dynamic Island progress.",
      "Share events by QR code, app link, or web link. Studio profile and branding, watermarks and sell-photos settings, gallery analytics with CSV export, a studio website and enquiries, a custom domain, and white-label app features.",
      "The upload pipeline keeps an asset-id queue, prepares files just in time, uses R2 multipart for files over 20 MB, and uploads in chunks.",
      "State and navigation use Riverpod, go_router, Dio, and freezed. On desktop, a Rust image pipeline through flutter_rust_bridge handles watermarks and EXIF. The project has 42 test files.",
    ],
    links: [
      { label: "Website", href: "https://kamero.ai/desktop-app" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=ai.kamero.admin",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/kamero-studio-photographers/id6822292582",
      },
      {
        label: "Windows",
        href: "https://github.com/kamero-ai/kamero-admin-windows/releases/latest/download/Kamero_Admin.exe",
      },
      {
        label: "macOS",
        href: "https://github.com/kamero-ai/kamero-admin-macos/releases/latest/download/kamero_admin-macos.dmg",
      },
    ],
    shots: adminShots,
  },
  {
    slug: "lifesten",
    name: "Lifesten Health",
    industry: "Health & Wellness",
    metric: "Mobile + Web Admin",
    surfaces: ["Android", "iOS", "Web Admin"],
    summary: "Health wellness app bridging Flutter with native Kotlin & Swift SDKs, Supabase, and web admin.",
    overview:
      "Built for Kigali-based health-tech company Lifesten Health, the platform gamifies daily physical, nutritional, and mental wellness to help prevent non-communicable diseases. Solely developed end-to-end across Flutter mobile apps, a role-based Flutter web admin, and Supabase backend — handling native Kotlin (Android) and Swift (iOS) SDK integrations via platform channels inside Flutter alongside 30-second optical facial wellness scans and community challenges.",
    stack: ["Flutter", "Kotlin & Swift SDKs", "Supabase", "Web admin", "Face scanning"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    features: [
      {
        title: "Native Kotlin & Swift SDK Integration",
        detail: "Engineered Android (Kotlin) and iOS (Swift) platform-channel SDK bridges in Flutter — handling SDK initialization, permissions, lifecycle hooks, and async callbacks back into Dart.",
      },
      {
        title: "30-Second Transdermal Optical Face Scan",
        detail: "Camera2-optimized facial blood-flow video scan wired through the Flutter-to-native layer delivering rapid wellness and heart-related insights for tracking.",
      },
      {
        title: "Gamified Daily Challenges & Community Hub",
        detail: "Users earn points and partner rewards for fitness, nutrition, and mindfulness goals alongside community feeds, workout videos, and articles.",
      },
      {
        title: "Role-Based Web Admin & Supabase Stack",
        detail: "Solely architected Postgres schema, Row-Level Security, authentication, storage buckets, real-time sync, and content moderation dashboard.",
      },
    ],
    architecture: {
      challenge:
        "Integrating platform-specific Android and iOS SDKs reliably into a single Flutter codebase while solely delivering optical wellness scanning, social feeds, and an admin dashboard.",
      solution:
        "Built custom Kotlin (Android) and Swift (iOS) platform-channel wrappers to bridge native SDK lifecycles, permissions, and callbacks directly into Flutter, paired with Supabase Postgres, RLS, Storage, and a Flutter Web admin.",
      outcome:
        "Launched production Lifesten Health apps globally on both Google Play and the Apple App Store with reliable native SDK execution across Android and iOS.",
    },
    bullets: [
      "Handled native Kotlin (Android) and Swift (iOS) SDK integration inside the Lifesten Health Flutter app — bridging platform-channel initialization, permissions, lifecycles, and callbacks reliably into Dart.",
      "Solely developed the Flutter mobile apps, role-based web admin dashboard, and Supabase backend: schema, authentication, storage, and real-time sync.",
      "Delivered social community features (posts, articles, videos, comments) alongside automated 30-second optical face scanning, wellness assessments, and daily exercise tracking.",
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
    industry: "Sports & Venue Booking",
    metric: "4 store listings",
    surfaces: ["Consumer App", "Partner App", "Supabase"],
    summary: "Sports venue booking for players and venue owners.",
    overview:
      "BookForSport ('PlayYourWay') is a two-sided sports venue marketplace serving players and turf/court owners across box cricket, football, pickleball, badminton, tennis, and padel. Independently engineered across the Consumer booking app, the zero-commission Venue Partner command center, and Supabase backend.",
    stack: ["Flutter", "Supabase", "RBAC", "Real-time sync"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    features: [
      {
        title: "Real-Time Court Discovery & Waitlists",
        detail: "Players search nearby arenas by sport, compare ratings/amenities, book instant time slots, or join peak-hour waitlists.",
      },
      {
        title: "Group Play & Smart Split Wallet",
        detail: "Host private or open matches, split fees transparently via in-app smart wallet holds, and automate refunds on cancellations.",
      },
      {
        title: "Partner Command Center & Analytics",
        detail: "Venue owners manage multi-branch calendars, walk-in slots, staff permissions, promotional discounts, and monthly financial reports.",
      },
      {
        title: "Role-Based Access Control (RBAC)",
        detail: "Strict Supabase security policies separating players, venue owners, branch staff, and platform administrators.",
      },
    ],
    architecture: {
      challenge:
        "Preventing double-bookings when concurrent players and venue staff modify court availability in real time across separate apps.",
      solution:
        "Built transactional Supabase slot reservation logic with real-time stream synchronization, RBAC policies, and dedicated Consumer & Partner apps.",
      outcome:
        "Shipped 4 production store listings across Google Play and the Apple App Store.",
    },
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
    industry: "Fintech & Trading",
    metric: "120+ instruments · Copy Trading",
    surfaces: ["Android", "iOS", "MT5 / REST"],
    summary: "Currency and copy-trading.",
    overview:
      "Seven Star FX (sevenstarfx.com) is a multi-asset forex & CFD brokerage offering Copy Trading, PAMM Multi-Trader allocation, and 120+ trading instruments across currencies, metals, energies, global indices, and crypto with <15ms NDD execution. Built responsive Flutter trading dashboards, Master Trader mirroring flows, and live REST market feeds at Clevero Technology.",
    stack: ["Flutter", "REST APIs", "Copy Trading", "Custom animations"],
    context: "Clevero Technology · Rajkot · May 2024 – September 2024",
    features: [
      {
        title: "Master Trader Copy-Trading Feed",
        detail: "Discover strategy providers ranked by Return Total (%), Max Profit (%), Followers, and Performance Fee (%) with one-tap Follow & live Autocopying mirroring.",
      },
      {
        title: "Live Market Quotes (120+ Instruments)",
        detail: "Real-time bid/ask spreads from 0.0 pips across Forex currencies, Metals, Energies, Indices, and Crypto hydrated via REST APIs.",
      },
      {
        title: "PAMM & Multi-Account Scaling",
        detail: "Configure proportional lot allocation, copy ratios, and risk management controls across mirrored follower accounts.",
      },
      {
        title: "60fps Tick-Stream Animations",
        detail: "Custom transitions isolated to granular widget boundaries so rapid price-tick dashboards stay responsive.",
      },
    ],
    architecture: {
      challenge:
        "Keeping market watchlists, profit-percentage badges, and chart animations smooth when live REST payloads update continuously.",
      solution:
        "Designed modular Flutter state boundaries isolating rapid tick updates and copy-trade status polling from layout-heavy screen trees.",
      outcome:
        "Delivered responsive trading, copy-trading, and account management mobile screens for Clevero Technology.",
    },
    bullets: [
      "Built responsive Flutter trading dashboards, account management flows, and market data visualizations integrated with REST APIs.",
    ],
    links: [{ label: "Website", href: "https://www.sevenstarfx.com/" }],
    shots: [],
  },
  {
    slug: "moti",
    name: "Moti",
    industry: "Mobility & On-Demand",
    metric: "100K+ downloads",
    surfaces: ["Android", "iOS"],
    summary: "Rides and deliveries. Formerly Paisha.",
    overview:
      "Moti (formerly Paisha) is an all-in-one super-app serving major Tanzanian cities including Dar es Salaam, Mwanza, Dodoma, and Arusha across ride-hailing (cars, Bajajis, Bodabodas), restaurant food delivery, supermarket groceries, pharmacy orders, electronics, and point-to-point parcel delivery.",
    stack: ["Flutter", "Java", "Swift"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    features: [
      {
        title: "Multi-Vehicle Ride Hailing",
        detail: "Book cars, Bajajis, and Bodaboda motorcycle rides with live map tracking and ETA routing.",
      },
      {
        title: "Food, Groceries & Pharmacy Commerce",
        detail: "Unified marketplace spanning local kitchens, supermarkets, pharmacies, and retail shops.",
      },
      {
        title: "On-Demand Parcel Dispatch",
        detail: "Point-to-point courier scheduling and live driver navigation workflows.",
      },
      {
        title: "Hybrid Flutter + Native Java/Swift",
        detail: "Direct contributions across Dart UI, Android Java location services, and iOS Swift navigation modules.",
      },
    ],
    architecture: {
      challenge:
        "Maintaining accurate background GPS location tracking and route navigation across mixed Flutter and native codebases.",
      solution:
        "Worked directly across Flutter, Android Java, and iOS Swift layers to stabilize live telemetry and delivery state flows.",
      outcome:
        "Scaled in production across Tanzania to 100K+ downloads on Google Play.",
    },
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
    industry: "Mobility & On-Demand",
    metric: "WebSockets · AR",
    surfaces: ["Android", "iOS"],
    summary: "Rider and driver booking with live tracking.",
    overview:
      "Colleague is a SaaS ride-hailing platform connecting riders and drivers in real time. Built persistent WebSocket dispatch and live vehicle tracking flows alongside contributions to augmented-reality (AR) pickup navigation.",
    stack: ["Flutter", "WebSockets", "AR navigation"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    features: [
      {
        title: "Rider & Driver Booking Lifecycle",
        detail: "End-to-end ride matching, driver acceptance, and live trip state transitions.",
      },
      {
        title: "Persistent WebSocket Tracking",
        detail: "Sub-second coordinate streaming with resilient reconnect handling on mobile networks.",
      },
      {
        title: "AR-Assisted Pickup Navigation",
        detail: "Contributed to camera-based AR directional overlays guiding riders toward approaching vehicles.",
      },
    ],
    architecture: {
      challenge:
        "Synchronizing live driver coordinates and ride lifecycle states reliably over fluctuating mobile connections.",
      solution:
        "Implemented WebSocket event streams with reconnect backoff and integrated AR directional navigation views.",
      outcome:
        "Delivered complete rider/driver booking and AR-assisted pickup modules at 1lint.",
    },
    bullets: [
      "Developed rider and driver booking and live tracking flows using WebSockets, and contributed to AR-based navigation.",
    ],
    links: [],
    shots: colleagueShots,
    galleryNote:
      "Representative MIT-licensed Flutter Uber-clone UI screens (SujitChanda-VirtualEmployee/Travel-App-User & Travel-App-Driver) illustrating Rider & Driver booking flows; original private client screenshots are not publicly released.",
  },
  {
    slug: "shyama",
    name: "Shyama",
    industry: "E-Commerce",
    metric: "Kotlin · Compose",
    surfaces: ["Android (Native)"],
    summary: "E-commerce Android UI.",
    overview:
      "Shyama is a native Android e-commerce application crafted in Kotlin and Jetpack Compose, pairing a reusable Material Design component system with backend storefront and checkout APIs.",
    stack: ["Kotlin", "Jetpack Compose", "Material Design"],
    context: "1lint · Rajkot · June 2022 – May 2024",
    features: [
      {
        title: "Reusable Jetpack Compose Kit",
        detail: "Modular Material Design cards, product grids, and cart components built cleanly in Compose.",
      },
      {
        title: "Backend Commerce Wiring",
        detail: "Connected storefront views directly to inventory, cart, and order APIs.",
      },
    ],
    architecture: {
      challenge:
        "Building a consistent, performant native Android storefront UI system with clean state separation.",
      solution:
        "Authored reusable Jetpack Compose primitives and Material Design tokens integrated with e-commerce REST services.",
      outcome:
        "Delivered a clean, modular native Android storefront architecture at 1lint.",
    },
    bullets: [
      "Built reusable Material Design Android screens in Jetpack Compose and integrated them with the e-commerce services behind them.",
    ],
    links: [],
    shots: [],
  },
];

export const roles: Role[] = [
  {
    title: "Application / Flutter Developer",
    org: "Kamero",
    place: "Ahmedabad",
    dates: "September 2024 – Present",
    focus: "Product Company · Flagship AI Event Suite",
    shippedSlugs: ["kamero", "kamero-admin", "kamero-invites"],
    bullets: [
      "Core product engineer owning and scaling Kamero's Flutter consumer ecosystem across 70+ white-label photographer apps and 900K+ Google Play & App Store installs.",
      "Architected the cross-platform Kamero Admin / Studio suite (Windows, macOS, Android, iOS) with Rust FFI native image pipelines, a resilient SQLite + R2 upload queue, EdDSA OTA updates, and 42 automated test files.",
      "Engineered the offline-first Kamero Invites 1080p on-device video studio using virtual render clocks and custom Android MediaCodec / iOS AVAssetWriter encoders.",
      "Integrated 99.4%-accurate AI facial recognition discovery flows alongside CI/CD multi-app release automation.",
    ],
  },
  {
    title: "Senior Flutter Developer",
    org: "Clevero Technology",
    place: "Rajkot",
    dates: "May 2024 – September 2024",
    focus: "Fintech Product Engineering",
    shippedSlugs: ["sevenstarfx"],
    bullets: [
      "Led Flutter UI architecture for multi-asset forex, MT5, and Master Trader copy-trading workflows powering SevenStarFx (120+ instruments).",
      "Built high-frequency REST market quote dashboards, proportional allocation views, and smooth 60fps transitions isolated to granular widget trees.",
    ],
  },
  {
    title: "Flutter / Mobile Application Developer",
    org: "1lint",
    place: "Rajkot",
    dates: "June 2022 – May 2024",
    focus: "Zero-to-One Product Delivery",
    shippedSlugs: ["lifesten", "bookforsport", "moti", "colleague", "shyama"],
    bullets: [
      "Solely built or co-architected 5 end-to-end production apps spanning wellness (Lifesten Health), two-sided venue booking (BookForSport), mobility/delivery super-apps (Moti — 100K+ downloads, Colleague), and e-commerce (Shyama).",
      "Handled native Kotlin (Android) and Swift (iOS) SDK integration inside Lifesten Health's Flutter app alongside 30s optical face scans — wiring platform-channel lifecycles, permissions, and callbacks directly into Dart.",
      "Owned full-stack Supabase delivery (Postgres schemas, auth, RBAC policies, storage, Flutter Web admin portals) and native/hybrid modules across Kotlin Compose, Java, Swift, WebSockets, and AR pickup navigation.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Frameworks & platforms",
    summary:
      "Single-codebase Flutter apps paired with native Kotlin & Swift SDK bridges across Android, iOS, desktop, and web.",
    items: [
      "Flutter (Android, iOS, Windows, macOS, Web)",
      "Jetpack Compose",
      "Material Design",
    ],
  },
  {
    title: "Languages",
    summary: "Product UI, native Kotlin & Swift SDK bridges, Rust FFI modules, and TypeScript web surfaces.",
    items: ["Dart", "Kotlin", "TypeScript", "Swift", "Rust", "Java"],
  },
  {
    title: "State management",
    summary: "Predictable reactive state, code-generated models, and modular feature boundaries.",
    items: ["Riverpod", "BLoC", "Provider", "GetX"],
  },
  {
    title: "Backend & databases",
    summary: "Postgres RBAC schemas, resilient SQLite queues, REST APIs, and live sockets.",
    items: ["Supabase", "Firebase", "SQLite", "REST APIs", "WebSockets"],
  },
  {
    title: "Architecture & DevOps",
    summary: "70+ white-label flavors, native Kotlin & Swift SDKs, Rust FFI, OTA updates & CI/CD.",
    items: [
      "Native Kotlin & Swift SDKs",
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
