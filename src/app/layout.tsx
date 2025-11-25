import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Custom Client Portals | Automated Onboarding Demo | Empower VA Services",
  description: "Tired of messy client onboarding? Discover our custom-built portals, as simple as an Airbnb check-in. Try our interactive demo and see how we automate your workflow.",
  keywords: "custom client portal, automated onboarding, virtual assistant services, Dubsado alternative, client management, streamline business, Empower VA Services, UK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${inter.className} bg-light-gray antialiased`}>
        {children}
      </body>
    </html>
  );
}
