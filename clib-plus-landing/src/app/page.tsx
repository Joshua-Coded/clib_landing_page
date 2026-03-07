"use client";
import { motion } from "framer-motion";
import {
  FaDownload,
  FaGithub,
  FaBolt,
  FaMicrochip,
  FaCode,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Link,
  SimpleGrid,
  Badge,
  Flex,
} from "@chakra-ui/react";

const MotionBox = motion.create(Box);

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

/* ── Terminal Mockup ─────────────────────────────────────── */
function TerminalWindow() {
  const lines = [
    { text: "$ git clone https://github.com/clibplus/clibp_v3_0", color: "var(--chakra-colors-cyan-300)" },
    { text: "Cloning into 'clibp_v3_0'...", color: "var(--chakra-colors-gray-500)" },
    { text: "$ cd clibp_v3_0 && make", color: "var(--chakra-colors-cyan-300)" },
    { text: "[CC]  src/io.c", color: "var(--chakra-colors-gray-400)" },
    { text: "[CC]  src/mem.c", color: "var(--chakra-colors-gray-400)" },
    { text: "[CC]  src/syscall.c", color: "var(--chakra-colors-gray-400)" },
    { text: "[LD]  →  clibp.a", color: "var(--chakra-colors-blue-300)" },
    { text: "✓  Build complete in 0.31s", color: "var(--chakra-colors-green-400)" },
    { text: "$ ls -lh clibp.a", color: "var(--chakra-colors-cyan-300)" },
    { text: "-rw-r--r-- 1 user  847K  clibp.a", color: "var(--chakra-colors-gray-400)" },
  ];

  return (
    <MotionBox
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      bg="gray.900"
      border="1px solid"
      borderColor="whiteAlpha.200"
      borderRadius="xl"
      overflow="hidden"
      shadow="2xl"
      maxW="520px"
      w="full"
    >
      {/* Window chrome */}
      <Flex
        bg="gray.800"
        px={4}
        py={3}
        alignItems="center"
        gap={2}
        borderBottom="1px solid"
        borderColor="whiteAlpha.100"
      >
        <Box w="12px" h="12px" borderRadius="full" bg="red.400" />
        <Box w="12px" h="12px" borderRadius="full" bg="yellow.400" />
        <Box w="12px" h="12px" borderRadius="full" bg="green.400" />
        <Text fontSize="xs" color="gray.400" ml={3} fontFamily="mono">
          zsh — ~/clibp_v3_0
        </Text>
      </Flex>

      {/* Terminal lines */}
      <Box p={5} fontFamily="mono" fontSize="sm">
        {lines.map((line, i) => (
          <MotionBox
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.22 + 0.5, duration: 0.25 }}
            mb={1}
          >
            <Text style={{ color: line.color }}>{line.text}</Text>
          </MotionBox>
        ))}
        {/* Blinking cursor */}
        <MotionBox
          display="inline-block"
          w="8px"
          h="15px"
          bg="cyan.400"
          mt={1}
          animate={{ opacity: [1, 0, 1] }}
          transition={{ delay: 3.5, duration: 1, repeat: Infinity }}
        />
      </Box>
    </MotionBox>
  );
}

