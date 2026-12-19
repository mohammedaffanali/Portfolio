import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#f4f7fc",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "AFFAN.DEV — BEYOND CODE. BEYOND LIMITS. | Mohammed Affan Ali",
  description:
    "AFFAN.DEV — BEYOND CODE. BEYOND LIMITS. Immersive 3D developer portfolio of Mohammed Affan Ali (Affan), B.Tech CSE-AIML student at SVIT Hyderabad building AI, cybersecurity, and full-stack products.",
  keywords: [
    "Mohammed Affan Ali",
    "Affan",
    "AFFAN.DEV",
    "BEYOND CODE BEYOND LIMITS",
    "AI/ML Engineer",
    "Software Developer",
    "Hyderabad",
    "SVIT",
    "ChainTrace",
    "MediNova",
    "Smart City Issue Reporter",
    "Next.js Three.js Portfolio",
  ],
  authors: [{ name: "Mohammed Affan Ali", url: "https://github.com/mohammedaffanali" }],
  openGraph: {
    title: "AFFAN.DEV — BEYOND CODE. BEYOND LIMITS. | Mohammed Affan Ali",
    description:
      "Building Intelligent Products. Solving Real-World Problems. Explore AI, cybersecurity, and full-stack engineering projects in an interactive 3D digital universe.",
    type: "website",
    locale: "en_IN",
    siteName: "AFFAN.DEV",
  },
  twitter: {
    card: "summary_large_image",
    title: "AFFAN.DEV — BEYOND CODE. BEYOND LIMITS.",
    description: "Mohammed Affan Ali — AI/ML Engineer & Software Developer 3D Portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("affan-dev-theme");if(t==="dark"){document.documentElement.classList.remove("light");document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}else{document.documentElement.style.colorScheme="light";}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-[var(--bg-obsidian)] text-[var(--ink)] font-sans antialiased selection:bg-sky-400/30">
        {children}
      </body>
    </html>
  );
}
