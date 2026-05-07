import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "赛尔号 - 精灵背包",
  description: "赛尔号精灵背包界面",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