/* ── Performance Bar ─────────────────────────────────────── */
function PerformanceBar({
  label, clibValue, glibcValue, unit, clibPercent, glibcPercent,
}: {
  label: string; clibValue: string; glibcValue: string; unit: string;
  clibPercent: number; glibcPercent: number;
}) {
  return (
    <Box>
      <HStack justifyContent="space-between" mb={3}>
        <Text fontSize="sm" color="gray.300" fontWeight="semibold">{label}</Text>
        <HStack gap={4}>
          <Badge bg="blue.900" color="blue.200" fontSize="xs" px={2} py={1} borderRadius="md">
            clib+ {clibValue}{unit}
          </Badge>
          <Badge bg="gray.800" color="gray.400" fontSize="xs" px={2} py={1} borderRadius="md">
            glibc {glibcValue}{unit}
          </Badge>
        </HStack>
      </HStack>
      <VStack gap={2} alignItems="stretch">
        <Box>
          <Text fontSize="xs" color="gray.500" mb={1}>clib+</Text>
          <Box bg="whiteAlpha.100" borderRadius="full" h="10px" overflow="hidden">
            <MotionBox
              h="full"
              borderRadius="full"
              style={{ background: "linear-gradient(to right, #4299e1, #76e4f7)" }}
              initial={{ scaleX: 0, originX: "0%" }}
              whileInView={{ scaleX: clibPercent / 100 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            />
          </Box>
        </Box>
        <Box>
          <Text fontSize="xs" color="gray.500" mb={1}>glibc</Text>
          <Box bg="whiteAlpha.100" borderRadius="full" h="10px" overflow="hidden">
            <MotionBox
              h="full"
              borderRadius="full"
              bg="gray.600"
              initial={{ scaleX: 0, originX: "0%" }}
              whileInView={{ scaleX: glibcPercent / 100 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
            />
          </Box>
        </Box>
      </VStack>
    </Box>
  );
}

/* ── Page ────────────────────────────────────────────────── */
export default function Home() {
  const features = [
    {
      icon: FaBolt,
      title: "Lightning Fast Startup",
      color: "yellow.400",
      glowColor: "rgba(236,201,75,0.18)",
      desc: "Binaries start in 0.31ms vs 1.8ms with glibc. The custom ELF loader eliminates dynamic linking overhead entirely at the OS level.",
    },
    {
      icon: FaMicrochip,
      title: "Sub-1MB Footprint",
      color: "blue.400",
      glowColor: "rgba(99,179,237,0.18)",
      desc: "847KB total library size. Ship ultra-lean binaries built for embedded, IoT, and containerized environments where every byte matters.",
    },
    {
      icon: FaCode,
      title: "Multi-Architecture",
      color: "purple.400",
      glowColor: "rgba(183,148,244,0.18)",
      desc: "First-class x86_64, ARM64, RISC-V, and MIPS support from a single unified API surface — one build system for all targets.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Clone & Build",
      desc: "One make command compiles the full library in under a second. No package manager, no configure scripts.",
      code: "git clone .../clibp_v3_0 && make",
    },
    {
      step: "02",
      title: "Include the Header",
      desc: 'Drop in clibp.h as a drop-in for your libc include. Zero refactoring, same familiar C idioms.',
      code: '#include "clibp.h"',
    },
    {
      step: "03",
      title: "Link & Ship",
      desc: "Pass -lclibp at link time. Get a lean, dependency-free binary that runs anywhere.",
      code: "cc app.c -lclibp -o app",
    },
  ];

  return (
    <>
      {/* ═══════════════════════════════════════════════════
          HERO — two-column: headline + terminal
      ═══════════════════════════════════════════════════ */}
      <Box as="section" pt={{ base: 20, md: 24, lg: 28 }} pb={{ base: 16, md: 24 }} overflow="hidden">
        <Container maxW="container.xl" px={{ base: 5, md: 8, lg: 10 }}>
          <Flex
            direction={{ base: "column", lg: "row" }}
            gap={{ base: 14, lg: 16 }}
            alignItems="center"
          >
            {/* Left: copy */}
            <MotionBox flex={1} initial="initial" animate="animate" variants={stagger}>
              <VStack
                alignItems={{ base: "center", lg: "start" }}
                textAlign={{ base: "center", lg: "left" }}
                gap={7}
              >
                {/* Live badge */}
                <MotionBox variants={fadeInUp} transition={{ duration: 0.5 }}>
                  <HStack
                    gap={2}
                    bg="rgba(59,130,246,0.1)"
                    border="1px solid"
                    borderColor="blue.600"
                    px={4}
                    py={2}
                    borderRadius="full"
                    display="inline-flex"
                  >
                    <Box className="pulse-dot" w="8px" h="8px" borderRadius="full" bg="green.400" />
                    <Text fontSize="sm" color="blue.200" fontWeight="semibold" letterSpacing="wide">
                      clib+ v3.0 — Now Available
                    </Text>
                  </HStack>
                </MotionBox>

                {/* Headline */}
                <MotionBox variants={fadeInUp} transition={{ duration: 0.6, delay: 0.1 }}>
                  <Heading
                    as="h1"
                    fontSize={{ base: "4xl", sm: "5xl", md: "6xl", lg: "6xl", xl: "7xl" }}
                    fontWeight="extrabold"
                    lineHeight="1.05"
                    letterSpacing="tight"
                    color="white"
                  >
                    C Backend
                    <br />
                    <Text
                      as="span"
                      bgGradient="linear(to-r, blue.300, cyan.300, purple.400)"
                      bgClip="text"
                    >
                      Without the Bloat
                    </Text>
                  </Heading>
                </MotionBox>

                {/* Subheadline */}
                <MotionBox variants={fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}>
                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    color="gray.300"
                    maxW="540px"
                    lineHeight="tall"
                  >
                    A minimal, high-performance alternative to GLIBC. Custom ELF loader,
                    sub-1MB footprint, and multi-arch support — built for embedded systems
                    and performance-critical workloads.
                  </Text>
                </MotionBox>

                {/* CTA buttons */}
                <MotionBox variants={fadeInUp} transition={{ duration: 0.6, delay: 0.3 }}>
                  <HStack gap={4} flexWrap="wrap" justify={{ base: "center", lg: "start" }}>
                    <Link href="/installation">
                      <Button
                        bg="blue.600"
                        color="white"
                        size="lg"
                        px={8}
                        rounded="xl"
                        _hover={{
                          bg: "blue.500",
                          transform: "translateY(-2px)",
                          boxShadow: "0 0 24px rgba(99,179,237,0.45)",
                        }}
                        transition="all 0.25s ease"
                      >
                        <FaDownload style={{ marginRight: "0.5rem" }} />
                        Get Started Free
                      </Button>
                    </Link>
                    <Link
                      href="https://github.com/clibplus/clibp_v3_0"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="outline"
                        size="lg"
                        px={8}
                        borderColor="whiteAlpha.400"
                        color="white"
                        rounded="xl"
                        _hover={{
                          bg: "whiteAlpha.100",
                          borderColor: "whiteAlpha.600",
                          transform: "translateY(-2px)",
                        }}
                        transition="all 0.25s ease"
                      >
                        <FaGithub style={{ marginRight: "0.5rem" }} />
                        View Source
                      </Button>
                    </Link>
                  </HStack>
                </MotionBox>

                {/* Trust signals */}
                <MotionBox variants={fadeInUp} transition={{ duration: 0.6, delay: 0.4 }}>
                  <HStack gap={6} flexWrap="wrap" justify={{ base: "center", lg: "start" }}>
                    {["MIT License", "No telemetry", "Zero runtime deps"].map((t) => (
                      <HStack key={t} gap={2}>
                        <Box as={FaCheckCircle} color="green.400" />
                        <Text fontSize="sm" color="gray.400">{t}</Text>
                      </HStack>
                    ))}
                  </HStack>
                </MotionBox>
              </VStack>
            </MotionBox>

            {/* Right: Terminal (desktop only) */}
            <Box flex={1} display={{ base: "none", lg: "flex" }} justifyContent="center">
              <TerminalWindow />
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════
          METRICS STRIP
      ═══════════════════════════════════════════════════ */}
      <Box
        py={14}
        borderY="1px solid"
        borderColor="whiteAlpha.100"
        bg="blackAlpha.400"
      >
        <Container maxW="container.xl">
          <SimpleGrid columns={{ base: 2, md: 4 }} gap={10}>
            {[
              { value: "0.31ms", label: "Average startup time" },
              { value: "847KB", label: "Library footprint" },
              { value: "4+", label: "Target architectures" },
              { value: "MIT", label: "Open source license" },
            ].map((m, i) => (
              <MotionBox
                key={m.label}
                textAlign="center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Text
                  fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                  fontWeight="extrabold"
                  bgGradient="linear(to-r, blue.300, cyan.300)"
                  bgClip="text"
                  lineHeight="1"
                >
                  {m.value}
                </Text>
                <Text fontSize="sm" color="gray.400" mt={2} fontWeight="medium">
                  {m.label}
                </Text>
              </MotionBox>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════
          PERFORMANCE COMPARISON
      ═══════════════════════════════════════════════════ */}
      <Box py={{ base: 20, md: 28 }}>
        <Container maxW="container.xl">
          <Flex
            direction={{ base: "column", lg: "row" }}
            gap={{ base: 12, lg: 20 }}
            alignItems="center"
          >
            {/* Left: text */}
            <VStack
              alignItems={{ base: "center", lg: "start" }}
              textAlign={{ base: "center", lg: "left" }}
              gap={6}
              flex={1}
            >
              <MotionBox
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Badge
                  bg="purple.900"
                  color="purple.200"
                  border="1px solid"
                  borderColor="purple.700"
                  px={3}
                  py={1}
                  borderRadius="full"
                  fontSize="xs"
                  letterSpacing="widest"
                  textTransform="uppercase"
                >
                  Benchmarks
                </Badge>
                <Heading
                  as="h2"
                  fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                  mt={4}
                  color="white"
                  lineHeight="1.15"
                  fontWeight="extrabold"
                >
                  Dramatically less
                  <br />
                  overhead
                </Heading>
                <Text color="gray.300" mt={5} fontSize="lg" maxW="400px" lineHeight="tall">
                  Real-world measurements show clib+ delivering 5× faster startup
                  and 65% smaller binaries versus standard glibc builds.
                </Text>
              </MotionBox>
              <MotionBox
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Link href="/features">
                  <HStack
                    color="blue.400"
                    _hover={{ color: "blue.300" }}
                    gap={2}
                    cursor="pointer"
                    transition="color 0.2s"
                  >
                    <Text fontWeight="semibold">View full benchmark details</Text>
                    <Box as={FaArrowRight} />
                  </HStack>
                </Link>
              </MotionBox>
            </VStack>

            {/* Right: bars */}
            <MotionBox
              flex={1}
              bg="whiteAlpha.50"
              backdropFilter="blur(12px)"
              border="1px solid"
              borderColor="whiteAlpha.200"
              borderRadius="2xl"
              p={{ base: 7, md: 10 }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <VStack gap={8} alignItems="stretch">
                <PerformanceBar
                  label="Startup Time"
                  clibValue="0.31" glibcValue="1.82" unit="ms"
                  clibPercent={17} glibcPercent={100}
                />
                <Box h="1px" bg="whiteAlpha.100" />
                <PerformanceBar
                  label="Binary Size"
                  clibValue="847" glibcValue="2,400" unit="KB"
                  clibPercent={35} glibcPercent={100}
                />
                <Box h="1px" bg="whiteAlpha.100" />
                <PerformanceBar
                  label="Memory at Runtime"
                  clibValue="1.2" glibcValue="4.1" unit="MB"
                  clibPercent={29} glibcPercent={100}
                />
              </VStack>
            </MotionBox>
          </Flex>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════
          HOW IT WORKS — 3 steps
      ═══════════════════════════════════════════════════ */}
      <Box py={{ base: 20, md: 28 }} bg="blackAlpha.300">
        <Container maxW="container.xl">
          <VStack gap={4} textAlign="center" mb={16}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge
                bg="cyan.900"
                color="cyan.200"
                border="1px solid"
                borderColor="cyan.700"
                px={3}
                py={1}
                borderRadius="full"
                fontSize="xs"
                letterSpacing="widest"
                textTransform="uppercase"
              >
                Quick Setup
              </Badge>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                mt={4}
                color="white"
                fontWeight="extrabold"
              >
                Up and running in 3 steps
              </Heading>
              <Text color="gray.300" mt={3} fontSize="lg">
                No complex configuration. No package manager drama.
              </Text>
            </MotionBox>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
            {steps.map((s, i) => (
              <MotionBox
                key={s.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <Box
                  bg="whiteAlpha.50"
                  border="1px solid"
                  borderColor="whiteAlpha.200"
                  borderRadius="xl"
                  p={8}
                  h="full"
                  position="relative"
                  transition="all 0.3s ease"
                  _hover={{ borderColor: "blue.500", bg: "whiteAlpha.100" }}
                >
                  <Text
                    fontSize="7xl"
                    fontWeight="extrabold"
                    color="whiteAlpha.80"
                    fontFamily="mono"
                    lineHeight="1"
                    mb={4}
                    style={{ WebkitTextStroke: "1px rgba(255,255,255,0.06)" }}
                  >
                    {s.step}
                  </Text>
                  <Heading as="h3" fontSize="xl" color="white" mb={3}>
                    {s.title}
                  </Heading>
                  <Text color="gray.300" mb={5} lineHeight="tall">
                    {s.desc}
                  </Text>
                  <Box
                    bg="gray.900"
                    border="1px solid"
                    borderColor="whiteAlpha.200"
                    borderRadius="md"
                    p={3}
                    fontFamily="mono"
                    fontSize="sm"
                    color="cyan.300"
                  >
                    {s.code}
                  </Box>
                </Box>
              </MotionBox>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════
          FEATURE HIGHLIGHTS — 3 cards
      ═══════════════════════════════════════════════════ */}
      <Box py={{ base: 20, md: 28 }}>
        <Container maxW="container.xl">
          <VStack gap={4} textAlign="center" mb={16}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                color="white"
                fontWeight="extrabold"
              >
                Everything you need,
                <br />
                <Text
                  as="span"
                  bgGradient="linear(to-r, blue.300, cyan.300)"
                  bgClip="text"
                >
                  nothing you don&apos;t
                </Text>
              </Heading>
              <Text color="gray.300" mt={4} fontSize="lg" maxW="560px" mx="auto">
                clib+ strips away the cruft and keeps only the essential primitives
                your program actually uses.
              </Text>
            </MotionBox>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
            {features.map((f, i) => (
              <MotionBox
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                <Box
                  bg="whiteAlpha.50"
                  backdropFilter="blur(10px)"
                  border="1px solid"
                  borderColor="whiteAlpha.200"
                  borderRadius="xl"
                  p={8}
                  h="full"
                  transition="all 0.3s ease"
                  _hover={{
                    borderColor: f.color,
                    boxShadow: `0 0 40px ${f.glowColor}`,
                  }}
                >
                  <Box as={f.icon} color={f.color} style={{ width: 40, height: 40 }} mb={5} />
                  <Heading as="h3" fontSize="xl" color="white" mb={3}>
                    {f.title}
                  </Heading>
                  <Text color="gray.300" lineHeight="tall">
                    {f.desc}
                  </Text>
                </Box>
              </MotionBox>
            ))}
          </SimpleGrid>

          <Box textAlign="center" mt={12}>
            <Link href="/features">
              <Button
                variant="outline"
                borderColor="whiteAlpha.300"
                color="white"
                size="lg"
                px={8}
                rounded="xl"
                _hover={{ bg: "whiteAlpha.100", borderColor: "blue.400" }}
                transition="all 0.25s ease"
              >
                View All Features
                <Box as={FaArrowRight} ml={2} />
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════
          CODE PREVIEW
      ═══════════════════════════════════════════════════ */}
      <Box py={{ base: 20, md: 28 }} bg="blackAlpha.400">
        <Container maxW="container.xl">
          <Flex
            direction={{ base: "column", lg: "row" }}
            gap={{ base: 12, lg: 20 }}
            alignItems="center"
          >
            {/* Left: text */}
            <VStack
              alignItems={{ base: "center", lg: "start" }}
              textAlign={{ base: "center", lg: "left" }}
              gap={6}
              flex={1}
            >
              <MotionBox
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Heading as="h2" fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }} color="white" fontWeight="extrabold">
                  Familiar API,
                  <Text
                    as="span"
                    bgGradient="linear(to-r, blue.300, cyan.300)"
                    bgClip="text"
                  >
                    {" radical performance"}
                  </Text>
                </Heading>
                <Text color="gray.300" mt={5} fontSize="lg" maxW="420px" lineHeight="tall">
                  If you know C, you already know clib+. Same idioms, same patterns —
                  just without the glibc baggage. Drop it in and build.
                </Text>
              </MotionBox>
              <MotionBox
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Link href="/examples">
                  <HStack
                    color="blue.400"
                    _hover={{ color: "blue.300" }}
                    gap={2}
                    cursor="pointer"
                    transition="color 0.2s"
                  >
                    <Text fontWeight="semibold">Browse code examples</Text>
                    <Box as={FaArrowRight} />
                  </HStack>
                </Link>
              </MotionBox>
            </VStack>

            {/* Right: Code window */}
            <MotionBox
              flex={1}
              bg="gray.900"
              border="1px solid"
              borderColor="whiteAlpha.200"
              borderRadius="xl"
              overflow="hidden"
              shadow="2xl"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Window chrome */}
              <Flex
                bg="gray.800"
                px={4}
                py={3}
                alignItems="center"
                gap={2}
                borderBottom="1px solid"
                borderColor="whiteAlpha.100"
              >
                <Box w="12px" h="12px" borderRadius="full" bg="red.400" />
                <Box w="12px" h="12px" borderRadius="full" bg="yellow.400" />
                <Box w="12px" h="12px" borderRadius="full" bg="green.400" />
                <Text fontSize="xs" color="gray.400" ml={3} fontFamily="mono">hello.c</Text>
              </Flex>

              {/* Syntax-highlighted code */}
              <Box p={6} fontFamily="mono" fontSize="sm" lineHeight="2">
                <Text color="gray.500">{"// No glibc — pure clib+"}</Text>
                <Text color="cyan.400" mt={1}>{'#include "clibp.h"'}</Text>
                <Text color="gray.300" mt={3}>
                  <Text as="span" color="purple.400">int</Text>
                  {" "}
                  <Text as="span" color="blue.300">main</Text>
                  <Text as="span" color="gray.300">{"() {"}</Text>
                </Text>
                <Box pl={6}>
                  <Text color="gray.300">
                    <Text as="span" color="blue.300">clibp_write</Text>
                    <Text as="span" color="gray.300">{"(1, "}</Text>
                    <Text as="span" color="green.300">{'"Hello, clib+\\n"'}</Text>
                    <Text as="span" color="gray.300">{", 13);"}</Text>
                  </Text>
                  <Text color="gray.300">
                    <Text as="span" color="purple.400">return</Text>{" 0;"}
                  </Text>
                </Box>
                <Text color="gray.300">{"}"}</Text>

                <Box mt={5} pt={5} borderTop="1px solid" borderColor="whiteAlpha.100">
                  <Text color="gray.500">{"# Compile & link"}</Text>
                  <Text color="cyan.300">cc hello.c -lclibp -o hello</Text>
                  <Text color="green.500" mt={1}>{"# Output: 8.2KB  (vs 892KB with glibc)"}</Text>
                </Box>
              </Box>
            </MotionBox>
          </Flex>
        </Container>
      </Box>

      {/* ═══════════════════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════════════════ */}
      <Box py={{ base: 20, md: 28 }}>
        <Container maxW="container.xl">
          <MotionBox
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            position="relative"
            overflow="hidden"
            bgGradient="linear(to-br, blue.950, purple.950)"
            border="1px solid"
            borderColor="blue.600"
            borderRadius="2xl"
            p={{ base: 10, md: 20 }}
            textAlign="center"
          >
            {/* Background glow blob */}
            <Box
              position="absolute"
              top="-60%"
              left="50%"
              transform="translateX(-50%)"
              w="700px"
              h="400px"
              bg="blue.500"
              opacity={0.08}
              borderRadius="full"
              filter="blur(80px)"
              pointerEvents="none"
            />
            <Box
              position="absolute"
              bottom="-40%"
              right="-10%"
              w="400px"
              h="400px"
              bg="purple.500"
              opacity={0.08}
              borderRadius="full"
              filter="blur(80px)"
              pointerEvents="none"
            />

            <VStack gap={7} position="relative">
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "5xl" }}
                color="white"
                fontWeight="extrabold"
                lineHeight="1.1"
              >
                Start building lighter today
              </Heading>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.300"
                maxW="560px"
                lineHeight="tall"
              >
                Clone the repo, run make, and ship your first clib+ binary in under
                two minutes. No sign-up. No subscription. Just code.
              </Text>
              <HStack gap={4} flexWrap="wrap" justify="center">
                <Link href="/installation">
                  <Button
                    bg="blue.600"
                    color="white"
                    size="lg"
                    px={10}
                    py={7}
                    fontSize="lg"
                    rounded="xl"
                    _hover={{
                      bg: "blue.500",
                      transform: "translateY(-2px)",
                      boxShadow: "0 0 32px rgba(99,179,237,0.5)",
                    }}
                    transition="all 0.25s ease"
                  >
                    <FaDownload style={{ marginRight: "0.5rem" }} />
                    Get Started
                  </Button>
                </Link>
                <Link
                  href="https://github.com/clibplus/clibp_v3_0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="lg"
                    px={10}
                    py={7}
                    fontSize="lg"
                    borderColor="whiteAlpha.400"
                    color="white"
                    rounded="xl"
                    _hover={{
                      bg: "whiteAlpha.100",
                      borderColor: "whiteAlpha.600",
                      transform: "translateY(-2px)",
                    }}
                    transition="all 0.25s ease"
                  >
                    <FaGithub style={{ marginRight: "0.5rem" }} />
                    Star on GitHub
                  </Button>
                </Link>
              </HStack>
            </VStack>
          </MotionBox>
        </Container>
      </Box>
    </>
  );
}
