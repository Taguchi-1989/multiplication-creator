import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  title: "かけ算クリエイター - 楽しく学べる掛け算ゲーム",
  description: "小学生向けの掛け算学習ゲーム。タイルを並べて掛け算の構造を視覚的に理解できます。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${notoSansJP.variable} font-sans antialiased bg-gradient-to-b from-blue-50 to-blue-100 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}