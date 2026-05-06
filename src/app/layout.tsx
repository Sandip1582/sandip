import type { Metadata } from "next";
import "./globals.css";

// ====================================
// Root Layout - SEO optimized with Google Fonts
// ====================================
export const metadata: Metadata = {
  title: "Sandeep Narnaware | PHP WordPress Developer & Frontend Developer",
  description:
    "Portfolio of Sandeep Narnaware - A passionate PHP WordPress Developer and Frontend Developer building modern, responsive, scalable websites using WordPress, PHP, JavaScript, and modern frontend technologies.",
  keywords: [
    "Sandeep Narnaware",
    "PHP Developer",
    "WordPress Developer",
    "Frontend Developer",
    "Web Developer",
    "Nagpur",
    "Portfolio",
  ],
  authors: [{ name: "Sandeep Narnaware" }],
  openGraph: {
    title: "Sandeep Narnaware | PHP WordPress Developer",
    description:
      "Building modern, responsive, and scalable websites using WordPress, PHP, JavaScript, and modern frontend technologies.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
