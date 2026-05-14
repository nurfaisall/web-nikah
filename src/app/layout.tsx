import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Nikah — Undangan Pernikahan Digital",
  description:
    "Kelola dan bagikan undangan pernikahan digital Anda dengan desain cerah dan responsif.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
