import AnimatedBackground from "@/components/AnimatedBackground";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Box } from "@chakra-ui/react";
import type { Metadata } from "next";
import { Provider } from "@/components/ui/providers";

// app/layout.tsx


const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://clibplus.dev";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "clib+ v3.0 – Minimal C Backend Alternative to GLIBC",
    template: "%s | clib+",
  },
  description:
    "Build faster, lighter C applications with a custom loader and minimal dependencies. Perfect for embedded systems and performance-critical applications.",
  keywords: ["C library", "glibc alternative", "minimal C", "embedded systems", "custom loader", "clib+"],
  authors: [{ name: "clib+ Project" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "clib+",
    title: "clib+ v3.0 – Minimal C Backend Alternative to GLIBC",
    description:
      "Build faster, lighter C applications with a custom loader and minimal dependencies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "clib+ v3.0 – Minimal C Backend Alternative to GLIBC",
    description:
      "Build faster, lighter C applications with a custom loader and minimal dependencies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>                      {/* ← use the client wrapper here */}
          <AnimatedBackground />

          <Box bg="black" minH="100vh" color="white">
            <Navbar />
            <Box as="main" position="relative" zIndex={1}>
              {children}
            </Box>
            <Footer />
          </Box>
        </Provider>
      </body>
    </html>
  );
}