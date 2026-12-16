import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { person } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = `${person.name} | Software Engineer, Backend & Full-Stack`;
const description =
  "Backend-focused full-stack engineer with nearly 7 years in production: Laravel and Node.js REST APIs, MySQL schema design, subscription billing and CI/CD. Case studies, experience and contact.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title,
  description,
  applicationName: `${person.name}, portfolio`,
  authors: [{ name: person.name }],
  keywords: ["Software Engineer", "Backend Engineer", "Full-Stack", "Laravel", "PHP", "Node.js", "MySQL", "REST API", "RevenueCat", "CI/CD"],
  alternates: { canonical: "./" },
  openGraph: {
    type: "profile",
    url: "./",
    title,
    description,
    siteName: person.name,
    locale: "en",
    images: [{ url: "og.png", width: 1200, height: 630, alt: `${person.name}, ${person.designation}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

// Runs before first paint so the saved or system theme applies with no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${jetbrains.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
