"use client";
import { Box, Container, Skeleton, VStack } from "@chakra-ui/react";

export default function Loading() {
  return (
    <Box py={20} position="relative" zIndex={1}>
      <Container maxW="container.xl">
        <VStack gap={8} alignItems="stretch">
          {/* Page heading skeleton */}
          <VStack gap={4} alignItems="center">
            <Skeleton height="48px" width="400px" borderRadius="md" />
            <Skeleton height="24px" width="280px" borderRadius="md" />
          </VStack>

          {/* Content cards skeleton */}
          <VStack gap={6} alignItems="stretch">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} height="120px" borderRadius="xl" />
            ))}
          </VStack>
        </VStack>
      </Container>
    </Box>
  );
}
