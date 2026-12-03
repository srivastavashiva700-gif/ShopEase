import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopEase - Everything You Need",
  description:
    "ShopEase Multi-Vendor E-Commerce and Quick Commerce Platform",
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
