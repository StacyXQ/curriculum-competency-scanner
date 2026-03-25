import type { Metadata } from "next";
import "./globals.css";
import "@/design-system/styles/xq-design-system.css";

export const metadata: Metadata = {
  title: "Curriculum Competency Scanner",
  description:
    "Identify the highest-leverage competency for your course by scanning standards and units",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col xq-bg-secondary">
        {children}
      </body>
    </html>
  );
}
