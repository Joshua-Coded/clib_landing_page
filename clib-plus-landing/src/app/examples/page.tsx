"use client";
import { motion } from "framer-motion";
import { FaCode, FaRocket } from "react-icons/fa";

// app/examples/page.tsx

import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Card,
  Code,
  SimpleGrid,
} from "@chakra-ui/react";

const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card.Root);

export default function ExamplesPage() {
  return (
    <Box as="section" py={20} position="relative" zIndex={1}>
      <Container maxW="container.xl">
        <MotionBox
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <VStack gap={4} textAlign="center" mb={12}>
            <Heading as="h1" fontSize={{ base: "4xl", md: "5xl" }} color="white">
              Code Examples
            </Heading>
            <Text fontSize="lg" color="gray.300">
              Simple, straightforward syntax for your C projects
            </Text>
          </VStack>
        </MotionBox>

        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={8}>
          <MotionCard
            bg="whiteAlpha.50"
            backdropFilter="blur(10px)"
            borderWidth="1px"
            borderColor="whiteAlpha.200"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ borderColor: "blue.400" }}
          >
            <Card.Body p={8}>
              <VStack alignItems="stretch" gap={4}>
                <HStack gap={3}>
                  <Box as={FaCode} color="blue.400" boxSize="24px" />
                  <Heading as="h3" size="lg" color="white">
                    Hello World Example
                  </Heading>
                </HStack>
                <Code
                  display="block"
                  whiteSpace="pre-wrap"
                  p={6}
                  borderRadius="md"
                  bg="gray.900"
                  color="gray.100"
                  fontFamily="mono"
                >
                  {`#include <clibp.h>

int entry() {
    println("Hello World");
    return 0;
}`}
                </Code>
                <Text fontSize="sm" color="gray.300">
                  Simple entry point with built-in println function
                </Text>
              </VStack>
            </Card.Body>
          </MotionCard>

          <MotionCard
            bg="whiteAlpha.50"
            backdropFilter="blur(10px)"
            borderWidth="1px"
            borderColor="whiteAlpha.200"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ borderColor: "purple.400" }}
          >
            <Card.Body p={8}>
              <VStack alignItems="stretch" gap={4}>
                <HStack gap={3}>
                  <Box as={FaRocket} color="purple.400" boxSize="24px" />
                  <Heading as="h3" size="lg" color="white">
                    Compile Your Code
                  </Heading>
                </HStack>
                <Code
                  display="block"
                  whiteSpace="pre-wrap"
                  p={6}
                  borderRadius="md"
                  bg="gray.900"
                  color="gray.100"
                  fontFamily="mono"
                >
                  {`# Basic compilation
./gcc_clibp main.c -o program

# With optional flags
./gcc_clibp main.c -o program --strip

# C-specific flags
./gcc_clibp main.c -o program --c`}
                </Code>
                <Text fontSize="sm" color="gray.300">
                  Use the custom gcc_clibp linker for compilation
                </Text>
              </VStack>
            </Card.Body>
          </MotionCard>
        </SimpleGrid>
      </Container>
    </Box>
  );
}