"use client";
import {
  Box,
  Container,
  Flex,
  HStack,
  Link,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FaBolt, FaGithub, FaCode } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Box as="footer" color="white" position="relative" overflow="hidden">
      {/* Top gradient divider */}
      <Box
        h="1px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(99,179,237,0.4), rgba(183,148,244,0.4), transparent)",
        }}
      />

      <Box bg="gray.950" py={16}>
        <Container maxW="container.xl">
          <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} gap={12} mb={14}>

            {/* Brand */}
            <VStack alignItems="start" gap={5}>
              <HStack gap={2}>
                <Box as={FaBolt} color="blue.400" style={{ width: 22, height: 22 }} />
                <Text fontSize="xl" fontWeight="extrabold" letterSpacing="tight">
                  clib<Text as="span" color="blue.400">+</Text>
                </Text>
                <Text
                  fontSize="xs"
                  color="blue.300"
                  fontFamily="mono"
                  bg="blue.900"
                  px={1.5}
                  py={0.5}
                  borderRadius="sm"
                  border="1px solid"
                  borderColor="blue.700"
                >
                  v3.0
                </Text>
              </HStack>
              <Text color="gray.400" fontSize="sm" lineHeight="tall" maxW="220px">
                A minimal, high-performance C backend alternative to GLIBC — built for
                the systems that can&apos;t afford the overhead.
              </Text>
              <HStack gap={4}>
                <Link
                  href="https://github.com/clibplus/clibp_v3_0"
                  target="_blank"
                  rel="noopener noreferrer"
                  color="gray.500"
                  _hover={{ color: "white" }}
                  transition="color 0.2s"
                >
                  <Box as={FaGithub} style={{ width: 20, height: 20 }} />
                </Link>
                <Link
                  href="/examples"
                  color="gray.500"
                  _hover={{ color: "white" }}
                  transition="color 0.2s"
                >
                  <Box as={FaCode} style={{ width: 20, height: 20 }} />
                </Link>
              </HStack>
            </VStack>

            {/* Documentation */}
            <VStack alignItems="start" gap={4}>
              <Text
                fontWeight="semibold"
                fontSize="sm"
                color="white"
                letterSpacing="wide"
                textTransform="uppercase"
              >
                Documentation
              </Text>
              {[
                { label: "Getting Started", href: "/installation" },
                { label: "API Reference", href: "/documentation" },
                { label: "Examples", href: "/examples" },
                { label: "Features", href: "/features" },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  color="gray.400"
                  fontSize="sm"
                  _hover={{ color: "white" }}
                  transition="color 0.2s"
                >
                  {l.label}
                </Link>
              ))}
            </VStack>

            {/* Community */}
            <VStack alignItems="start" gap={4}>
              <Text
                fontWeight="semibold"
                fontSize="sm"
                color="white"
                letterSpacing="wide"
                textTransform="uppercase"
              >
                Community
              </Text>
              {[
                { label: "GitHub", href: "https://github.com/clibplus/clibp_v3_0" },
                { label: "Discussions", href: "https://github.com/clibplus/clibp_v3_0/discussions" },
                { label: "Contributing", href: "https://github.com/clibplus/clibp_v3_0/blob/main/CONTRIBUTING.md" },
                { label: "Changelog", href: "https://github.com/clibplus/clibp_v3_0/releases" },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  color="gray.400"
                  fontSize="sm"
                  _hover={{ color: "white" }}
                  transition="color 0.2s"
                >
                  {l.label}
                </Link>
              ))}
            </VStack>

            {/* Legal */}
            <VStack alignItems="start" gap={4}>
              <Text
                fontWeight="semibold"
                fontSize="sm"
                color="white"
                letterSpacing="wide"
                textTransform="uppercase"
              >
                Project
              </Text>
              {[
                { label: "License (MIT)", href: "https://github.com/clibplus/clibp_v3_0/blob/main/LICENSE" },
                { label: "Roadmap", href: "/documentation" },
                { label: "Report Issue", href: "https://github.com/clibplus/clibp_v3_0/issues" },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  color="gray.400"
                  fontSize="sm"
                  _hover={{ color: "white" }}
                  transition="color 0.2s"
                >
                  {l.label}
                </Link>
              ))}
            </VStack>
          </SimpleGrid>

          {/* Bottom bar */}
          <Box
            pt={8}
            borderTop="1px solid"
            borderColor="whiteAlpha.100"
          >
            <Flex
              direction={{ base: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ base: "center", sm: "center" }}
              gap={3}
              textAlign={{ base: "center", sm: "left" }}
            >
              <Text fontSize="sm" color="gray.500">
                &copy; {year} clib+ Project. Open source under the MIT License.
              </Text>
              <Text fontSize="sm" color="gray.600">
                Built with love for the C community
              </Text>
            </Flex>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
