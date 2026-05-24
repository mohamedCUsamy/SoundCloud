import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { AuthGate } from "@/components/layout/AuthGate";
import { ChromeShell } from "@/components/layout/ChromeShell";
import { PageThemeProvider } from "@/components/layout/PageThemeProvider";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "soundstream",
  description: "SoundCloud Web Clone",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className={inter.className}>
        <PageThemeProvider>
          <AuthGate />
          <ChromeShell>{children}</ChromeShell>
        </PageThemeProvider>
      </body>
    </html>
  );
}
