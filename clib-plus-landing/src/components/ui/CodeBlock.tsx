"use client";
import { useState } from "react";
import { FaCopy, FaCheck } from "react-icons/fa";

import {
  Box,
  Button,
  Code,
  HStack,
  Text,
} from "@chakra-ui/react";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export default function CodeBlock({ code, language = "bash", filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <Box
      bg="gray.900"
      borderRadius="lg"
      borderWidth="1px"
      borderColor="blue.500"
      overflow="hidden"
    >
      {/* Header bar */}
      <HStack
        px={4}
        py={2}
        bg="gray.800"
        justifyContent="space-between"
        borderBottom="1px solid"
        borderColor="gray.700"
      >
        <HStack gap={2}>
          {/* traffic-light dots */}
          <Box w="12px" h="12px" borderRadius="full" bg="red.500" />
          <Box w="12px" h="12px" borderRadius="full" bg="yellow.500" />
          <Box w="12px" h="12px" borderRadius="full" bg="green.500" />
        </HStack>

        <Text fontSize="xs" color="gray.400" fontFamily="mono">
          {filename ?? language}
        </Text>

        <Button
          size="xs"
          variant="ghost"
          color={copied ? "green.400" : "gray.400"}
          _hover={{ color: "white" }}
          onClick={handleCopy}
          gap={1}
        >
          <Box as={copied ? FaCheck : FaCopy} boxSize="12px" />
          {copied ? "Copied!" : "Copy"}
        </Button>
      </HStack>

      {/* Code body */}
      <Box p={6} overflowX="auto">
        <Code
          display="block"
          whiteSpace="pre"
          bg="transparent"
          color="gray.100"
          fontFamily="mono"
          fontSize="sm"
          lineHeight="tall"
        >
          {code}
        </Code>
      </Box>
    </Box>
  );
}
