"use client";
import { motion } from "framer-motion";

// app/documentation/page.tsx

import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Card,
} from "@chakra-ui/react";

const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card.Root);

export default function DocumentationPage() {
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
              Current Development Status
            </Heading>
            <Text fontSize="lg" color="gray.300">
              clib+ v3.0 is actively in development
            </Text>
          </VStack>
        </MotionBox>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={8} maxW="900px" mx="auto">
          <MotionCard
            bg="whiteAlpha.50"
            backdropFilter="blur(10px)"
            borderLeft="4px"
            borderColor="orange.500"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card.Body p={6}>
              <VStack alignItems="start" gap={3}>
                <Heading as="h3" size="md" color="orange.400">
                  Coming Soon
                </Heading>
                <VStack alignItems="start" gap={2} fontSize="sm" color="gray.300">
                  <Text>• Advanced argument syntax checking</Text>
                  <Text>• Multiple file compilation support</Text>
                  <Text>• Extended C flags</Text>
                  <Text>• Custom linker flags</Text>
                </VStack>
              </VStack>
            </Card.Body>
          </MotionCard>

          <MotionCard
            bg="whiteAlpha.50"
            backdropFilter="blur(10px)"
            borderLeft="4px"
            borderColor="green.500"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card.Body p={6}>
              <VStack alignItems="start" gap={3}>
                <Heading as="h3" size="md" color="green.400">
                  Currently Supported
                </Heading>
                <VStack alignItems="start" gap={2} fontSize="sm" color="gray.300">
                  <Text>✓ Basic compilation workflow</Text>
                  <Text>✓ Custom loader integration</Text>
                  <Text>✓ Multi-architecture support</Text>
                  <Text>✓ Core library functions</Text>
                </VStack>
              </VStack>
            </Card.Body>
          </MotionCard>
        </SimpleGrid>

        <MotionCard
          bg="blue.900"
          bgGradient="linear(to-r, blue.900, purple.900)"
          maxW="700px"
          mx="auto"
          mt={8}
          borderWidth="1px"
          borderColor="blue.500"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card.Body p={6} textAlign="center">
            <Text fontSize="sm" color="white">
              <strong>Expected usage:</strong> &lt;input&gt; -o &lt;output&gt;<br />
              <strong>Optional flags:</strong> --strip --c
            </Text>
          </Card.Body>
        </MotionCard>
      </Container>
    </Box>
  );
}