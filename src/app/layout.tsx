import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tiavintsoa Andriamamivony — Backend & Full-Stack Engineer",
  description:
    "Backend and full-stack engineer in Madagascar. Founder of Yuta Corp and creator of Predicta, a real-time traffic platform for Antananarivo. Ships production payment infrastructure in Java/Spring Boot. Best team in Madagascar — picoCTF 2026 (CMU Africa).",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* App Router: the fonts are loaded from the root layout, the rule
            that targets pages/_document.js does not apply here. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@300..900&family=Caveat:wght@400;500;600;700&family=Hanken+Grotesk:wght@400;500;600&family=Bodoni+Moda:ital,wght@0,400;0,500;1,400;1,500&family=Spline+Sans+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain antialiased">{children}</body>
    </html>
  );
}
