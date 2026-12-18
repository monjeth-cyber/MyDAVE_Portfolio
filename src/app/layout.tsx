import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const THEME_HYDRATION_SCRIPT = `(function(){try{var stored=localStorage.getItem("mydave-theme");if(stored==="light"){document.documentElement.classList.remove("dark");document.documentElement.setAttribute("data-theme","light");}else{document.documentElement.classList.add("dark");document.documentElement.setAttribute("data-theme","dark");}}catch(e){document.documentElement.classList.add("dark");document.documentElement.setAttribute("data-theme","dark");}})();`;

export const metadata: Metadata = {
  title: {
    default: `${PORTFOLIO_DATA.identity.name} — ${PORTFOLIO_DATA.identity.role} | MyDAVE_Portfolio`,
    template: `%s | ${PORTFOLIO_DATA.identity.name}`,
  },
  description:
    "Interactive developer portfolio of Bondave Monton, Mobile App Developer specializing in iOS, Android, React Native, and Flutter architectures.",
  keywords: [
    "Bondave Monton",
    "MyDAVE_Portfolio",
    "Mobile App Developer",
    "iOS Developer",
    "Android Developer",
    "React Native",
    "Flutter",
    "SwiftUI",
    "Jetpack Compose",
  ],
  authors: [{ name: PORTFOLIO_DATA.identity.name, url: PORTFOLIO_DATA.identity.repoUrl }],
  creator: PORTFOLIO_DATA.identity.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${PORTFOLIO_DATA.identity.name} — ${PORTFOLIO_DATA.identity.role}`,
    description: PORTFOLIO_DATA.identity.bio,
    siteName: "MyDAVE_Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_DATA.identity.name} — ${PORTFOLIO_DATA.identity.role}`,
    description: PORTFOLIO_DATA.identity.bio,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: THEME_HYDRATION_SCRIPT,
          }}
        />
      </head>
      <body className="min-h-screen editorial-grid-bg selection:bg-emerald-500/25 selection:text-emerald-400">
        {children}
      </body>
    </html>
  );
}
