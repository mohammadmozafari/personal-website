import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "Your Name",
    template: "%s | Your Name",
  },
  description:
    "A compact personal website with an editorial blog and a clean, professional profile page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="page-shell">
          <SiteHeader />
          {children}
          <footer className="footer">
            <p>Built for writing, work, and a quieter kind of web presence.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
