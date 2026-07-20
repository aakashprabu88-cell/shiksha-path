import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShikshaPath - Digital Learning for Rural India",
  description: "A digital learning platform for rural school students with AI tutoring, gamified quizzes, and multilingual support.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900 min-h-screen">{children}</body>
    </html>
  );
}
