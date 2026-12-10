import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grijă pentru Viață — design",
  description: "Variante de design pentru pagina principală.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
