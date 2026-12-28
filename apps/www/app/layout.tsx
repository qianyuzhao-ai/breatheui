import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BreatheUI — Private shadcn Registry Studio",
  description:
    "Airy React 19 + Tailwind CSS v4 + Base UI components and Pro AI/SaaS blocks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
