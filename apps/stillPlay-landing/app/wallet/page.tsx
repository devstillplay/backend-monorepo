"use client";

import { Box, Button, Container, Stack, Typography, Chip } from "@mui/material";
import Link from "next/link";

export default function WalletPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
          Still Play app
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a" }}>
          Choose a business. Track each payment.
        </Typography>
        <Typography variant="body1" sx={{ color: "#4a4a4a", maxWidth: 720, mb: 2 }}>
          Open Explore in the Still Play app, choose a connected business or service, review the transaction and confirm if eligible. Your activity and repayment record stay visible in one place.
        </Typography>
        <Typography variant="body2" sx={{ color: "#0b7b4c", fontWeight: 600, mb: 3 }}>
          Load · Choose · Fund
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mb: 4, flexWrap: "wrap" }}>
          {["Explore", "Retail", "Telecoms", "Services", "Activity"].map((t) => (
            <Chip key={t} label={t} sx={{ bgcolor: t === "Explore" ? "#0b7b4c" : "white", color: t === "Explore" ? "white" : "#4a4a4a", border: "1px solid rgba(0,0,0,0.12)" }} />
          ))}
        </Stack>
        <Typography variant="body2" sx={{ color: "#6b6b6b", mb: 4 }}>
          The Still Play app directs approved credit to a selected transaction in a connected business. It is not an unrestricted cash balance or a bank account.
        </Typography>
        <Button component={Link} href="/" variant="contained" sx={{ textTransform: "none", bgcolor: "#FFC107", color: "#fff", "&:hover": { bgcolor: "#e6ac00" } }}>
          Back to home
        </Button>
      </Container>
    </Box>
  );
}