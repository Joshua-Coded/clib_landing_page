"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaBars, FaBolt, FaGithub, FaTimes } from "react-icons/fa";

// components/layout/Navbar.tsx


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
    { label: "Features", href: "features" },
    { label: "Installation", href: "installation" },
    { label: "Documentation", href: "documentation" },
    { label: "Examples", href: "examples" },
  ];

  return (
    <MotionBox
      as="nav"
      bg="rgba(0, 0, 0, 0.95)"
      backdropFilter="blur(20px)"
      borderBottom="1px"
      borderColor="whiteAlpha.300"
      position="sticky"
      top={0}
      zIndex={100}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Container maxW="container.xl" py={4}>
        <Flex alignItems="center" justifyContent="space-between">
          {/* Logo */}
          <HStack gap={3}>
            <MotionBox
              as={FaBolt}
              color="blue.400"
              boxSize={{ base: "24px", md: "28px" }}
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" color="white">
              clib+
            </Text>
            <Badge colorScheme="blue" ml={2} fontSize="sm">
              v3.0
            </Badge>
          </HStack>

          {/* Desktop Nav */}
          <HStack gap={8} display={{ base: "none", lg: "flex" }}>
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                color="gray.200"
                fontSize="md"
                _hover={{ color: "blue.400" }}
                transition="all 0.3s"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="https://github.com/clibplus/clibp_v3_0"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="md"
                variant="outline"
                borderColor="blue.400"
                color="white"
                _hover={{ bg: "blue.500", borderColor: "blue.500" }}
              >
                <Box as={FaGithub} mr={2} />
                GitHub
              </Button>
            </Link>
          </HStack>

          {/* Mobile Menu Button */}
          <IconButton
            display={{ base: "flex", lg: "none" }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            bg="transparent"
            color="white"
            fontSize="24px"
            _hover={{ bg: "whiteAlpha.200" }}
            _active={{ bg: "whiteAlpha.300" }}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </IconButton>
        </Flex>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <MotionBox
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            display={{ base: "block", lg: "none" }}
            mt={4}
          >
            <VStack gap={4} alignItems="stretch">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  color="gray.200"
                  fontSize="md"
                  _hover={{ color: "blue.400" }}
                  onClick={() => setMobileMenuOpen(false)}
                  p={2}
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="https://github.com/clibplus/clibp_v3_0"
                target="_blank"
                rel="noopener noreferrer"
                w="full"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Button
                  size="md"
                  bg="blue.500"
                  color="white"
                  _hover={{ bg: "blue.600" }}
                  w="full"
                >
                  <Box as={FaGithub} mr={2} />
                  GitHub
                </Button>
              </Link>
            </VStack>
          </MotionBox>
        )}
      </Container>
    </MotionBox>
  );
}