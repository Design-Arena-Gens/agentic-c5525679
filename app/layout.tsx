import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Album Automation UI",
  description: "Web adaptation of the ScriptUI panel with logging capabilities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
