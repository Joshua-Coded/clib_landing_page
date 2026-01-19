"use client";
import { Box, Container, HStack, Link, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { FaBolt } from "react-icons/fa";

// components/layout/Footer.tsx


export default function Footer() {
  return (
    <Box as="footer" bg="gray.900" color="white" py={12}>
      <Container maxW="container.xl">
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={12} mb={8}>
          {/* Brand */}
          <VStack alignItems="start" gap={4}>
            <HStack gap={2}>
              <Box as={FaBolt} color="blue.400" boxSize="24px" />
              <Text fontSize="xl" fontWeight="bold">
                clib+
              </Text>
            </HStack>
            <Text color="gray.400" fontSize="sm">
              The official minimal C backend alternative to GLIBC
            </Text>
          </VStack>

          {/* Documentation */}
          <VStack alignItems="start" gap={3}>
            <Text fontWeight="bold" fontSize="sm" color="gray.300">
              Documentation
            </Text>
            <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "white" }}>
              Getting Started
            </Link>
            <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "white" }}>
              API Reference
            </Link>
            <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "white" }}>
              Examples
            </Link>
            <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "white" }}>
              FAQ
            </Link>
          </VStack>

          {/* Community */}
          <VStack alignItems="start" gap={3}>
            <Text fontWeight="bold" fontSize="sm" color="gray.300">
              Community
            </Text>
            <Link
              href="https://github.com/clibplus/clibp_v3_0"
              color="gray.400"
              fontSize="sm"
              _hover={{ color: "white" }}
            >
              GitHub
            </Link>
            <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "white" }}>
              Discussions
            </Link>
            <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "white" }}>
              Contributing
            </Link>
            <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "white" }}>
              License
            </Link>
          </VStack>
        </SimpleGrid>

        <Box pt={8} borderTop="1px" borderColor="gray.800" textAlign="center">
          <Text fontSize="sm" color="gray.500">
            © {new Date().getFullYear()} clib+ Project. Made with ❤️ for the C community
          </Text>
        </Box>
      </Container>
    </Box>
  );
}