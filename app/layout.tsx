import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Work Productivity Reality Tracker",
  description: "Anonymous productivity tracking for remote workers. Track actual vs reported hours with privacy-first design."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="32d9224d-8d7d-4723-97b5-e23d24f47707"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
