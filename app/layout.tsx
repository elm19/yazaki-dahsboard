import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yazaki Dashboard",
  description:
    "A dashboard for monitoring and analyzing data related to Yazaki's operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
