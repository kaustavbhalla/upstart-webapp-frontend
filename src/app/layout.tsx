import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Upstart - Build Real Experience",
  description: "Build real-world portfolio projects with AI-guided professional projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
