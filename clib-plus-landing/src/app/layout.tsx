import AnimatedBackground from "@/components/AnimatedBackground";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Box } from "@chakra-ui/react";
import type { Metadata } from "next";
import { Provider } from "@/components/ui/providers";

// app/layout.tsx


export const metadata: Metadata = {
  title: "clib+ v3.0 – Minimal C Backend Alternative to GLIBC",
  description: "Build faster, lighter C applications with custom loader and minimal dependencies.",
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