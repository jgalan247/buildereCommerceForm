import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "eCommerce Requirements Form Builder",
  description: "Collect requirements for building eCommerce websites",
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
