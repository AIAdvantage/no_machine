import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "No_Machine - Professional Boundary Setting",
  description: "AI-powered tool to help you set professional boundaries with confidence and clarity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
