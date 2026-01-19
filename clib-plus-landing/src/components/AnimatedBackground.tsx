"use client";
import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";

// components/AnimatedBackground.tsx


const MotionBox = motion.create(Box);

export default function AnimatedBackground() {
  return (
    <Box
      position="fixed"
      inset={0}
      zIndex={-10}
      overflow="hidden"
      pointerEvents="none"
    >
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
        animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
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
        animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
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
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
    </Box>
  );
}