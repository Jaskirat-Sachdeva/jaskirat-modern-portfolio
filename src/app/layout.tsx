import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jaskirat Sachdeva | Software Engineer",
  description: "Modern portfolio for Jaskirat Sachdeva, Software Engineer specialising in embedded systems, C++, AI and realtime software."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
