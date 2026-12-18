export type PlatformFilter = "All" | "iOS" | "Android" | "Cross-Platform";
export type ProjectPlatform = Exclude<PlatformFilter, "All">;

export interface PortfolioIdentity {
  readonly name: string;
  readonly displayName: string;
  readonly monogram: string;
  readonly role: string;
  readonly badgeRole: string;
  readonly badgeSerial: string;
  readonly badgeClearance: string;
  readonly githubHandle: string;
  readonly repoUrl: string;
  readonly email: string;
  readonly location: string;
  readonly availability: string;
  readonly bio: string;
  readonly idPortraitPath: string;
}

export interface MetricItem {
  readonly value: string;
  readonly label: string;
}

export interface ProjectCaseStudy {
  readonly id: string;
  readonly title: string;
  readonly platform: ProjectPlatform;
  readonly year: string;
  readonly tagline: string;
  readonly summary: string;
  readonly metrics: readonly MetricItem[];
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly repoUrl: string;
  readonly accentHex: string;
}

export interface CapabilityItem {
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly skills: readonly string[];
}

export interface ExperienceEntry {
  readonly period: string;
  readonly role: string;
  readonly organization: string;
  readonly location: string;
  readonly summary: string;
  readonly achievements: readonly string[];
}

export interface SocialLink {
  readonly name: string;
  readonly handle: string;
  readonly url: string;
  readonly tag: string;
}

export interface SloBenchmark {
  readonly label: string;
  readonly value: string;
}

