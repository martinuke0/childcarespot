import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChildCareSpot - Find Openings Near You",
  description: "Locate licensed childcare in areas where supply is scarce.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}