// dashboard/app/layout.tsx
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "DegenLlama Hedge — Command Center",
  description: "Flashy, interactive dashboard for the personal multi-agent fund."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
