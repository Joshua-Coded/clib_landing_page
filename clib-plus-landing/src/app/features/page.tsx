"use client";
import { Box, Card, Container, Heading, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaBolt, FaBook, FaCode, FaCogs, FaMicrochip, FaRocket } from "react-icons/fa";

// app/features/page.tsx


const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card.Root); // assuming you use Card from @chakra-ui/react

export default function Features() {
  const features = [
    {
      icon: FaBolt,
      title: "Lightning Fast",
      color: "yellow.400",
      desc: "Hand-crafted runtime that skips glibc overhead entirely. Binaries start faster, use less memory, and run leaner than anything built against the standard library.",
    },
    {
      icon: FaCogs,
      title: "Minimal Dependencies",
      color: "blue.400",
      desc: "Ship without dragging in megabytes of libc. clib+ provides only the primitives you actually use — nothing more, nothing hidden.",
    },
    {
      icon: FaMicrochip,
      title: "Multi-Architecture",
      color: "purple.400",
      desc: "First-class support for x86_64, ARM64, RISC-V, and more. One library, one workflow for all your target platforms.",
    },
    {
      icon: FaCode,
      title: "Simple API",
      color: "green.400",
      desc: "Familiar C idioms and a clean header interface. No steep learning curve — include clibp.h and start building immediately.",
    },
    {
      icon: FaRocket,
      title: "Custom Loader",
      color: "red.400",
      desc: "Built-in ELF loader replaces the system dynamic linker, giving you full control over startup sequences, symbol resolution, and binary size.",
    },
    {
      icon: FaBook,
      title: "Well Documented",
      color: "cyan.400",
      desc: "Comprehensive installation guides, real code examples, and an actively maintained roadmap so you always know the current state and what is coming next.",
    },
  ];

  return (
    <Box py={20}>
      <Container maxW="container.xl">
        <VStack gap={4} textAlign="center" mb={16}>
          <Heading as="h1" fontSize={{ base: "4xl", md: "5xl" }}>Features</Heading>
          <Text fontSize="lg" color="gray.300" maxW="600px">
            Built from the ground up for performance and minimal footprint
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={8}>
          {features.map((f, i) => (
            <MotionCard
              key={f.title}
              bg="whiteAlpha.50"
              backdropFilter="blur(10px)"
              borderWidth="1px"
              borderColor="whiteAlpha.200"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, borderColor: f.color, boxShadow: `0 0 30px ${f.color}40` }}
            >
              <Card.Body p={8}>
                <VStack align="start" gap={4}>
                  <MotionBox as={f.icon} boxSize="40px" color={f.color} whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.5 }} />
                  <Heading as="h3" size="lg" color="white">{f.title}</Heading>
                  <Text color="gray.300">{f.desc}</Text>
                </VStack>
              </Card.Body>
            </MotionCard>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}