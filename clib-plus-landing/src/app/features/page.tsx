"use client";
import { Box, Card, Container, Heading, SimpleGrid, Text, VStack, Badge, HStack } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaBolt, FaBook, FaCode, FaCogs, FaMicrochip, FaRocket, FaShieldAlt, FaLayerGroup } from "react-icons/fa";

const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card.Root);

export default function Features() {
  const features = [
    {
      icon: FaBolt,
      title: "Lightning Fast Startup",
      color: "yellow.400",
      glowColor: "rgba(236,201,75,0.15)",
      desc: "Hand-crafted runtime that skips glibc overhead entirely. Binaries start in 0.31ms — 5× faster than standard glibc builds. Every cycle counts.",
    },
    {
      icon: FaCogs,
      title: "Minimal Dependencies",
      color: "blue.400",
      glowColor: "rgba(99,179,237,0.15)",
      desc: "Ship without dragging in megabytes of libc. clib+ provides only the primitives you actually use — nothing more, nothing hidden, nothing wasted.",
    },
    {
      icon: FaMicrochip,
      title: "Multi-Architecture",
      color: "purple.400",
      glowColor: "rgba(183,148,244,0.15)",
      desc: "First-class support for x86_64, ARM64, RISC-V, and MIPS. One library, one unified workflow for all your target platforms — no per-arch hacks.",
    },
    {
      icon: FaCode,
      title: "Familiar C API",
      color: "green.400",
      glowColor: "rgba(104,211,145,0.15)",
      desc: "Familiar C idioms and a clean header interface. No steep learning curve — include clibp.h and start building immediately. Drop-in compatible.",
    },
    {
      icon: FaRocket,
      title: "Custom ELF Loader",
      color: "red.400",
      glowColor: "rgba(252,129,129,0.15)",
      desc: "Built-in ELF loader replaces the system dynamic linker, giving full control over startup sequences, symbol resolution, and binary size at the OS level.",
    },
    {
      icon: FaShieldAlt,
      title: "Production Ready",
      color: "cyan.400",
      glowColor: "rgba(118,228,247,0.15)",
      desc: "Tested across real embedded targets. Deterministic memory behavior with no hidden allocations. Safe for bare-metal and container environments.",
    },
    {
      icon: FaLayerGroup,
      title: "Sub-1MB Footprint",
      color: "orange.400",
      glowColor: "rgba(251,182,86,0.15)",
      desc: "847KB total library size. Perfect for IoT devices, Docker scratch images, and any environment where storage and RAM are at a premium.",
    },
    {
      icon: FaBook,
      title: "Well Documented",
      color: "pink.400",
      glowColor: "rgba(251,182,206,0.15)",
      desc: "Comprehensive installation guides, real code examples, and an actively maintained roadmap — you always know the current state and what is coming next.",
    },
  ];

  const stats = [
    { value: "5×", label: "Faster startup vs glibc" },
    { value: "65%", label: "Smaller binary size" },
    { value: "4+", label: "Supported architectures" },
    { value: "847KB", label: "Full library footprint" },
  ];

  return (
    <Box py={{ base: 16, md: 24 }}>
      <Container maxW="container.xl">

        {/* Header */}
        <VStack gap={5} textAlign="center" mb={20}>
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              bg="blue.900"
              color="blue.200"
              border="1px solid"
              borderColor="blue.700"
              px={3}
              py={1}
              borderRadius="full"
              fontSize="xs"
              letterSpacing="widest"
              textTransform="uppercase"
            >
              Full Feature List
            </Badge>
            <Heading
              as="h1"
              fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }}
              fontWeight="extrabold"
              mt={4}
              color="white"
              lineHeight="1.1"
            >
              Built for performance,
              <br />
              <Text
                as="span"
                bgGradient="linear(to-r, blue.300, cyan.300, purple.400)"
                bgClip="text"
              >
                obsessed with size
              </Text>
            </Heading>
            <Text fontSize={{ base: "lg", md: "xl" }} color="gray.300" maxW="620px" mx="auto" mt={5}>
              Every design decision in clib+ prioritizes speed and minimal footprint.
              Here&apos;s what you get out of the box.
            </Text>
          </MotionBox>
        </VStack>

        {/* Stats strip */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          mb={20}
        >
          <SimpleGrid
            columns={{ base: 2, md: 4 }}
            gap={6}
            bg="whiteAlpha.50"
            border="1px solid"
            borderColor="whiteAlpha.200"
            borderRadius="2xl"
            p={{ base: 6, md: 10 }}
          >
            {stats.map((s, i) => (
              <Box key={s.label} textAlign="center">
                <Text
                  fontSize={{ base: "3xl", md: "4xl" }}
                  fontWeight="extrabold"
                  bgGradient="linear(to-r, blue.300, cyan.300)"
                  bgClip="text"
                >
                  {s.value}
                </Text>
                <Text fontSize="sm" color="gray.400" mt={1}>{s.label}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </MotionBox>

        {/* Feature cards */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={6}>
          {features.map((f, i) => (
            <MotionCard
              key={f.title}
              bg="whiteAlpha.50"
              backdropFilter="blur(10px)"
              borderWidth="1px"
              borderColor="whiteAlpha.200"
              borderRadius="xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{
                y: -6,
                borderColor: f.color,
                boxShadow: `0 0 30px ${f.glowColor}`,
              }}
            >
              <Card.Body p={7}>
                <VStack align="start" gap={4}>
                  <Box as={f.icon} color={f.color} style={{ width: 36, height: 36 }} />
                  <Heading as="h3" size="md" color="white">{f.title}</Heading>
                  <Text color="gray.300" fontSize="sm" lineHeight="tall">{f.desc}</Text>
                </VStack>
              </Card.Body>
            </MotionCard>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
