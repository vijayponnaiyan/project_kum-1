import type { Metadata } from "next";
import Navbar from "../components/shared/Navbar/Navbar";
import Footer from "../components/shared/Footer/Footer";
import "./globals.css";

// Standard SEO configuration
export const metadata: Metadata = {
  title: "E.V. Brass Metal Works",
  description: "Premium metalware and brass products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col ">
        <Navbar />

        {/* 'grow' is the canonical class for 'flex-grow: 1' */}
        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
