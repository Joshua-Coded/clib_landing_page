"use client";
import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";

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
      {/* Top-left: blue */}
      <MotionBox
        position="absolute"
        top="5%"
        left="0%"
        width="600px"
        height="600px"
        bg="blue.600"
        borderRadius="full"
        filter="blur(130px)"
        opacity={0.12}
        animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Bottom-right: purple */}
      <MotionBox
        position="absolute"
        bottom="0%"
        right="0%"
        width="700px"
        height="700px"
        bg="purple.600"
        borderRadius="full"
        filter="blur(140px)"
        opacity={0.12}
        animate={{ x: [0, -80, 0], y: [0, -50, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Center: cyan accent */}
      <MotionBox
        position="absolute"
        top="40%"
        left="45%"
        width="450px"
        height="450px"
        bg="cyan.500"
        borderRadius="full"
        filter="blur(120px)"
        opacity={0.07}
        animate={{ scale: [1, 1.3, 1], x: [0, -60, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Top-right: indigo */}
      <MotionBox
        position="absolute"
        top="10%"
        right="10%"
        width="350px"
        height="350px"
        bg="indigo.500"
        borderRadius="full"
        filter="blur(100px)"
        opacity={0.09}
        animate={{ y: [0, 60, 0], x: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Bottom-left: teal */}
      <MotionBox
        position="absolute"
        bottom="15%"
        left="5%"
        width="300px"
        height="300px"
        bg="teal.500"
        borderRadius="full"
        filter="blur(100px)"
        opacity={0.08}
        animate={{ y: [0, -40, 0], x: [0, 40, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
    </Box>
  );
}
