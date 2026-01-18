"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaBars, FaBolt, FaBook, FaCheckCircle, FaCode, FaCogs, FaDownload, FaGithub, FaMicrochip, FaRocket, FaTimes } from "react-icons/fa";

import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Card,
  Code,
  Badge,
  Link,
  SimpleGrid,
  Flex,
  IconButton,
} from '@chakra-ui/react'

const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card.Root);

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <Box bg="black" minH="100vh" color="white">
      {/* Animated Background */}
      <Box position="fixed" top={0} left={0} right={0} bottom={0} zIndex={0} overflow="hidden">
        <MotionBox
          position="absolute"
          top="10%"
          left="5%"
          width="500px"
          height="500px"
          bg="blue.500"
          borderRadius="full"
          filter="blur(120px)"
          opacity={0.15}
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <MotionBox
          position="absolute"
          bottom="10%"
          right="5%"
          width="600px"
          height="600px"
          bg="purple.500"
          borderRadius="full"
          filter="blur(120px)"
          opacity={0.15}
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <MotionBox
          position="absolute"
          top="50%"
          left="50%"
          width="400px"
          height="400px"
          bg="cyan.500"
          borderRadius="full"
          filter="blur(100px)"
          opacity={0.1}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </Box>

      {/* Navigation */}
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
            <HStack gap={3}>
              <MotionBox
                as={FaBolt}
                color="blue.400"
                boxSize={{ base: "24px", md: "28px" }}
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" color="white">clib+</Text>
              <Badge colorScheme="blue" ml={2} fontSize="sm">v3.0</Badge>
            </HStack>
            
            {/* Desktop Navigation */}
            <HStack gap={8} display={{ base: 'none', lg: 'flex' }}>
              <Link href="#features" color="gray.200" fontSize="md" _hover={{ color: 'blue.400' }} transition="all 0.3s">Features</Link>
              <Link href="#installation" color="gray.200" fontSize="md" _hover={{ color: 'blue.400' }} transition="all 0.3s">Installation</Link>
              <Link href="#documentation" color="gray.200" fontSize="md" _hover={{ color: 'blue.400' }} transition="all 0.3s">Documentation</Link>
              <Link href="#examples" color="gray.200" fontSize="md" _hover={{ color: 'blue.400' }} transition="all 0.3s">Examples</Link>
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
                  _hover={{ bg: 'blue.500', borderColor: 'blue.500' }}
                >
                  <Box as={FaGithub} mr={2} />
                  GitHub
                </Button>
              </Link>
            </HStack>

            {/* Mobile Menu Button */}
            <IconButton
              display={{ base: 'flex', lg: 'none' }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              bg="transparent"
              color="white"
              fontSize="24px"
              _hover={{ bg: 'whiteAlpha.200' }}
              _active={{ bg: 'whiteAlpha.300' }}
            >
              {mobileMenuOpen ? <FaTimes color="white" /> : <FaBars color="white" />}
            </IconButton>
          </Flex>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <MotionBox
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              display={{ base: 'block', lg: 'none' }}
              mt={4}
            >
              <VStack gap={4} alignItems="stretch">
                <Link 
                  href="#features" 
                  color="gray.200" 
                  fontSize="md" 
                  _hover={{ color: 'blue.400' }} 
                  onClick={() => setMobileMenuOpen(false)}
                  p={2}
                >
                  Features
                </Link>
                <Link 
                  href="#installation" 
                  color="gray.200" 
                  fontSize="md" 
                  _hover={{ color: 'blue.400' }}
                  onClick={() => setMobileMenuOpen(false)}
                  p={2}
                >
                  Installation
                </Link>
                <Link 
                  href="#documentation" 
                  color="gray.200" 
                  fontSize="md" 
                  _hover={{ color: 'blue.400' }}
                  onClick={() => setMobileMenuOpen(false)}
                  p={2}
                >
                  Documentation
                </Link>
                <Link 
                  href="#examples" 
                  color="gray.200" 
                  fontSize="md" 
                  _hover={{ color: 'blue.400' }}
                  onClick={() => setMobileMenuOpen(false)}
                  p={2}
                >
                  Examples
                </Link>
                <Link
                  href="https://github.com/clibplus/clibp_v3_0" 
                  target="_blank"
                  rel="noopener noreferrer"
                  w="full"
                >
                  <Button
                    size="md"
                    bg="blue.500"
                    color="white"
                    _hover={{ bg: 'blue.600' }}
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

      {/* Hero Section */}
      <Box as="section" pt={{ base: 16, md: 24 }} pb={{ base: 24, md: 32 }} position="relative" zIndex={1}>
        <Container maxW="container.xl">
          <MotionBox
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <VStack gap={8} textAlign="center" maxW="900px" mx="auto" px={{ base: 4, md: 0 }}>
              <MotionBox variants={scaleIn}>
                <Badge 
                  colorScheme="blue" 
                  fontSize={{ base: "sm", md: "md" }}
                  px={4} 
                  py={2} 
                  borderRadius="full"
                  bg="blue.900"
                  border="1px"
                  borderColor="blue.400"
                  color="blue.200"
                >
                  Introducing clib+ v3.0
                </Badge>
              </MotionBox>
              
              <MotionBox variants={fadeInUp}>
                <Heading 
                  as="h1" 
                  fontSize={{ base: '3xl', sm: '4xl', md: '5xl', lg: '6xl' }}
                  fontWeight="bold"
                  lineHeight="1.2"
                  color="white"
                >
                  A Minimal C Backend
                  <Text 
                    as="span" 
                    display="block"
                    mt={2}
                    fontSize={{ base: '3xl', sm: '4xl', md: '5xl', lg: '6xl' }}
                    bgGradient="linear(to-r, blue.300, purple.400)"
                    bgClip="text"
                  >
                    Alternative to GLIBC
                  </Text>
                </Heading>
              </MotionBox>
              
              <MotionBox variants={fadeInUp}>
                <Text fontSize={{ base: 'md', md: 'lg', lg: 'xl' }} color="gray.200" maxW="700px" lineHeight="1.7">
                  Build faster, lighter C applications with a custom loader and minimal dependencies. 
                  Perfect for embedded systems and performance-critical applications.
                </Text>
              </MotionBox>

              <MotionBox variants={fadeInUp} w="full">
                <VStack gap={4} mt={8}>
                  <HStack gap={4} flexWrap="wrap" justify="center">
                    <Link href="#installation">
                      <Button
                        colorScheme="blue" 
                        size={{ base: "md", md: "lg" }}
                        px={8}
                        bg="blue.500"
                        color="white"
                        _hover={{ bg: 'blue.600', transform: 'scale(1.05)' }}
                        transition="all 0.3s"
                      >
                        <Box as={FaDownload} mr={2} />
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
                        size={{ base: "md", md: "lg" }}
                        px={8}
                        borderColor="blue.400"
                        color="white"
                        _hover={{ bg: 'blue.900', borderColor: 'blue.300', transform: 'scale(1.05)' }}
                        transition="all 0.3s"
                      >
                        <Box as={FaGithub} mr={2} />
                        View on GitHub
                      </Button>
                    </Link>
                  </HStack>
                </VStack>
              </MotionBox>

              {/* Quick Stats */}
              <MotionBox
                variants={fadeInUp}
                w="full"
              >
                <SimpleGrid columns={{ base: 2, md: 4 }} gap={8} mt={16}>
                  {[
                    { label: 'Architectures', value: '4+' },
                    { label: 'Minimal Size', value: '<1MB' },
                    { label: 'Custom Loader', value: 'Built-in' },
                    { label: 'Open Source', value: 'MIT' },
                  ].map((stat, i) => (
                    <MotionBox
                      key={stat.label}
                      textAlign="center"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 + 0.5, duration: 0.5 }}
                    >
                      <Text 
                        fontSize={{ base: "2xl", md: "3xl" }}
                        fontWeight="bold" 
                        bgGradient="linear(to-r, blue.300, cyan.300)"
                        bgClip="text"
                      >
                        {stat.value}
                      </Text>
                      <Text fontSize={{ base: "xs", md: "sm" }} color="gray.300" mt={1}>{stat.label}</Text>
                    </MotionBox>
                  ))}
                </SimpleGrid>
              </MotionBox>
            </VStack>
          </MotionBox>
        </Container>
      </Box>

      {/* Features Section */}
      <Box as="section" id="features" py={20} position="relative" zIndex={1}>
        <Container maxW="container.xl">
          <MotionBox
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <VStack gap={4} textAlign="center" mb={16}>
              <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} color="white">
                Why Choose clib+?
              </Heading>
              <Text fontSize="lg" color="gray.300" maxW="600px">
                Built from the ground up for performance and minimal footprint
              </Text>
            </VStack>
          </MotionBox>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={8}>
            {[
              {
                icon: FaBolt,
                title: 'Lightning Fast',
                description: 'Minimal overhead with custom loader for maximum performance in your C applications.',
                color: 'yellow.400',
              },
              {
                icon: FaCogs,
                title: 'Minimal Dependencies',
                description: 'Stripped-down alternative to GLIBC means smaller binaries and faster load times.',
                color: 'blue.400',
              },
              {
                icon: FaMicrochip,
                title: 'Multi-Architecture',
                description: 'Support for x86, x86_64, AMD, and RISC-V architectures out of the box.',
                color: 'purple.400',
              },
              {
                icon: FaCode,
                title: 'Simple API',
                description: 'Easy-to-use functions and straightforward compilation process.',
                color: 'green.400',
              },
              {
                icon: FaRocket,
                title: 'Custom Loader',
                description: 'Built-in custom loader for efficient binary linking and execution.',
                color: 'red.400',
              },
              {
                icon: FaBook,
                title: 'Well Documented',
                description: 'Comprehensive documentation and examples to get you started quickly.',
                color: 'cyan.400',
              },
            ].map((feature, i) => (
              <MotionCard
                key={feature.title}
                bg="whiteAlpha.50"
                backdropFilter="blur(10px)"
                borderWidth="1px"
                borderColor="whiteAlpha.200"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ 
                  scale: 1.05, 
                  borderColor: feature.color,
                  boxShadow: `0 0 30px ${feature.color}40`
                }}
              >
                <Card.Body p={8}>
                  <VStack alignItems="start" gap={4}>
                    <MotionBox
                      as={feature.icon}
                      boxSize="40px"
                      color={feature.color}
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    />
                    <Heading as="h3" size="lg" color="white">{feature.title}</Heading>
                    <Text color="gray.300">{feature.description}</Text>
                  </VStack>
                </Card.Body>
              </MotionCard>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Architecture Support */}
      <Box as="section" py={20} position="relative" zIndex={1}>
        <Container maxW="container.xl">
          <MotionBox
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <VStack gap={4} textAlign="center" mb={12}>
              <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} color="white">
                Supported Architectures
              </Heading>
              <Text fontSize="lg" color="gray.300">
                Cross-platform support for modern and legacy systems
              </Text>
            </VStack>
          </MotionBox>

          <SimpleGrid columns={{ base: 2, md: 4 }} gap={6}>
            {['x86', 'x86_64', 'AMD', 'RISC-V'].map((arch, i) => (
              <MotionCard
                key={arch}
                bg="whiteAlpha.50"
                borderWidth="2px"
                borderColor="blue.500"
                backdropFilter="blur(10px)"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 0 40px rgba(59, 130, 246, 0.5)"
                }}
              >
                <Card.Body textAlign="center" p={8}>
                  <VStack gap={3}>
                    <MotionBox
                      as={FaMicrochip}
                      boxSize="48px"
                      color="blue.400"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    />
                    <Text fontSize="xl" fontWeight="bold" color="white">{arch}</Text>
                    <Badge colorScheme="green" bg="green.900" color="green.300">Supported</Badge>
                  </VStack>
                </Card.Body>
              </MotionCard>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Installation Section */}
      <Box as="section" id="installation" py={20} position="relative" zIndex={1}>
        <Container maxW="container.xl">
          <MotionBox
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <VStack gap={4} textAlign="center" mb={12}>
              <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} color="white">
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
                  <Text fontWeight="medium" color="white">Prerequisites: git, make</Text>
                </HStack>

                <Box>
                  <Text fontWeight="bold" mb={4} fontSize="lg" color="white">Installation Steps:</Text>
                  <MotionBox
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    <Card.Root bg="gray.900" borderWidth="1px" borderColor="blue.500">
                      <Card.Body p={6}>
                        <Code display="block" whiteSpace="pre-wrap" bg="transparent" color="gray.100" fontFamily="mono" fontSize="md">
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

      {/* Examples Section */}
      <Box as="section" id="examples" py={20} position="relative" zIndex={1}>
        <Container maxW="container.xl">
          <MotionBox
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <VStack gap={4} textAlign="center" mb={12}>
              <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} color="white">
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
              whileHover={{ borderColor: 'blue.400' }}
            >
              <Card.Body p={8}>
                <VStack alignItems="stretch" gap={4}>
                  <HStack gap={3}>
                    <Box as={FaCode} color="blue.400" boxSize="24px" />
                    <Heading as="h3" size="lg" color="white">Hello World Example</Heading>
                  </HStack>
                  <Code display="block" whiteSpace="pre-wrap" p={6} borderRadius="md" bg="gray.900" color="gray.100" fontFamily="mono">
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
              whileHover={{ borderColor: 'purple.400' }}
            >
              <Card.Body p={8}>
                <VStack alignItems="stretch" gap={4}>
                  <HStack gap={3}>
                    <Box as={FaRocket} color="purple.400" boxSize="24px" />
                    <Heading as="h3" size="lg" color="white">Compile Your Code</Heading>
                  </HStack>
                  <Code display="block" whiteSpace="pre-wrap" p={6} borderRadius="md" bg="gray.900" color="gray.100" fontFamily="mono">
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

      {/* Documentation Section */}
      <Box as="section" id="documentation" py={20} position="relative" zIndex={1}>
        <Container maxW="container.xl">
          <MotionBox
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <VStack gap={4} textAlign="center" mb={12}>
              <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} color="white">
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
                  <Heading as="h3" size="md" color="orange.400">Coming Soon</Heading>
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
                  <Heading as="h3" size="md" color="green.400">Currently Supported</Heading>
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
                <strong>Expected usage:</strong> &lt;input&gt; -o &lt;output&gt;<br/>
                <strong>Optional flags:</strong> --strip --c
              </Text>
            </Card.Body>
          </MotionCard>
        </Container>
      </Box>

      {/* CTA Section */}
      <MotionBox
        as="section"
        py={20}
        bgGradient="linear(to-r, blue.600, purple.600)"
        position="relative"
        zIndex={1}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Container maxW="container.xl">
          <VStack gap={8} textAlign="center">
            <MotionBox
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }}>
                Ready to Get Started?
              </Heading>
            </MotionBox>
            <MotionBox
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Text fontSize="xl" maxW="600px">
                Join the C community building the next generation of minimal, efficient applications
              </Text>
            </MotionBox>
            <MotionBox
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <HStack gap={4} flexWrap="wrap" justify="center">
                <Link href="#installation">
                  <Button
                    size="lg"
                    bg="white"
                    color="blue.600"
                    _hover={{ bg: 'gray.100', transform: 'scale(1.05)' }}
                    px={8}
                    transition="all 0.3s"
                  >
                    <Box as={FaDownload} mr={2} />
                    Install Now
                  </Button>
                </Link>
                <Link
                  href="https://github.com/clibplus/clibp_v3_0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    borderColor="white"
                    color="white"
                    _hover={{ bg: 'whiteAlpha.200', transform: 'scale(1.05)' }}
                    px={8}
                    transition="all 0.3s"
                  >
                    <Box as={FaGithub} mr={2} />
                    Star on GitHub
                  </Button>
                </Link>
              </HStack>
            </MotionBox>
          </VStack>
        </Container>
      </MotionBox>

      {/* Footer */}
      <Box as="footer" bg="gray.900" color="white" py={12}>
        <Container maxW="container.xl">
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={12} mb={8}>
            <VStack alignItems="start" gap={4}>
              <HStack gap={2}>
                <Box as={FaBolt} color="blue.400" boxSize="24px" />
                <Text fontSize="xl" fontWeight="bold">clib+</Text>
              </HStack>
              <Text color="gray.400" fontSize="sm">
                The official minimal C backend alternative to GLIBC
              </Text>
            </VStack>

            <VStack alignItems="start" gap={3}>
              <Text fontWeight="bold" fontSize="sm" color="gray.300">Documentation</Text>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: 'white' }}>Getting Started</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: 'white' }}>API Reference</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: 'white' }}>Examples</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: 'white' }}>FAQ</Link>
            </VStack>

            <VStack alignItems="start" gap={3}>
              <Text fontWeight="bold" fontSize="sm" color="gray.300">Community</Text>
              <Link href="https://github.com/clibplus/clibp_v3_0" color="gray.400" fontSize="sm" _hover={{ color: 'white' }}>GitHub</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: 'white' }}>Discussions</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: 'white' }}>Contributing</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: 'white' }}>License</Link>
            </VStack>
          </SimpleGrid>

          <Box pt={8} borderTop="1px" borderColor="gray.800" textAlign="center">
            <Text fontSize="sm" color="gray.500">
              © 2026 clib+ Project. Made with ❤️ for the C community
            </Text>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}