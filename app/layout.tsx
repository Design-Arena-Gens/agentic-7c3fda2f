import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agentic - Test",
  description: "Simple Next.js + Tailwind app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <div className="mx-auto max-w-3xl px-6 py-12">
          {children}
        </div>
      </body>
    </html>
  );
}