export interface PortfolioData {
  readonly identity: PortfolioIdentity;
  readonly heroMetrics: readonly MetricItem[];
  readonly platforms: readonly PlatformFilter[];
  readonly projects: readonly ProjectCaseStudy[];
  readonly capabilities: readonly CapabilityItem[];
  readonly experience: readonly ExperienceEntry[];
  readonly sloBenchmarks: readonly SloBenchmark[];
  readonly socials: readonly SocialLink[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  identity: {
    name: "Bondave Monton",
    displayName: "BONDAVE MONTON",
    monogram: "BM",
    role: "Mobile App Developer",
    badgeRole: "MOBILE APP DEVELOPER",
    badgeSerial: "ID // DAVE-2026-MOB",
    badgeClearance: "iOS • ANDROID • RN • FLUTTER",
    githubHandle: "@monjeth-cyber",
    repoUrl: "https://github.com/monjeth-cyber/MyDAVE_Portfolio",
    email: "bondave.monton@mydave.dev",
    location: "Philippines (UTC+8)",
    availability: "Available for Mobile Engineering Roles & Advisory",
    bio: "I'm Bondave Monton, a Mobile App Developer focused on native feel, resilient offline-first architecture, and sub-100ms gesture responsiveness across iOS, Android, React Native, and Flutter.",
    idPortraitPath: "/images/id-portrait.webp",
  },
  heroMetrics: [
    { value: "99.94%", label: "Avg Crash-Free" },
    { value: "120Hz", label: "Gesture Pacing" },
    { value: "4+ Yrs", label: "Mobile Craft" },
  ],
  platforms: ["All", "iOS", "Android", "Cross-Platform"],
  projects: [
    {
      id: "pulsepay-mobile",
      title: "PulsePay Mobile",
      platform: "Cross-Platform",
      year: "2026",
      tagline: "Offline-first fintech wallet & instant QR merchant settlement.",
      summary:
        "Engineered a high-trust digital wallet and merchant POS companion built on React Native with custom native Swift/Kotlin biometric modules and SQLite cryptographic queueing for unstable cellular corridors.",
      metrics: [
        { label: "Crash-Free", value: "99.94%" },
        { label: "Cold Start", value: "420ms" },
        { label: "List FPS", value: "60 FPS" },
      ],
      highlights: [
        "Built an idempotent offline transaction queue using SQLite + MMKV with deterministic conflict resolution on reconnect.",
        "Implemented hardware-backed Secure Enclave & Android Keystore signing for instant biometric checkout.",
        "Reduced JS bridge overhead by migrating QR frame parsing to VisionCamera JSI worklets.",
      ],
      stack: [
        "React Native",
        "TypeScript",
        "Swift Modules",
        "Kotlin",
        "SQLite",
        "Reanimated",
      ],
      repoUrl: "https://github.com/monjeth-cyber/MyDAVE_Portfolio",
      accentHex: "#10B981",
    },
    {
      id: "velotrack-pro",
      title: "VeloTrack Pro",
      platform: "iOS",
      year: "2025",
      tagline: "Precision GPS telemetry, Live Activities & Apple Watch cycling suite.",
      summary:
        "Designed and shipped a native SwiftUI endurance cycling companion featuring low-power CoreLocation fusion, Metal-accelerated elevation profiles, and real-time Dynamic Island cadence telemetry.",
      metrics: [
        { label: "App Store", value: "4.9 ★" },
        { label: "ProMotion", value: "120Hz" },
        { label: "Battery", value: "-18% Draw" },
      ],
      highlights: [
        "Architected Kalman-filtered GPS & barometric altitude fusion to eliminate urban canyon drift.",
        "Shipped ActivityKit Live Activities and WatchConnectivity bi-directional heart-rate sync.",
        "Built custom Metal shader terrain charts maintaining locked 120fps on ProMotion displays.",
      ],
      stack: [
        "Swift 6",
        "SwiftUI",
        "CoreLocation",
        "ActivityKit",
        "WatchOS",
        "Metal",
      ],
      repoUrl: "https://github.com/monjeth-cyber/MyDAVE_Portfolio",
      accentHex: "#38BDF8",
    },
    {
      id: "kargosync-field",
      title: "KargoSync Field",
      platform: "Android",
      year: "2025",
      tagline: "High-throughput warehouse barcode scanner & fleet dispatch client.",
      summary:
        "Production Jetpack Compose Android application powering daily parcel intake across ruggedized handhelds with sub-180ms CameraX ML Kit scanning and zero-data-loss WorkManager background synchronization.",
      metrics: [
        { label: "Daily Scans", value: "140K+" },
        { label: "Scan Latency", value: "<180ms" },
        { label: "Offline Parity", value: "100%" },
      ],
      highlights: [
        "Engineered a reactive Compose UI with single-hand ergonomic targets tuned for industrial field operators.",
        "Implemented Room database with delta-compressed protobuf sync via WorkManager constraints.",
        "Automated staged Google Play tracks, baseline profiles, and Macrobenchmark startup regressions in CI.",
      ],
      stack: [
        "Kotlin",
        "Jetpack Compose",
        "CameraX",
        "Room DB",
        "WorkManager",
        "Hilt",
      ],
      repoUrl: "https://github.com/monjeth-cyber/MyDAVE_Portfolio",
      accentHex: "#A78BFA",
    },
    {
      id: "aurahealth-studio",
      title: "AuraHealth Studio",
      platform: "Cross-Platform",
      year: "2024",
      tagline: "Real-time BLE wearable biometrics & Impeller waveform engine.",
      summary:
        "Cross-platform Flutter health studio streaming continuous HRV and recovery telemetry over Bluetooth Low Energy with C++ FFI signal filtering and silky smooth Impeller canvas waveforms.",
      metrics: [
        { label: "Chart Pacing", value: "120 FPS" },
        { label: "BLE Latency", value: "24ms" },
        { label: "Active Users", value: "50K+" },
      ],
      highlights: [
        "Wrote resilient GATT reconnection state machines handling background iOS CoreBluetooth & Android Foreground Services.",
        "Offloaded FFT noise filtering into Dart FFI C++ isolates to keep the UI raster thread completely unblocked.",
        "Achieved pixel-consistent dark & light editorial telemetry charts across 30+ screen aspect ratios.",
      ],
      stack: [
        "Flutter",
        "Dart FFI",
        "Bluetooth LE",
        "Impeller",
        "Riverpod",
        "C++",
      ],
      repoUrl: "https://github.com/monjeth-cyber/MyDAVE_Portfolio",
      accentHex: "#F59E0B",
    },
  ],
  capabilities: [
    {
      index: "01",
      title: "Native iOS Craft",
      description:
        "Fluid SwiftUI interfaces, Swift Concurrency, hardware sensors, and Apple ecosystem extensions.",
      skills: [
        "Swift / SwiftUI",
        "UIKit Interop",
        "CoreLocation & BLE",
        "Live Activities",
        "XCTest / Instruments",
      ],
    },
    {
      index: "02",
      title: "Native Android",
      description:
        "Declarative Compose architecture, offline persistence, and baseline-profile startup optimization.",
      skills: [
        "Kotlin / Coroutines",
        "Jetpack Compose",
        "Room & WorkManager",
        "CameraX / ML Kit",
        "Baseline Profiles",
      ],
    },
    {
      index: "03",
      title: "Cross-Platform Systems",
      description:
        "Shared business logic without sacrificing native touch fidelity, animations, or frame pacing.",
      skills: [
        "React Native (New Arch)",
        "Flutter / Impeller",
        "TypeScript Strict",
        "JSI & Native Bridges",
        "Reanimated / Skia",
      ],
    },
    {
      index: "04",
      title: "Release & Reliability",
      description:
        "Automated CI/CD pipelines, telemetry observability, and disciplined App Store / Play Console delivery.",
      skills: [
        "Fastlane & EAS",
        "GitHub Actions",
        "Sentry / Crashlytics",
        "Offline Sync Engines",
        "App Store & Play CI",
      ],
    },
  ],
  experience: [
    {
      period: "2024 — PRESENT",
      role: "Senior Mobile App Developer",
      organization: "Independent Product Engineering & Advisory",
      location: "Remote • Philippines",
      summary:
        "Partnering with high-growth startups and fintech teams to architect, rescue, and ship flagship iOS, Android, and React Native applications.",
      achievements: [
        "Cut cold-start latency by 46% across a production fintech wallet serving 80K+ monthly active users.",
        "Established strict TypeScript/Kotlin design token pipelines and automated Fastlane store deployments.",
      ],
    },
    {
      period: "2022 — 2024",
      role: "Mobile Software Engineer (iOS & Cross-Platform)",
      organization: "VeloCore Digital Labs",
      location: "Hybrid • Davao / Manila",
      summary:
        "Led core mobile UI architecture, real-time telemetry synchronization, and BLE hardware integration for consumer health and mobility apps.",
      achievements: [
        "Maintained a 99.94% crash-free session rate across 28 consecutive bi-weekly production releases.",
        "Built a reusable tactile gesture and haptics library adopted across 4 internal mobile products.",
      ],
    },
    {
      period: "2021 — 2022",
      role: "Junior Android & Flutter Developer",
      organization: "KargoTech Logistics Systems",
      location: "Philippines",
      summary:
        "Developed offline-resilient field logistics tooling, barcode scanning pipelines, and REST/GraphQL synchronization modules.",
      achievements: [
        "Delivered offline-first warehouse intake workflows eliminating manual paper reconciliation across 12 hubs.",
        "Reduced APK download size by 31% through resource shrinking, WebP assets, and modular feature splits.",
      ],
    },
  ],
  sloBenchmarks: [
    { label: "Crash-Free Sessions", value: "≥ 99.9%" },
    { label: "Frame Pacing", value: "60–120 FPS" },
    { label: "Cold Start Target", value: "< 500 ms" },
  ],
  socials: [
    {
      name: "GitHub",
      handle: "@monjeth-cyber",
      url: "https://github.com/monjeth-cyber",
      tag: "CODE",
    },
    {
      name: "Portfolio Repo",
      handle: "MyDAVE_Portfolio",
      url: "https://github.com/monjeth-cyber/MyDAVE_Portfolio",
      tag: "SRC",
    },
    {
      name: "LinkedIn",
      handle: "Bondave Monton",
      url: "https://linkedin.com",
      tag: "PRO",
    },
    {
      name: "X / Twitter",
      handle: "@bondavemonton",
      url: "https://x.com",
      tag: "LOG",
    },
  ],
};
