"use client";
import { useEffect } from "react";
import { FaBolt, FaRedo } from "react-icons/fa";

import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Box
      minH="80vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      position="relative"
      zIndex={1}
    >
      <Container maxW="container.md" textAlign="center">
        <VStack gap={6}>
          <Box as={FaBolt} color="red.400" boxSize="48px" mx="auto" />

          <Heading as="h1" fontSize={{ base: "2xl", md: "3xl" }} color="white">
            Something went wrong
          </Heading>

          <Text color="gray.400" fontSize={{ base: "md", md: "lg" }} maxW="400px">
            An unexpected error occurred. You can try again or go back to the home page.
          </Text>

          <Button
            onClick={reset}
            colorScheme="blue"
            size="lg"
            bg="blue.600"
            color="white"
            _hover={{ bg: "blue.500", transform: "translateY(-2px)" }}
            transition="all 0.25s ease"
            rounded="xl"
            px={8}
          >
            <Box as={FaRedo} mr={2} />
            Try Again
          </Button>
        </VStack>
      </Container>
    </Box>
  );
}
