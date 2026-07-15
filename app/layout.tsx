import type { Metadata } from "next";
import { Inter, Cormorant, Space_Mono } from "next/font/google";
import "./globals.css";

// Body copy — matches Figma's "Inter" usage throughout the hero.
const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

// Display face for the hero name. The Figma file specifies "Cormorant Infant",
// a licensed face not available on Google Fonts. Cormorant is the closest
// open-source sibling in the same type family and preserves the same
// high-contrast serif character.
const cormorant = Cormorant({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

// The nav/logo face in Figma is "Iosevka Charon Mono", also not on Google
// Fonts. Space Mono is used as the closest widely-available monospace
// substitute with a similar geometric, technical feel.
const spaceMono = Space_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dương Minh Ngọc | Portfolio học phần",
  description:
    "Đánh dấu hành trình học tập và phát triển tư duy số thông qua những trải nghiệm, dự án và ứng dụng thực tiễn — Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${inter.variable} ${cormorant.variable} ${spaceMono.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
