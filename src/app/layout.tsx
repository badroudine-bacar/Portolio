import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Badroudine Bacar · AI & MLOps Engineering Constellation",
  description:
    "Final-year CS & AI Engineering student (EILCO, MSc/ING3 '27). Interactive 3D Latent Space of applied AI, MLOps pipelines, on-device computer vision, and full-stack systems. Open to a 6-month PFE internship in Europe (March 2027).",
  keywords: [
    "Badroudine Bacar",
    "AI Engineer",
    "MLOps",
    "Machine Learning",
    "Computer Vision",
    "LLM Agents",
    "Full-Stack Engineer",
    "PFE Internship Europe 2027",
    "EILCO",
  ],
  openGraph: {
    title: "Badroudine Bacar · AI & MLOps Engineering Portfolio",
    description:
      "MSc AI & CS (EILCO '27) · Open to 6-month PFE internship in Europe (March 2027). EU citizen (no visa needed) · English C1 (TOEIC 905).",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07090E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="bg-obsidian text-fg antialiased">{children}</body>
    </html>
  );
}
