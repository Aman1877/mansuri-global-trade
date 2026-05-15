import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mansuri Global Trade | Coming Soon",
  description:
    "Mansuri Global Trade is launching soon with premium international import and export solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
