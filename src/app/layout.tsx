import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClutchERP — Run your whole business from one platform",
  description:
    "ClutchERP brings finance, sales, inventory, procurement, manufacturing, HR, projects and logistics into one connected, real-time ERP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${grotesk.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
