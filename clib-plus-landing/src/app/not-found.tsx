"use client";
import { motion } from "framer-motion";
import { FaBolt, FaHome } from "react-icons/fa";

import {
  Box,
  Button,
  Container,
  Heading,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";

const MotionBox = motion.create(Box);

export default function NotFound() {
  return (
    <Box
      minH="80vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      position="relative"
      zIndex={1}
    >
      <Container maxW="container.md" textAlign="center">
        <MotionBox
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <VStack gap={6}>
            <MotionBox
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Box as={FaBolt} color="blue.400" boxSize="64px" mx="auto" />
            </MotionBox>

            <Heading
              as="h1"
              fontSize={{ base: "6xl", md: "8xl" }}
              fontWeight="extrabold"
              bgGradient="linear(to-r, blue.300, cyan.300, purple.400)"
              bgClip="text"
              lineHeight="1"
            >
              404
            </Heading>

            <Heading as="h2" fontSize={{ base: "xl", md: "2xl" }} color="white">
              Page Not Found
            </Heading>

            <Text color="gray.400" fontSize={{ base: "md", md: "lg" }} maxW="400px">
              This page doesn&apos;t exist. Maybe it was moved, or you followed a broken link.
            </Text>

            <Link href="/" _hover={{ textDecoration: "none" }}>
              <Button
                colorScheme="blue"
                size="lg"
                bg="blue.600"
                color="white"
                _hover={{ bg: "blue.500", transform: "translateY(-2px)" }}
                transition="all 0.25s ease"
                rounded="xl"
                px={8}
              >
                <Box as={FaHome} mr={2} />
                Back to Home
              </Button>
            </Link>
          </VStack>
        </MotionBox>
      </Container>
    </Box>
  );
}
