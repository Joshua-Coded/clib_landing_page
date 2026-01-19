"use client";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

// app/installation/page.tsx

import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Card,
  Code,
  Badge,
} from "@chakra-ui/react";

const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card.Root);

export default function InstallationPage() {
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
              Quick Installation
            </Heading>
            <Text fontSize="lg" color="gray.300" maxW="600px">
              Get up and running with clib+ in minutes
            </Text>
          </VStack>
        </MotionBox>

        <MotionCard
          bg="whiteAlpha.50"
          backdropFilter="blur(10px)"
          borderWidth="1px"
          borderColor="whiteAlpha.200"
          maxW="800px"
          mx="auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card.Body p={8}>
            <VStack gap={6} alignItems="stretch">
              <HStack gap={3}>
                <Box as={FaCheckCircle} color="green.400" boxSize="24px" />
                <Text fontWeight="medium" color="white">
                  Prerequisites: git, make
                </Text>
              </HStack>

              <Box>
                <Text fontWeight="bold" mb={4} fontSize="lg" color="white">
                  Installation Steps:
                </Text>
                <MotionBox
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <Card.Root bg="gray.900" borderWidth="1px" borderColor="blue.500">
                    <Card.Body p={6}>
                      <Code
                        display="block"
                        whiteSpace="pre-wrap"
                        bg="transparent"
                        color="gray.100"
                        fontFamily="mono"
                        fontSize="md"
                      >
                        {`# Install dependencies
sudo apt install git make

# Clone the repository
git clone https://github.com/clibplus/clibp_v3_0.git

# Navigate to directory
cd clib_v3_0

# Build the library
make

# (Optional) Build with TCC for testing
make tcc`}
                      </Code>
                    </Card.Body>
                  </Card.Root>
                </MotionBox>
              </Box>

              <Box
                bg="blue.900"
                bgGradient="linear(to-r, blue.900, purple.900)"
                p={4}
                borderRadius="md"
                borderLeft="4px"
                borderColor="blue.400"
              >
                <Text fontSize="sm" color="blue.100">
                  <strong>Note:</strong> Currently available for local installation and development use only
                </Text>
              </Box>
            </VStack>
          </Card.Body>
        </MotionCard>
      </Container>
    </Box>
  );
}