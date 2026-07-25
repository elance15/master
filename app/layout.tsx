import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swift Shopper",
  description: "A personal shopper MVP for fast, trusted shopping requests.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
