
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eman Collection",
  description: "Eman Collection Clothing Management",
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
