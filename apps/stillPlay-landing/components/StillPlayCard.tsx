"use client";

import { Box, Typography } from "@mui/material";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

export default function StillPlayCard({ fullWidth = false }: { fullWidth?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  const [hovering, setHovering] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({
      x: (e.clientX - r.left) / r.width,
      y: (e.clientY - r.top) / r.height,
    });
  };

  // Resting pose: slightly slanted so the card reads as a physical object.
  const baseTiltX = 6;
  const baseTiltY = -8;
  const baseTiltZ = -3;

  const tiltX = baseTiltX + (hovering ? (pos.y - 0.5) * -14 : 0);
  const tiltY = baseTiltY + (hovering ? (pos.x - 0.5) * 14 : 0);

  const maxW = fullWidth ? "100%" : 420;

  return (
    <Box
      sx={{
        perspective: "1200px",
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <motion.div
        animate={{ y: hovering ? 0 : [0, -10, 0] }}
        transition={
          hovering
            ? { duration: 0.3 }
            : { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
        style={{ width: "100%", maxWidth: maxW }}
      >
        <Box
          ref={ref}
          onMouseMove={handleMove}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => {
            setHovering(false);
            setPos({ x: 0.5, y: 0.5 });
          }}
          style={{
            transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotateZ(${baseTiltZ}deg)`,
            transition: "transform 0.18s ease-out, box-shadow 0.3s ease",
          }}
          sx={{
            position: "relative",
            overflow: "hidden",
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            background: "linear-gradient(145deg, #0f6b45 0%, #0b7b4c 45%, #07472f 100%)",
            color: "white",
            width: "100%",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: hovering
              ? "0 34px 60px -12px rgba(4,40,27,0.75), 0 18px 30px -14px rgba(0,0,0,0.5)"
              : "0 24px 44px -16px rgba(4,40,27,0.6), 0 10px 22px -12px rgba(0,0,0,0.35)",
            transformStyle: "preserve-3d",
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 1,
              background: `radial-gradient(circle at ${pos.x * 100}% ${pos.y * 100}%, rgba(255,255,255,0.42), transparent 42%)`,
              mixBlendMode: "screen",
              opacity: hovering ? 1 : 0.55,
              transition: "opacity 0.3s",
            }}
          />
          <Box sx={{ position: "relative", zIndex: 2 }}>
            <Typography variant="caption" sx={{ color: "#aab4b0", letterSpacing: 2 }}>
              STILL PLAY
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, mt: 1, mb: 3, color: "#e2e6e4" }}>
              YOUR CREDIT. YOUR POSSIBILITIES.
            </Typography>
            <Typography variant="h6" sx={{ letterSpacing: 4, color: "#c9d1cd", mb: 1 }}>
              •••• •••• •••• 0000
            </Typography>
            <Typography variant="caption" sx={{ color: "#aab4b0" }}>
              CONCEPT · Illustrative preview
            </Typography>
            <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
              <CreditCardIcon sx={{ fontSize: 40, color: "#FFC107" }} />
            </Box>
          </Box>
        </Box>
      </motion.div>
    </Box>
  );
}
