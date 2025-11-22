import type { Metadata } from "next";
import "./globals.css";
import { EnquiryProvider } from "@/context/EnquiryContext";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description: "Browse our product catalogue",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <EnquiryProvider>{children}</EnquiryProvider>
      </body>
    </html>
  );
}
