"use client";
import { motion } from "framer-motion";
import { FaDownload, FaGithub } from "react-icons/fa";

// app/page.tsx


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
} from "@chakra-ui/react";

const MotionBox = motion.create(Box);

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.12 } },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.85 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 },
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Box as="section" pt={{ base: 20, md: 28, lg: 32 }} pb={{ base: 20, md: 32, lg: 40 }}>
        <Container maxW="container.xl" px={{ base: 5, md: 8, lg: 10 }}>
          <MotionBox initial="initial" animate="animate" variants={staggerContainer}>
            <VStack gap={{ base: 6, md: 8 }} textAlign="center" maxW="900px" mx="auto">
              <MotionBox variants={scaleIn}>
                <Badge
                  colorScheme="blue"
                  fontSize={{ base: "sm", md: "md" }}
                  px={{ base: 4, md: 5 }}
                  py={2}
                  borderRadius="full"
                  bg="blue.800"
                  border="1px solid"
                  borderColor="blue.400"
                  color="blue.100"
                  textTransform="uppercase"
                  letterSpacing="wide"
                >
                  Introducing clib+ v3.0
                </Badge>
              </MotionBox>

              <MotionBox variants={fadeInUp}>
                <Heading
                  as="h1"
                  fontSize={{ base: "3xl", sm: "4xl", md: "5xl", lg: "6xl", xl: "7xl" }}
                  fontWeight="extrabold"
                  lineHeight="1.1"
                  color="white"
                  letterSpacing="tight"
                >
                  A Minimal C Backend
                  <Text
                    as="span"
                    display="block"
                    mt={3}
                    fontSize={{ base: "3xl", sm: "4xl", md: "5xl", lg: "6xl", xl: "7xl" }}
                    bgGradient="linear(to-r, blue.300, cyan.300, purple.400)"
                    bgClip="text"
                  >
                    Alternative to GLIBC
                  </Text>
                </Heading>
              </MotionBox>

              <MotionBox variants={fadeInUp}>
                <Text
                  fontSize={{ base: "lg", md: "xl", lg: "2xl" }}
                  color="gray.200"
                  maxW="780px"
                  mx="auto"
                  lineHeight="tall"
                  fontWeight="medium"
                >
                  Build faster, lighter C applications with a custom loader and minimal dependencies.
                  <br />
                  Perfect for embedded systems and performance-critical applications.
                </Text>
              </MotionBox>

              <MotionBox variants={fadeInUp} w="full" mt={6}>
              <HStack gap={{ base: 4, md: 6 }} flexWrap="wrap" justify="center">
  <Link href="/installation">
    <Button
      colorScheme="blue"
      size={{ base: "lg", md: "xl" }}
      px={{ base: 8, md: 10 }}
      py={{ base: 6, md: 7 }}
      fontSize={{ base: "md", md: "lg" }}
      bg="blue.600"
      color="white"
      _hover={{
        bg: "blue.500",
        transform: "translateY(-2px) scale(1.04)",
        shadow: "xl",
      }}
      transition="all 0.25s ease"
      rounded="xl"
    >
      <FaDownload style={{ marginRight: "0.5rem" }} />
      Get Started
    </Button>
  </Link>

  <Link href="https://github.com/clibplus/clibp_v3_0" target="_blank" rel="noopener noreferrer">
    <Button
      variant="outline"
      size={{ base: "lg", md: "xl" }}
      px={{ base: 8, md: 10 }}
      py={{ base: 6, md: 7 }}
      fontSize={{ base: "md", md: "lg" }}
      borderColor="blue.400"
      color="white"
      _hover={{
        bg: "whiteAlpha.100",
        borderColor: "blue.300",
        transform: "translateY(-2px) scale(1.04)",
        shadow: "xl",
      }}
      transition="all 0.25s ease"
      rounded="xl"
    >
      <FaGithub style={{ marginRight: "0.5rem" }} />
      View on GitHub
    </Button>
  </Link>
</HStack>
</MotionBox>
              {/* Quick Stats */}
              <MotionBox variants={fadeInUp} w="full" mt={{ base: 12, md: 16 }}>
                <SimpleGrid
                  columns={{ base: 2, md: 4 }}
                  gap={{ base: 6, md: 8, lg: 10 }}
                  mx="auto"
                  maxW="900px"
                >
                  {[
                    { label: "Architectures", value: "4+" },
                    { label: "Minimal Size", value: "<1MB" },
                    { label: "Custom Loader", value: "Built-in" },
                    { label: "Open Source", value: "MIT" },
                  ].map((stat, i) => (
                    <MotionBox
                      key={stat.label}
                      textAlign="center"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 + 0.4, duration: 0.6 }}
                    >
                      <Text
                        fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                        fontWeight="extrabold"
                        bgGradient="linear(to-r, blue.300, cyan.300, purple.400)"
                        bgClip="text"
                        lineHeight="1"
                      >
                        {stat.value}
                      </Text>
                      <Text
                        fontSize={{ base: "sm", md: "md" }}
                        color="gray.400"
                        mt={2}
                        fontWeight="medium"
                      >
                        {stat.label}
                      </Text>
                    </MotionBox>
                  ))}
                </SimpleGrid>
              </MotionBox>
            </VStack>
          </MotionBox>
        </Container>
      </Box>

      {/* Teaser Cards – FIXED for mobile */}
      <Box py={{ base: 16, md: 20, lg: 24 }} bg="blackAlpha.400">
        <Container maxW="container.xl" px={{ base: 4, sm: 6, md: 8, lg: 10 }}>
        <SimpleGrid
  columns={{ base: 1, sm: 2, md: 4 }}
  gap={{ base: 5, sm: 6, md: 8 }}     // ← changed from spacing → gap
  mx="auto"
>

            {[
              { href: "/features", title: "Features", desc: "Why clib+ stands out" },
              { href: "/installation", title: "Installation", desc: "Get started in minutes" },
              { href: "/examples", title: "Examples", desc: "Real code snippets" },
              { href: "/documentation", title: "Documentation", desc: "Current status & roadmap" },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                _hover={{ textDecoration: "none" }}
                role="group"
              >
                <Box
                  p={{ base: 6, sm: 7, md: 8 }}
                  bg="whiteAlpha.50"
                  borderRadius="xl"
                  border="1px solid"
                  borderColor="whiteAlpha.200"
                  textAlign="center"
                  minH={{ base: "140px", sm: "160px" }} // consistent height on mobile
                  display="flex"
                  flexDirection="column"
                  justifyContent="center"
                  transition="all 0.3s ease"
                  _groupHover={{
                    bg: "whiteAlpha.100",
                    transform: "translateY(-6px)",
                    boxShadow: "lg",
                    borderColor: "blue.500",
                  }}
                >
                  <Heading
                    size={{ base: "md", sm: "lg" }}
                    color="white"
                    mb={2}
                  >
                    {item.title}
                  </Heading>
                  <Text
  color="gray.400"
  fontSize={{ base: "sm", sm: "md" }}
  lineClamp={2}           // ← this is the v3 replacement for noOfLines
>
  {item.desc}
</Text>
                </Box>
              </Link>
            ))}
          </SimpleGrid>
        </Container>
      </Box>
    </>
  );
}