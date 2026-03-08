import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "wirefast — structural wireframes, instantly",
  description: "Describe what you want. Get an interactive wireframe. Share the link.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-stone-50 text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}
