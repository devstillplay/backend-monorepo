"use client";

import { Box, Button, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Link from "next/link";
import StillPlayCard from "../../components/StillPlayCard";

export default function CardPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
          Still Play card
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a" }}>
          One card. Wider reach.
        </Typography>
        <Typography variant="body1" sx={{ color: "#4a4a4a", maxWidth: 720, mb: 4 }}>
          A virtual and physical card connected to your approved credit, starting with participating merchants and widening over time. Subject to issuer and network arrangements.
        </Typography>
        <Box sx={{ mb: 4, width: "100%" }}>
          <StillPlayCard fullWidth />
        </Box>
        <Button component={Link} href="/" variant="contained" sx={{ textTransform: "none", bgcolor: "#FFC107", color: "#fff", "&:hover": { bgcolor: "#e6ac00" } }}>
          Back to home
        </Button>
      </Container>
    </Box>
  );
}
