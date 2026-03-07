"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaBars, FaBolt, FaGithub, FaTimes } from "react-icons/fa";
import {
  Box,
  Container,
  Flex,
  HStack,
  IconButton,
  Link,
  Text,
  Badge,
  Button,
  VStack,
} from "@chakra-ui/react";

const MotionBox = motion.create(Box);

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Features", href: "/features" },
    { label: "Installation", href: "/installation" },
    { label: "Documentation", href: "/documentation" },
    { label: "Examples", href: "/examples" },
  ];

  return (
    <MotionBox
      as="nav"
      position="sticky"
      top={0}
      zIndex={100}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container maxW="container.xl" py={4}>
        <Flex alignItems="center" justifyContent="space-between">

          {/* Logo */}
          <Link href="/" _hover={{ textDecoration: "none" }}>
            <HStack gap={3}>
              <MotionBox
                animate={{ rotate: [0, 12, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Box as={FaBolt} color="blue.400" style={{ width: 26, height: 26 }} />
              </MotionBox>
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontWeight="extrabold"
                color="white"
                letterSpacing="tight"
              >
                clib
                <Text as="span" color="blue.400">+</Text>
              </Text>
              <Badge
                bg="blue.900"
                color="blue.300"
                border="1px solid"
                borderColor="blue.700"
                fontSize="xs"
                px={2}
                py={0.5}
                borderRadius="md"
                fontFamily="mono"
              >
                v3.0
              </Badge>
            </HStack>
          </Link>

          {/* Desktop nav */}
          <HStack gap={8} display={{ base: "none", lg: "flex" }}>
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                color="gray.300"
                fontSize="sm"
                fontWeight="medium"
                letterSpacing="wide"
                _hover={{ color: "white" }}
                transition="color 0.2s"
              >
                {item.label}
              </Link>
            ))}
          </HStack>

          {/* Desktop CTA */}
          <HStack gap={3} display={{ base: "none", lg: "flex" }}>
            <Link
              href="https://github.com/clibplus/clibp_v3_0"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="sm"
                variant="ghost"
                color="gray.300"
                _hover={{ color: "white", bg: "whiteAlpha.100" }}
                px={4}
              >
                <Box as={FaGithub} mr={2} />
                GitHub
              </Button>
            </Link>
            <Link href="/installation">
              <Button
                size="sm"
                bg="blue.600"
                color="white"
                px={5}
                rounded="lg"
                _hover={{
                  bg: "blue.500",
                  boxShadow: "0 0 16px rgba(99,179,237,0.4)",
                }}
                transition="all 0.2s ease"
              >
                Get Started
              </Button>
            </Link>
          </HStack>

          {/* Mobile menu button */}
          <IconButton
            display={{ base: "flex", lg: "none" }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            bg="transparent"
            color="white"
            fontSize="20px"
            _hover={{ bg: "whiteAlpha.100" }}
            _active={{ bg: "whiteAlpha.200" }}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </IconButton>
        </Flex>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <MotionBox
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            display={{ base: "block", lg: "none" }}
            mt={4}
            pb={2}
          >
            <VStack gap={3} alignItems="stretch">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  color="gray.300"
                  fontSize="md"
                  fontWeight="medium"
                  _hover={{ color: "white" }}
                  onClick={() => setMobileMenuOpen(false)}
                  px={2}
                  py={1}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="https://github.com/clibplus/clibp_v3_0"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Button variant="ghost" color="gray.300" w="full" justifyContent="start" px={2}>
                  <Box as={FaGithub} mr={2} />
                  GitHub
                </Button>
              </Link>
              <Link href="/installation" onClick={() => setMobileMenuOpen(false)}>
                <Button bg="blue.600" color="white" w="full" _hover={{ bg: "blue.500" }}>
                  Get Started
                </Button>
              </Link>
            </VStack>
          </MotionBox>
        )}
      </Container>
    </MotionBox>
  );
}
