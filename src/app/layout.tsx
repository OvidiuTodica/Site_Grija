import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grijă pentru Viață Timiș",
  description: "Asociația Grijă pentru Viață Timiș: prevenție și sprijin medical pentru satele din Timiș.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
